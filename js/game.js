// STARCRAFT 3D — Frontier Siege
// Main game controller: RTS simulation, AI, rendering orchestration and UI.
import * as THREE from './vendor/three.module.min.js';
import {
  MAP, UNIT_DEFS, BUILDING_DEFS, DIFFICULTIES, MINERAL_FIELDS, GEYSERS, COLORS,
  SCV_CARRY_MINERALS, GAS_CAPACITY, STARTING_SCVS, STARTING_MARINES, SUPPLY_CAP_MAX,
  terrainHeight, formatTime,
} from './config.js';
import { icon } from './icons.js';
import { Sound } from './audio.js';
import { createModel, createGhostModel, createMineralNode, createGeyserNode } from './models.js';
import { Grid, buildEnvironment, setupLighting, Effects } from './world.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const dist2 = (ax, az, bx, bz) => { const dx = ax - bx, dz = az - bz; return dx * dx + dz * dz; };

const TRAIN_KEYS = { scv: 'Q', marine: 'Q', marauder: 'W', tank: 'Q' };
const BUILDING_HEIGHT = {
  commandcenter: 5.0, supplydepot: 2.7, barracks: 3.8, factory: 4.7, refinery: 4.1, turret: 3.6,
  hive: 6.4, spawningpool: 2.9, hydraden: 4.9, sporecolony: 4.0,
};
const BUILD_ORDER = ['commandcenter', 'supplydepot', 'barracks', 'refinery', 'factory', 'turret'];
const ENEMY_LAYOUT = [
  { id: 'hive', x: 42, z: -38 },
  { id: 'spawningpool', x: 34, z: -29 },
  { id: 'hydraden', x: 34, z: -43.5 },
  { id: 'sporecolony', x: 28.5, z: -35.5 },
  { id: 'sporecolony', x: 31, z: -22.5 },
];
const FORMATION = [
  [0, 0], [1.55, 0], [-1.55, 0], [0, 1.55], [0, -1.55], [1.55, 1.55], [-1.55, 1.55], [1.55, -1.55], [-1.55, -1.55],
  [3.1, 0], [-3.1, 0], [0, 3.1], [0, -3.1], [3.1, 1.55], [-3.1, 1.55], [3.1, -1.55], [-3.1, -1.55],
  [1.55, 3.1], [-1.55, 3.1], [1.55, -3.1], [-1.55, -3.1], [4.6, 0], [-4.6, 0], [0, 4.6], [0, -4.6],
  [4.6, 1.55], [-4.6, 1.55], [4.6, -1.55], [-4.6, -1.55], [3.1, 3.1], [-3.1, 3.1], [3.1, -3.1], [-3.1, -3.1],
];
function formationSlot(i) {
  if (i < FORMATION.length) return FORMATION[i];
  const k = i - FORMATION.length + 1;
  const ring = Math.ceil(Math.sqrt(k));
  const a = k * 2.399963;
  return [Math.cos(a) * (5.6 + ring * 1.3), Math.sin(a) * (5.6 + ring * 1.3)];
}
function formationSlotCount(n) { return Math.max(1, n); }

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _col = new THREE.Color();

function angleDelta(a, b) {
  return ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
}

// ------------------------------------------------------------------ globals & simulation state
const canvas = $('game-canvas');
let renderer, scene, camera, grid, environment, effects;
const sound = new Sound();

let units = [];
let buildings = [];
let nodes = [];
let projectiles = [];
let NEXT_ID = 1;
let selection = [];
let hoverEntity = null;
let mode = null;
let drag = null;
let pointer = { x: 0, y: 0, inside: false, worldX: 0, worldZ: 0 };
let keysDown = new Set();
let shiftDown = false;
let groups = new Map();
let lastClick = { id: -1, t: 0 };
let selectionDirty = true;
let commandsDirty = true;
let hudDirty = true;
let uiClock = 0;
let minimapClock = 0;
let fpsAcc = 0;

const GAME = {
  state: 'title', ended: false, difficultyKey: 'veteran', diff: DIFFICULTIES.veteran,
  time: 0, waveTimer: 0, waveIndex: 0, waveInterval: 0, spawnTimer: 0, spawnTick: 0,
  minerals: 0, gas: 0, peakSupply: 0, supplyWarned: false,
  stats: { minerals: 0, gas: 0, trained: 0, lost: 0, kills: 0, structures: 0, waveKills: 0 },
  flags: {},
  advisor: '', advisorFlash: 0, underAttackUntil: 0, lastAttackAt: -99, lastAlarmAt: -99,
  lastResTick: 0, lastMineralFlash: 0, lastGasFlash: 0, lastSupplyFlash: -99,
  endTimer: 0, endResult: null, selectingBuilderId: -1,
};

const CAM = {
  x: -37.5, z: 35.5, yaw: 0.0, dist: 58, tx: -37.5, tz: 35.5, tyaw: 0.0, tdist: 58,
  pitch: 0.93, titleTime: 0, shake: 0,
};
const CAM_MIN_DIST = 34, CAM_MAX_DIST = 92;

// ------------------------------------------------------------------ DOM refs
const DOM = {};
const DOM_IDS = [
  'app', 'hud', 'topbar', 'start-screen', 'pause-screen', 'help-screen', 'end-screen', 'loading-screen', 'loading-text',
  'val-minerals', 'val-gas', 'val-supply', 'val-timer', 'val-wave', 'val-enemy-bld', 'val-difficulty', 'enemy-pips',
  'advisor', 'advisor-text', 'advisor-icon', 'alerts', 'wave-banner', 'wave-banner-sub', 'wave-skull', 'under-attack',
  'ua-text', 'ua-icon', 'target-hint', 'selection-content', 'sel-head', 'sel-meta', 'sel-empty-icon', 'command-grid',
  'cmd-meta', 'cmd-tip', 'minimap', 'minimap-meta', 'selection-box', 'res-minerals', 'res-gas', 'res-supply',
  'btn-sound', 'btn-help', 'btn-pause', 'btn-start', 'btn-resume', 'btn-pause-help', 'btn-pause-restart', 'btn-pause-quit',
  'btn-help-close', 'btn-again', 'btn-title', 'end-emblem', 'end-kicker', 'end-title', 'end-desc', 'end-stats',
  'difficulty-cards', 'start-play-icon', 'briefing-icon', 'resume-icon', 'again-icon', 'ic-mineral', 'ic-gas', 'ic-supply',
  'service-record-text',
];
for (const id of DOM_IDS) DOM[id] = $(id);

// ------------------------------------------------------------------ geometry helpers
const RING_GEO = new THREE.RingGeometry(0.84, 1.0, 36).rotateX(-Math.PI / 2);
const BAR_BG_GEO = new THREE.PlaneGeometry(1, 1);
const PROJ_GEO = new THREE.SphereGeometry(1, 8, 6);
const TEAM_RING = { player: 0x52ffb8, enemy: 0xff5c5c, neutral: 0x6fdcff };

function addDecor(e) {
  const ringMat = new THREE.MeshBasicMaterial({ color: TEAM_RING[e.team] || TEAM_RING.neutral, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(RING_GEO, ringMat);
  ring.renderOrder = 2;
  ring.visible = false;
  scene.add(ring);
  e.ring = ring;

  const bar = new THREE.Group();
  const w = e.kind === 'building' ? Math.max(2.2, Math.max(e.def.size[0], e.def.size[1]) * 0.74) : (e.def.barWidth || 1.6);
  const bgMat = new THREE.MeshBasicMaterial({ color: 0x05090f, transparent: true, opacity: 0.85, depthTest: false, depthWrite: false });
  const bg = new THREE.Mesh(BAR_BG_GEO, bgMat);
  bg.scale.set(w + 0.12, 0.2, 1);
  bg.renderOrder = 20;
  const fillMat = new THREE.MeshBasicMaterial({ color: 0x55ffa6, transparent: true, opacity: 1, depthTest: false, depthWrite: false });
  const fill = new THREE.Mesh(BAR_BG_GEO, fillMat);
  fill.scale.set(w, 0.12, 1);
  fill.position.z = 0.001;
  fill.renderOrder = 21;
  bar.add(bg, fill);
  bar.visible = false;
  scene.add(bar);
  e.barGroup = bar;
  e.barFill = fill;
  e.barW = w;
  e.barY = e.kind === 'building'
    ? (BUILDING_HEIGHT[e.defId] || 4) + 1.0
    : (e.def.barY || 2.8);
}

function disposeDecor(e) {
  if (e.ring) {
    scene.remove(e.ring);
    e.ring.material.dispose();
    e.ring = null;
  }
  if (e.barGroup) {
    scene.remove(e.barGroup);
    e.barGroup.traverse((o) => { if (o.isMesh) o.material.dispose(); });
    e.barGroup = null;
  }
  e.mesh = null;
}

// ------------------------------------------------------------------ entity factories
function makeUnit(defId, team, x, z, opts = {}) {
  const def = UNIT_DEFS[defId];
  if (!def) throw new Error('Unknown unit ' + defId);
  let terrain = terrainHeight(x, z);
  if (grid.isBlockedAt(x, z)) {
    // only snap when the requested spot is actually blocked, otherwise keep the exact position
    const open = grid.nearestOpen(x, z, 10);
    if (open) { x = open.x; z = open.z; terrain = terrainHeight(x, z); }
  }
  const mesh = createModel(defId);
  mesh.position.set(x, terrain, z);
  if (opts.yaw !== undefined) mesh.rotation.y = opts.yaw;
  scene.add(mesh);
  const hpScale = team === 'enemy' ? GAME.diff.hpScale : 1;
  const u = {
    id: NEXT_ID++, kind: 'unit', defId, def, team, mesh, x, z, y: terrain,
    yaw: opts.yaw || 0, targetYaw: opts.yaw || 0,
    hp: def.hp * hpScale, maxHp: def.hp * hpScale, radius: def.radius,
    dead: false, attackCd: rand(0, 0.4), scanT: rand(0, 0.3), repathT: 0, stuckT: 0,
    path: [], pathI: 0, moving: false, working: false, target: null,
    cargo: 0, cargoType: null, animT: rand(0, 10), phase: 'idle',
    order: { type: 'idle', ax: x, az: z, target: null, scanT: 0, scanR: def.weapon.acquire || 0, leashR: 16 },
    isWave: false, home: { x, z }, attacker: null, hitFlash: 0,
  };
  addDecor(u);
  units.push(u);
  if (opts.order) applyInitialOrder(u, opts);
  return u;
}

function applyInitialOrder(u, opts) {
  if (opts.order === 'guard') {
    u.order = { type: 'idle', ax: opts.homeX ?? u.x, az: opts.homeZ ?? u.z, target: null, scanT: rand(0, 0.3), scanR: 22, leashR: 34 };
  }
}

function makeBuilding(defId, team, x, z, opts = {}) {
  const def = BUILDING_DEFS[defId];
  if (!def) throw new Error('Unknown building ' + defId);
  const built = opts.built !== false;
  const terrain = terrainHeight(x, z);
  const mesh = createModel(defId);
  mesh.position.set(x, terrain, z);
  if (!built) mesh.scale.set(1, 0.5, 1);
  scene.add(mesh);
  const hpScale = team === 'enemy' ? GAME.diff.hpScale : 1;
  const maxHp = def.hp * hpScale;
  const [w, d] = def.size;
  const b = {
    id: NEXT_ID++, kind: 'building', defId, def, team, mesh, x, z, y: terrain,
    yaw: 0, radius: Math.max(w, d) / 2, hp: built ? maxHp : maxHp * 0.1, maxHp,
    dead: false, built, progress: built ? 1 : 0, queue: [], prodTimer: 0,
    attackCd: rand(0, 0.5), scanT: rand(0, 0.3), target: null, working: false,
    builder: null, builderResume: null, geyser: null,
    rally: { x: clamp(x + (team === 'player' ? 4 : -4), -52, 52), z: clamp(z + (team === 'player' ? 0 : 4), -52, 52), node: null, nodeType: null },
    size: [w, d], animT: rand(0, 10), hitFlash: 0, isNew: false,
  };
  if (opts.rally) b.rally = { ...b.rally, ...opts.rally };
  if (opts.geyser) { b.geyser = opts.geyser; opts.geyser.occupied = b; }
  grid.setDynamicRect(x, z, w, d, true);
  addDecor(b);
  buildings.push(b);
  return b;
}

function makeNode(kind, x, z, opts = {}) {
  const rich = !!opts.rich;
  const terrain = terrainHeight(x, z);
  const mesh = kind === 'mineral' ? createMineralNode(rich) : createGeyserNode();
  mesh.position.set(x, terrain, z);
  scene.add(mesh);
  const amount = opts.amount ?? (kind === 'mineral' ? (rich ? 1400 : 900) : 1800);
  const n = {
    id: NEXT_ID++, kind: 'node', nodeKind: kind, defId: kind, team: 'neutral', rich, mesh, x, z, y: terrain,
    amount, maxAmount: amount, radius: kind === 'mineral' ? 1.5 : 1.45,
    occupied: null, dead: false, depleted: false, animT: rand(0, 10), ring: null, barGroup: null,
    def: kind === 'mineral' ? {
      id: 'mineral', name: rich ? 'Rich Mineral Field' : 'Mineral Field', role: 'Resource', icon: 'mineral',
      desc: 'Blue crystal formation. Select SCVs and right-click to harvest 8 minerals per trip.',
    } : {
      id: 'geyser', name: 'Vespene Geyser', role: 'Resource', icon: 'gas',
      desc: 'Natural gas vent. Build a Refinery on top, then right-click it with an SCV to harvest Vespene.',
    },
  };
  grid.blockCircle(x, z, kind === 'mineral' ? 1.15 : 1.3);
  const ringMat = new THREE.MeshBasicMaterial({ color: TEAM_RING.neutral, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
  n.ring = new THREE.Mesh(RING_GEO, ringMat);
  n.ring.visible = false; n.ring.renderOrder = 2; scene.add(n.ring);
  nodes.push(n);
  return n;
}

// ------------------------------------------------------------------ selection & lookup helpers
function entityName(e) {
  if (!e) return '';
  return e.def ? e.def.name : '';
}
function aliveEntities() {
  return [...units, ...buildings];
}
function getEntity(id) {
  return units.find((u) => u.id === id && !u.dead) || buildings.find((b) => b.id === id && !b.dead) || null;
}
function isEnemyTeam(a, b) { return a.team !== b.team && (a.team === 'player' || a.team === 'enemy') && (b.team === 'player' || b.team === 'enemy'); }
function playerSCVs() { return units.filter((u) => u.team === 'player' && u.defId === 'scv' && !u.dead); }
function playerUnits() { return units.filter((u) => u.team === 'player' && !u.dead); }
function playerBuildings() { return buildings.filter((b) => b.team === 'player' && !b.dead); }
function enemyBuildings() { return buildings.filter((b) => b.team === 'enemy' && !b.dead); }
function enemyUnits() { return units.filter((u) => u.team === 'enemy' && !u.dead); }
function completedCC(x, z) {
  let best = null, bd = Infinity;
  for (const b of buildings) {
    if (b.team !== 'player' || b.defId !== 'commandcenter' || !b.built || b.dead) continue;
    const d = dist2(x, z, b.x, b.z);
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}
function hasCompletedBuilding(team, defId) {
  return buildings.some((b) => b.team === team && b.defId === defId && b.built && !b.dead);
}
function nearestNode(kind, x, z, opts = {}) {
  const excl = opts.exclude || null;
  let best = null, bd = opts.maxDist ? opts.maxDist * opts.maxDist : Infinity;
  for (const n of nodes) {
    if (n.dead || n.nodeKind !== kind || n === excl) continue;
    if (n.amount <= 0) continue;
    if (kind === 'geyser' && opts.freeOnly && n.occupied) continue;
    const d = dist2(x, z, n.x, n.z);
    if (d < bd) { bd = d; best = n; }
  }
  return best;
}
function nearestRallyPoint(b, dx, dz, r) {
  // find a reasonable open point around building in direction (dx,dz)
  const baseA = Math.atan2(dz - b.z, dx - b.x);
  for (let ring = 0; ring < 4; ring++) {
    const rr = r + ring * 1.2;
    for (let k = 0; k < 10; k++) {
      const a = baseA + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.42 * (k ? 1 : 0);
      const x = clamp(b.x + Math.cos(a) * rr, -53, 53), z = clamp(b.z + Math.sin(a) * rr, -53, 53);
      if (!grid.isBlockedAt(x, z) && grid.rectFree(x, z, 0.4, 0.4)) return { x, z };
    }
  }
  const open = grid.nearestOpen(b.x + Math.cos(baseA) * r, b.z + Math.sin(baseA) * r, 14);
  return open ? { x: open.x, z: open.z } : { x: clamp(b.x, -52, 52), z: clamp(b.z, -52, 52) };
}
function unitSpawnPoint(b, preferX, preferZ) {
  const r = Math.max(b.size[0], b.size[1]) * 0.5 + 1.5;
  return nearestRallyPoint(b, preferX ?? (b.team === 'player' ? 0 : MAP.playerBase.x), preferZ ?? (b.team === 'player' ? 100 : MAP.playerBase.z), r);
}

// ------------------------------------------------------------------ world reset / scenario setup
function clearSimulation() {
  exitMode(true);
  if (ghostGroup) removeGhost();
  selection = [];
  hoverEntity = null;
  groups.clear();
  drag = null;
  DOM['selection-box'].classList.add('hidden');
  for (const u of units) { if (u.mesh) scene.remove(u.mesh); disposeDecor(u); }
  for (const b of buildings) { if (b.mesh) scene.remove(b.mesh); disposeDecor(b); }
  for (const n of nodes) { if (n.mesh) scene.remove(n.mesh); if (n.ring) { scene.remove(n.ring); n.ring.material.dispose(); } }
  for (const p of projectiles) if (p.mesh) scene.remove(p.mesh);
  units = []; buildings = []; nodes = []; projectiles = [];
  grid = new Grid();
  if (environment && environment.blockedList) {
    for (const obstacle of environment.blockedList) grid.blockCircle(obstacle.x, obstacle.z, obstacle.r);
  }
  effects.clear();
  for (const g of groups.values()) g.length = 0;
}

function resetGameState(diffKey) {
  GAME.difficultyKey = diffKey;
  GAME.diff = DIFFICULTIES[diffKey] || DIFFICULTIES.veteran;
  GAME.ended = false;
  GAME.time = 0;
  GAME.waveIndex = 0;
  GAME.waveTimer = GAME.diff.firstWave;
  GAME.waveInterval = GAME.diff.waveInterval;
  GAME.spawnTimer = Math.min(14, GAME.diff.spawnEvery * 0.6);
  GAME.spawnTick = 0;
  GAME.minerals = GAME.diff.startM;
  GAME.gas = GAME.diff.startG;
  GAME.peakSupply = 0;
  GAME.supplyWarned = false;
  GAME.stats = { minerals: 0, gas: 0, trained: 0, lost: 0, kills: 0, structures: 0, waveKills: 0 };
  GAME.flags = {};
  GAME.advisor = '';
  GAME.advisorFlash = 0;
  GAME.underAttackUntil = 0;
  GAME.lastAttackAt = -99;
  GAME.lastAlarmAt = -99;
  GAME.lastResTick = 0;
  GAME.endResult = null;
  GAME.endTimer = 0;
  GAME.bannerTimer = 0;
  GAME.helpWasPlaying = false;
  GAME.selectingBuilderId = -1;
  keysDown.clear();
  shiftDown = false;
  DOM['alerts'].innerHTML = '';
}

function setupScenario() {
  NEXT_ID = 1;
  // resource fields
  for (const f of MINERAL_FIELDS) makeNode('mineral', f.pos[0], f.pos[1], { rich: f.rich });
  for (const g of GEYSERS) makeNode('geyser', g.pos[0], g.pos[1], { amount: g.amount });

  // player base
  const cc = makeBuilding('commandcenter', 'player', MAP.playerBase.x, MAP.playerBase.z, {
    built: true, rally: { x: MAP.playerBase.x + 4.5, z: MAP.playerBase.z - 3 },
  });
  const baseX = MAP.playerBase.x, baseZ = MAP.playerBase.z;
  const scvOffsets = [[4.8, 2.6], [5.4, 0.2], [3.2, -4.8], [0.6, -5.2], [-3.8, 4.2]];
  for (let i = 0; i < STARTING_SCVS; i++) {
    const p = nearestRallyPoint(cc, baseX + scvOffsets[i][0], baseZ + scvOffsets[i][1], 4.9);
    const u = makeUnit('scv', 'player', p.x, p.z);
    if (i < 4) {
      const n = nearestNode('mineral', p.x, p.z, { maxDist: 46 });
      if (n) orderHarvest(u, n, true);
    }
  }
  for (let i = 0; i < STARTING_MARINES; i++) {
    const a = -0.7 + i * 0.45;
    const p = nearestRallyPoint(cc, baseX + Math.cos(a) * 6.0, baseZ + Math.sin(a) * 6.0, 6.2);
    makeUnit('marine', 'player', p.x, p.z, { yaw: -0.6 });
  }

  // enemy base & structures
  const enemyB = {};
  for (const spec of ENEMY_LAYOUT) {
    const b = makeBuilding(spec.id, 'enemy', spec.x, spec.z, { built: true });
    enemyB[spec.id] = enemyB[spec.id] || [];
    enemyB[spec.id].push(b);
  }
  const hive = enemyB.hive[0];
  // initial swarm defenders
  const guardSpots = [
    ['zergling', 32.5, -26.5], ['zergling', 30.2, -28.5], ['zergling', 31.5, -33], ['zergling', 37.5, -33],
    ['hydralisk', 36.5, -35.5], ['hydralisk', 35, -32.5],
  ];
  for (const [id, gx, gz] of guardSpots) {
    const u = makeUnit(id, 'enemy', gx, gz, { homeX: hive.x - 4, homeZ: hive.z + 4, order: 'guard' });
    u.home = { x: hive.x - 5, z: hive.z + 6 };
  }
  GAME.enemyHiveId = hive.id;
}

function startNewGame(diffKey) {
  sound.init();
  clearSimulation();
  resetGameState(diffKey);
  setupScenario();
  GAME.state = 'playing';
  CAM.x = CAM.tx = MAP.playerBase.x - 0.5; CAM.z = CAM.tz = MAP.playerBase.z - 2;
  CAM.yaw = CAM.tyaw = 0.0; CAM.dist = CAM.tdist = 57;
  DOM['start-screen'].classList.add('hidden');
  DOM['end-screen'].classList.add('hidden');
  DOM['pause-screen'].classList.add('hidden');
  DOM['help-screen'].classList.add('hidden');
  DOM['hud'].classList.remove('hidden');
  DOM['selection-box'].classList.add('hidden');
  DOM['wave-banner'].classList.remove('show');
  DOM['under-attack'].classList.remove('show');
  DOM['target-hint'].classList.add('hidden');
  DOM['app'].classList.remove('targeting', 'placing');
  DOM['val-difficulty'].textContent = GAME.diff.name.toUpperCase() + ' · ' + GAME.diff.tag.toUpperCase();
  DOM['minimap-meta'].textContent = 'SECTOR K-7';
  setAdvisor('Select your SCVs, then right-click the blue mineral crystals to begin harvesting.', 'worker');
  toast('Operation Iron Veil launched. Establish your base and destroy the Swarm.', 'info', 'target');
  selectionDirty = true; commandsDirty = true; hudDirty = true;
  updateAllUI(true);
  sound.play('ui');
}

function setupTitleScene() {
  clearSimulation();
  resetGameState('veteran');
  setupScenario();
  GAME.state = 'title';
  CAM.x = CAM.tx = MAP.playerBase.x - 4.5; CAM.z = CAM.tz = MAP.playerBase.z + 0.5;
  CAM.yaw = CAM.tyaw = -0.35; CAM.dist = CAM.tdist = 64;
  DOM['hud'].classList.add('hidden');
  DOM['start-screen'].classList.remove('hidden');
  DOM['end-screen'].classList.add('hidden');
}

// ------------------------------------------------------------------ sound helpers
function sfx(name, throttle = 0, volume = 1) {
  sound.play(name, throttle, volume);
}

// ------------------------------------------------------------------ UI: notifications, advisor, resources
let lastToast = { text: '', t: 0 };
function toast(text, type = 'info', ic = 'alert') {
  const now = performance.now();
  if (lastToast.text === text && now - lastToast.t < 1400) return;
  lastToast = { text, t: now };
  const box = DOM['alerts'];
  const d = document.createElement('div');
  d.className = 'toast ' + type;
  d.innerHTML = icon(ic) + '<span>' + text + '</span>';
  box.appendChild(d);
  while (box.children.length > 5) box.removeChild(box.firstChild);
  setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 3900);
}

function setAdvisor(text, ic = 'target', flash = true) {
  if (!text || GAME.advisor === text) return;
  GAME.advisor = text;
  DOM['advisor-text'].textContent = text;
  DOM['advisor-icon'].innerHTML = icon(ic);
  if (flash) {
    const a = DOM['advisor'];
    a.classList.remove('flash');
    void a.offsetWidth;
    a.classList.add('flash');
  }
}

function setHint(text) {
  const h = DOM['target-hint'];
  if (text) { h.textContent = text; h.classList.remove('hidden'); }
  else { h.classList.add('hidden'); }
}

function flashRes(id) {
  const e = DOM[id];
  if (!e) return;
  e.classList.remove('flash');
  void e.offsetWidth;
  e.classList.add('flash');
}

function getSupply() {
  let used = 0, cap = 0;
  for (const u of units) {
    if (u.dead || u.team !== 'player') continue;
    used += u.def.supply || 0;
  }
  for (const b of buildings) {
    if (b.dead || b.team !== 'player') continue;
    if (b.built) cap += b.def.supply || 0;
    for (const q of b.queue) used += UNIT_DEFS[q]?.supply || 0;
  }
  cap = Math.min(SUPPLY_CAP_MAX, cap);
  return { used, cap };
}

function canAfford(cost) {
  return GAME.minerals >= (cost.m || 0) && GAME.gas >= (cost.g || 0);
}
function payCost(cost) {
  GAME.minerals -= cost.m || 0;
  GAME.gas -= cost.g || 0;
  flashRes('res-minerals');
  if (cost.g) flashRes('res-gas');
  hudDirty = true; commandsDirty = true;
}
function refundCost(cost) {
  GAME.minerals += cost.m || 0;
  GAME.gas += cost.g || 0;
  flashRes('res-minerals');
  if (cost.g) flashRes('res-gas');
  hudDirty = true; commandsDirty = true;
}
function costText(cost) {
  if (!cost) return '';
  if (cost.g) return `${cost.m}+${cost.g}`;
  return `${cost.m}`;
}
function costLabel(cost) {
  if (!cost) return '';
  return `${cost.m || 0} minerals${cost.g ? ' + ' + cost.g + ' gas' : ''}`;
}

function aliveEnemyBuildingCount() {
  let n = 0;
  for (const b of buildings) if (b.team === 'enemy' && !b.dead) n++;
  return n;
}
function alivePlayerBuildingCount() {
  let n = 0;
  for (const b of buildings) if (b.team === 'player' && !b.dead) n++;
  return n;
}

function buildEnemyPips() {
  const wrap = DOM['enemy-pips'];
  wrap.innerHTML = '';
  ENEMY_LAYOUT.forEach((spec, idx) => {
    const d = BUILDING_DEFS[spec.id];
    const s = document.createElement('span');
    s.className = 'enemy-pip';
    s.dataset.pip = idx;
    s.title = d.name;
    s.innerHTML = icon(d.icon);
    wrap.appendChild(s);
  });
}

function updateHud() {
  DOM['val-minerals'].textContent = Math.floor(GAME.minerals);
  DOM['val-gas'].textContent = Math.floor(GAME.gas);
  const sup = getSupply();
  DOM['val-supply'].textContent = `${sup.used}/${sup.cap}`;
  DOM['res-supply'].classList.toggle('warn', sup.used >= sup.cap);
  if (sup.used > GAME.peakSupply) GAME.peakSupply = sup.used;
  DOM['val-timer'].textContent = formatTime(GAME.time);
  DOM['val-wave'].textContent = GAME.flags.hiveDown ? 'OFFLINE' : formatTime(Math.max(0, GAME.waveTimer));
  const waveBlock = DOM['val-wave'].parentElement;
  waveBlock.classList.toggle('imminent', !GAME.flags.hiveDown && GAME.waveTimer > 0 && GAME.waveTimer <= 12 && GAME.state === 'playing');

  const alive = ENEMY_LAYOUT.map((spec) => buildings.find((b) => b.team === 'enemy' && b.defId === spec.id && !b.dead && Math.hypot(b.x - spec.x, b.z - spec.z) < 1.5));
  DOM['val-enemy-bld'].textContent = alive.filter(Boolean).length;
  const pips = DOM['enemy-pips'].children;
  for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('dead', !alive[i]);

  // supply-blocked advisory once per flag
  if (GAME.state === 'playing' && sup.used >= sup.cap && !GAME.supplyWarned) {
    GAME.supplyWarned = true;
    setAdvisor('Supply blocked. Select an SCV and build a Supply Depot (X) to raise your cap.', 'worker');
  } else if (sup.used < sup.cap) {
    GAME.supplyWarned = false;
  }
}

function hpFillClass(e) {
  const r = e.hp / e.maxHp;
  if (e.team === 'enemy') return 'enemy';
  return r > 0.55 ? '' : r > 0.28 ? 'mid' : 'low';
}

// ------------------------------------------------------------------ UI: selection panel
function unitStatsHtml(e) {
  if (e.kind === 'unit') {
    const w = e.def.weapon;
    const bits = [];
    if (e.defId === 'scv') {
      bits.push(['DMG', w.damage], ['SPD', e.def.speed.toFixed(1)], ['CARGO', e.cargo ? `${Math.floor(e.cargo)}` : `${SCV_CARRY_MINERALS}`]);
    } else {
      bits.push(['DMG', w.damage], ['RNG', w.range >= 2 ? w.range.toFixed(0) : 'MELEE'], ['SPD', e.def.speed.toFixed(1)], ['SUPPLY', e.def.supply]);
    }
    return bits.map(([k, v]) => `<span class="stat"><span>${k}</span><b>${v}</b></span>`).join('');
  }
  const bits = [];
  if (e.def.supply) bits.push(['SUPPLY', '+' + e.def.supply]);
  if (e.def.weapon) { bits.push(['DMG', e.def.weapon.damage], ['RNG', e.def.weapon.range.toFixed(0)]); }
  if (e.def.trains && e.def.trains.length) bits.push(['TRAINS', e.def.trains.length]);
  bits.push(['SIZE', `${e.def.size[0]}×${e.def.size[1]}`]);
  return bits.slice(0, 4).map(([k, v]) => `<span class="stat"><span>${k}</span><b>${v}</b></span>`).join('');
}

function productionHtml(b) {
  if (!b.built) {
    const builder = b.builder && !b.builder.dead && b.builder.order && b.builder.order.type === 'build' && b.builder.order.building === b;
    return `<div class="sel-prod" data-prod="build">
      <div class="prod-row"><span data-prod-label>Under construction${builder ? ' · SCV working' : ' · awaiting SCV'}</span><b data-prod-time>${Math.floor(b.progress * 100)}%</b></div>
      <div class="prod-bar"><i data-prod-fill style="width:${Math.floor(b.progress * 100)}%"></i></div>
    </div>`;
  }
  if (b.def.trains && b.def.trains.length) {
    if (b.queue.length) {
      const cur = UNIT_DEFS[b.queue[0]];
      const chips = b.queue.map((q, i) => `<span class="prod-chip">${icon(UNIT_DEFS[q].icon)}${i === 0 ? '' : '·'} ${UNIT_DEFS[q].name}</span>`).join('');
      return `<div class="sel-prod" data-prod="train">
        <div class="prod-row"><span data-prod-label>Training ${cur.name}</span><b data-prod-time>${Math.max(0, cur.buildTime - b.prodTimer).toFixed(1)}s</b></div>
        <div class="prod-bar"><i data-prod-fill style="width:${Math.min(100, (b.prodTimer / cur.buildTime) * 100)}%"></i></div>
        <div class="prod-queue" data-prod-queue>${chips}</div>
      </div>`;
    }
    return `<div class="sel-prod" data-prod="idle">
      <div class="prod-row"><span data-prod-label>Production idle</span><b data-prod-time>READY</b></div>
      <div class="prod-bar"><i data-prod-fill style="width:0%"></i></div>
    </div>`;
  }
  return '';
}

function extraHtml(e) {
  if (e.kind === 'unit') {
    if (e.cargo > 0) return `<div class="sel-extra" data-extra>${icon(e.cargoType === 'gas' ? 'gas' : 'mineral')} Carrying ${Math.floor(e.cargo)} ${e.cargoType === 'gas' ? 'Vespene gas' : 'minerals'}</div>`;
    if (e.team === 'player' && e.defId === 'scv') {
      const o = e.order;
      let txt = '';
      if (o.type === 'harvest') txt = o.node && o.node.kind === 'building' ? 'Harvesting Vespene gas' : 'Harvesting minerals';
      else if (o.type === 'build') txt = 'Constructing ' + entityName(o.building);
      else if (o.type === 'move') txt = 'Moving';
      else if (o.type === 'attack' || o.type === 'attackmove') txt = 'Engaging hostiles';
      if (txt) return `<div class="sel-extra" data-extra>${icon('worker')} ${txt}</div>`;
    }
    return '';
  }
  if (!e.built && e.team === 'player') {
    const builder = e.builder && !e.builder.dead && e.builder.order && e.builder.order.type === 'build' && e.builder.order.building === e;
    return `<div class="sel-extra" data-extra>${icon('worker')} ${builder ? 'SCV on site — construction underway' : 'Right-click with an SCV to resume work'}</div>`;
  }
  if (e.defId === 'refinery') {
    const geyser = e.geyser;
    if (geyser && geyser.amount > 0) return `<div class="sel-extra" data-extra>${icon('gas')} Geyser reserve: ${Math.ceil(geyser.amount)} gas</div>`;
    return `<div class="sel-extra" data-extra>${icon('gas')} Geyser depleted</div>`;
  }
  if (e.team === 'player' && e.def.trains && e.built) {
    const r = e.rally;
    const rt = r.node ? `Rally: ${r.node.kind === 'node' ? (r.nodeKind === 'mineral' ? 'mineral field' : 'geyser') : entityName(r.node)}` : 'Rally point set';
    return `<div class="sel-extra" data-extra>${icon('rally')} ${rt}</div>`;
  }
  return '';
}

function renderSelection() {
  const box = DOM['selection-content'];
  const sel = selection.filter((e) => e && !e.dead);
  if (sel.length !== selection.length) selection = sel;
  if (!sel.length) {
    DOM['sel-head'].textContent = 'SELECTION';
    DOM['sel-meta'].textContent = '';
    box.innerHTML = `<div class="sel-empty"><span class="sel-empty-icon">${icon('target')}</span><div><b>NO UNIT SELECTED</b><p>Left-click a unit or drag a box to select. Right-click to move, attack or harvest.</p></div></div>`;
    return;
  }
  DOM['sel-head'].textContent = sel.length > 1 ? 'FORMATION' : (sel[0].kind === 'node' ? 'RESOURCE' : 'SELECTION');
  if (sel.length > 1) {
    const own = sel.filter((e) => e.team === 'player');
    DOM['sel-meta'].textContent = `${own.length} TERRAN UNITS`;
    const counts = new Map();
    let hpSum = 0, hpMax = 0;
    for (const e of sel) {
      if (!counts.has(e.defId)) counts.set(e.defId, { defId: e.defId, def: e.def, n: 0, hp: 0, max: 0 });
      const c = counts.get(e.defId);
      c.n++; c.hp += e.hp; c.max += e.maxHp; hpSum += e.hp; hpMax += e.maxHp;
    }
    const tiles = [...counts.values()].map((c) => `<div class="multi-tile" data-mt="${c.defId}">
      <span class="mt-count">${c.n}</span>${icon(c.def.icon)}
      <span class="mt-name">${c.def.name}</span>
      <span class="mt-hp"><i style="width:${Math.max(0, Math.min(100, (c.hp / c.max) * 100))}%"></i></span>
    </div>`).join('');
    box.innerHTML = `<div class="sel-multi"><div class="multi-summary"><span><b>${sel.length}</b> units selected</span><span>HP ${Math.round((hpSum / Math.max(1, hpMax)) * 100)}% · TAB idle SCV</span></div><div class="multi-grid">${tiles}</div></div>`;
    return;
  }
  const e = sel[0];
  const isNode = e.kind === 'node';
  const team = e.team || 'neutral';
  const teamClass = team === 'player' ? '' : team === 'enemy' ? 'enemy' : 'neutral';
  const teamTag = team === 'player' ? 'TERRAN' : team === 'enemy' ? 'SWARM' : 'NEUTRAL';
  const idTag = isNode ? (e.nodeKind === 'mineral' ? (e.rich ? 'RICH' : 'POOR') : 'GAS') : (team === 'player' ? 'T-' + String(e.id).padStart(2, '0') : team === 'enemy' ? 'S-' + String(e.id).padStart(2, '0') : 'N-' + String(e.id).padStart(2, '0'));
  let hpRow = '';
  let stats = '';
  let desc = e.def.desc || '';
  let prod = '';
  let extra = '';
  if (isNode) {
    DOM['sel-meta'].textContent = 'FIELD RESOURCE';
    const pct = Math.max(0, Math.min(100, (e.amount / e.maxAmount) * 100));
    const cls = pct > 55 ? '' : pct > 25 ? 'mid' : 'low';
    hpRow = `<div class="sel-hp-row"><div class="hp-bar"><div class="hp-fill ${cls}" data-node-fill style="width:${pct}%"></div></div><span class="hp-num" data-node-num>${Math.ceil(e.amount)} / ${e.maxAmount}</span></div>`;
    stats = e.nodeKind === 'mineral'
      ? `<span class="stat"><span>YIELD</span><b>8</b></span><span class="stat"><span>PER TRIP</span><b>MINERALS</b></span>`
      : `<span class="stat"><span>YIELD</span><b>10</b></span><span class="stat"><span>PER TRIP</span><b>VESPENE</b></span>`;
    if (e.nodeKind === 'geyser') {
      extra = `<div class="sel-extra" data-extra>${icon('gas')} ${e.occupied ? (e.occupied.built ? 'Refinery online' : 'Refinery under construction') : 'No Refinery on this geyser'}</div>`;
    }
  } else if (e.kind === 'unit') {
    DOM['sel-meta'].textContent = team === 'player' ? 'TERRAN UNIT' : 'SWARM UNIT';
    hpRow = `<div class="sel-hp-row"><div class="hp-bar"><div class="hp-fill ${hpFillClass(e)}" data-hp-fill style="width:${Math.max(0, (e.hp / e.maxHp) * 100)}%"></div></div><span class="hp-num" data-hp-num>${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}</span></div>`;
    stats = unitStatsHtml(e);
    extra = extraHtml(e);
  } else {
    DOM['sel-meta'].textContent = team === 'player' ? 'TERRAN STRUCTURE' : 'SWARM STRUCTURE';
    hpRow = `<div class="sel-hp-row"><div class="hp-bar"><div class="hp-fill ${hpFillClass(e)}" data-hp-fill style="width:${Math.max(0, (e.hp / e.maxHp) * 100)}%"></div></div><span class="hp-num" data-hp-num>${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}</span></div>`;
    stats = unitStatsHtml(e);
    prod = productionHtml(e);
    extra = extraHtml(e);
  }
  box.innerHTML = `<div class="sel-single">
    <div class="sel-portrait ${teamClass}">
      <span class="portrait-id">${idTag}</span>
      <span class="big-ic">${icon(e.def.icon)}</span>
      <span class="portrait-tag">${teamTag}</span>
    </div>
    <div class="sel-info">
      <div class="sel-name-row"><span class="sel-name">${e.def.name}</span><span class="sel-role">${e.def.role || ''}</span></div>
      ${hpRow}
      <div class="sel-stats">${stats}</div>
      <p class="sel-desc">${desc}</p>
      ${prod}
      ${extra}
    </div>
  </div>`;
}

function updateSelectionLive() {
  const sel = selection.filter((e) => e && !e.dead);
  if (sel.length !== selection.length) {
    selection = sel;
    selectionDirty = true; commandsDirty = true;
    return;
  }
  if (!sel.length) return;
  if (sel.length > 1) {
    const box = DOM['selection-content'];
    for (const e of sel) {
      const tile = box.querySelector(`.multi-tile[data-mt="${e.defId}"] i`);
      if (!tile) continue;
      // average across type is close enough for a quick readout
      const same = sel.filter((s) => s.defId === e.defId);
      const avg = same.reduce((a, s) => a + s.hp / s.maxHp, 0) / same.length;
      tile.style.width = Math.max(0, Math.min(100, avg * 100)) + '%';
    }
    return;
  }
  const e = sel[0];
  const box = DOM['selection-content'];
  if (e.kind === 'node') {
    const pct = Math.max(0, Math.min(100, (e.amount / e.maxAmount) * 100));
    const f = box.querySelector('[data-node-fill]');
    const n = box.querySelector('[data-node-num]');
    if (f) { f.style.width = pct + '%'; f.className = 'hp-fill ' + (pct > 55 ? '' : pct > 25 ? 'mid' : 'low'); }
    if (n) n.textContent = `${Math.ceil(e.amount)} / ${e.maxAmount}`;
    return;
  }
  const f = box.querySelector('[data-hp-fill]');
  const n = box.querySelector('[data-hp-num]');
  if (f) { f.style.width = Math.max(0, Math.min(100, (e.hp / e.maxHp) * 100)) + '%'; f.className = 'hp-fill ' + hpFillClass(e); }
  if (n) n.textContent = `${Math.ceil(Math.max(0, e.hp))} / ${Math.ceil(e.maxHp)}`;
  // production live values
  const prod = box.querySelector('[data-prod]');
  if (prod) {
    const label = prod.querySelector('[data-prod-label]');
    const time = prod.querySelector('[data-prod-time]');
    const fill = prod.querySelector('[data-prod-fill]');
    const queue = prod.querySelector('[data-prod-queue]');
    if (!e.built) {
      if (label) label.textContent = 'Under construction' + (e.builder && !e.builder.dead && e.builder.order && e.builder.order.type === 'build' && e.builder.order.building === e ? ' · SCV working' : ' · awaiting SCV');
      if (time) time.textContent = Math.floor(e.progress * 100) + '%';
      if (fill) fill.style.width = (e.progress * 100) + '%';
    } else if (e.queue.length) {
      const cur = UNIT_DEFS[e.queue[0]];
      if (label) label.textContent = 'Training ' + cur.name;
      if (time) time.textContent = Math.max(0, cur.buildTime - e.prodTimer).toFixed(1) + 's';
      if (fill) fill.style.width = Math.min(100, (e.prodTimer / cur.buildTime) * 100) + '%';
      if (queue) {
        const html = e.queue.map((q, i) => `<span class="prod-chip">${icon(UNIT_DEFS[q].icon)}${i === 0 ? '' : '·'} ${UNIT_DEFS[q].name}</span>`).join('');
        if (queue.dataset.sig !== e.queue.join(',')) { queue.innerHTML = html; queue.dataset.sig = e.queue.join(','); }
      }
    } else {
      if (label) label.textContent = e.def.trains && e.def.trains.length ? 'Production idle' : 'Structure online';
      if (time) time.textContent = e.def.trains && e.def.trains.length ? 'READY' : '';
      if (fill) fill.style.width = '0%';
    }
  }
  const extra = box.querySelector('[data-extra]');
  if (extra) {
    const html = extraHtml(e);
    if (html) { const tmp = document.createElement('div'); tmp.innerHTML = html; const fresh = tmp.firstElementChild; if (fresh && extra.innerHTML !== fresh.innerHTML) extra.innerHTML = fresh.innerHTML; }
  }
}

// ------------------------------------------------------------------ UI: command card
let currentCommands = [];
let currentCmdTip = '';

function canTrain(b, unitId) {
  const def = UNIT_DEFS[unitId];
  if (!b.built) return { ok: false, reason: 'Structure is still under construction' };
  if (b.queue.length >= 5) return { ok: false, reason: 'Training queue is full' };
  if (!canAfford(def.cost)) return { ok: false, reason: 'Not enough resources (' + costLabel(def.cost) + ' needed)' };
  const sup = getSupply();
  let queuedSupply = 0;
  for (const q of b.queue) queuedSupply += (UNIT_DEFS[q] && UNIT_DEFS[q].supply) || 0;
  if (sup.used + queuedSupply + (def.supply || 0) > sup.cap) return { ok: false, reason: 'Supply blocked — build a Supply Depot' };
  return { ok: true };
}

function freeGeyser() {
  return nodes.find((n) => n.nodeKind === 'geyser' && !n.dead && !n.occupied && n.amount > 0) || null;
}

function canBuildDef(defId) {
  const def = BUILDING_DEFS[defId];
  if (def.requires && !hasCompletedBuilding('player', def.requires)) {
    return { ok: false, reason: 'Requires a completed ' + BUILDING_DEFS[def.requires].name };
  }
  if (!canAfford(def.cost)) return { ok: false, reason: 'Not enough resources (' + costLabel(def.cost) + ' needed)' };
  if (def.onGeyser && !freeGeyser()) return { ok: false, reason: 'No free Vespene geyser available' };
  return { ok: true };
}

function buildCommandTip(defId) {
  const d = BUILDING_DEFS[defId];
  let t = `Build ${d.name} (${d.buildKey}) — ${costLabel(d.cost)} · ${d.buildTime}s. ${d.desc}`;
  if (d.requires) t += ` Requires ${BUILDING_DEFS[d.requires].name}.`;
  return t;
}
function trainCommandTip(b, unitId) {
  const d = UNIT_DEFS[unitId];
  return `Train ${d.name} (${TRAIN_KEYS[unitId] || '?'}) — ${costLabel(d.cost)} · ${d.buildTime}s · ${d.supply || 0} supply. ${d.desc}`;
}

function getCommands() {
  const sel = selection.filter((e) => e && !e.dead);
  const cmds = [];
  if (!sel.length) return { cmds, meta: 'STANDBY' };
  const ownUnits = sel.filter((e) => e.kind === 'unit' && e.team === 'player');
  const ownBld = sel.filter((e) => e.kind === 'building' && e.team === 'player');
  if (ownUnits.length) {
    const allSCV = ownUnits.every((u) => u.defId === 'scv');
    if (allSCV) {
      for (const defId of BUILD_ORDER) {
        const d = BUILDING_DEFS[defId];
        const chk = canBuildDef(defId);
        cmds.push({
          action: 'build', arg: defId, label: defId === 'commandcenter' ? 'Command Ctr' : d.name.replace('Missile ', ''),
          icon: d.icon, key: d.buildKey, cls: 'build', cost: costText(d.cost),
          enabled: chk.ok, reason: chk.reason, tip: buildCommandTip(defId),
          active: !!(mode && mode.type === 'place' && mode.defId === defId),
        });
      }
    }
    cmds.push({
      action: 'attack', arg: '', label: 'Attack', icon: 'attack', key: 'A', cls: 'attack',
      enabled: true, reason: '', tip: 'Attack-move (A) — march to a target area and engage any enemies encountered on the way.', active: !!(mode && mode.type === 'target' && mode.cmd === 'attack'),
    });
    cmds.push({
      action: 'smart', arg: '', label: 'Smart', icon: 'smart', key: 'M', cls: 'smart',
      enabled: true, reason: '', tip: 'Smart command (M) — left-click a location, enemy, resource or structure to issue the right contextual order.', active: !!(mode && mode.type === 'target' && mode.cmd === 'smart'),
    });
    cmds.push({
      action: 'stop', arg: '', label: 'Stop', icon: 'stop', key: 'S', cls: '',
      enabled: true, reason: '', tip: 'Stop (S) — cancel current orders and hold position.', active: false,
    });
    return { cmds, meta: allSCV ? `SCV · ${ownUnits.length > 1 ? ownUnits.length + ' SELECTED' : 'READY'}` : 'TERRAN FORCES' };
  }
  if (ownBld.length === 1) {
    const b = ownBld[0];
    if (b.def.trains && b.def.trains.length) {
      for (const unitId of b.def.trains) {
        const d = UNIT_DEFS[unitId];
        const chk = canTrain(b, unitId);
        const count = b.queue.filter((q) => q === unitId).length;
        cmds.push({
          action: 'train', arg: unitId, label: d.name, icon: d.icon, key: TRAIN_KEYS[unitId] || 'Q', cls: 'train',
          cost: costText(d.cost), enabled: chk.ok, reason: chk.reason,
          tip: trainCommandTip(b, unitId), count: count ? '×' + count : '',
        });
      }
      cmds.push({ action: 'rally', arg: '', label: 'Rally', icon: 'rally', key: 'R', cls: '', enabled: true, reason: '', tip: 'Set Rally (R) — choose where newly trained units gather. Right-click a mineral field or Refinery to send new SCVs straight to work.' });
      cmds.push({ action: 'cancel', arg: '', label: 'Cancel', icon: 'cancel', key: 'C', cls: '', enabled: b.queue.length > 0, reason: 'No units queued', tip: 'Cancel last (C) — cancel the last unit in the production queue and refund its cost.', count: b.queue.length ? '' + b.queue.length : '' });
    }
    return { cmds, meta: (b.def.name.toUpperCase() + (b.built ? '' : ' · BUILDING')).slice(0, 26) };
  }
  if (ownUnits.length === 0) return { cmds, meta: sel[0].team === 'enemy' ? 'HOSTILE · NO AUTHORITY' : 'NO AUTHORITY' };
  return { cmds, meta: 'STANDBY' };
}

function renderCommands() {
  const { cmds, meta } = getCommands();
  currentCommands = cmds;
  DOM['cmd-meta'].textContent = meta;
  const grid = DOM['command-grid'];
  let html = '';
  const slots = Math.max(9, Math.ceil(cmds.length / 3) * 3);
  for (let i = 0; i < slots; i++) {
    const c = cmds[i];
    if (!c) { html += '<div class="cmd-slot-empty"></div>'; continue; }
    html += `<button class="cmd-btn ${c.cls || ''}${c.enabled ? '' : ' disabled'}${c.active ? ' active' : ''}" data-action="${c.action}" data-arg="${c.arg || ''}" data-idx="${i}" title="${c.tip.replace(/"/g, '&quot;')}" ${c.enabled ? '' : 'aria-disabled="true"'}>
      ${c.key ? `<span class="key">${c.key}</span>` : ''}
      ${icon(c.icon)}
      <span class="cmd-label">${c.label}</span>
      ${c.cost ? `<span class="cost">${c.cost}</span>` : ''}
      ${c.count ? `<span class="count">${c.count}</span>` : ''}
    </button>`;
  }
  grid.innerHTML = html;
  if (!selection.length) DOM['cmd-tip'].textContent = 'Select a unit or structure to view its commands.';
  else if (!cmds.length) DOM['cmd-tip'].textContent = sel_firstTipFallback();
  else if (!currentCmdTip) DOM['cmd-tip'].textContent = cmds[0].tip;
}
function sel_firstTipFallback() {
  const e = selection[0];
  if (!e) return '';
  if (e.kind === 'node') return 'Right-click this resource with SCVs selected to harvest.';
  if (e.team === 'enemy') return 'Hostile target — select your units and right-click to attack.';
  return 'No commands available for this selection.';
}

function updateCmdTipFor(idx) {
  const c = currentCommands[idx];
  if (!c) return;
  currentCmdTip = c.tip;
  DOM['cmd-tip'].textContent = (c.enabled ? '' : 'UNAVAILABLE — ' + (c.reason || 'Cannot execute') + ' · ') + c.tip;
}

// ------------------------------------------------------------------ UI: end screen & modals
function showEndScreen(victory) {
  const end = DOM['end-screen'];
  const card = end.querySelector('.end-card');
  card.classList.remove('victory', 'defeat');
  card.classList.add(victory ? 'victory' : 'defeat');
  DOM['end-emblem'].innerHTML = icon(victory ? 'trophy' : 'skull');
  DOM['end-kicker'].textContent = victory ? 'AFTER-ACTION REPORT // MISSION ACCOMPLISHED' : 'AFTER-ACTION REPORT // FRONTIER LOST';
  DOM['end-title'].textContent = victory ? 'VICTORY' : 'DEFEAT';
  DOM['end-desc'].textContent = victory
    ? `The Swarm's hold on the Iron Valley is broken. All hostile structures are razed and Sector K-7 is back under Terran control.`
    : `The last Terran structure has fallen. The Swarm overruns the Iron Valley — regroup and redeploy.`;
  const stats = [
    ['Mission Time', formatTime(GAME.time)],
    ['Minerals Harvested', Math.floor(GAME.stats.minerals)],
    ['Vespene Harvested', Math.floor(GAME.stats.gas)],
    ['Units Trained', GAME.stats.trained],
    ['Enemies Slain', GAME.stats.kills],
    ['Units Lost', GAME.stats.lost],
    ['Structures Razed', GAME.stats.structures],
    ['Peak Supply', GAME.peakSupply],
  ];
  DOM['end-stats'].innerHTML = stats.map(([k, v]) => `<div class="end-stat"><b>${v}</b><span>${k.toUpperCase()}</span></div>`).join('');
  DOM['hud'].classList.add('hidden');
  end.classList.remove('hidden');
  DOM['end-screen'].classList.remove('hidden');
}

// ------------------------------------------------------------------ camera
const raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();

function clampCameraTarget() {
  CAM.tx = clamp(CAM.tx, -52, 52);
  CAM.tz = clamp(CAM.tz, -52, 52);
}
function centerCamera(x, z, instant = false) {
  CAM.tx = clamp(x, -52, 52); CAM.tz = clamp(z, -52, 52);
  if (instant) { CAM.x = CAM.tx; CAM.z = CAM.tz; }
}
function cameraForward(yaw) { return { x: -Math.sin(yaw), z: -Math.cos(yaw) }; }
function cameraRight(yaw) { return { x: Math.cos(yaw), z: -Math.sin(yaw) }; }

function updateCamera(dt) {
  if (GAME.state === 'title') {
    CAM.titleTime += dt;
    CAM.tx = MAP.playerBase.x - 3.5 + Math.sin(CAM.titleTime * 0.11) * 1.4;
    CAM.tz = MAP.playerBase.z - 0.5 + Math.cos(CAM.titleTime * 0.09) * 1.1;
    CAM.tyaw = -0.4 + Math.sin(CAM.titleTime * 0.085) * 0.13;
    CAM.tdist = 63 + Math.sin(CAM.titleTime * 0.12) * 2.0;
  } else if (GAME.state === 'playing' || GAME.state === 'paused') {
    const k = keysDown;
    const pan = ((k.has('d') || k.has('arrowright')) ? 1 : 0) - ((k.has('a') || k.has('arrowleft')) ? 1 : 0);
    const fwd = ((k.has('w') || k.has('arrowup')) ? 1 : 0) - ((k.has('s') || k.has('arrowdown')) ? 1 : 0);
    const rot = (k.has('e') ? 1 : 0) - (k.has('q') ? 1 : 0);
    if (GAME.state === 'playing') {
      if (pan || fwd) {
        const speed = 40 * (CAM.dist / 58);
        const f = cameraForward(CAM.tyaw), r = cameraRight(CAM.tyaw);
        CAM.tx += (r.x * pan + f.x * fwd) * speed * dt;
        CAM.tz += (r.z * pan + f.z * fwd) * speed * dt;
        clampCameraTarget();
      }
      if (rot) CAM.tyaw += rot * 1.7 * dt;
    }
  } else if (GAME.state === 'ended') {
    CAM.tyaw += dt * 0.035;
  }
  CAM.tyaw = ((CAM.tyaw + Math.PI) % TAU + TAU) % TAU - Math.PI;
  const s = 1 - Math.exp(-dt * 9);
  CAM.x = lerp(CAM.x, CAM.tx, s);
  CAM.z = lerp(CAM.z, CAM.tz, s);
  CAM.yaw += angleDelta(CAM.yaw, CAM.tyaw) * (1 - Math.exp(-dt * 8));
  CAM.dist = lerp(CAM.dist, CAM.tdist, 1 - Math.exp(-dt * 7));

  const targetY = terrainHeight(CAM.x, CAM.z) + 1.25;
  const horiz = Math.cos(CAM.pitch) * CAM.dist;
  const vert = Math.sin(CAM.pitch) * CAM.dist;
  let px = CAM.x + Math.sin(CAM.yaw) * horiz;
  let py = targetY + vert;
  let pz = CAM.z + Math.cos(CAM.yaw) * horiz;
  if (CAM.shake > 0.001) {
    px += (Math.random() - 0.5) * CAM.shake;
    py += (Math.random() - 0.5) * CAM.shake;
    pz += (Math.random() - 0.5) * CAM.shake;
    CAM.shake = Math.max(0, CAM.shake - dt * 20);
  }
  camera.position.set(px, py, pz);
  camera.lookAt(CAM.x, targetY, CAM.z);
  camera.updateMatrixWorld();
}
function shakeCamera(amount) { CAM.shake = Math.max(CAM.shake, Math.min(1.4, amount)); }

// ------------------------------------------------------------------ ray / screen projection
function viewSize() { return { w: canvas.clientWidth || window.innerWidth, h: canvas.clientHeight || window.innerHeight }; }

function groundAtScreen(sx, sy) {
  const { w, h } = viewSize();
  _ndc.x = (sx / w) * 2 - 1;
  _ndc.y = -(sy / h) * 2 + 1;
  raycaster.setFromCamera(_ndc, camera);
  const ray = raycaster.ray;
  const dir = ray.direction;
  if (dir.y >= -0.0001) return { x: CAM.x, z: CAM.z };
  // skip ahead to near the terrain band
  let prevT = 0;
  const startY = ray.origin.y - 18;
  if (startY > 0) prevT = Math.max(0, startY / -dir.y);
  let prevAbove = true;
  for (let t = prevT; t < 290; t += 0.75) {
    const x = ray.origin.x + dir.x * t, y = ray.origin.y + dir.y * t, z = ray.origin.z + dir.z * t;
    const th = terrainHeight(x, z);
    if (y <= th) {
      let lo = Math.max(0, t - 0.75), hi = t;
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2;
        const mx = ray.origin.x + dir.x * mid, my = ray.origin.y + dir.y * mid, mz = ray.origin.z + dir.z * mid;
        if (my <= terrainHeight(mx, mz)) hi = mid; else lo = mid;
      }
      const ft = (lo + hi) / 2;
      return { x: ray.origin.x + dir.x * ft, z: ray.origin.z + dir.z * ft };
    }
  }
  const planeT = (0.6 - ray.origin.y) / dir.y;
  return { x: ray.origin.x + dir.x * planeT, z: ray.origin.z + dir.z * planeT };
}

function worldToScreen(x, y, z) {
  const { w, h } = viewSize();
  _v1.set(x, y, z).project(camera);
  return { x: (_v1.x * 0.5 + 0.5) * w, y: (-_v1.y * 0.5 + 0.5) * h, z: _v1.z };
}
function pixelsPerUnit(x, y, z) {
  const { h } = viewSize();
  _v1.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
  const depth = Math.max(1, -_v1.z);
  return h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * depth);
}
function entityAimY(e) {
  if (e.kind === 'unit') return terrainHeight(e.x, e.z) + (e.def.height || 2.3) * 0.52;
  if (e.kind === 'building') return terrainHeight(e.x, e.z) + (e.built ? (BUILDING_HEIGHT[e.defId] || 4) * 0.52 : 1.5);
  return terrainHeight(e.x, e.z) + 0.8;
}
function entityTopY(e) {
  if (e.kind === 'unit') return terrainHeight(e.x, e.z) + (e.def.height || 2.3) * 0.62;
  if (e.kind === 'building') return terrainHeight(e.x, e.z) + (e.built ? (BUILDING_HEIGHT[e.defId] || 4) * 0.55 : 1.7);
  return terrainHeight(e.x, e.z) + 0.7;
}

function pickEntityAtScreen(sx, sy) {
  let best = null, bestScore = Infinity;
  const test = (e, centerY, worldR, bias) => {
    if (!e || e.dead) return;
    const p = worldToScreen(e.x, centerY, e.z);
    if (p.z > 1 || p.z < -1) return;
    const dx = p.x - sx, dy = p.y - sy;
    const rpx = Math.max(15, worldR * pixelsPerUnit(e.x, centerY, e.z) * 1.18 + 7);
    const d = Math.hypot(dx, dy);
    if (d > rpx) return;
    const score = (d / rpx) * bias;
    if (score < bestScore) { bestScore = score; best = e; }
  };
  for (const u of units) if (!u.dead) test(u, entityTopY(u), u.radius * 1.05, 0.82);
  for (const b of buildings) if (!b.dead) test(b, entityTopY(b), b.radius * 0.95, 1.0);
  for (const n of nodes) {
    if (n.dead) continue;
    const p = worldToScreen(n.x, terrainHeight(n.x, n.z) + 1.1, n.z);
    const dx = p.x - sx, dy = p.y - sy;
    const rpx = Math.max(20, n.radius * pixelsPerUnit(n.x, terrainHeight(n.x, n.z) + 1, n.z) * 1.45 + 6);
    const d = Math.hypot(dx, dy);
    if (d <= rpx) { const score = (d / rpx) * 1.25; if (score < bestScore) { bestScore = score; best = n; } }
  }
  return best;
}

// ------------------------------------------------------------------ selection
function setSelection(arr, add = false) {
  const fresh = [];
  for (const e of arr) {
    if (!e || e.dead) continue;
    if (!fresh.includes(e)) fresh.push(e);
  }
  if (add) {
    for (const e of fresh) if (!selection.includes(e)) selection.push(e);
  } else {
    selection = fresh;
  }
  selectionDirty = true; commandsDirty = true; currentCmdTip = '';
  hudDirty = true;
}

function clearSelectionUI() {
  selection = [];
  selectionDirty = true; commandsDirty = true; currentCmdTip = '';
  hudDirty = true;
}

function selectSingleEntity(picked, add = false) {
  if (!picked) { if (!add) setSelection([]); return; }
  if (picked.team === 'player' && picked.kind === 'unit') {
    if (add) {
      const base = selection.filter((e) => e.kind === 'unit' && e.team === 'player' && !e.dead);
      const i = base.indexOf(picked);
      if (i >= 0) base.splice(i, 1); else base.push(picked);
      setSelection(base.length ? base : (i >= 0 ? [] : [picked]), false);
    } else {
      setSelection([picked], false);
    }
  } else if (picked.kind === 'node') {
    setSelection([picked], false);
  } else {
    setSelection([picked], false);
  }
  if (selection.length) sfx('select', 40, 0.8);
  if (picked.team === 'player' && picked.kind === 'unit' && picked.defId === 'scv' && !GAME.flags.selectedSCV) {
    GAME.flags.selectedSCV = true;
    setAdvisor('SCV selected. Right-click minerals to harvest, or use the command card (Z–N) to construct structures.', 'worker');
  }
}

function boxSelect(x0, y0, x1, y1, add) {
  const minX = Math.min(x0, x1), maxX = Math.max(x0, x1), minY = Math.min(y0, y1), maxY = Math.max(y0, y1);
  const hits = [];
  for (const u of units) {
    if (u.dead || u.team !== 'player') continue;
    const p = worldToScreen(u.x, terrainHeight(u.x, u.z) + (u.def.height || 2) * 0.45, u.z);
    if (p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY) hits.push(u);
  }
  if (!hits.length) { if (!add) setSelection([]); return; }
  if (add) setSelection([...selection.filter((e) => e.kind === 'unit' && e.team === 'player' && !e.dead), ...hits], false);
  else setSelection(hits, false);
  sfx('select', 40, 0.8);
  if (hits.some((u) => u.defId === 'scv') && !GAME.flags.selectedSCV) {
    GAME.flags.selectedSCV = true;
    setAdvisor('SCVs selected. Right-click blue minerals to harvest, or press X to build a Supply Depot.', 'worker');
  }
}

function selectAllVisibleSameType(unit) {
  const { w, h } = viewSize();
  const hits = [];
  for (const u of units) {
    if (u.dead || u.team !== 'player' || u.defId !== unit.defId) continue;
    const p = worldToScreen(u.x, terrainHeight(u.x, u.z) + (u.def.height || 2) * 0.45, u.z);
    if (p.x >= 0 && p.x <= w && p.y >= 62 && p.y <= h - 160) hits.push(u);
  }
  if (hits.length) { setSelection(hits, false); sfx('select', 40, 0.8); }
}

function selectIdleSCV() {
  const list = units.filter((u) => u.team === 'player' && u.defId === 'scv' && !u.dead && u.order.type === 'idle');
  if (!list.length) { toast('No idle SCVs.', 'info', 'worker'); return; }
  GAME.idleIdx = ((GAME.idleIdx || 0) + 1) % list.length;
  const u = list[GAME.idleIdx];
  setSelection([u], false);
  centerCamera(u.x, u.z);
  sfx('select', 40, 0.8);
  setAdvisor('Idle SCV selected. Give it a job — harvest, construct, or join the defense.', 'worker');
}

// ------------------------------------------------------------------ input: mouse
let dragCam = null;
let minimapDrag = false;

function onCanvasPointerDown(e) {
  if (GAME.state !== 'playing') return;
  pointer.x = e.clientX; pointer.y = e.clientY;
  sound.init();
  if (e.button === 1) {
    e.preventDefault();
    dragCam = { sx: e.clientX, sy: e.clientY, tx: CAM.tx, tz: CAM.tz };
    return;
  }
  if (e.button === 2) {
    e.preventDefault();
    if (mode) { exitMode(); return; }
    handleRightClick(e.clientX, e.clientY, e.shiftKey);
    return;
  }
  if (e.button !== 0) return;
  if (mode) {
    executeModeAt(e.clientX, e.clientY);
    return;
  }
  drag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY, active: false, shift: e.shiftKey, button: 0 };
}

function updateSelectionBox() {
  const box = DOM['selection-box'];
  if (!drag || !drag.active) { box.classList.add('hidden'); return; }
  const x = Math.min(drag.x0, drag.x1), y = Math.min(drag.y0, drag.y1);
  const w = Math.abs(drag.x1 - drag.x0), h = Math.abs(drag.y1 - drag.y0);
  box.style.left = x + 'px'; box.style.top = y + 'px'; box.style.width = w + 'px'; box.style.height = h + 'px';
  box.classList.remove('hidden');
}

function onWindowPointerMove(e) {
  pointer.x = e.clientX; pointer.y = e.clientY;
  const r = canvas.getBoundingClientRect();
  pointer.inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (dragCam && GAME.state === 'playing') {
    const dx = e.clientX - dragCam.sx, dy = e.clientY - dragCam.sy;
    const scale = CAM.dist / 860;
    const f = cameraForward(CAM.tyaw), rt = cameraRight(CAM.tyaw);
    CAM.tx = dragCam.tx + (-dx * rt.x + dy * f.x) * scale;
    CAM.tz = dragCam.tz + (-dx * rt.z + dy * f.z) * scale;
    clampCameraTarget();
    return;
  }
  if (drag) {
    drag.x1 = e.clientX; drag.y1 = e.clientY;
    if (!drag.active && Math.hypot(drag.x1 - drag.x0, drag.y1 - drag.y0) > 6) drag.active = true;
    updateSelectionBox();
  }
}

function onWindowPointerUp(e) {
  if (e.button === 1 || dragCam) { dragCam = null; return; }
  if (!drag) return;
  const d = drag; drag = null;
  DOM['selection-box'].classList.add('hidden');
  if (GAME.state !== 'playing' || e.button !== 0) return;
  if (d.active) {
    boxSelect(d.x0, d.y0, d.x1, d.y1, e.shiftKey || d.shift);
  } else {
    const wx = e.clientX, wy = e.clientY;
    if (wy < 62 || wy > window.innerHeight - 150) return; // clicked behind HUD bars (defensive)
    const picked = pickEntityAtScreen(wx, wy);
    const now = performance.now();
    if (picked && picked.team === 'player' && picked.kind === 'unit' && lastClick.id === picked.id && now - lastClick.t < 320) {
      selectAllVisibleSameType(picked);
    } else {
      selectSingleEntity(picked, e.shiftKey);
    }
    lastClick = { id: picked ? picked.id : -1, t: now };
  }
  updateAllUI(true);
}

function onCanvasWheel(e) {
  if (GAME.state !== 'playing') return;
  e.preventDefault();
  CAM.tdist = clamp(CAM.tdist + e.deltaY * 0.028, CAM_MIN_DIST, CAM_MAX_DIST);
}
function onCanvasContextMenu(e) { e.preventDefault(); }

// ------------------------------------------------------------------ input: keyboard
function keyName(e) {
  return e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
}

function assignControlGroup(n) {
  const list = selection.filter((e) => !e.dead && e.team === 'player');
  if (!list.length) { toast('Nothing selected to assign to group ' + n + '.', 'warn', 'alert'); return; }
  groups.set(String(n), list.map((e) => e.id));
  toast('Control group ' + n + ' assigned (' + list.length + ').', 'info', 'target');
  sfx('ui');
}
function recallControlGroup(n) {
  const ids = groups.get(String(n)) || [];
  const list = ids.map(getEntity).filter((e) => e && !e.dead && e.team === 'player');
  groups.set(String(n), list.map((e) => e.id));
  if (!list.length) { toast('Control group ' + n + ' is empty.', 'info', 'target'); return; }
  setSelection(list, false);
  const cx = list.reduce((a, e) => a + e.x, 0) / list.length;
  const cz = list.reduce((a, e) => a + e.z, 0) / list.length;
  const now = performance.now();
  if (GAME.lastGroupTap && GAME.lastGroupTap.n === n && now - GAME.lastGroupTap.t < 330) centerCamera(cx, cz);
  GAME.lastGroupTap = { n, t: now };
  sfx('select', 40, 0.8);
  updateAllUI(true);
}

function onKeyDown(e) {
  const key = keyName(e);
  if (e.key === 'Shift') { shiftDown = true; return; }
  // modal states
  if (!DOM['help-screen'].classList.contains('hidden')) {
    if (key === 'escape' || key === 'f1') { e.preventDefault(); closeHelp(); }
    return;
  }
  if (GAME.state === 'title') {
    if (key === 'enter' && !e.repeat) { e.preventDefault(); DOM['btn-start'].click(); }
    return;
  }
  if (GAME.state === 'ended') return;
  if (GAME.state === 'paused') {
    if (key === 'p' || key === 'escape') { e.preventDefault(); togglePause(false); }
    else if (key === 'f1') { e.preventDefault(); openHelp(); }
    return;
  }
  if (GAME.state !== 'playing') return;
  const isCameraKey = ['w', 'a', 's', 'd', 'q', 'e', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key);
  if (isCameraKey) keysDown.add(key);
  if (e.repeat) {
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'tab'].includes(key)) e.preventDefault();
    return;
  }
  if (key === 'f1') { e.preventDefault(); openHelp(); return; }
  if (key === 'p') { e.preventDefault(); togglePause(true); return; }
  if (key === 'escape') {
    e.preventDefault();
    if (mode) exitMode(); else clearSelectionUI();
    updateAllUI(true);
    return;
  }
  if (key === 'tab') { e.preventDefault(); selectIdleSCV(); updateAllUI(true); return; }
  if (key === ' ') { e.preventDefault(); const cc = completedCC(CAM.tx, CAM.tz) || completedCC(MAP.playerBase.x, MAP.playerBase.z); if (cc) centerCamera(cc.x, cc.z); else centerCamera(MAP.playerBase.x, MAP.playerBase.z); return; }
  // control groups
  if (/^[1-5]$/.test(e.key)) {
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); assignControlGroup(e.key); }
    else { recallControlGroup(e.key); }
    return;
  }
  // command hotkeys
  const consumed = handleCommandHotkey(key, e);
  if ((key === 'a' || key === 's') && !consumed) {
    // keep movement panning active while held; commands still fire once above
  }
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) e.preventDefault();
  if (consumed) keysDown.delete(key);
  updateAllUI(true);
}

function onKeyUp(e) {
  if (e.key === 'Shift') { shiftDown = false; return; }
  keysDown.delete(keyName(e));
}

let lastShiftState = false;
function onWindowBlur() {
  keysDown.clear();
  shiftDown = false;
  if (drag) { drag = null; DOM['selection-box'].classList.add('hidden'); }
  dragCam = null;
  minimapDrag = false;
}

// ------------------------------------------------------------------ targeting / placement modes
let ghostGroup = null;

function removeGhost() {
  if (ghostGroup) {
    scene.remove(ghostGroup.model);
    if (ghostGroup.material) ghostGroup.material.dispose();
    ghostGroup = null;
  }
}

function exitMode(silent = false) {
  if (mode && mode.type === 'place') removeGhost();
  const had = !!mode;
  mode = null;
  DOM['app'].classList.remove('targeting', 'placing');
  if (!silent) setHint('');
  commandsDirty = true;
  if (had) updateAllUI(true);
}

function enterTargetMode(cmd) {
  if (GAME.state !== 'playing') return;
  const sel = selection.filter((e) => e && !e.dead);
  if (cmd === 'attack' && !sel.some((e) => e.kind === 'unit' && e.team === 'player')) {
    toast('Select your units first.', 'warn', 'alert'); sfx('error'); return;
  }
  if (cmd === 'smart' && !sel.some((e) => e.team === 'player' && (e.kind === 'unit' || (e.kind === 'building' && e.def.trains)))) {
    toast('Select a unit or production structure first.', 'warn', 'alert'); sfx('error'); return;
  }
  if (cmd === 'rally' && !sel.some((e) => e.kind === 'building' && e.team === 'player' && e.def.trains)) {
    toast('Select a production structure first.', 'warn', 'alert'); sfx('error'); return;
  }
  exitMode(true);
  mode = { type: 'target', cmd };
  DOM['app'].classList.add('targeting');
  DOM['app'].classList.remove('placing');
  if (cmd === 'attack') setHint('ATTACK-MOVE — LEFT-CLICK TARGET AREA · RIGHT-CLICK TO CANCEL');
  else if (cmd === 'smart') setHint('SMART COMMAND — LEFT-CLICK GROUND, UNIT OR RESOURCE · RIGHT-CLICK TO CANCEL');
  else setHint('SET RALLY POINT — LEFT-CLICK GROUND, MINERAL FIELD OR REFINERY · RIGHT-CLICK TO CANCEL');
  sfx('click');
  updateAllUI(true);
}

function selectedSCVs() {
  return selection.filter((e) => e && !e.dead && e.kind === 'unit' && e.team === 'player' && e.defId === 'scv');
}

function beginBuildPlacement(defId) {
  if (GAME.state !== 'playing') return;
  const def = BUILDING_DEFS[defId];
  const scvs = selectedSCVs();
  if (!scvs.length) { toast('Select an SCV to construct structures.', 'warn', 'alert'); sfx('error'); return; }
  const chk = canBuildDef(defId);
  if (!chk.ok) { toast(chk.reason + '.', 'warn', 'alert'); sfx('error'); return; }
  exitMode(true);
  const g = createGhostModel(defId, COLORS.valid);
  ghostGroup = g;
  scene.add(g.model);
  mode = { type: 'place', defId, valid: false, gx: 0, gz: 0, geyser: null, reason: '', initialized: false };
  DOM['app'].classList.add('placing');
  DOM['app'].classList.remove('targeting');
  setHint(`PLACE ${def.name.toUpperCase()} — LEFT-CLICK TO BUILD · RIGHT-CLICK TO CANCEL`);
  sfx('ui');
  updatePlacement();
  updateAllUI(true);
}

function placementCheck(defId, geyser) {
  const def = BUILDING_DEFS[defId];
  const [w, d] = def.size;
  if (def.onGeyser) {
    if (!geyser) return 'Must be placed on a free Vespene geyser';
    if (geyser.dead || geyser.amount <= 0) return 'That geyser is depleted';
    if (geyser.occupied) return 'That geyser already has a Refinery';
    return '';
  }
  return '';
}

function updatePlacement() {
  if (!mode || mode.type !== 'place' || !ghostGroup) return;
  if (!pointer.inside) return;
  const def = BUILDING_DEFS[mode.defId];
  const [w, d] = def.size;
  const wxz = groundAtScreen(pointer.x, pointer.y);
  let gx, gz, geyser = null, valid = false, reason = '';
  if (def.onGeyser) {
    let best = null, bd = 6.0 * 6.0;
    for (const n of nodes) {
      if (n.dead || n.nodeKind !== 'geyser') continue;
      const dd = dist2(wxz.x, wxz.z, n.x, n.z);
      if (dd < bd) { bd = dd; best = n; }
    }
    geyser = best;
    if (best) { gx = best.x; gz = best.z; }
    else { gx = wxz.x; gz = wxz.z; }
    reason = placementCheck(mode.defId, best);
    if (!reason) valid = true;
    else if (!best) reason = 'Move closer to a green Vespene geyser';
  } else {
    const snap = 1.5;
    gx = Math.round((wxz.x - 0.75) / snap) * snap + 0.75;
    gz = Math.round((wxz.z - 0.75) / snap) * snap + 0.75;
    if (Math.abs(gx) > 52.2 || Math.abs(gz) > 52.2) reason = 'Outside the buildable sector';
    else if (!grid.rectFree(gx, gz, w, d)) reason = 'Blocked terrain, resources or structure';
    else {
      let blocked = false;
      for (const u of units) {
        if (u.dead) continue;
        if (Math.abs(u.x - gx) < w / 2 + 0.35 && Math.abs(u.z - gz) < d / 2 + 0.35) { blocked = true; break; }
      }
      if (blocked) reason = 'Units are standing on the site';
      else valid = true;
    }
  }
  mode.gx = gx; mode.gz = gz; mode.geyser = geyser; mode.valid = valid; mode.reason = reason; mode.initialized = true;
  ghostGroup.model.position.set(gx, terrainHeight(gx, gz) + 0.04, gz);
  ghostGroup.material.color.setHex(valid ? COLORS.valid : COLORS.invalid);
  ghostGroup.material.opacity = 0.5;
}

function placeSelectedBuilding() {
  if (!mode || mode.type !== 'place') return;
  const defId = mode.defId, def = BUILDING_DEFS[defId];
  updatePlacement();
  if (defId !== mode.defId) return;
  if (!mode.valid) {
    sfx('error');
    toast(mode.reason || 'Cannot build there.', 'warn', 'alert');
    return;
  }
  const scvs = selectedSCVs().filter((u) => !u.dead);
  if (!scvs.length) { sfx('error'); toast('No SCV available to build.', 'warn', 'alert'); exitMode(); return; }
  const chk = canBuildDef(defId);
  if (!chk.ok) { sfx('error'); toast(chk.reason + '.', 'warn', 'alert'); exitMode(); return; }
  const gx = mode.gx, gz = mode.gz, geyser = mode.geyser;
  payCost(def.cost);
  const b = makeBuilding(defId, 'player', gx, gz, { built: false, geyser });
  // choose nearest selected SCV as builder
  scvs.sort((a, c) => dist2(a.x, a.z, gx, gz) - dist2(c.x, c.z, gx, gz));
  const builder = scvs[0];
  let resume = null;
  if (builder.order && builder.order.type === 'harvest' && builder.order.node && builder.order.node.kind === 'node') resume = builder.order.node;
  detachWorker(builder);
  b.builderResume = resume;
  b.builder = builder;
  orderBuild(builder, b);
  for (const other of scvs.slice(1)) {
    const p = unitSpawnPoint(b, other.x, other.z);
    orderMove(other, p.x, p.z);
  }
  // visual & audio feedback
  effects.shockwave(gx, terrainHeight(gx, gz) + 0.25, gz, COLORS.valid, 0.8, Math.max(def.size[0], def.size[1]) * 0.85, 0.55);
  effects.burst(gx, terrainHeight(gx, gz) + 0.6, gz, { count: 12, speed: 4, life: 0.5, size: 0.9, colors: [0x8fe6ff, 0x55ffa6, 0xd6f7ff], gravity: -4, up: 2.2, spread: 1.4 });
  sfx('build', 60, 0.9);
  toast(`${def.name} construction started — SCV en route.`, 'info', 'worker');
  if (!GAME.flags.firstBuild) { GAME.flags.firstBuild = true; setAdvisor('Construction underway. Keep your SCV alive until the structure is complete — right-click an unfinished site with an SCV to resume work.', 'worker'); }
  GAME.flags.firstBuildId = defId;
  exitMode();
  selectionDirty = true; commandsDirty = true;
}

function executeModeAt(sx, sy) {
  if (!mode) return;
  pointer.x = sx; pointer.y = sy; pointer.inside = true;
  if (mode.type === 'place') { placeSelectedBuilding(); return; }
  const cmd = mode.cmd;
  if (cmd === 'attack') {
    const own = selection.filter((e) => e && !e.dead && e.kind === 'unit' && e.team === 'player');
    if (!own.length) { toast('Select your units first.', 'warn', 'alert'); exitMode(); return; }
    const g = groundAtScreen(sx, sy);
    const picked = pickEntityAtScreen(sx, sy);
    const gx = picked && picked.kind !== 'node' ? picked.x : g.x;
    const gz = picked && picked.kind !== 'node' ? picked.z : g.z;
    orderAttackMoveGroup(own, clamp(gx, -53, 53), clamp(gz, -53, 53));
    sfx('attack');
    exitMode();
  } else if (cmd === 'smart') {
    handleRightClick(sx, sy, false);
    exitMode();
  } else if (cmd === 'rally') {
    setRallyFromScreen(sx, sy);
    exitMode();
  }
}

function setRallyFromScreen(sx, sy) {
  const sel = selection.filter((e) => e && !e.dead && e.team === 'player');
  const prod = sel.filter((e) => e.kind === 'building' && e.def.trains && e.def.trains.length);
  if (!prod.length) return;
  const picked = pickEntityAtScreen(sx, sy);
  const g = groundAtScreen(sx, sy);
  let ok = false;
  for (const b of prod) {
    if (picked && picked.kind === 'node' && picked.nodeKind === 'mineral') {
      b.rally = { x: picked.x, z: picked.z, node: picked, nodeType: 'mineral' };
      ok = true;
    } else if (picked && picked.kind === 'building' && picked.team === 'player' && picked.defId === 'refinery' && picked.built) {
      b.rally = { x: picked.x, z: picked.z, node: picked, nodeType: 'gas' };
      ok = true;
    } else if (picked && picked.team === 'player' && picked.kind === 'unit') {
      b.rally = { x: picked.x, z: picked.z, node: null, nodeType: null };
      ok = true;
    } else {
      const rx = clamp(g.x, -52, 52), rz = clamp(g.z, -52, 52);
      const open = grid.nearestOpen(rx, rz, 10);
      b.rally = { x: open ? open.x : rx, z: open ? open.z : rz, node: null, nodeType: null };
      ok = true;
    }
    effects.shockwave(b.rally.x, terrainHeight(b.rally.x, b.rally.z) + 0.2, b.rally.z, COLORS.playerBright, 0.5, 1.8, 0.5);
  }
  if (ok) {
    sfx('ui');
    const r = prod[0].rally;
    if (r.node) toast(`Rally set: ${r.nodeKind === 'mineral' ? 'mineral field' : 'Refinery'} — new SCVs will harvest automatically.`, 'success', 'rally');
    else toast('Rally point set.', 'success', 'rally');
    selectionDirty = true;
  }
}

// ------------------------------------------------------------------ right-click context orders
function handleRightClick(sx, sy, shift = false) {
  if (GAME.state !== 'playing') return;
  const sel = selection.filter((e) => e && !e.dead);
  const ownUnits = sel.filter((e) => e.kind === 'unit' && e.team === 'player');
  const ownBlds = sel.filter((e) => e.kind === 'building' && e.team === 'player');
  const picked = pickEntityAtScreen(sx, sy);
  const g = groundAtScreen(sx, sy);
  const wx = clamp(g.x, -53, 53), wz = clamp(g.z, -53, 53);

  if (!ownUnits.length && ownBlds.length) {
    if (ownBlds.some((b) => b.def.trains && b.def.trains.length)) setRallyFromScreen(sx, sy);
    return;
  }
  if (!ownUnits.length) return;

  const scvs = ownUnits.filter((u) => u.defId === 'scv');
  const others = ownUnits.filter((u) => u.defId !== 'scv');
  let ack = false;

  if (picked) {
    // enemy -> attack
    if (picked.team === 'enemy') {
      orderAttackGroup(ownUnits, picked);
      sfx('attack');
      return;
    }
    // minerals / geysers / refinery
    if (picked.kind === 'node') {
      if (picked.nodeKind === 'mineral') {
        if (scvs.length) {
          let any = false;
          for (const s of scvs) any = orderHarvest(s, picked) || any;
          if (any) ack = true;
        }
        if (others.length) moveGroupNear(others, picked.x, picked.z, picked.radius + 2.2);
        if (!others.length && !scvs.length) return;
        if (ack) { sfx('ack'); toast('SCVs harvesting minerals.', 'info', 'mineral'); }
        return;
      }
      if (picked.nodeKind === 'geyser') {
        if (picked.occupied && picked.occupied.team === 'player' && picked.occupied.built) {
          if (scvs.length) {
            let any = false;
            for (const s of scvs) any = orderHarvest(s, picked.occupied) || any;
            if (any) ack = true;
          }
          if (others.length) moveGroupNear(others, picked.x, picked.z, 3.4);
          if (ack) { sfx('ack'); toast('SCVs harvesting Vespene gas.', 'info', 'gas'); }
          return;
        }
        if (picked.occupied && picked.occupied.team === 'enemy') {
          orderAttackGroup(ownUnits, picked.occupied);
          sfx('attack');
          return;
        }
        if (scvs.length) {
          sfx('error');
          toast(picked.occupied ? 'The Refinery is still under construction.' : 'Build a Refinery on the Vespene geyser first.', 'warn', 'gas');
          if (!picked.occupied && picked.occupied !== null) { /* no-op */ }
          return;
        }
        moveGroup(ownUnits, wx, wz);
        sfx('move');
        return;
      }
    }
    if (picked.kind === 'building') {
      if (picked.team === 'player') {
        if (!picked.built) {
          let assigned = false;
          if (scvs.length) {
            if (!picked.builder || picked.builder.dead) {
              const s = scvs[0];
              picked.builder = s;
              detachWorker(s);
              orderBuild(s, picked);
              assigned = true; ack = true;
            } else if (picked.builder.order && picked.builder.order.type === 'build' && picked.builder.order.building === picked) {
              toast('An SCV is already constructing this structure.', 'info', 'worker');
              assigned = true; ack = true;
            } else {
              picked.builder = scvs[0];
              detachWorker(scvs[0]);
              orderBuild(scvs[0], picked);
              assigned = true; ack = true;
            }
          }
          if (others.length) moveGroupNear(others, picked.x, picked.z, picked.radius + 2.8);
          if (ack) { sfx('ack'); toast('SCV resuming construction.', 'info', 'worker'); }
          return;
        }
        if (picked.defId === 'refinery' && scvs.length) {
          if (picked.geyser && picked.geyser.amount > 0) {
            let any = false;
            for (const s of scvs) any = orderHarvest(s, picked) || any;
            if (any) { sfx('ack'); toast('SCVs harvesting Vespene gas.', 'info', 'gas'); ack = true; }
          } else {
            sfx('error'); toast('The Vespene geyser under this Refinery is depleted.', 'warn', 'gas');
          }
          if (others.length) moveGroupNear(others, picked.x, picked.z, picked.radius + 2.8);
          return;
        }
        // friendly unit or building -> move near
        if (picked.kind === 'unit') {
          moveGroupNear(ownUnits, picked.x, picked.z, picked.radius + 1.6);
        } else {
          moveGroupNear(ownUnits, picked.x, picked.z, picked.radius + 2.4);
        }
        sfx('move');
        return;
      }
      // enemy building
      orderAttackGroup(ownUnits, picked);
      sfx('attack');
      return;
    }
  }
  // ground move
  if (shift && ownUnits.length) {
    // simple shift-move: still a fresh formation move
  }
  moveGroup(ownUnits, wx, wz);
  sfx('move');
}

// ------------------------------------------------------------------ command card actions & hotkeys
function tryTrain(b, unitId) {
  const def = UNIT_DEFS[unitId];
  const chk = canTrain(b, unitId);
  if (!chk.ok) { sfx('error'); toast(chk.reason + '.', 'warn', 'alert'); return false; }
  payCost(def.cost);
  b.queue.push(unitId);
  sfx('click');
  if (!GAME.flags.firstTrain) {
    GAME.flags.firstTrain = true;
    setAdvisor(`${def.name} queued. Units rally at the structure's rally point — right-click the ground to move it, or a mineral field to send new SCVs to work.`, 'marine');
  }
  selectionDirty = true; commandsDirty = true;
  return true;
}

function cancelLastQueue(b) {
  if (!b || !b.queue.length) { sfx('error'); toast('No units in the production queue.', 'info', 'alert'); return false; }
  const unitId = b.queue.pop();
  const def = UNIT_DEFS[unitId];
  if (b.queue.length === 0) b.prodTimer = 0;
  refundCost(def.cost);
  sfx('ui');
  toast(`Cancelled ${def.name} — ${costLabel(def.cost)} refunded.`, 'info', 'cancel');
  selectionDirty = true; commandsDirty = true;
  return true;
}

function stopSelected() {
  const own = selection.filter((e) => e && !e.dead && e.kind === 'unit' && e.team === 'player');
  if (!own.length) return;
  for (const u of own) {
    detachWorker(u);
    u.order = { type: 'idle', ax: u.x, az: u.z, target: null, scanT: 0.2, scanR: u.def.weapon.acquire || 0, leashR: 15 };
    u.path = []; u.target = null; u.moving = false;
  }
  sfx('ack', 60, 0.7);
  updateAllUI(true);
}

function executeCommand(action, arg, idx) {
  if (GAME.state !== 'playing') return;
  const cmd = currentCommands[idx];
  if (cmd && !cmd.enabled) { sfx('error'); toast((cmd.reason || 'Command unavailable') + '.', 'warn', 'alert'); return; }
  switch (action) {
    case 'build': beginBuildPlacement(arg); break;
    case 'train': { const b = selection[0]; if (b && b.kind === 'building') tryTrain(b, arg); break; }
    case 'attack': enterTargetMode('attack'); break;
    case 'smart': enterTargetMode('smart'); break;
    case 'stop': stopSelected(); break;
    case 'rally': enterTargetMode('rally'); break;
    case 'cancel': { const b = selection[0]; if (b && b.kind === 'building') cancelLastQueue(b); break; }
    default: break;
  }
}

function handleCommandHotkey(key, e) {
  if (mode) return false;
  const k = key.toUpperCase();
  const sel = selection.filter((s) => s && !s.dead);
  const ownUnits = sel.filter((s) => s.kind === 'unit' && s.team === 'player');
  const ownBlds = sel.filter((s) => s.kind === 'building' && s.team === 'player');
  if (ownBlds.length === 1 && !ownUnits.length) {
    const b = ownBlds[0];
    if (b.def.trains && b.def.trains.length) {
      for (const unitId of b.def.trains) {
        if ((TRAIN_KEYS[unitId] || '') === k) { tryTrain(b, unitId); return true; }
      }
      if (k === 'R') { enterTargetMode('rally'); return true; }
      if (k === 'C') { cancelLastQueue(b); return true; }
    }
  }
  if (ownUnits.length) {
    const allSCV = ownUnits.every((u) => u.defId === 'scv');
    if (allSCV) {
      for (const defId of BUILD_ORDER) {
        if ((BUILDING_DEFS[defId].buildKey || '') === k) { beginBuildPlacement(defId); return true; }
      }
    }
    if (k === 'A') { enterTargetMode('attack'); return false; }
    if (k === 'M') { enterTargetMode('smart'); return true; }
    if (k === 'S') { stopSelected(); return false; }
  }
  if (k === 'N' && !e.ctrlKey && !e.metaKey && !e.altKey) { toggleSound(); return true; }
  return false;
}

// ------------------------------------------------------------------ movement & orders
function clearPath(u) { u.path.length = 0; u.pathI = 0; u.repathT = 0; }

function computePathTo(u, x, z) {
  const p = grid.findPath(u.x, u.z, x, z, true);
  u.path = p || [];
  u.pathI = 0;
}

function applySeparation(u, dt) {
  let px = 0, pz = 0;
  const r = u.radius + 0.18;
  for (const o of units) {
    if (o === u || o.dead) continue;
    const dx = u.x - o.x, dz = u.z - o.z;
    const min = r + o.radius;
    const d2 = dx * dx + dz * dz;
    if (d2 > min * min || d2 < 0.0001) continue;
    const d = Math.sqrt(d2);
    const push = (min - d) / min;
    px += (dx / d) * push; pz += (dz / d) * push;
  }
  if (px || pz) {
    const nx = clamp(u.x + px * dt * 3.0, -53.2, 53.2);
    const nz = clamp(u.z + pz * dt * 3.0, -53.2, 53.2);
    if (!grid.isBlockedAt(nx, nz)) { u.x = nx; u.z = nz; }
  }
  // keep units out of newly placed / blocked cells
  if (grid.isBlockedAt(u.x, u.z)) {
    const open = grid.nearestOpen(u.x, u.z, 6);
    if (open) { u.x = open.x; u.z = open.z; }
  }
}

function stepPath(u, dt, speedMul = 1) {
  if (u.pathI >= u.path.length) return true;
  let remaining = u.def.speed * speedMul * dt;
  let guard = 0;
  while (remaining > 0 && u.pathI < u.path.length && guard++ < 10) {
    const node = u.path[u.pathI];
    const dx = node.x - u.x, dz = node.z - u.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.06) { u.pathI++; continue; }
    u.targetYaw = Math.atan2(dx, dz);
    if (d <= remaining) {
      u.x = node.x; u.z = node.z; remaining -= d; u.pathI++;
    } else {
      u.x += (dx / d) * remaining; u.z += (dz / d) * remaining; remaining = 0;
    }
  }
  u.x = clamp(u.x, -53.4, 53.4); u.z = clamp(u.z, -53.4, 53.4);
  u.moving = true;
  return u.pathI >= u.path.length;
}

function toIdle(u) {
  u.path.length = 0; u.pathI = 0;
  u.target = null; u.moving = false; u.working = false;
  u.order = { type: 'idle', ax: u.x, az: u.z, target: null, scanT: rand(0.05, 0.3), scanR: u.def.weapon.acquire || 0, leashR: 15 };
}

function detachWorker(u) {
  if (!u || !u.order) return;
  if (u.order.type === 'build') {
    const b = u.order.building;
    if (b && b.builder === u) b.builder = null;
  }
  if (u.order.type === 'harvest' || u.order.type === 'build') {
    u.working = false;
    u.moving = false;
    u.order = null;
  }
}

function openPointNear(x, z, radius = 0) {
  const ox = clamp(x, -53, 53), oz = clamp(z, -53, 53);
  if (radius <= 0) {
    if (!grid.isBlockedAt(ox, oz)) return { x: ox, z: oz };
    const op = grid.nearestOpen(ox, oz, 10);
    return op ? { x: op.x, z: op.z } : { x: ox, z: oz };
  }
  const a = Math.atan2(ox - CAM.x, oz - CAM.z);
  for (let k = 0; k < 8; k++) {
    const ang = a + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.55;
    const x = clamp(x + Math.sin(ang) * radius, -53, 53), z = clamp(z + Math.cos(ang) * radius, -53, 53);
    if (!grid.isBlockedAt(x, z)) return { x, z };
  }
  const op = grid.nearestOpen(x, z, 12);
  return op ? { x: op.x, z: op.z } : { x: clamp(x, -53, 53), z: clamp(z, -53, 53) };
}

function orderMove(u, x, z) {
  detachWorker(u);
  const p = openPointNear(x, z, 0);
  u.order = { type: 'move', x: p.x, z: p.z };
  u.target = null;
  clearPath(u);
  computePathTo(u, p.x, p.z);
  if (!u.path.length) toIdle(u);
}

function moveGroup(list, x, z) {
  if (!list.length) return;
  const sorted = [...list];
  for (let i = 0; i < sorted.length; i++) {
    const u = sorted[i];
    const slot = formationSlot(i);
    let tx = clamp(x + slot[0], -53, 53), tz = clamp(z + slot[1], -53, 53);
    if (grid.isBlockedAt(tx, tz)) { const op = grid.nearestOpen(tx, tz, 10); if (op) { tx = op.x; tz = op.z; } }
    orderMove(u, tx, tz);
  }
}

function moveGroupNear(list, x, z, radius) {
  if (!list.length) return;
  let cx = 0, cz = 0;
  for (const u of list) { cx += u.x; cz += u.z; }
  cx /= list.length; cz /= list.length;
  let dx = cx - x, dz = cz - z;
  const d = Math.hypot(dx, dz);
  if (d < 0.01) { dx = 0; dz = 1; } else { dx /= d; dz /= d; }
  const dest = openPointNear(x + dx * (radius + 0.8), z + dz * (radius + 0.8), 0);
  moveGroup(list, dest.x, dest.z);
}

function orderAttackMoveGroup(list, x, z) {
  for (let i = 0; i < list.length; i++) {
    const u = list[i];
    detachWorker(u);
    const slot = formationSlot(i);
    let tx = clamp(x + slot[0], -53, 53), tz = clamp(z + slot[1], -53, 53);
    if (grid.isBlockedAt(tx, tz)) { const op = grid.nearestOpen(tx, tz, 10); if (op) { tx = op.x; tz = op.z; } }
    u.order = { type: 'attackmove', x: tx, z: tz, target: null, scanT: rand(0, 0.15) };
    u.target = null;
    clearPath(u);
    computePathTo(u, tx, tz);
  }
}

function orderAttackGroup(list, target) {
  if (!target || target.dead) return;
  for (const u of list) {
    if (u.dead) continue;
    detachWorker(u);
    u.order = { type: 'attack', target };
    u.target = target;
    clearPath(u);
    u.repathT = rand(0, 0.2);
  }
}

function orderGuard(u, ax, az, scanR = 22, leashR = 34) {
  detachWorker(u);
  u.order = { type: 'idle', ax, az, target: null, scanT: rand(0.05, 0.4), scanR, leashR };
  u.target = null;
  clearPath(u);
  u.x = clamp(u.x, -53, 53); u.z = clamp(u.z, -53, 53);
}

function orderMoveOnly(u, x, z) {
  detachWorker(u);
  u.order = { type: 'move', x, z };
  u.target = null;
  clearPath(u);
  computePathTo(u, x, z);
}

// ------------------------------------------------------------------ SCV harvesting
function updateNodeAmountVisual(n) {
  if (!n || n.dead) return;
  if (n.nodeKind === 'mineral') {
    const ratio = clamp(n.amount / n.maxAmount, 0, 1);
    const s = 0.68 + 0.32 * ratio;
    if (n.mesh) n.mesh.scale.setScalar(s);
  }
}

function findAvailableRefinery(x, z, exclude = null) {
  let best = null, bd = Infinity;
  for (const b of buildings) {
    if (b.dead || b.team !== 'player' || b.defId !== 'refinery' || !b.built || b === exclude) continue;
    if (!b.geyser || b.geyser.amount <= 0) continue;
    const d = dist2(x, z, b.x, b.z);
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}

function orderHarvest(u, node, silent = false) {
  if (!u || u.dead || u.defId !== 'scv' || !node) return false;
  let target = node, htype = null;
  if (target.kind === 'node' && target.nodeKind === 'mineral') {
    htype = 'mineral';
    if (target.amount <= 0) {
      const alt = nearestNode('mineral', u.x, u.z, { exclude: target, maxDist: 70 });
      if (!alt) { if (!silent) toast('No mineral fields remaining.', 'warn', 'mineral'); return false; }
      target = alt;
    }
  } else if (target.kind === 'node' && target.nodeKind === 'geyser') {
    const r = target.occupied;
    if (r && r.team === 'player' && r.built) { target = r; htype = 'gas'; }
    else {
      if (!silent) { sfx('error'); toast('Build a Refinery on the Vespene geyser first.', 'warn', 'gas'); }
      return false;
    }
  } else if (target.kind === 'building' && target.defId === 'refinery') {
    if (target.team !== 'player' || !target.built) {
      if (!silent) { sfx('error'); toast('The Refinery is not yet operational.', 'warn', 'gas'); }
      return false;
    }
    if (!target.geyser || target.geyser.amount <= 0) {
      if (!silent) { sfx('error'); toast('That Vespene geyser is depleted.', 'warn', 'gas'); }
      return false;
    }
    htype = 'gas';
  } else return false;

  detachWorker(u);
  if (u.cargo > 0 && u.cargoType && u.cargoType !== htype) { u.cargo = 0; u.cargoType = null; }
  u.order = { type: 'harvest', node: target, harvestType: htype, phase: 'travel_mine', timer: 0, wait: 0 };
  u.target = null;
  clearPath(u);
  u.repathT = 0;
  return true;
}

function updateHarvest(u, dt) {
  const o = u.order;
  if (!o || !o.node) { toIdle(u); return; }
  const type = o.harvestType;
  // validate target
  if (type === 'mineral') {
    if (o.node.dead || o.node.amount <= 0) {
      const alt = nearestNode('mineral', u.x, u.z, { exclude: o.node, maxDist: 70 });
      if (alt) { o.node = alt; o.phase = 'travel_mine'; clearPath(u); u.repathT = 0; }
      else { toIdle(u); return; }
    }
  } else {
    if (o.node.dead || !o.node.built || !o.node.geyser || o.node.geyser.amount <= 0) {
      const alt = findAvailableRefinery(u.x, u.z, o.node);
      if (alt) { o.node = alt; o.phase = 'travel_mine'; clearPath(u); u.repathT = 0; }
      else { toIdle(u); return; }
    }
  }
  const tx = o.node.x, tz = o.node.z;
  if (o.phase === 'travel_mine') {
    const range = type === 'mineral' ? o.node.radius + 2.35 : Math.max(o.node.size[0], o.node.size[1]) * 0.5 + 2.45;
    const d = Math.hypot(tx - u.x, tz - u.z);
    if (d <= range) {
      o.phase = 'mining';
      o.timer = type === 'mineral' ? 1.3 : 1.5;
      clearPath(u); u.moving = false; u.working = true;
      u.targetYaw = Math.atan2(tx - u.x, tz - u.z);
    } else {
      u.repathT -= dt;
      if (!u.path.length || u.pathI >= u.path.length || u.repathT <= 0) {
        computePathTo(u, tx, tz);
        u.repathT = 1.2 + Math.random() * 0.5;
      }
      stepPath(u, dt, 1);
      applySeparation(u, dt);
      if (u.pathI >= u.path.length) { u.stuckT += dt; if (u.stuckT > 1.2) { u.repathT = 0; u.stuckT = 0; } }
      else u.stuckT = 0;
    }
  } else if (o.phase === 'mining') {
    u.moving = false; u.working = true;
    u.targetYaw = Math.atan2(tx - u.x, tz - u.z);
    o.timer -= dt;
    if (o.timer <= 0) {
      if (type === 'mineral') {
        if (o.node.dead || o.node.amount <= 0) { o.phase = 'travel_mine'; u.working = false; return; }
        const take = Math.min(SCV_CARRY_MINERALS, o.node.amount);
        o.node.amount -= take; u.cargo = take; u.cargoType = 'mineral';
        updateNodeAmountVisual(o.node);
        const ny = terrainHeight(tx, tz) + 1.0;
        effects.burst(tx, ny, tz, { count: 4, speed: 2.6, life: 0.4, size: 0.7, colors: [0x8fe6ff, 0x4fd6ff, 0xd6f7ff], gravity: -4, up: 1.8, spread: 1 });
        sfx('harvest', 170, 0.5);
        if (o.node.amount <= 0) exhaustNode(o.node);
      } else {
        const g = o.node && o.node.geyser;
        if (!g || g.amount <= 0) { o.phase = 'travel_mine'; u.working = false; return; }
        const take = Math.min(GAS_CAPACITY, g.amount);
        g.amount -= take; u.cargo = take; u.cargoType = 'gas';
        const ny = terrainHeight(tx, tz) + 1.7;
        effects.burst(tx, ny, tz, { count: 4, speed: 2.4, life: 0.45, size: 0.8, colors: [0x8dffb7, 0x4fe58d, 0xd6ffe6], gravity: -3, up: 1.6, spread: 1 });
        sfx('harvest', 190, 0.5);
        if (g.amount <= 0) exhaustNode(g);
      }
      o.phase = 'travel_drop';
      clearPath(u); u.repathT = 0; u.working = false;
    }
  } else if (o.phase === 'travel_drop') {
    let drop = null;
    if (type === 'mineral') drop = completedCC(u.x, u.z);
    else {
      if (o.node && !o.node.dead && o.node.built && o.node.geyser && o.node.geyser.amount > 0) drop = o.node;
      else drop = findAvailableRefinery(u.x, u.z, null);
    }
    if (!drop) {
      // no drop-off: wait a moment, then idle while holding cargo
      o.wait += dt; u.moving = false;
      if (o.wait > 1.2) {
        o.wait = 0;
        if (type === 'mineral' && !completedCC(MAP.playerBase.x, MAP.playerBase.z) && !GAME.flags.noCC) {
          GAME.flags.noCC = true;
          toast('No Command Center to receive minerals!', 'warn', 'alert');
        }
        toIdle(u);
      }
      return;
    }
    o.wait = 0;
    const dropRange = Math.max(drop.size[0], drop.size[1]) * 0.5 + 2.55;
    const d = Math.hypot(drop.x - u.x, drop.z - u.z);
    if (d <= dropRange) {
      o.phase = 'deposit'; o.timer = 0.32;
      clearPath(u); u.moving = false; u.working = true;
      u.targetYaw = Math.atan2(drop.x - u.x, drop.z - u.z);
    } else {
      u.repathT -= dt;
      if (!u.path.length || u.pathI >= u.path.length || u.repathT <= 0) {
        computePathTo(u, drop.x, drop.z);
        u.repathT = 1.1 + Math.random() * 0.4;
      }
      stepPath(u, dt, 1);
      applySeparation(u, dt);
      if (u.pathI >= u.path.length) { u.stuckT += dt; if (u.stuckT > 1.2) { u.repathT = 0; u.stuckT = 0; } }
      else u.stuckT = 0;
    }
  } else if (o.phase === 'deposit') {
    u.moving = false; u.working = true;
    o.timer -= dt;
    if (o.timer <= 0) {
      const amt = u.cargo, ct = u.cargoType;
      u.cargo = 0; u.cargoType = null;
      if (amt > 0) {
        if (ct === 'gas') { GAME.gas += amt; GAME.stats.gas += amt; flashRes('res-gas'); }
        else { GAME.minerals += amt; GAME.stats.minerals += amt; flashRes('res-minerals'); }
        GAME.lastResTick = performance.now();
        hudDirty = true; commandsDirty = true;
      }
      sfx('deposit', 110, 0.5);
      u.working = false;
      if (type === 'mineral') {
        if (o.node.dead || o.node.amount <= 0) {
          const alt = nearestNode('mineral', u.x, u.z, { exclude: o.node, maxDist: 70 });
          if (alt) o.node = alt; else { toIdle(u); return; }
        }
      } else {
        if (!o.node || o.node.dead || !o.node.built || !o.node.geyser || o.node.geyser.amount <= 0) {
          const alt = findAvailableRefinery(u.x, u.z, o.node);
          if (alt) o.node = alt; else { toIdle(u); return; }
        }
      }
      o.phase = 'travel_mine';
      clearPath(u); u.repathT = 0;
    }
  } else {
    toIdle(u);
  }
}

function exhaustNode(n) {
  if (!n || n.dead) return;
  if (n.nodeKind === 'mineral') {
    n.dead = true; n.amount = 0;
    const y = terrainHeight(n.x, n.z) + 0.8;
    effects.burst(n.x, y, n.z, { count: 14, speed: 4.5, life: 0.6, size: 1.0, colors: [0x8fe6ff, 0x4fd6ff, 0xffffff], gravity: -5, up: 2.5, spread: 1.4 });
    if (n.mesh) scene.remove(n.mesh);
    if (n.ring) { scene.remove(n.ring); n.ring.material.dispose(); }
    n.ring = null; n.mesh = null;
    grid.unblockCircle(n.x, n.z, 1.15);
    if (GAME.time - (GAME.lastDepletedToast || -99) > 4) { GAME.lastDepletedToast = GAME.time; toast('A mineral field has been depleted.', 'info', 'mineral'); }
  } else if (n.nodeKind === 'geyser') {
    n.amount = 0; n.depleted = true;
    if (!n.occupied) {
      n.dead = true;
      if (n.ring) { scene.remove(n.ring); n.ring.material.dispose(); n.ring = null; }
      grid.unblockCircle(n.x, n.z, 1.3);
    } else {
      toast('Vespene geyser depleted — Refinery offline.', 'info', 'gas');
    }
  }
}

// ------------------------------------------------------------------ SCV construction
function orderBuild(u, b) {
  if (!u || !b) return;
  detachWorker(u);
  u.order = { type: 'build', building: b, arrived: false };
  u.target = null;
  clearPath(u);
  computePathTo(u, b.x, b.z);
  u.repathT = 1.2;
  u.stuckT = 0;
}

function finishBuilder(w, b) {
  if (b && b.builder === w) b.builder = null;
  if (!w || w.dead) return;
  if (w.order && w.order.type === 'build' && w.order.building === b) {
    w.order = null; w.working = false; w.moving = false; w.path.length = 0; w.pathI = 0;
    const r = b.builderResume;
    if (r && !r.dead && r.kind === 'node' && r.nodeKind === 'mineral' && r.amount > 0) orderHarvest(w, r, true);
    else if (r && !r.dead && r.kind === 'building' && r.built && r.geyser && r.geyser.amount > 0) orderHarvest(w, r, true);
    else toIdle(w);
  }
}

function updateBuilder(u, dt) {
  const o = u.order;
  const b = o.building;
  if (!b || b.dead || b.built) { finishBuilder(u, b); return; }
  if (b.builder !== u) {
    if (!b.builder || b.builder.dead) b.builder = u;
    else { toIdle(u); return; }
  }
  const range = Math.max(b.size[0], b.size[1]) * 0.5 + 2.35;
  const d = Math.hypot(b.x - u.x, b.z - u.z);
  if (d <= range) {
    o.arrived = true;
    u.working = true; u.moving = false;
    u.path.length = 0; u.pathI = 0;
    u.targetYaw = Math.atan2(b.x - u.x, b.z - u.z);
    return;
  }
  o.arrived = false;
  u.working = false;
  u.repathT -= dt;
  if (!u.path.length || u.pathI >= u.path.length || u.repathT <= 0) {
    computePathTo(u, b.x, b.z);
    u.repathT = 1.3 + Math.random() * 0.4;
  }
  stepPath(u, dt, 1);
  applySeparation(u, dt);
  if (u.pathI >= u.path.length) {
    u.stuckT += dt;
    if (u.stuckT > 1.0) {
      u.stuckT = 0;
      const open = grid.nearestOpen(b.x, b.z, 12);
      if (open) { computePathTo(u, open.x, open.z); u.repathT = 0.8; }
      // if close enough anyway, allow building from current spot
      if (Math.hypot(b.x - u.x, b.z - u.z) <= range + 1.2) { o.arrived = true; u.working = true; }
    }
  } else u.stuckT = 0;
}

// ------------------------------------------------------------------ combat targeting & chase
function findTargetNear(team, x, z, radius, includeBuildings = true, preferUnits = true) {
  let best = null, bestScore = Infinity;
  for (const e of units) {
    if (e.dead || e.team === team) continue;
    if (e.team !== 'player' && e.team !== 'enemy') continue;
    const d = Math.hypot(e.x - x, e.z - z);
    const reach = radius + e.radius * 0.65;
    if (d > reach) continue;
    let score = d - (preferUnits ? 3.2 : 0);
    if (score < bestScore) { bestScore = score; best = e; }
  }
  if (includeBuildings) {
    for (const e of buildings) {
      if (e.dead || e.team === team) continue;
      if (e.team !== 'player' && e.team !== 'enemy') continue;
      const d = Math.hypot(e.x - x, e.z - z);
      const reach = radius + e.radius * 0.6;
      if (d > reach) continue;
      const score = d;
      if (score < bestScore) { bestScore = score; best = e; }
    }
  }
  return best;
}

function updateChase(u, target, dt) {
  const w = u.def.weapon;
  if (!w || !target || target.dead) return false;
  const dx = target.x - u.x, dz = target.z - u.z;
  const d = Math.hypot(dx, dz);
  const range = w.range + target.radius * (target.kind === 'building' ? 0.72 : 0.78);
  u.targetYaw = Math.atan2(dx, dz);
  if (d <= range) {
    u.moving = false; u.working = false;
    u.path.length = 0; u.pathI = 0;
    if (u.attackCd <= 0) fireWeapon(u, target);
    return true;
  }
  u.repathT -= dt;
  if (!u.path.length || u.pathI >= u.path.length || u.repathT <= 0) {
    computePathTo(u, target.x, target.z);
    u.repathT = 0.42 + Math.random() * 0.25;
  }
  stepPath(u, dt, 1);
  applySeparation(u, dt);
  if (Math.hypot(target.x - u.x, target.z - u.z) <= range && u.attackCd <= 0) fireWeapon(u, target);
  return true;
}

function updateGuard(u, dt) {
  const o = u.order;
  o.scanT -= dt;
  if (o.target && o.target.dead) { o.target = null; u.target = null; clearPath(u); }
  if (o.target) {
    const da = Math.hypot(o.ax - o.target.x, o.az - o.target.z);
    if (da > o.leashR + 6) { o.target = null; u.target = null; clearPath(u); }
  }
  if (!o.target && o.scanT <= 0) {
    o.scanT = 0.28 + Math.random() * 0.16;
    if ((u.def.weapon.acquire || 0) > 0 && o.scanR > 0) {
      const found = findTargetNear(u.team, u.x, u.z, o.scanR, true, true);
      if (found) { o.target = found; u.target = found; clearPath(u); }
    }
  }
  if (o.target) { updateChase(u, o.target, dt); return; }
  const da = Math.hypot(u.x - o.ax, u.z - o.az);
  if (da > 2.5) {
    u.repathT -= dt;
    if (!u.path.length || u.pathI >= u.path.length || u.repathT <= 0) {
      computePathTo(u, o.ax, o.az); u.repathT = 2.2;
    }
    stepPath(u, dt, 0.9);
    applySeparation(u, dt);
    if (u.pathI >= u.path.length) { u.path.length = 0; u.moving = false; }
  } else {
    u.moving = false;
  }
}

function updateMoveOrder(u, dt) {
  const o = u.order;
  if (!u.path.length) computePathTo(u, o.x, o.z);
  if (!u.path.length) { toIdle(u); return; }
  stepPath(u, dt, 1);
  applySeparation(u, dt);
  if (u.pathI >= u.path.length) { toIdle(u); }
}

function updateAttackMove(u, dt) {
  const o = u.order;
  const w = u.def.weapon;
  if (!w) { updateMoveOrder(u, dt); return; }
  o.scanT -= dt;
  if (o.target && o.target.dead) { o.target = null; u.target = null; clearPath(u); }
  if (!o.target && o.scanT <= 0) {
    o.scanT = 0.18 + Math.random() * 0.12;
    const acq = Math.max(w.acquire || 0, (w.range || 2) + 1.8);
    const found = findTargetNear(u.team, u.x, u.z, acq, true, true);
    if (found) { o.target = found; u.target = found; clearPath(u); }
  }
  if (o.target) {
    updateChase(u, o.target, dt);
    if (!o.target || o.target.dead) { o.target = null; u.target = null; clearPath(u); u.repathT = 0; }
    return;
  }
  if (Math.hypot(u.x - o.x, u.z - o.z) < 1.1) { toIdle(u); return; }
  if (!u.path.length || u.pathI >= u.path.length) {
    computePathTo(u, o.x, o.z);
    if (!u.path.length) { toIdle(u); return; }
  }
  stepPath(u, dt, 1);
  applySeparation(u, dt);
  if (u.pathI >= u.path.length) toIdle(u);
}

function updateAttackOrder(u, dt) {
  const o = u.order;
  if (!o.target || o.target.dead) { toIdle(u); return; }
  updateChase(u, o.target, dt);
}

function updateAssault(u, dt) {
  const o = u.order;
  o.reassessT -= dt;
  if (o.target && o.target.dead) { o.target = null; u.target = null; clearPath(u); o.reassessT = 0; }
  if (o.reassessT <= 0) {
    o.reassessT = 1.2 + Math.random() * 0.4;
    // Swarm strike waves know where the Terran base is — scan across the whole valley so they
    // never lose their assault order just because the nearest structure is far away.
    let found = findTargetNear(u.team, u.x, u.z, 240, true, true);
    if (!found) {
      // fall back to marching on the player's base coordinates
      const goal = findTargetNear(u.team, MAP.playerBase.x, MAP.playerBase.z, 240, true, true);
      if (goal) found = goal;
    }
    if (found && found !== o.target) {
      o.target = found; u.target = found; clearPath(u); o.march = null;
    } else if (!found) {
      o.target = null; u.target = null;
    }
  }
  if (o.target) { updateChase(u, o.target, dt); return; }
  // No target visible: advance toward the player's base area and re-scan on arrival.
  if (!o.march) o.march = { x: MAP.playerBase.x, z: MAP.playerBase.z };
  if (Math.hypot(u.x - o.march.x, u.z - o.march.z) < 2.5) { toIdle(u); return; }
  u.targetYaw = Math.atan2(o.march.x - u.x, o.march.z - u.z);
  u.repathT -= dt;
  if (!u.path.length || u.pathI >= u.path.length || u.repathT <= 0) {
    computePathTo(u, o.march.x, o.march.z);
    u.repathT = 1.6 + Math.random() * 0.4;
  }
  stepPath(u, dt, 1);
  applySeparation(u, dt);
  // local opportunistic scan while marching (catches nearby SCVs, units and outposts)
  const w = u.def.weapon;
  if (w && (u.scanT -= dt) <= 0) {
    u.scanT = 0.35;
    const near = findTargetNear(u.team, u.x, u.z, Math.max(w.acquire || 0, w.range + 3), true, true);
    if (near) { o.target = near; u.target = near; clearPath(u); }
  }
}

function updateUnits(dt) {
  for (const u of units) {
    if (u.dead) continue;
    u.attackCd = Math.max(0, u.attackCd - dt);
    u.animT += dt;
    u.moving = false; u.working = false;
    u.repathT -= dt;
    if (u.attackAnim > 0) u.attackAnim -= dt;
    if (u.hitFlash > 0) u.hitFlash -= dt;
    const o = u.order;
    if (o.type === 'harvest') updateHarvest(u, dt);
    else if (o.type === 'build') updateBuilder(u, dt);
    else if (o.type === 'move') updateMoveOrder(u, dt);
    else if (o.type === 'attackmove') updateAttackMove(u, dt);
    else if (o.type === 'attack') updateAttackOrder(u, dt);
    else if (o.type === 'assault') updateAssault(u, dt);
    else if (o.type === 'idle') updateGuard(u, dt);
    else toIdle(u);
    if (u.dead) continue;
    u.yaw += angleDelta(u.yaw, u.targetYaw) * Math.min(1, dt * 11);
    u.y = terrainHeight(u.x, u.z);
    if (u.mesh) {
      u.mesh.position.set(u.x, u.y, u.z);
      u.mesh.rotation.y = u.yaw;
      animateUnit(u, dt);
    }
  }
}

// ------------------------------------------------------------------ weapons & projectiles
const projMats = new Map();
function projectileMaterial(color) {
  if (!projMats.has(color)) projMats.set(color, new THREE.MeshBasicMaterial({ color, toneMapped: false }));
  return projMats.get(color);
}

function spawnProjectile(src, target, mx, my, mz, tx, ty, tz, w, opt) {
  const mesh = new THREE.Mesh(PROJ_GEO, projectileMaterial(opt.color));
  mesh.position.set(mx, my, mz);
  mesh.scale.setScalar(opt.meshScale || 0.22);
  scene.add(mesh);
  const dist = Math.hypot(tx - mx, ty - my, tz - mz);
  const dur = Math.max(0.07, dist / (w.speed || 22));
  projectiles.push({
    mesh, sx: mx, sy: my, sz: mz, tx, ty, tz, t: 0, dur, arc: opt.arc || 0,
    team: src.team, source: src, target, baseDmg: opt.dmg, splash: opt.splash || 0,
    color: opt.color, palette: opt.palette || 'fire', scale: opt.meshScale || 0.22, weaponType: w.type,
  });
}

function fireWeapon(src, target) {
  const w = src.def.weapon;
  if (!w || !target || target.dead) return;
  src.attackCd = (w.cooldown || 1) * rand(0.92, 1.1);
  src.attackAnim = 0.28;
  const isBuilding = src.kind === 'building';
  let mx, my, mz;
  if (src.mesh) {
    src.mesh.updateMatrixWorld(true);
    const muzzle = src.mesh.userData && src.mesh.userData.muzzle;
    if (muzzle) { _v1.setFromMatrixPosition(muzzle.matrixWorld); mx = _v1.x; my = _v1.y; mz = _v1.z; }
    else {
      const mh = isBuilding ? (BUILDING_HEIGHT[src.defId] || 4) * 0.6 : (src.def.height || 2.2) * 0.62;
      mx = src.x + Math.sin(src.yaw || 0) * 0.9; my = terrainHeight(src.x, src.z) + mh; mz = src.z + Math.cos(src.yaw || 0) * 0.9;
    }
  } else { mx = src.x; my = terrainHeight(src.x, src.z) + 1.5; mz = src.z; }
  const tx = target.x, ty = entityAimY(target), tz = target.z;
  const dmg = w.damage * (src.team === 'enemy' ? GAME.diff.dmgScale : 1);

  if (w.type === 'bullet') {
    effects.tracer(mx, my, mz, tx, ty, tz, 0xaef4ff, 0.07, 1.15);
    applyDamage(target, dmg, src);
    effects.burst(tx, ty, tz, { count: 2, speed: 2.4, life: 0.16, size: 0.5, colors: [0xbff4ff, 0xffffff, 0x7bd8ff], gravity: -5, up: 1, spread: 1 });
    sfx('laser', 52, 0.5);
    return;
  }
  if (w.type === 'melee' || w.type === 'cleave') {
    const col = src.team === 'enemy' ? 0xffa25a : 0xaef4ff;
    effects.tracer(mx, my, mz, tx, ty, tz, col, 0.1, 1.35);
    applyDamage(target, dmg, src);
    if (w.splash) {
      for (const other of [...units, ...buildings]) {
        if (other === target || other.dead || other.team === src.team) continue;
        if (other.team !== 'player' && other.team !== 'enemy') continue;
        if (Math.hypot(other.x - target.x, other.z - target.z) <= w.splash + other.radius * 0.5) {
          effects.tracer(mx, my, mz, other.x, entityAimY(other), other.z, col, 0.08, 1.0);
          applyDamage(other, dmg * 0.62, src);
        }
      }
    }
    effects.burst(tx, ty, tz, { count: 4, speed: 3.2, life: 0.24, size: 0.68, colors: src.team === 'enemy' ? [0xff8a4a, 0xffc27a, 0xffffff] : [0xffd27a, 0xff8a4a], gravity: -6, up: 1.2 });
    sfx(w.type === 'cleave' ? 'cleave' : 'melee', 52, 0.55);
    return;
  }

  let color = 0xffffff, arc = 0, splash = w.splash || 0, meshScale = 0.22, palette = 'fire';
  switch (w.type) {
    case 'grenade': color = 0xffb24a; arc = 2.6; meshScale = 0.24; break;
    case 'shell': color = 0xffd27a; arc = 1.25; meshScale = 0.28; break;
    case 'missile': color = 0xff8760; arc = 0.9; meshScale = 0.2; splash = Math.max(splash, 0.65); break;
    case 'spine': color = 0xffa64a; arc = 0.55; meshScale = 0.17; splash = Math.max(splash, 0.4); break;
    case 'spore': color = 0xa4ff5a; arc = 3.0; meshScale = 0.3; splash = Math.max(splash, 0.85); palette = 'swarm'; break;
    default: color = 0xffffff;
  }
  spawnProjectile(src, target, mx, my, mz, tx, ty, tz, w, { color, arc, splash, meshScale, palette, dmg });
  effects.burst(mx, my, mz, { count: 3, speed: 3.2, life: 0.15, size: 0.65, colors: [color, 0xffffff], gravity: 0, up: 0.5, spread: 1 });
  switch (w.type) {
    case 'grenade': sfx('grenade', 55, 0.65); break;
    case 'shell': sfx('cannon', 95, 0.85); if (src.team === 'player') shakeCamera(0.1); break;
    case 'missile': sfx('trade', 65, 0.65); break;
    case 'spine': sfx('spine', 55, 0.65); break;
    case 'spore': sfx('spore', 65, 0.65); break;
    default: break;
  }
}

function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.t += dt;
    const f = Math.min(1, p.t / p.dur);
    const x = lerp(p.sx, p.tx, f), z = lerp(p.sz, p.tz, f);
    const y = lerp(p.sy, p.ty, f) + Math.sin(Math.PI * f) * p.arc;
    p.mesh.position.set(x, y, z);
    p.mesh.rotation.y += dt * 9; p.mesh.rotation.x += dt * 5;
    if (Math.random() < 0.7) {
      const c = p.color;
      effects.spawnParticle(x + rand(-0.12, 0.12), y + rand(-0.12, 0.12), z + rand(-0.12, 0.12), rand(-0.5, 0.5), rand(-0.2, 0.5), rand(-0.5, 0.5), 0.24, p.scale * 1.25, c, 0, 0.94, 0.75);
    }
    if (f >= 1) {
      impactProjectile(p);
      scene.remove(p.mesh);
      projectiles.splice(i, 1);
    }
  }
}

function impactProjectile(p) {
  const { tx, ty, tz, team, target, splash, baseDmg } = p;
  // visual / sound
  if (p.weaponType === 'shell') {
    effects.explosion(tx, ty, tz, 1.35, 'fire');
    sfx('explosion', 80, 0.62);
    if (GAME.state === 'playing') shakeCamera(0.12);
  } else if (p.weaponType === 'grenade') {
    effects.explosion(tx, ty, tz, 0.82, 'fire');
    sfx('explosion', 95, 0.42);
  } else if (p.weaponType === 'missile') {
    effects.explosion(tx, ty, tz, 0.62, 'fire');
    sfx('explosion', 90, 0.36);
  } else if (p.weaponType === 'spore') {
    effects.explosion(tx, ty, tz, 0.85, 'swarm');
    sfx('explosion', 95, 0.38);
  } else {
    effects.burst(tx, ty, tz, { count: 5, speed: 3.4, life: 0.32, size: 0.72, colors: [0xffb04a, 0xff6a2a, 0xd6ff6a], gravity: -6, up: 1.2, spread: 1 });
  }
  for (const e of [...units, ...buildings]) {
    if (e.dead || e.team === team) continue;
    if (e.team !== 'player' && e.team !== 'enemy') continue;
    const d = Math.hypot(e.x - tx, e.z - tz);
    const rr = splash > 0 ? splash + e.radius * 0.55 : 0.9 + e.radius * 0.35;
    if (d > rr) continue;
    let dmg = baseDmg;
    if (e !== target && splash > 0) dmg *= clamp(1 - 0.5 * (d / rr), 0.4, 1);
    applyDamage(e, dmg, p.source, p.team);
  }
}

// ------------------------------------------------------------------ damage, death & cleanup
function applyDamage(target, amount, source, sourceTeam) {
  if (!target || target.dead || target.kind === 'node') return;
  target.hp -= amount;
  target.hitFlash = 0.16;
  const sTeam = sourceTeam || (source ? source.team : null);
  if (target.team === 'player') {
    if (target.kind === 'building' || target.defId === 'scv') {
      GAME.lastAttackAt = GAME.time;
      GAME.underAttackUntil = GAME.time + 2.8;
      const where = target.kind === 'building' ? target.def.name : 'SCV';
      DOM['ua-text'].textContent = `${where} under attack` + (source && source.def && source.team === 'enemy' ? ' — ' + source.def.name + ' strike' : '');
      DOM['under-attack'].classList.add('show');
      if (GAME.time - GAME.lastAlarmAt > 4.2) { GAME.lastAlarmAt = GAME.time; sfx('alarm', 0, 0.5); }
    }
    // idle defenders retaliate automatically
    if (target.kind === 'unit' && source && !source.dead && source.team === 'enemy' && target.order.type === 'idle' && (target.def.weapon.acquire || 0) > 0) {
      const d = Math.hypot(target.x - source.x, target.z - source.z);
      if (d <= Math.max((target.def.weapon.acquire || 0) * 1.5, 10)) {
        target.order.target = source; target.order.scanT = 0.25; clearPath(target);
      }
    }
  } else if (target.team === 'enemy') {
    // wake nearby Swarm defenders when attacked by player combat units
    if (source && source.team === 'player' && source.kind === 'unit' && source.defId !== 'scv' && !source.dead) {
      for (const u of units) {
        if (u.dead || u.team !== 'enemy' || u.order.type !== 'idle') continue;
        if (Math.hypot(u.x - source.x, u.z - source.z) < 26) {
          u.order.target = source; u.order.scanT = 0.3; clearPath(u);
        }
      }
    }
    if (sTeam !== 'enemy') {
      // (no persistent aggro flag needed beyond guard scan)
    }
  }
  if (target.hp <= 0) killEntity(target, source);
}

function killEntity(e, source) {
  if (!e || e.dead) return;
  e.dead = true; e.hp = 0;
  const px = e.x, pz = e.z, py = terrainHeight(px, pz);
  if (e.kind === 'unit') {
    if (e.team === 'enemy') { GAME.stats.kills++; if (e.isWave) GAME.stats.waveKills++; }
    else if (e.team === 'player') GAME.stats.lost++;
    if (e.order && e.order.type === 'build') {
      const b = e.order.building;
      if (b && b.builder === e) b.builder = null;
    }
    const big = e.defId === 'ultralisk' || e.defId === 'tank';
    const mid = e.defId === 'hydralisk' || e.defId === 'marauder';
    effects.explosion(px, py + 1.0, pz, big ? 1.4 : mid ? 0.8 : 0.55, e.team === 'enemy' ? 'swarm' : 'blue');
    sfx(big ? 'bigExplosion' : 'explosion', 110, big ? 0.55 : 0.28);
    if (big) shakeCamera(0.18);
    if (e.team === 'player' && (e.defId === 'tank' || e.defId === 'marauder' || e.defId === 'scv')) {
      if (e.defId === 'scv') toast('An SCV has been lost.', 'warn', 'skull');
      else toast(`${e.def.name} lost.`, 'warn', 'skull');
    }
  } else if (e.kind === 'building') {
    if (e.team === 'enemy') GAME.stats.structures++;
    const sc = e.defId === 'hive' ? 2.7 : e.defId === 'commandcenter' ? 2.2 : (e.defId === 'barracks' || e.defId === 'factory') ? 1.75 : 1.3;
    effects.explosion(px, py + 1.7, pz, sc, e.team === 'enemy' ? 'swarm' : 'fire');
    const ox = rand(-e.radius * 0.45, e.radius * 0.45), oz = rand(-e.radius * 0.45, e.radius * 0.45);
    effects.explosion(px + ox, py + 2.1, pz + oz, sc * 0.68, e.team === 'enemy' ? 'swarm' : 'fire');
    effects.shockwave(px, py + 0.25, pz, e.team === 'enemy' ? 0xff7b2a : 0xffc066, 1.2, Math.max(5, e.radius * 3.2), 0.7);
    for (let i = 0; i < 5; i++) effects.smoke(px + rand(-e.radius * 0.6, e.radius * 0.6), py + 1.4 + rand(0, 2), pz + rand(-e.radius * 0.6, e.radius * 0.6), rand(2.2, 3.4), rand(1.6, 2.8), 0.62);
    sfx(sc > 2 ? 'bigExplosion' : 'explosion', 140, 0.72);
    shakeCamera(e.team === 'enemy' ? Math.min(1.0, sc * 0.34) : 0.4);
    grid.setDynamicRect(e.x, e.z, e.size[0], e.size[1], false);
    if (e.geyser) e.geyser.occupied = null;
    if (e.builder) { const w = e.builder; e.builder = null; finishBuilder(w, e); }
    if (e.team === 'enemy') {
      toast(`${e.def.name} destroyed!`, 'success', 'trophy');
      if (e.defId === 'hive') { GAME.flags.hiveDown = true; setAdvisor('The Hive has fallen! Destroy the remaining Swarm structures to secure the valley.', 'target'); }
    } else {
      toast(`${e.def.name} lost!`, 'danger', 'alert');
      if (e.defId === 'commandcenter') setAdvisor('Command Center lost! If no structures remain, the frontier falls.', 'alert');
      else if (e.defId === 'refinery') setAdvisor('Refinery lost — Vespene gas harvesting is offline until you build another on a geyser.', 'gas');
    }
  }
  if (e.mesh) scene.remove(e.mesh);
  disposeDecor(e);
  if (selection.includes(e)) { selection = selection.filter((s) => s !== e); selectionDirty = true; commandsDirty = true; }
  if (hoverEntity === e) hoverEntity = null;
  hudDirty = true;
}

function purgeDead() {
  let dirty = false;
  if (units.some((u) => u.dead)) { units = units.filter((u) => !u.dead); dirty = true; }
  if (buildings.some((b) => b.dead)) { buildings = buildings.filter((b) => !b.dead); dirty = true; }
  if (nodes.some((n) => n.dead)) { nodes = nodes.filter((n) => !n.dead); dirty = true; }
  if (selection.some((e) => e.dead)) { selection = selection.filter((e) => !e.dead); selectionDirty = true; commandsDirty = true; }
  if (dirty) { hudDirty = true; }
}

// ------------------------------------------------------------------ UI sync, modals & sound
function updateAllUI(force = false) {
  if (hudDirty || force) {
    updateHud();
    hudDirty = false;
  }
  if (selectionDirty || force) {
    renderSelection();
    selectionDirty = false;
  } else {
    updateSelectionLive();
  }
  if (commandsDirty || force) {
    renderCommands();
    commandsDirty = false;
  }
}

function openHelp() {
  if (GAME.state !== 'playing' && GAME.state !== 'paused') return;
  GAME.helpWasPlaying = GAME.state === 'playing';
  if (GAME.helpWasPlaying) GAME.state = 'paused';
  keysDown.clear();
  DOM['help-screen'].classList.remove('hidden');
  sfx('ui');
}
function closeHelp() {
  if (DOM['help-screen'].classList.contains('hidden')) return;
  DOM['help-screen'].classList.add('hidden');
  if (GAME.helpWasPlaying) {
    GAME.helpWasPlaying = false;
    if (GAME.state === 'paused') GAME.state = 'playing';
  }
  sfx('ui');
}

function togglePause(pressed = true) {
  if (DOM['help-screen'].classList.contains('hidden') === false) { closeHelp(); return; }
  if (GAME.state === 'playing') {
    GAME.state = 'paused';
    keysDown.clear();
    if (pressed) DOM['pause-screen'].classList.remove('hidden');
    sfx('ui');
  } else if (GAME.state === 'paused') {
    GAME.state = 'playing';
    DOM['pause-screen'].classList.add('hidden');
    sfx('click');
  }
}

function toggleSound() {
  sound.init();
  sound.setMuted(!sound.muted);
  DOM['btn-sound'].innerHTML = icon(sound.muted ? 'soundOff' : 'soundOn');
  if (!sound.muted) sfx('ui');
  toast(sound.muted ? 'Audio muted.' : 'Audio online.', 'info', sound.muted ? 'soundOff' : 'soundOn');
}

function syncDifficultyUI() {
  const cards = DOM['difficulty-cards'];
  if (!cards) return;
  for (const card of cards.querySelectorAll('.diff-card')) {
    const on = card.dataset.diff === GAME.difficultyKey;
    card.classList.toggle('active', on);
    card.setAttribute('aria-checked', on ? 'true' : 'false');
  }
  renderServiceRecord();
}

function readServiceRecord(diffKey) {
  try {
    const hist = JSON.parse(localStorage.getItem('sc3d_history_v1') || '{}');
    const rec = hist[diffKey];
    if (!rec) return { wins: 0, losses: 0, bestTime: 0 };
    return { wins: rec.wins || 0, losses: rec.losses || 0, bestTime: rec.bestTime || 0 };
  } catch { return { wins: 0, losses: 0, bestTime: 0 }; }
}

function renderServiceRecord() {
  const el = DOM['service-record-text'];
  if (!el) return;
  const diff = DIFFICULTIES[GAME.difficultyKey] || DIFFICULTIES.veteran;
  const rec = readServiceRecord(GAME.difficultyKey);
  if (!rec.wins && !rec.losses) { el.textContent = `${diff.name.toUpperCase()} // NO DEPLOYMENTS YET — FIRST CONTACT PENDING`; return; }
  const parts = [];
  if (rec.wins) parts.push(`${rec.wins} VICTOR${rec.wins === 1 ? 'Y' : 'IES'}`);
  if (rec.losses) parts.push(`${rec.losses} DEFEAT${rec.losses === 1 ? '' : 'S'}`);
  if (rec.bestTime) parts.push(`BEST ${formatTime(rec.bestTime)}`);
  el.textContent = `${diff.name.toUpperCase()} // ${parts.join(' · ')}`;
}

function abortToTitle() {
  const key = GAME.difficultyKey;
  sound.init();
  DOM['pause-screen'].classList.add('hidden');
  DOM['help-screen'].classList.add('hidden');
  DOM['end-screen'].classList.add('hidden');
  setupTitleScene();
  GAME.difficultyKey = DIFFICULTIES[key] ? key : 'veteran';
  GAME.diff = DIFFICULTIES[GAME.difficultyKey];
  syncDifficultyUI();
  sfx('ui');
}

// ------------------------------------------------------------------ construction, production & defenses
function completeBuilding(b) {
  if (!b || b.dead || b.built) return;
  b.built = true;
  b.progress = 1;
  b.hp = b.maxHp;
  if (b.mesh) b.mesh.scale.set(1, 1, 1);
  const py = terrainHeight(b.x, b.z);
  effects.flash(b.x, py + 2.2, b.z, b.team === 'player' ? 0x7fe6ff : 0xff8a4a, 13, 0.4);
  effects.shockwave(b.x, py + 0.2, b.z, b.team === 'player' ? 0x63dcff : 0xff7b2a, 1.5, Math.max(4, b.radius * 2.7), 0.62);
  effects.burst(b.x, py + 1.4, b.z, { count: 16, speed: 4.4, life: 0.65, size: 0.85, colors: b.team === 'player' ? [0x8fe6ff, 0x55ffa6, 0xffffff] : [0xffb04a, 0xff5a2a, 0xb04aff], gravity: -5, up: 2.6, spread: 1.3 });
  if (b.team !== 'player') { selectionDirty = commandsDirty = true; return; }
  const w = b.builder;
  if (w) finishBuilder(w, b);
  sfx('complete', 0, 0.85);
  toast(`${b.def.name} complete.`, 'success', 'target');
  if (b.defId === 'barracks') setAdvisor('Barracks online — train Marines and Marauders, and unlock the Factory and Missile Turret.', 'marine');
  else if (b.defId === 'factory') setAdvisor('Factory online — build Siege Tanks for long-range splash artillery.', 'tank');
  else if (b.defId === 'refinery') setAdvisor('Refinery online — right-click it with an SCV to begin harvesting Vespene gas.', 'gas');
  else if (b.defId === 'supplydepot') setAdvisor('Supply Depot complete — your supply cap has increased.', 'supply');
  else if (b.defId === 'turret') setAdvisor('Missile Turret online — it will engage Swarm units automatically.', 'turret');
  selectionDirty = commandsDirty = hudDirty = true;
}

function finishConstructionUnits(b) {
  // reserved for future multi-builder support
}

function updateProduction(b, dt) {
  if (!b.built || !b.queue.length) { b.working = false; return; }
  const unitId = b.queue[0];
  const def = UNIT_DEFS[unitId];
  if (!def) { b.queue.shift(); b.prodTimer = 0; return; }
  b.working = true;
  b.prodTimer += dt;
  if (b.prodTimer < def.buildTime) return;
  b.queue.shift();
  b.prodTimer = 0;
  const rally = b.rally || { x: b.x + 4, z: b.z + 2, node: null, nodeType: null };
  const sp = unitSpawnPoint(b, rally.x, rally.z);
  // Fan new units out around the rally point in formation so a queue does not stack them on one tile.
  const spawnN = (b.spawnCount = (b.spawnCount || 0) + 1);
  const spacing = Math.max(1.25, UNIT_DEFS[unitId].radius * 2.6);
  let destX = clamp(sp.x, -53, 53), destZ = clamp(sp.z, -53, 53);
  for (let k = 0; k < 24; k++) {
    const slot = formationSlot((spawnN - 1 + k) % 24);
    const cx = clamp(rally.x + slot[0] * spacing, -53, 53), cz = clamp(rally.z + slot[1] * spacing, -53, 53);
    if (!grid.isBlockedAt(cx, cz)) { destX = cx; destZ = cz; break; }
  }
  const yaw = Math.atan2(rally.x - b.x, rally.z - b.z);
  const u = makeUnit(unitId, b.team, destX, destZ, { yaw });
  if (unitId !== 'scv') { u.order = { type: 'idle', ax: destX, az: destZ, target: null, scanT: rand(0.2, 0.5), scanR: u.def.weapon.acquire || 0, leashR: 15 }; }
  const py = terrainHeight(u.x, u.z);
  effects.shockwave(u.x, py + 0.18, u.z, b.team === 'player' ? 0x63dcff : 0xff7b2a, 0.5, 1.9, 0.45);
  effects.burst(u.x, py + 1.0, u.z, { count: 7, speed: 2.6, life: 0.4, size: 0.6, colors: [0x9fe8ff, 0xffffff, 0xffc66a], gravity: -4, up: 2.0, spread: 0.9 });
  if (b.team === 'player') {
    GAME.stats.trained++;
    if (unitId === 'scv' && rally.node && !rally.node.dead) {
      let ok = false;
      if (rally.nodeType === 'mineral' && rally.node.kind === 'node' && rally.node.nodeKind === 'mineral' && rally.node.amount > 0) ok = orderHarvest(u, rally.node, true);
      else if (rally.nodeType === 'gas' && rally.node.kind === 'building' && rally.node.defId === 'refinery' && rally.node.built) ok = orderHarvest(u, rally.node, true);
      if (!ok) orderMove(u, destX, destZ);
    }
    // Combat units are already standing at their formation slot around the rally point.
    setAdvisor(`${def.name} ready for deployment.`, def.icon);
  }
  sfx('spawn', 70, 0.62);
  if (unitId === 'tank') sfx('trade', 120, 0.45);
  selectionDirty = commandsDirty = hudDirty = true;
}

function buildingAimAngle(b) {
  const w = b.def.weapon;
  if (!w) return null;
  const t = b.target;
  if (!t || t.dead) return null;
  const d = Math.hypot(t.x - b.x, t.z - b.z);
  if (d > (w.range || 0) + t.radius * 1.2 + 1.5) return null;
  return Math.atan2(t.x - b.x, t.z - b.z);
}

function updateDefenseBuilding(b, dt) {
  const w = b.def.weapon;
  if (!w) return;
  let t = b.target;
  const reach = (w.range || 0) + (t ? t.radius * 0.82 : 0);
  if (t && (t.dead || Math.hypot(t.x - b.x, t.z - b.z) > reach + 0.8)) {
    t = null; b.target = null;
  }
  if (!t) {
    b.scanT -= dt;
    if (b.scanT <= 0) {
      b.scanT = 0.2 + Math.random() * 0.14;
      const found = findTargetNear(b.team, b.x, b.z, w.acquire || w.range || 8, true, true);
      if (found) { b.target = found; t = found; }
    }
  } else if (b.attackCd <= 0) {
    fireWeapon(b, t);
  }
}

function updateBuildings(dt) {
  for (const b of buildings) {
    if (b.dead) continue;
    b.animT += dt;
    b.attackCd = Math.max(0, b.attackCd - dt);
    if (b.hitFlash > 0) b.hitFlash -= dt;

    if (!b.built) {
      if (b.team === 'player') {
        const w = b.builder;
        const active = !!(w && !w.dead && w.order && w.order.type === 'build' && w.order.building === b && w.working);
        b.working = active;
        if (active) {
          const prev = b.progress;
          b.progress = Math.min(1, b.progress + dt / Math.max(1, b.def.buildTime));
          b.hp = Math.min(b.maxHp, b.hp + b.maxHp * 0.9 * (b.progress - prev));
          if (Math.random() < dt * 8) {
            const rx = b.x + rand(-b.size[0] * 0.36, b.size[0] * 0.36);
            const rz = b.z + rand(-b.size[1] * 0.36, b.size[1] * 0.36);
            effects.burst(rx, terrainHeight(rx, rz) + 0.7 + b.progress * 1.8, rz, { count: 2, speed: 2.5, life: 0.42, size: 0.55, colors: [0xffd27a, 0xffb347, 0x9fe8ff], gravity: -5, up: 1.7, spread: 0.7 });
            sfx('build', 120, 0.45);
          }
          if (b.progress >= 1) completeBuilding(b);
        }
      } else {
        const prev = b.progress;
        b.progress = Math.min(1, b.progress + dt / Math.max(1, b.def.buildTime || 1));
        b.hp = Math.min(b.maxHp, b.hp + b.maxHp * 0.9 * (b.progress - prev));
        if (b.progress >= 1) completeBuilding(b);
      }
      if (b.dead) continue;
    } else {
      b.working = false;
      updateProduction(b, dt);
      if (b.def.weapon) updateDefenseBuilding(b, dt);
    }
    animateBuilding(b, dt);
  }
}

// ------------------------------------------------------------------ visual animation
function setArmBase(arm) {
  if (arm.userData.baseX === undefined) arm.userData.baseX = arm.rotation.x;
  return arm.userData.baseX;
}
function animateUnit(u, dt) {
  const mesh = u.mesh;
  if (!mesh) return;
  const ud = mesh.userData || {};
  const t = u.animT;
  const moving = u.moving;
  const working = u.working;
  const bob = ud.bob;
  const attack = Math.max(0, u.attackAnim || 0) / 0.28;

  switch (u.defId) {
    case 'scv': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 11)) * 0.07 : (working ? Math.sin(t * 8) * 0.03 : Math.sin(t * 2.2) * 0.012);
        bob.rotation.z = moving ? Math.sin(t * 11) * 0.025 : 0;
      }
      if (ud.arms) {
        for (let i = 0; i < ud.arms.length; i++) {
          const arm = ud.arms[i];
          const base = setArmBase(arm);
          arm.rotation.x = base + Math.sin(t * (working ? 9 : 2.1) + i * 1.7) * (working ? 0.34 : 0.07);
        }
      }
      if (ud.cargo) ud.cargo.visible = u.cargo > 0;
      break;
    }
    case 'marine': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 12)) * 0.06 : Math.sin(t * 2.3) * 0.012;
        bob.rotation.z = moving ? Math.sin(t * 12) * 0.02 : 0;
      }
      if (ud.rifle) ud.rifle.rotation.x = -attack * 0.16 + (moving ? Math.sin(t * 6) * 0.03 : 0);
      break;
    }
    case 'marauder': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 9.5)) * 0.065 : Math.sin(t * 1.9) * 0.014;
        bob.rotation.z = moving ? Math.sin(t * 9.5) * 0.022 : 0;
      }
      if (ud.rifle) ud.rifle.rotation.x = -attack * 0.22;
      break;
    }
    case 'tank': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 7.5)) * 0.035 : 0;
        bob.rotation.z = moving ? Math.sin(t * 7.5) * 0.014 : 0;
      }
      if (ud.turret) {
        const aim = u.target && !u.target.dead ? Math.atan2(u.target.x - u.x, u.target.z - u.z) - u.yaw : 0;
        ud.turret.rotation.y += angleDelta(ud.turret.rotation.y, aim) * Math.min(1, dt * 4.5);
      }
      break;
    }
    case 'zergling': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 14)) * 0.07 : Math.sin(t * 2.8) * 0.014;
        bob.rotation.x = moving ? Math.sin(t * 14) * 0.03 : 0;
      }
      if (ud.legs) for (let i = 0; i < ud.legs.length; i++) {
        const leg = ud.legs[i]; const base = setArmBase(leg);
        leg.rotation.x = base + (moving ? Math.sin(t * 14 + (i % 2 ? Math.PI : 0)) * 0.55 : 0);
      }
      if (ud.arms) for (let i = 0; i < ud.arms.length; i++) {
        const arm = ud.arms[i]; const base = setArmBase(arm);
        arm.rotation.x = base + Math.sin(t * (attack > 0.05 ? 16 : 3.2) + i * 1.5) * (attack > 0.05 ? 0.45 : 0.09);
      }
      break;
    }
    case 'hydralisk': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 10)) * 0.06 : Math.sin(t * 2.1) * 0.02;
        bob.rotation.z = moving ? Math.sin(t * 10) * 0.035 : Math.sin(t * 1.4) * 0.015;
      }
      if (ud.hood) { const b0 = setArmBase(ud.hood); ud.hood.rotation.x = b0 + Math.sin(t * 2.2) * 0.045 - attack * 0.08; }
      if (ud.arms) for (let i = 0; i < ud.arms.length; i++) {
        const arm = ud.arms[i]; const base = setArmBase(arm);
        arm.rotation.x = base + Math.sin(t * (attack > 0.05 ? 14 : 2.6) + i * 1.4) * (attack > 0.05 ? 0.32 : 0.08);
      }
      break;
    }
    case 'ultralisk': {
      if (bob) {
        bob.position.y = moving ? Math.abs(Math.sin(t * 7)) * 0.085 : Math.sin(t * 1.6) * 0.02;
        bob.rotation.z = moving ? Math.sin(t * 7) * 0.025 : 0;
      }
      if (ud.legs) for (let i = 0; i < ud.legs.length; i++) {
        const leg = ud.legs[i]; const base = setArmBase(leg);
        leg.rotation.x = base + (moving ? Math.sin(t * 7 + (i % 2 ? Math.PI : 0)) * 0.36 : 0);
      }
      if (ud.arms) for (let i = 0; i < ud.arms.length; i++) {
        const arm = ud.arms[i]; const base = setArmBase(arm);
        arm.rotation.x = base + Math.sin(t * (attack > 0.05 ? 8 : 1.8) + i * 1.6) * (attack > 0.05 ? 0.5 : 0.1);
      }
      break;
    }
    default: break;
  }
}

function animateBuilding(b, dt) {
  const mesh = b.mesh;
  if (!mesh) return;
  const ud = mesh.userData || {};
  const now = performance.now() * 0.001;
  const t = b.animT;
  if (!b.built) {
    const p = clamp(b.progress, 0, 1);
    const pulse = b.working ? Math.sin(now * 12 + b.id) * 0.014 : Math.sin(now * 2.2 + b.id) * 0.005;
    mesh.scale.set(0.9 + 0.1 * p, 0.5 + 0.5 * p + pulse, 0.9 + 0.1 * p);
    return;
  }
  mesh.scale.set(1, 1, 1);
  const aim = buildingAimAngle(b);
  switch (ud.kind) {
    case 'commandcenter':
      if (ud.radar) ud.radar.rotation.y = now * 0.85;
      if (ud.beacon) {
        const s = 1 + Math.sin(now * 3.8) * 0.2;
        ud.beacon.scale.setScalar(s);
      }
      break;
    case 'factory':
      if (ud.crane) ud.crane.rotation.y = Math.sin(now * 0.65) * 0.55 + 0.25;
      break;
    case 'refinery':
      if (ud.flare) {
        const s = 0.85 + Math.sin(now * 7.5 + b.id) * 0.22;
        ud.flare.scale.set(1, s, 1);
      }
      break;
    case 'turret':
      if (ud.turret) {
        const want = aim !== null ? aim : Math.sin(now * 0.35 + b.id) * 0.55;
        ud.turret.rotation.y += angleDelta(ud.turret.rotation.y, want) * Math.min(1, dt * 7);
        if (b.attackAnim > 0) { ud.turret.position.z = -Math.max(0, b.attackAnim) * 0.5; }
      }
      break;
    case 'hive': {
      const pulse = 1 + Math.sin(now * 1.7) * 0.055;
      if (ud.maw) { ud.maw.scale.set(pulse, pulse, 1); ud.maw.rotation.z = Math.sin(now * 0.6) * 0.06; }
      if (ud.glowDisc) ud.glowDisc.scale.setScalar(1 + Math.sin(now * 2.2) * 0.08);
      if (ud.tentacles) for (let i = 0; i < ud.tentacles.length; i++) {
        ud.tentacles[i].rotation.x = Math.sin(now * 1.15 + i * 1.1) * 0.11;
        ud.tentacles[i].rotation.z = Math.cos(now * 0.8 + i * 0.7) * 0.06;
      }
      break;
    }
    case 'spawningpool':
      if (ud.bubbles) for (let i = 0; i < ud.bubbles.length; i++) {
        const s = 0.8 + 0.35 * (0.5 + 0.5 * Math.sin(now * (2.4 + (i % 3) * 0.45) + i * 1.37));
        ud.bubbles[i].scale.set(s, s * 0.9, s);
      }
      if (ud.liquid) ud.liquid.rotation.y = now * 0.25;
      break;
    case 'hydraden':
      if (ud.maw) {
        const s = 1 + Math.sin(now * 2.3 + b.id) * 0.06;
        ud.maw.scale.set(1, s, 1);
      }
      break;
    case 'sporecolony':
      if (ud.head) {
        const want = aim !== null ? aim : Math.sin(now * 0.4 + b.id) * 0.5;
        ud.head.rotation.y += angleDelta(ud.head.rotation.y, want) * Math.min(1, dt * 6);
        const s = 0.92 + Math.sin(now * 2.6 + b.id) * 0.08;
        ud.head.position.y = 2.75 + Math.sin(now * 1.9 + b.id) * 0.08;
        ud.head.scale.set(s, 1, s);
      }
      break;
    default: break;
  }
}

function animateNode(n, dt) {
  if (!n || n.dead || !n.mesh) return;
  const ud = n.mesh.userData || {};
  const t = n.animT;
  if (n.nodeKind === 'mineral') {
    if (ud.crystals) {
      for (let i = 0; i < ud.crystals.length; i++) {
        const c = ud.crystals[i];
        const base = c.userData.baseRotY === undefined ? (c.userData.baseRotY = c.rotation.y) : c.userData.baseRotY;
        c.rotation.y = base + Math.sin(t * 0.55 + i * 1.3) * 0.09;
      }
    }
    n.mesh.scale.y = 1 + Math.sin(t * 1.3 + n.id) * 0.012;
  } else if (n.nodeKind === 'geyser') {
    if (ud.vents) {
      for (let i = 0; i < ud.vents.length; i++) {
        const v = ud.vents[i];
        const s = 0.86 + 0.2 * Math.sin(t * (2.0 + i * 0.35) + i * 1.7);
        v.scale.set(s * 0.85, s * 1.35, s * 0.85);
        v.position.y = 1.0 + i * 0.42 + Math.sin(t * 1.4 + i) * 0.1;
      }
    }
    if (ud.glowDisc) ud.glowDisc.material.opacity = 0.38 + Math.sin(t * 2.1) * 0.12;
  }
}

function animateAmbient(dt) {
  for (const n of nodes) { if (!n.dead) { n.animT += dt; animateNode(n, dt); } }
  for (const b of buildings) { if (!b.dead) { b.animT += dt; animateBuilding(b, dt); } }
}

function updateHover(dt) {
  if (GAME.state !== 'playing' || !pointer.inside || drag || dragCam || minimapDrag) { hoverEntity = null; return; }
  const top = document.elementFromPoint(pointer.x, pointer.y);
  if (top !== canvas) { hoverEntity = null; return; }
  hoverEntity = pickEntityAtScreen(pointer.x, pointer.y);
}

function updateDecorations(dt) {
  const playing = GAME.state === 'playing';
  // resource nodes
  for (const n of nodes) {
    if (n.dead) continue;
    animateNode(n, dt);
    if (!n.ring) continue;
    const sel = playing && selection.includes(n);
    const hov = playing && hoverEntity === n;
    n.ring.visible = !!(sel || hov);
    if (n.ring.visible) {
      n.ring.position.set(n.x, terrainHeight(n.x, n.z) + 0.14, n.z);
      n.ring.scale.setScalar(n.radius * (sel ? 1.72 : 1.48) + Math.sin(performance.now() * 0.004) * 0.05);
      n.ring.material.color.setHex(n.nodeKind === 'mineral' ? COLORS.mineral : COLORS.gas);
      n.ring.material.opacity = sel ? 0.95 : 0.5;
    }
  }
  // units and buildings
  for (const e of aliveEntities()) {
    if (e.dead) continue;
    const selected = playing && selection.includes(e);
    const hovered = playing && hoverEntity === e;
    if (e.ring) {
      e.ring.visible = !!(selected || hovered);
      if (e.ring.visible) {
        e.ring.position.set(e.x, terrainHeight(e.x, e.z) + 0.1, e.z);
        const scale = e.kind === 'building' ? e.radius * 1.04 + 0.55 : e.radius * 1.72 + 0.35;
        e.ring.scale.setScalar(scale + (selected ? Math.sin(performance.now() * 0.0045) * 0.04 : 0));
        e.ring.material.color.setHex(selected ? (e.team === 'enemy' ? 0xffb35c : TEAM_RING[e.team] || TEAM_RING.neutral) : 0xd8f2ff);
        e.ring.material.opacity = selected ? 0.95 : 0.45;
      }
    }
    if (e.barGroup) {
      const under = e.kind === 'building' && !e.built;
      const damaged = e.hp < e.maxHp - 0.05;
      const show = playing && (selected || hovered || under || damaged);
      e.barGroup.visible = show;
      if (show) {
        let ratio, color;
        if (under) { ratio = clamp(e.progress, 0.02, 1); color = 0x63dcff; }
        else {
          ratio = clamp(e.hp / e.maxHp, 0, 1);
          color = e.team === 'enemy' ? 0xff5c5c : (ratio > 0.55 ? 0x55ffa6 : ratio > 0.28 ? 0xffbe55 : 0xff5c5c);
        }
        e.barFill.scale.x = Math.max(0.001, e.barW * ratio);
        e.barFill.position.x = -(1 - ratio) * e.barW * 0.5;
        e.barFill.material.color.setHex(color);
        e.barGroup.position.set(e.x, terrainHeight(e.x, e.z) + (e.barY || 2.8) + (e.kind === 'building' && !e.built ? 0.4 : 0), e.z);
        e.barGroup.quaternion.copy(camera.quaternion);
      }
    }
  }
}

// ------------------------------------------------------------------ minimap
let minimapBg = null;
let minimapCtx = null;
let minimapClockLive = 0;

function buildMinimapBackground() {
  const c = document.createElement('canvas');
  c.width = c.height = 252;
  const g = c.getContext('2d');
  const img = g.createImageData(252, 252);
  const data = img.data;
  for (let py = 0; py < 252; py++) {
    for (let px = 0; px < 252; px++) {
      const x = (px + 0.5) / 252 * 126 - 63;
      const z = (py + 0.5) / 252 * 126 - 63;
      const h = terrainHeight(x, z);
      const edge = Math.max(Math.abs(x), Math.abs(z));
      const elev = clamp((h + 2.2) / 10.5, 0, 1);
      let r = 16 + elev * 28, gg = 34 + elev * 48, b = 46 + elev * 46;
      // rocky rim brightens slightly
      if (edge > 53) { const e = clamp((edge - 53) / 9, 0, 1); r += e * 25; gg += e * 24; b += e * 22; }
      // tint bases for orientation
      const dp = Math.hypot(x - MAP.playerBase.x, z - MAP.playerBase.z);
      const de = Math.hypot(x - MAP.enemyBase.x, z - MAP.enemyBase.z);
      if (dp < 19) { const w = (1 - dp / 19) * 0.42; r += 8 * w; gg += 42 * w; b += 76 * w; }
      if (de < 21) { const w = (1 - de / 21) * 0.42; r += 88 * w; gg += 12 * w; b += 24 * w; }
      const i = (py * 252 + px) * 4;
      data[i] = clamp(r, 0, 255); data[i + 1] = clamp(gg, 0, 255); data[i + 2] = clamp(b, 0, 255); data[i + 3] = 245;
    }
  }
  g.putImageData(img, 0, 0);
  minimapBg = c;
}

function drawMinimap() {
  const cv = DOM['minimap'];
  if (!cv) return;
  if (!minimapCtx) minimapCtx = cv.getContext('2d');
  const ctx = minimapCtx;
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  if (minimapBg) ctx.drawImage(minimapBg, 0, 0, W, H);
  else { ctx.fillStyle = '#0a1a2a'; ctx.fillRect(0, 0, W, H); }
  const S = W / MAP.size;
  const mx = (x) => (x + MAP.half) * S;
  const my = (z) => (z + MAP.half) * S;

  // subtle sector grid + playable boundary
  ctx.save();
  ctx.strokeStyle = 'rgba(130, 220, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let k = 1; k < 6; k++) {
    ctx.beginPath(); ctx.moveTo((W / 6) * k, 0); ctx.lineTo((W / 6) * k, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, (H / 6) * k); ctx.lineTo(W, (H / 6) * k); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(150, 230, 255, 0.26)';
  ctx.lineWidth = 2;
  ctx.strokeRect(mx(-MAP.playable), my(-MAP.playable), MAP.playable * 2 * S, MAP.playable * 2 * S);

  // resource nodes
  for (const n of nodes) {
    if (n.dead) continue;
    const px = mx(n.x), py = my(n.z);
    if (n.nodeKind === 'mineral') {
      ctx.fillStyle = n.rich ? '#62e3ff' : '#50b7d8';
      ctx.beginPath(); ctx.arc(px, py, n.rich ? 3.3 : 2.7, 0, TAU); ctx.fill();
    } else if (n.amount > 0) {
      ctx.fillStyle = n.occupied ? '#b9ffd7' : '#5dff9b';
      ctx.beginPath(); ctx.arc(px, py, 3.6, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(4, 20, 14, 0.8)'; ctx.lineWidth = 1; ctx.stroke();
    }
  }

  // buildings
  for (const b of buildings) {
    if (b.dead) continue;
    const px = mx(b.x), py = my(b.z);
    const size = clamp(Math.max(b.size[0], b.size[1]) * S * (b.kind === 'building' ? 0.66 : 1), 5, 17);
    if (b.team === 'player') {
      ctx.fillStyle = b.built ? '#3f9dff' : 'rgba(90, 170, 255, 0.38)';
      ctx.strokeStyle = b.built ? '#bfe7ff' : '#75c7ff';
    } else {
      ctx.fillStyle = b.defId === 'hive' ? '#ff3a4b' : '#d33a3f';
      ctx.strokeStyle = '#ffd0bd';
    }
    ctx.lineWidth = b.defId === 'hive' ? 2.2 : 1.2;
    ctx.fillRect(px - size / 2, py - size / 2, size, size);
    ctx.strokeRect(px - size / 2, py - size / 2, size, size);
  }

  // units
  for (const u of units) {
    if (u.dead) continue;
    const px = mx(u.x), py = my(u.z);
    const r = u.defId === 'ultralisk' || u.defId === 'tank' ? 4.1 : u.defId === 'scv' ? 2.2 : 2.8;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, TAU);
    if (u.team === 'player') { ctx.fillStyle = u.defId === 'scv' ? '#9fe9ff' : '#e8fbff'; ctx.fill(); }
    else { ctx.fillStyle = u.isWave ? '#ffb04a' : '#ff6a55'; ctx.fill(); }
  }

  // selected entities
  if (selection.length) {
    ctx.strokeStyle = '#8dffc9';
    ctx.lineWidth = 2;
    for (const e of selection) {
      if (!e || e.dead) continue;
      const px = mx(e.x), py = my(e.z);
      const r = e.kind === 'building' ? Math.max(7, e.radius * S * 0.75) : 6;
      ctx.beginPath(); ctx.arc(px, py, r + Math.sin(performance.now() * 0.006) * 1.2, 0, TAU); ctx.stroke();
    }
  }

  // camera view footprint
  if (GAME.state !== 'title') {
    const { w, h } = viewSize();
    const corners = [groundAtScreen(0, 0), groundAtScreen(w, 0), groundAtScreen(w, h), groundAtScreen(0, h)];
    ctx.beginPath();
    corners.forEach((p, i) => {
      const px = clamp(mx(p.x), 0, W), py = clamp(my(p.z), 0, H);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(150, 232, 255, 0.09)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(205, 245, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // wave threat marker
  if (GAME.state === 'playing' && GAME.waveTimer > 0 && GAME.waveTimer <= 12 && !GAME.flags.hiveDown) {
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.01);
    ctx.strokeStyle = `rgba(255, 96, 78, ${0.35 + pulse * 0.5})`;
    ctx.lineWidth = 3;
    const hx = mx(MAP.enemyBase.x), hy = my(MAP.enemyBase.z);
    ctx.beginPath(); ctx.arc(hx, hy, 12 + pulse * 7, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

function minimapPointFromEvent(e) {
  const rect = DOM['minimap'].getBoundingClientRect();
  const fx = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0, 1);
  const fy = clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0, 1);
  return { x: clamp(fx * MAP.size - MAP.half, -53, 53), z: clamp(fy * MAP.size - MAP.half, -53, 53) };
}

function onMinimapDown(e) {
  if (GAME.state !== 'playing') return;
  e.preventDefault();
  sound.init();
  minimapDrag = true;
  const p = minimapPointFromEvent(e);
  centerCamera(p.x, p.z);
  sfx('click', 60, 0.6);
}
function onMinimapMove(e) {
  if (!minimapDrag || GAME.state !== 'playing') return;
  const p = minimapPointFromEvent(e);
  centerCamera(p.x, p.z);
}

// ------------------------------------------------------------------ enemy AI & wave director
function pickWaveComposition(waveIndex) {
  const scale = GAME.diff.waveScale || 1;
  const total = Math.min(20, Math.max(3, Math.round((4 + waveIndex * 1.55) * scale)));
  let ultralisk = 0;
  if (waveIndex >= 2 && (waveIndex % 2 === 0 || waveIndex >= 5)) ultralisk = Math.min(3, 1 + Math.floor((waveIndex - 2) / 3));
  let hydralisk = Math.round(total * 0.32 + Math.min(3, waveIndex * 0.22));
  let zergling = Math.max(2, total - hydralisk - ultralisk * 2);
  return { zergling, hydralisk, ultralisk };
}

function unitSpawnPositionAround(cx, cz, rMin, rMax, angleCenter = Math.PI * 0.72) {
  for (let tries = 0; tries < 22; tries++) {
    const a = angleCenter + rand(-1.35, 1.35);
    const r = rand(rMin, rMax);
    const x = clamp(cx + Math.cos(a) * r, -51.5, 51.5);
    const z = clamp(cz + Math.sin(a) * r, -51.5, 51.5);
    if (!grid.isBlockedAt(x, z) && grid.rectFree(x, z, 1.2, 1.2)) return { x, z };
  }
  const op = grid.nearestOpen(cx, cz, 16);
  return op ? { x: op.x, z: op.z } : { x: cx, z: cz };
}

function spawnSwarmUnit(unitId, x, z, mode = 'guard') {
  const u = makeUnit(unitId, 'enemy', x, z, { yaw: Math.atan2(MAP.playerBase.x - x, MAP.playerBase.z - z) });
  u.home = { x: u.x, z: u.z };
  if (mode === 'wave') {
    u.isWave = true;
    u.order = { type: 'assault', target: null, reassessT: rand(0.05, 0.6), x: u.x, z: u.z, scanT: 0 };
  } else {
    u.order = { type: 'idle', ax: u.x, az: u.z, target: null, scanT: rand(0.1, 0.4), scanR: 22, leashR: 35 };
  }
  return u;
}

const _waveBannerTimeout = { id: 0 };
function showWaveBanner(sub) {
  DOM['wave-banner-sub'].textContent = sub;
  DOM['wave-banner'].classList.add('show');
  GAME.bannerTimer = 4.6;
}

function spawnWave() {
  if (GAME.flags.hiveDown || GAME.ended) return;
  const hive = buildings.find((b) => b.team === 'enemy' && b.defId === 'hive' && !b.dead);
  if (!hive) return;
  const comp = pickWaveComposition(GAME.waveIndex);
  const cx = hive.x - 1.5, cz = hive.z + 4.0;
  const order = [];
  for (let i = 0; i < comp.ultralisk; i++) order.push('ultralisk');
  for (let i = 0; i < comp.hydralisk; i++) order.push('hydralisk');
  for (let i = 0; i < comp.zergling; i++) order.push('zergling');
  // shuffle so ultralisks don't all spawn on one flank
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((id, i) => {
    const p = unitSpawnPositionAround(cx, cz, 6.2, 11.5, Math.PI * 0.74);
    const u = spawnSwarmUnit(id, p.x, p.z, 'wave');
    const py = terrainHeight(u.x, u.z);
    effects.shockwave(u.x, py + 0.15, u.z, 0xff7b2a, 0.5, id === 'ultralisk' ? 2.6 : 1.7, 0.5);
    effects.burst(u.x, py + 0.8, u.z, { count: 6, speed: 2.8, life: 0.5, size: 0.8, colors: [0xff8a3a, 0xffc46a, 0xb04aff], gravity: -4, up: 2.0, spread: 1 });
  });
  GAME.waveIndex++;
  GAME.waveTimer = Math.max(26, GAME.diff.waveInterval - GAME.waveIndex * GAME.diff.intervalDecay);
  const parts = [];
  if (comp.zergling) parts.push(`${comp.zergling} Zergling${comp.zergling > 1 ? 's' : ''}`);
  if (comp.hydralisk) parts.push(`${comp.hydralisk} Hydralisk${comp.hydralisk > 1 ? 's' : ''}`);
  if (comp.ultralisk) parts.push(`${comp.ultralisk} Ultralisk${comp.ultralisk > 1 ? 's' : ''}`);
  showWaveBanner(`Wave ${GAME.waveIndex}: ${parts.join(' · ')} moving on your base`);
  setAdvisor(`Swarm strike inbound! ${parts.join(', ')} are converging on your base. Build turrets, group your army and intercept them.`, 'alert');
  sfx('horn', 0, 0.9);
  sfx('wave', 400, 0.8);
  GAME.lastWaveAt = GAME.time;
  hudDirty = true;
}

function updateAI(dt) {
  if (GAME.ended) return;
  const hive = buildings.find((b) => b.team === 'enemy' && b.defId === 'hive' && !b.dead);
  if (!hive) {
    GAME.waveTimer = 0;
    return;
  }
  if (GAME.bannerTimer > 0) {
    GAME.bannerTimer -= dt;
    if (GAME.bannerTimer <= 0) DOM['wave-banner'].classList.remove('show');
  }

  // main strike waves
  GAME.waveTimer -= dt;
  if (GAME.waveTimer <= 0) {
    GAME.waveTimer = 0;
    spawnWave();
  }

  // steady reinforcement of the hive garrison
  GAME.spawnTimer -= dt;
  if (GAME.spawnTimer <= 0) {
    GAME.spawnTimer = GAME.diff.spawnEvery * rand(0.85, 1.2);
    const hasPool = hasCompletedBuilding('enemy', 'spawningpool');
    const hasDen = hasCompletedBuilding('enemy', 'hydraden');
    if (!hasPool && !hasDen) return;
    const ew = enemyUnits();
    const cap = 12 + Math.min(8, GAME.waveIndex * 2);
    if (ew.length >= cap) return;
    const room = Math.min(2, cap - ew.length);
    const canUltra = GAME.time > 240 && GAME.waveIndex >= 2 && hasPool && hasDen;
    for (let i = 0; i < room; i++) {
      let id;
      const roll = Math.random();
      if (canUltra && roll < 0.12) id = 'ultralisk';
      else if (hasDen && (!hasPool || roll < 0.42)) id = 'hydralisk';
      else id = 'zergling';
      const p = unitSpawnPositionAround(hive.x, hive.z, 8.0, 13.5, Math.PI * 0.25 + rand(-1.2, 1.2));
      spawnSwarmUnit(id, p.x, p.z, 'guard');
      effects.burst(p.x, terrainHeight(p.x, p.z) + 0.7, p.z, { count: 4, speed: 2.2, life: 0.42, size: 0.7, colors: [0xff8a3a, 0xb04aff, 0xffc46a], gravity: -3, up: 1.6, spread: 1 });
    }
    sfx('zerg', 850, 0.32);
  }
}

// ------------------------------------------------------------------ end conditions & simulation step
function checkEndConditions(dt) {
  if (GAME.ended) {
    if (GAME.endTimer > 0) {
      GAME.endTimer -= dt;
      if (GAME.endTimer <= 0) finalizeEnd(GAME.endResult === 'victory');
    }
    return;
  }
  if (aliveEnemyBuildingCount() === 0) {
    GAME.ended = true;
    GAME.endResult = 'victory';
    GAME.endTimer = 1.8;
    setAdvisor('All Swarm structures destroyed. Sector K-7 is secure — excellent work, Commander.', 'trophy');
    showWaveBanner('Swarm infestation eradicated — sector secured');
    return;
  }
  if (alivePlayerBuildingCount() === 0) {
    GAME.ended = true;
    GAME.endResult = 'defeat';
    GAME.endTimer = 2.0;
    setAdvisor('All Terran structures have fallen. The frontier is lost — regroup and redeploy.', 'skull');
  }
}

function finalizeEnd(victory) {
  GAME.state = 'ended';
  GAME.endResult = victory ? 'victory' : 'defeat';
  exitMode(true);
  DOM['pause-screen'].classList.add('hidden');
  DOM['help-screen'].classList.add('hidden');
  DOM['target-hint'].classList.add('hidden');
  DOM['wave-banner'].classList.remove('show');
  DOM['under-attack'].classList.remove('show');
  DOM['app'].classList.remove('targeting', 'placing');
  showEndScreen(victory);
  sound.play(victory ? 'victory' : 'defeat', 0, 0.95);
  try {
    const key = 'sc3d_history_v1';
    const hist = JSON.parse(localStorage.getItem(key) || '{}');
    const rec = hist[GAME.difficultyKey] || { wins: 0, losses: 0, bestTime: 0 };
    if (victory) { rec.wins++; if (!rec.bestTime || GAME.time < rec.bestTime) rec.bestTime = GAME.time; }
    else rec.losses++;
    hist[GAME.difficultyKey] = rec;
    localStorage.setItem(key, JSON.stringify(hist));
  } catch { /* storage is optional */ }
  renderServiceRecord();
}

function stepSimulation(dt) {
  GAME.time += dt;
  if (GAME.bannerTimer > 0) {
    GAME.bannerTimer -= dt;
    if (GAME.bannerTimer <= 0) DOM['wave-banner'].classList.remove('show');
  }
  if (GAME.underAttackUntil && GAME.time > GAME.underAttackUntil) {
    GAME.underAttackUntil = 0;
    DOM['under-attack'].classList.remove('show');
  }
  // make sure stale enemy targets from dead entities are dropped before updates
  updateAI(dt);
  updateUnits(dt);
  updateBuildings(dt);
  updateProjectiles(dt);
  purgeDead();
  checkEndConditions(dt);
  hudDirty = true;
}

// ------------------------------------------------------------------ input glue & static icons
function setupStaticIcons() {
  DOM['ic-mineral'].innerHTML = icon('mineral');
  DOM['ic-gas'].innerHTML = icon('gas');
  DOM['ic-supply'].innerHTML = icon('supply');
  DOM['btn-sound'].innerHTML = icon(sound.muted ? 'soundOff' : 'soundOn');
  DOM['btn-help'].innerHTML = icon('menu');
  DOM['btn-pause'].innerHTML = icon('pause');
  DOM['start-play-icon'].innerHTML = icon('play');
  DOM['briefing-icon'].innerHTML = icon('target');
  DOM['resume-icon'].innerHTML = icon('play');
  DOM['again-icon'].innerHTML = icon('play');
  DOM['wave-skull'].innerHTML = icon('skull');
  DOM['ua-icon'].innerHTML = icon('alert');
  buildEnemyPips();
}

function onResize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  if (effects) effects.setViewport(h, renderer.getPixelRatio());
}

function setupEvents() {
  canvas.addEventListener('pointerdown', onCanvasPointerDown);
  window.addEventListener('pointermove', onWindowPointerMove);
  window.addEventListener('pointerup', onWindowPointerUp);
  window.addEventListener('pointercancel', onWindowPointerUp);
  canvas.addEventListener('wheel', onCanvasWheel, { passive: false });
  canvas.addEventListener('contextmenu', onCanvasContextMenu);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);
  window.addEventListener('resize', onResize);

  // minimap navigation
  const mm = DOM['minimap'];
  mm.addEventListener('pointerdown', onMinimapDown);
  window.addEventListener('pointermove', (e) => { if (minimapDrag) onMinimapMove(e); });
  window.addEventListener('pointerup', () => { minimapDrag = false; });
  mm.addEventListener('contextmenu', (e) => e.preventDefault());

  // difficulty cards
  DOM['difficulty-cards'].addEventListener('click', (e) => {
    const card = e.target.closest('.diff-card');
    if (!card || GAME.state !== 'title') return;
    GAME.difficultyKey = card.dataset.diff;
    syncDifficultyUI();
    sfx('click');
  });

  // buttons
  DOM['btn-start'].addEventListener('click', () => { sound.init(); startNewGame(GAME.difficultyKey); });
  DOM['btn-sound'].addEventListener('click', toggleSound);
  DOM['btn-help'].addEventListener('click', openHelp);
  DOM['btn-pause'].addEventListener('click', () => togglePause(true));
  DOM['btn-resume'].addEventListener('click', () => togglePause(false));
  DOM['btn-pause-help'].addEventListener('click', openHelp);
  DOM['btn-pause-restart'].addEventListener('click', () => { sound.init(); startNewGame(GAME.difficultyKey); });
  DOM['btn-pause-quit'].addEventListener('click', abortToTitle);
  DOM['btn-help-close'].addEventListener('click', closeHelp);
  DOM['btn-again'].addEventListener('click', () => { sound.init(); startNewGame(GAME.difficultyKey); });
  DOM['btn-title'].addEventListener('click', abortToTitle);

  // click a command button (using mousedown prevents focus stealing / preserves double clicks)
  DOM['command-grid'].addEventListener('click', (e) => {
    const btn = e.target.closest('.cmd-btn');
    if (!btn) return;
    executeCommand(btn.dataset.action, btn.dataset.arg, Number(btn.dataset.idx));
  });
  DOM['command-grid'].addEventListener('pointerover', (e) => {
    const btn = e.target.closest('.cmd-btn');
    if (btn) updateCmdTipFor(Number(btn.dataset.idx));
  });
  DOM['command-grid'].addEventListener('pointerout', (e) => {
    const btn = e.target.closest('.cmd-btn');
    if (!btn) return;
    currentCmdTip = '';
    const { cmds } = getCommands();
    DOM['cmd-tip'].textContent = cmds[Math.max(0, Math.min(cmds.length - 1, Number(btn.dataset.idx)))]?.tip || sel_firstTipFallback();
  });
}

// ------------------------------------------------------------------ renderer boot & main loop
function initRenderer() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x07101a, 1);

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07101a);
  scene.fog = new THREE.FogExp2(0x0a1a2b, 0.0062);
  camera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.5, 420);

  grid = new Grid();
  environment = buildEnvironment(scene);
  for (const obstacle of environment.blockedList) grid.blockCircle(obstacle.x, obstacle.z, obstacle.r);
  setupLighting(scene);
  effects = new Effects(scene);
  effects.setViewport(window.innerHeight, renderer.getPixelRatio());

  buildMinimapBackground();
  drawMinimap();
}

let lastFrameTime = 0;
let bootDone = false;

function frame(now) {
  requestAnimationFrame(frame);
  if (!lastFrameTime) lastFrameTime = now;
  let dt = (now - lastFrameTime) / 1000;
  lastFrameTime = now;
  if (!(dt > 0)) dt = 1 / 60;
  dt = Math.min(dt, 0.1);

  if (GAME.state === 'playing') {
    stepSimulation(dt);
    if (GAME.state === 'playing') updateHover(dt);
  } else {
    hoverEntity = null;
    if (GAME.state === 'title' || GAME.state === 'paused' || GAME.state === 'ended') animateAmbient(dt);
  }
  updateCamera(dt);
  updateDecorations(dt);

  if (GAME.state !== 'title') {
    uiClock += dt;
    if (uiClock >= 0.1) {
      uiClock = 0;
      updateHud();
      updateSelectionLive();
    }
  }
  updateAllUI(false);

  minimapClockLive += dt;
  if (minimapClockLive >= 0.085) {
    minimapClockLive = 0;
    drawMinimap();
  }

  environment.update(dt, now * 0.001);
  effects.update(dt);
  renderer.render(scene, camera);
}

function init() {
  setupStaticIcons();
  setupEvents();
  initRenderer();
  setupTitleScene();
  syncDifficultyUI();
  updateCamera(0);
  onResize();
  updateCamera(0);
  renderer.render(scene, camera);
  bootDone = true;
  window.__sc3dReady = true;
  DOM['loading-text'].textContent = 'TACTICAL LINK ESTABLISHED';
  DOM['loading-screen'].classList.add('done');
  setTimeout(() => { DOM['loading-screen'].classList.add('hidden'); }, 700);
  requestAnimationFrame((t) => { lastFrameTime = t; requestAnimationFrame(frame); });
}

// small read-only-ish debug surface used by automated smoke tests and curious players
window.__SC3D = {
  get GAME() { return GAME; }, get CAM() { return CAM; }, get units() { return units; }, get buildings() { return buildings; },
  get nodes() { return nodes; }, get selection() { return selection; }, get grid() { return grid; },
  step: stepSimulation, start: startNewGame, renderer: () => renderer, scene: () => scene, camera: () => camera,
  damage: applyDamage, spawnWave, finalizeEnd, updateAllUI, centerCamera, drawMinimap,
};

try {
  init();
} catch (err) {
  console.error(err);
  const lt = document.getElementById('loading-text');
  if (lt) lt.textContent = 'FAILED TO INITIALIZE: ' + (err && err.message ? err.message : err);
  window.__sc3dError = String(err && err.stack ? err.stack : err);
}
