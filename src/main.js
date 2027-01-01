import * as THREE from 'three';
import {
  terrainHeight, shoreDistance, terrainSlope, clamp, lerp, damp, smoothstep, mulberry32, islandRadiusAt, CLEARINGS,
} from './terrain.js';
import { createUnitModel, createHearthModel, createTotemModel, createBuildingModel, createHutModel, addGlow, smokeTexture, PAL, M } from './models.js';
import { createSmallTotem, createFence, addBannerPole } from './props.js';
import { createWorld, HEARTH_POS, ASH_POS, FROST_POS, ANCIENT_POS, DOCK_ANGLE } from './world.js';
import { AudioEngine } from './audio.js';
import {
  TEAMS, HEARTH_DEF, BUILD_DEFS, BUILD_ORDER, UNIT_DEFS, UNIT_ORDER, ENEMY_DEFS, CLAN_DEFS,
  BASE_INCOME, START_RESOURCES, BASE_POP_CAP, HUT_POP_BONUS, DAY_LENGTH, TOTEMS_TO_WIN, RES_COLOR,
  canAfford, missingToast, clock, fmtCost,
} from './constants.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const canvas = $('#scene');
const world = createWorld(canvas);
const { scene, camera, renderer } = world;
const audio = new AudioEngine();
const TAU = Math.PI * 2;
const C = (hex) => `#${hex.toString(16).padStart(6, '0')}`;

// ------------------------------------------------------------------ state --
const G = {
  mode: 'title', // title | playing | paused | victory | defeat
  modal: null,   // null | help | pause | end
  time: 0, day: 1, speed: 1,
  res: { ...START_RESOURCES }, income: { ...BASE_INCOME },
  entities: [], units: [], buildings: [], heaths: [], totems: [],
  clans: {},
  selection: [],
  placement: null, ghost: null, ghostMats: [], ghostValid: false, ghostPos: { x: 0, z: 0 },
  queue: [], hudT: 0, dayT: 0, saveT: 0,
  stats: { trained: 0, killed: 0, lost: 0, built: 0, builtByType: {}, totemsDown: 0, resourcesGathered: 0, startedAt: 0 },
  questsDone: { farm: false, hut: false, army: false, totems: false },
  baseIncome: { ...BASE_INCOME }, popCap: BASE_POP_CAP, pop: 0,
  uiDirty: true, hovers: null, lastHoverPick: 0, titleTime: 0,
  decorBlockers: [], helper: {},
};
let nextId = 1;
const cam = {
  target: new THREE.Vector3(2, 2.5, -2), yaw: 0.55, pitch: 0.4, dist: 68,
  tween: null, basePitch: 0.4,
};
const CAM_TITLE = { x: 2, y: 2.5, z: -2, yaw: 0.55, pitch: 0.4, dist: 68 };
const CAM_PLAY = { x: -4.5, y: 1.8, z: 15.5, yaw: 0.42, pitch: 0.84, dist: 58 };
const keys = new Set();
const pointerState = { pointers: new Map(), drag: null, pinch: null, suppressClick: false };
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpV3 = new THREE.Vector3();
const clockDelta = new THREE.Clock();

// -------------------------------------------------------- camera handling --
function applyOrbit() {
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const horiz = cam.dist * cp;
  camera.position.set(cam.target.x + Math.sin(cam.yaw) * horiz, cam.target.y + cam.dist * sp, cam.target.z + Math.cos(cam.yaw) * horiz);
  camera.lookAt(cam.target.x, cam.target.y + 0.6, cam.target.z);
}
function startCamTween(dst, dur = 0.85) {
  cam.tween = {
    t: 0, dur, from: { x: cam.target.x, y: cam.target.y, z: cam.target.z, yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist },
    to: { x: dst.x, y: dst.y, z: dst.z, yaw: dst.yaw, pitch: dst.pitch, dist: dst.dist },
  };
}
function updateCamera(dt) {
  if (G.mode === 'title') {
    G.titleTime += dt;
    const sway = Math.sin(G.titleTime * 0.055) * 0.16;
    cam.target.set(CAM_TITLE.x, CAM_TITLE.y, CAM_TITLE.z);
    cam.yaw = CAM_TITLE.yaw + sway; cam.pitch = CAM_TITLE.pitch; cam.dist = CAM_TITLE.dist;
    applyOrbit();
    return;
  }
  if (cam.tween) {
    const tw = cam.tween; tw.t += dt / tw.dur;
    const k = smoothstep(0, 1, clamp(tw.t, 0, 1));
    cam.target.set(lerp(tw.from.x, tw.to.x, k), lerp(tw.from.y, tw.to.y, k), lerp(tw.from.z, tw.to.z, k));
    cam.yaw = lerp(tw.from.yaw, tw.to.yaw, k); cam.pitch = lerp(tw.from.pitch, tw.to.pitch, k); cam.dist = lerp(tw.from.dist, tw.to.dist, k);
    if (tw.t >= 1) cam.tween = null;
    applyOrbit();
    return;
  }
  if (G.mode === 'playing' && G.modal !== 'help') {
    const panSpeed = cam.dist * 0.62 * dt;
    let fx = 0, fz = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) fz += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) fz -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) fx += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) fx -= 1;
    if (fx || fz) {
      const fwdX = -Math.sin(cam.yaw), fwdZ = -Math.cos(cam.yaw);
      const rgtX = Math.cos(cam.yaw), rgtZ = -Math.sin(cam.yaw);
      cam.target.x += (fwdX * fz + rgtX * fx) * panSpeed;
      cam.target.z += (fwdZ * fz + rgtZ * fx) * panSpeed;
    }
    if (keys.has('KeyZ')) cam.yaw += dt * 1.1;
    if (keys.has('KeyC')) cam.yaw -= dt * 1.1;
    cam.target.x = clamp(cam.target.x, -34, 34); cam.target.z = clamp(cam.target.z, -34, 34);
  }
  cam.pitch = clamp(cam.pitch, 0.42, 1.25); cam.dist = clamp(cam.dist, 21, 86);
  applyOrbit();
}
function homeCamera(selectHearth = false) {
  const h = G.hearth;
  const tx = h ? h.x : HEARTH_POS.x, tz = h ? h.z : HEARTH_POS.z;
  startCamTween({ x: tx + 5.2, y: 1.8, z: tz - 6.3, yaw: 0.42, pitch: 0.84, dist: 58 }, 0.7);
  if (selectHearth && h && h.alive) selectEntity(h);
}

// ----------------------------------------------------------- particle fx --
class SmokeSystem {
  constructor() {
    this.pool = [];
    const tex = smokeTexture();
    for (let i = 0; i < 42; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, color: 0xffffff });
      const sp = new THREE.Sprite(mat); sp.visible = false; sp.frustumCulled = false; scene.add(sp);
      this.pool.push({ sp, active: false, life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 1, s1: 2, o0: 0.3, drag: 0, wob: Math.random() * 6 });
    }
    this.cursor = 0;
  }
  emit(x, y, z, o = {}) {
    let p = this.pool.find(q => !q.active);
    if (!p) { p = this.pool[this.cursor]; this.cursor = (this.cursor + 1) % this.pool.length; }
    p.active = true; p.life = 0; p.max = o.life ?? 1.6;
    p.s0 = o.s0 ?? 0.5; p.s1 = o.s1 ?? 1.6; p.o0 = o.o0 ?? 0.3;
    p.vx = o.vx ?? 0.25; p.vy = o.vy ?? 0.8; p.vz = o.vz ?? 0.1; p.drag = o.drag ?? 0.25;
    p.wob = Math.random() * 6.28;
    p.sp.position.set(x, y, z); p.sp.visible = true; p.sp.material.opacity = p.o0;
    p.sp.material.color.setHex(o.color ?? 0x9a8e82); p.sp.material.rotation = Math.random() * 6.28;
    p.sp.scale.setScalar(p.s0);
    return p;
  }
  update(dt) {
    for (const p of this.pool) {
      if (!p.active) continue;
      p.life += dt; const k = p.life / p.max;
      if (k >= 1) { p.active = false; p.sp.visible = false; continue; }
      const f = Math.exp(-p.drag * dt);
      p.vx *= f; p.vz *= f; p.vy *= Math.exp(-0.18 * dt);
      p.sp.position.x += (p.vx + Math.sin(p.wob + p.life * 2.2) * 0.22) * dt;
      p.sp.position.y += p.vy * dt; p.sp.position.z += (p.vz + Math.cos(p.wob + p.life * 1.7) * 0.22) * dt;
      p.sp.scale.setScalar(lerp(p.s0, p.s1, 1 - Math.pow(1 - k, 2)));
      p.sp.material.opacity = p.o0 * Math.sin(Math.min(1, k * 5) * Math.PI / 2) * (1 - smoothstep(0.45, 1, k));
      p.sp.material.rotation += dt * 0.25;
    }
  }
  burst(x, y, z, o = {}) {
    const n = o.count ?? 7;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, sp = 0.8 + Math.random() * 2.6;
      this.emit(x + (Math.random() - 0.5) * (o.spread ?? 1), y + Math.random() * 0.4, z + (Math.random() - 0.5) * (o.spread ?? 1), {
        life: (o.life ?? 0.9) * (0.7 + Math.random() * 0.5), s0: (o.s0 ?? 0.5) * (0.7 + Math.random() * 0.5), s1: (o.s1 ?? 2.2) * (0.7 + Math.random() * 0.5),
        o0: (o.o0 ?? 0.4) * (0.7 + Math.random() * 0.4), vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: (o.vy ?? 0.9) + Math.random() * 0.8, color: o.color ?? 0xcbb99e, drag: 1.4,
      });
    }
  }
}
const smoke = new SmokeSystem();

// Floating embers over the Great Hearth + drifting fireflies over the island.
const fx = {};
(function initAmbientParticles() {
  const mkPoints = (count, color, size) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    const mat = new THREE.PointsMaterial({ color, size, map: smokeTexture(), transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const pts = new THREE.Points(g, mat); pts.frustumCulled = false; scene.add(pts); return pts;
  };
  fx.embers = mkPoints(22, 0xffa24a, 0.34);
  fx.emberState = Array.from({ length: 22 }, () => ({ life: Math.random() * 2.2, max: 1.6 + Math.random() * 1.3, a: Math.random() * TAU, r: 0.2 + Math.random() * 0.65, y: Math.random() * 1.8, sw: (Math.random() - 0.5) * 1.3 }));
  fx.fireflies = mkPoints(70, 0xffe3a0, 0.26);
  fx.fireflyState = [];
  const r = mulberry32(551);
  for (let i = 0; i < 70; i++) {
    const a = r() * TAU, rad = Math.sqrt(r()) * 39;
    fx.fireflyState.push({ x: Math.cos(a) * rad, z: Math.sin(a) * rad, y: terrainHeight(Math.cos(a) * rad, Math.sin(a) * rad) + 0.7 + r() * 2.6, p: r() * TAU, sp: 0.25 + r() * 0.4, amp: 0.6 + r() * 1.4 });
  }
})();
function updateAmbientParticles(dt, t) {
  const h = G.hearth; const hx = h ? h.x : HEARTH_POS.x, hz = h ? h.z : HEARTH_POS.z, hy = terrainHeight(hx, hz);
  const ep = fx.embers.geometry.attributes.position;
  fx.emberState.forEach((s, i) => {
    s.life += dt;
    if (s.life > s.max) { s.life = 0; s.max = 1.5 + Math.random() * 1.4; s.a = Math.random() * TAU; s.r = 0.15 + Math.random() * 0.6; s.sw = (Math.random() - 0.5) * 1.5; }
    const k = s.life / s.max;
    ep.setXYZ(i, hx + Math.cos(s.a + t * s.sw) * (s.r + k * 0.8), hy + 1.55 + k * 3.6, hz + Math.sin(s.a + t * s.sw) * (s.r + k * 0.8));
  });
  ep.needsUpdate = true;
  const fp = fx.fireflies.geometry.attributes.position;
  fx.fireflyState.forEach((s, i) => {
    fp.setXYZ(i, s.x + Math.sin(t * s.sp + s.p) * s.amp, s.y + Math.sin(t * s.sp * 1.7 + s.p * 2) * 0.55, s.z + Math.cos(t * s.sp * 0.8 + s.p) * s.amp);
  });
  fp.needsUpdate = true;
}

// ------------------------------------------------------ projectiles/markers --
const arrows = [];
(function initArrows() {
  const matShaft = M(PAL.woodDark), matTip = M(PAL.stoneLight), matFletch = M(PAL.bone, { side: THREE.DoubleSide });
  for (let i = 0; i < 20; i++) {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.85, 5), matShaft); shaft.rotation.x = Math.PI / 2; g.add(shaft);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 5), matTip); tip.rotation.x = Math.PI / 2; tip.position.z = 0.5; g.add(tip);
    for (const a of [0, Math.PI / 2]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.13, 0.2), matFletch); f.position.z = -0.34; f.rotation.z = a; f.rotation.x = -0.3; g.add(f); }
    g.visible = false; scene.add(g);
    arrows.push({ g, active: false, t: 0, dur: 0.3, from: new THREE.Vector3(), target: null, last: new THREE.Vector3(), arc: 0.7 });
  }
})();
function spawnArrow(from, target, arc = 0.7, dur = 0.3) {
  const a = arrows.find(q => !q.active) || arrows[0];
  a.active = true; a.t = 0; a.dur = dur; a.from.copy(from); a.target = target; a.arc = arc;
  a.last.copy(target.group.position); a.last.y += target.category === 'unit' ? 0.95 : 1.2;
  a.g.position.copy(from); a.g.visible = true;
}
function updateArrows(dt) {
  for (const a of arrows) {
    if (!a.active) continue;
    a.t += dt / a.dur;
    if (a.target && a.target.alive) {
      a.last.set(a.target.x, terrainHeight(a.target.x, a.target.z) + (a.target.category === 'unit' ? 0.95 : a.target.category === 'totem' ? 2.2 : 1.2), a.target.z);
    }
    const k = clamp(a.t, 0, 1);
    tmpV.lerpVectors(a.from, a.last, k); tmpV.y += Math.sin(k * Math.PI) * a.arc;
    a.g.position.copy(tmpV);
    tmpV2.copy(a.last); tmpV2.y -= Math.sin(k * Math.PI) * 0.1; a.g.lookAt(tmpV2);
    if (k >= 1) { a.active = false; a.g.visible = false; a.target = null; }
  }
}
const markers = [];
function spawnMarker(x, z, color, radius = 0.55, life = 0.65, parent = null) {
  const g = new THREE.Mesh(new THREE.RingGeometry(radius, radius + 0.12, 28), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }));
  g.rotation.x = -Math.PI / 2; g.renderOrder = 5;
  if (parent) parent.add(g); else { g.position.set(x, terrainHeight(x, z) + 0.14, z); scene.add(g); }
  markers.push({ g, life, max: life, scale0: 0.6, scale1: 1.35, parent });
}
function updateMarkers(dt) {
  for (let i = markers.length - 1; i >= 0; i--) {
    const m = markers[i]; m.life -= dt;
    if (m.life <= 0) { if (m.parent) m.parent.remove(m.g); else scene.remove(m.g); m.g.geometry.dispose(); m.g.material.dispose(); markers.splice(i, 1); continue; }
    const k = 1 - m.life / m.max;
    m.g.scale.setScalar(lerp(m.scale0, m.scale1, 1 - Math.pow(1 - k, 2)));
    m.g.material.opacity = 0.95 * (1 - smoothstep(0.55, 1, k));
  }
}
function updateFloaters(dt) {
  for (let i = floaters.length - 1; i >= 0; i--) {
    const f = floaters[i]; f.life += dt;
    if (f.life > f.max) { f.el.remove(); floaters.splice(i, 1); }
  }
}
const floaters = [];
const overlayRoot = $('#world-overlays');
function projectToScreen(x, y, z) {
  tmpV3.set(x, y, z).project(camera);
  return { x: (tmpV3.x * 0.5 + 0.5) * window.innerWidth, y: (-tmpV3.y * 0.5 + 0.5) * window.innerHeight, behind: tmpV3.z > 1 };
}
function addFloat(x, y, z, text, cls = 'info') {
  const p = projectToScreen(x, y, z); if (p.behind) return;
  const el = document.createElement('div'); el.className = `float-text ${cls}`; el.textContent = text;
  el.style.left = `${clamp(p.x, 20, window.innerWidth - 20)}px`; el.style.top = `${clamp(p.y, 30, window.innerHeight - 30)}px`;
  overlayRoot.appendChild(el); floaters.push({ el, life: 0, max: 1.0 });
}

// ----------------------------------------------------- world-space health --
function makeLabel(e) {
  const el = document.createElement('div');
  const team = TEAMS[e.team];
  if (e.category === 'unit') {
    el.className = `wbar ${e.team === 'player' ? 'player-unit' : 'enemy-unit'}`;
    el.innerHTML = '<div class="wbar-track"><div class="wbar-fill"></div></div>';
  } else {
    const cls = e.category === 'totem' ? 'totem' : e.category === 'hearth' ? 'hearth' : 'structure player';
    el.className = `wbar ${cls}`; el.style.setProperty('--faction', team.css);
    const gem = e.category === 'totem' ? '<span class="wbar-gem"></span>' : '';
    el.innerHTML = `<div class="wbar-name">${gem}${e.labelName || e.name}</div><div class="wbar-track"><div class="wbar-fill"></div></div>`;
  }
  el.style.opacity = '0';
  overlayRoot.appendChild(el);
  e.labelEl = el; e.labelFill = el.querySelector('.wbar-fill'); e._pct = -1; e._labelVisible = false;
}
function updateLabels() {
  const active = (G.mode === 'playing' || G.mode === 'paused' || G.mode === 'victory' || G.mode === 'defeat') && G.modal !== 'help';
  if (!active) { for (const e of G.entities) if (e.labelEl && e._labelVisible) { e.labelEl.style.opacity = '0'; e._labelVisible = false; } return; }
  const w = window.innerWidth, h = window.innerHeight;
  for (const e of G.entities) {
    if (!e.labelEl || e.labelDead) continue;
    const pct = clamp(e.hp / e.maxHp, 0, 1);
    let show;
    if (e.category === 'totem') show = e.alive;
    else if (e.category === 'hearth') show = e.alive;
    else if (e.category === 'unit') show = e.alive && (e.team === 'player' || pct < 0.999 || e._selected);
    else show = e.alive && (pct < 0.999 || e._selected);
    if (!show) { if (e._labelVisible) { e.labelEl.style.opacity = '0'; e._labelVisible = false; } continue; }
    const gy = terrainHeight(e.x, e.z);
    tmpV3.set(e.x, gy + (e.labelY || 2), e.z).project(camera);
    const sx = (tmpV3.x * 0.5 + 0.5) * w, sy = (-tmpV3.y * 0.5 + 0.5) * h;
    if (tmpV3.z > 1 || sx < -80 || sx > w + 80 || sy < -40 || sy > h + 40) {
      if (e._labelVisible) { e.labelEl.style.opacity = '0'; e._labelVisible = false; } continue;
    }
    if (!e._labelVisible) { e.labelEl.style.opacity = '1'; e._labelVisible = true; }
    e.labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
    if (Math.abs(pct - e._pct) > 0.004 || e._pct < 0) {
      e._pct = pct; e.labelFill.style.width = `${(pct * 100).toFixed(1)}%`;
      e.labelFill.classList.toggle('low', pct < 0.3);
    }
  }
}

// -------------------------------------------------------------- entities --
function addSelectionRing(group, radius, color = 0xffe08a) {
  const geo = new THREE.RingGeometry(radius * 0.9, radius, 44);
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(geo, mat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.11; ring.visible = false; ring.renderOrder = 6;
  group.add(ring); return ring;
}
function registerEntity(e) {
  G.entities.push(e); G.byId.set(e.id, e);
  e.group.userData.entity = e;
  e._selected = false;
  e.ring = addSelectionRing(e.group, e.ringRadius, e.team === 'player' ? 0xffe08a : 0xffffff);
  makeLabel(e);
  return e;
}

function spawnUnit(teamId, kind, x, z, opts = {}) {
  const team = TEAMS[teamId];
  const def = teamId === 'player' ? UNIT_DEFS[kind] : ENEMY_DEFS[teamId][kind];
  const group = createUnitModel(kind, team);
  const y = terrainHeight(x, z);
  group.position.set(x, y, z);
  if (opts.ry !== undefined) group.rotation.y = opts.ry;
  scene.add(group);
  const role = opts.role || (teamId === 'player' ? 'army' : 'guard');
  const anchor = opts.anchor || { x, z };
  const e = {
    id: nextId++, team: teamId, kind, category: 'unit', role,
    name: teamId === 'player' ? def.name : `${team.name} ${kind === 'warrior' ? 'Warrior' : 'Archer'}`,
    hp: def.hp, maxHp: def.hp, atk: def.atk, range: def.range, speed: def.speed, interval: def.interval, aggro: def.aggro,
    radius: 0.43, x, z, group, alive: true, spawnT: 0,
    cooldown: 0.2 + Math.random() * 0.35, target: null, autoTarget: false, moveTarget: null,
    anchorX: anchor.x, anchorZ: anchor.z, leash: opts.leash ?? (role === 'raid' ? 999 : 17),
    guardPost: opts.guardPost || { x, z }, labelY: 2.05, ringRadius: 0.64, moving: false,
    walkPhase: Math.random() * 6, attackT: 0, lastFloat: -10, hitT: 0, _deathT: 0, labelName: null,
  };
  if (teamId === 'player') { e.originX = x; e.originZ = z; }
  registerEntity(e);
  G.units.push(e);
  if (teamId === 'player') recalcPop();
  return e;
}

function spawnHearth(x, z) {
  const group = createHearthModel(TEAMS.player);
  group.position.set(x, terrainHeight(x, z), z);
  scene.add(group);
  const def = HEARTH_DEF;
  const e = {
    id: nextId++, team: 'player', kind: 'hearth', category: 'hearth', name: def.name, labelName: 'GREAT HEARTH',
    hp: def.hp, maxHp: def.hp, radius: def.radius, x, z, group, alive: true, buildAnim: 1,
    labelY: 5.2, ringRadius: 3.95, lastFloat: -10, hitT: 0, _deathT: 0, isHearth: true,
  };
  registerEntity(e);
  G.entities.pop(); G.entities.push(e); // keep
  G.buildings.push(e); G.hearth = e;
  return e;
}

function spawnTotem(clanId) {
  const clan = G.clans[clanId], def = CLAN_DEFS[clanId], team = TEAMS[clan.team];
  const group = createTotemModel(team);
  const x = def.center.x, z = def.center.z;
  group.position.set(x, terrainHeight(x, z), z);
  const toCenter = Math.atan2(-x, -z);
  group.rotation.y = toCenter;
  scene.add(group);
  const e = {
    id: nextId++, team: clanId, kind: 'totem', category: 'totem', name: def.totemName, labelName: def.totemName.toUpperCase(),
    hp: def.totemHp, maxHp: def.totemHp, radius: 2.25, x, z, group, alive: true,
    labelY: 5.3, ringRadius: 2.95, lastFloat: -10, hitT: 0, _deathT: 0, clanId,
  };
  registerEntity(e);
  clan.totem = e; G.totems.push(e);
  return e;
}

function spawnBuilding(kind, x, z, opts = {}) {
  const def = BUILD_DEFS[kind], team = TEAMS.player;
  const group = createBuildingModel(kind, team);
  group.position.set(x, terrainHeight(x, z), z);
  group.rotation.y = opts.ry ?? 0;
  scene.add(group);
  const e = {
    id: nextId++, team: 'player', kind, category: 'building', name: def.name, hp: def.hp, maxHp: def.hp,
    radius: def.radius, x, z, group, alive: true, buildAnim: opts.instant ? 1 : 0,
    income: def.income || null, tower: def.tower ? { ...def.tower } : null, cooldown: 0.3,
    labelY: kind === 'hut' ? 3.65 : kind === 'farm' ? 3.1 : kind === 'timber' ? 3.3 : kind === 'quarry' ? 3.5 : 6.25,
    ringRadius: def.radius + 0.35, lastFloat: -10, hitT: 0, _deathT: 0, smokeT: Math.random(),
  };
  if (!opts.instant) group.scale.setScalar(0.01);
  registerEntity(e);
  G.buildings.push(e);
  if (kind === 'hut') recalcPop();
  if (e.buildAnim < 1) G.stats.builtByType[kind] = (G.stats.builtByType[kind] || 0) + 0; // counted on completion in placeBuilding
  return e;
}

function recalcPop() {
  let pop = 0, cap = BASE_POP_CAP;
  for (const u of G.units) if (u.team === 'player' && u.alive) pop++;
  for (const b of G.buildings) if (b.alive && b.kind === 'hut') cap += HUT_POP_BONUS;
  G.pop = pop; G.popCap = cap;
}
function recalcIncome() {
  const inc = { ...BASE_INCOME };
  for (const b of G.buildings) if (b.alive && b.income) for (const k in b.income) inc[k] += b.income[k];
  G.income = inc;
}

// -------------------------------------------------------- static scenery --
function addNaturalDecor() {
  G.decorBlockers = world.blockers.map(b => ({ ...b }));
  // Player village dressing
  const dh = createHutModel(TEAMS.player, true);
  dh.scale.setScalar(0.86); dh.position.set(-4.0, terrainHeight(-4.0, 17.8) - 0.03, 17.8); dh.rotation.y = -0.98; scene.add(dh);
  G.decorBlockers.push({ x: -4.0, z: 17.8, r: 2.05 });
  const podium = new THREE.Group(); podium.position.set(-15.4, terrainHeight(-15.4, 24.3) - 0.05, 24.3); podium.rotation.y = 0.9; podium.add(createSmallTotem(TEAMS.player, 0.88)); scene.add(podium);
  G.decorBlockers.push({ x: -15.4, z: 24.3, r: 1.15 });
  for (const [bx, bz, ry] of [[-15.9, 19.9, 0.25], [-6.1, 18.5, -0.4]]) {
    const y = terrainHeight(bx, bz) - 0.05;
    addBannerPole(scene, bx, y, bz, TEAMS.player, 0.92, ry);
    G.decorBlockers.push({ x: bx, z: bz, r: 0.8 });
  }
  // Rival camps
  for (const clanId of Object.keys(G.clans)) {
    const def = CLAN_DEFS[clanId], team = TEAMS[clanId], c = def.center;
    const fl = Math.hypot(c.x, c.z), fx = -c.x / fl, fz = -c.z / fl, sx = -fz, sz = fx;
    const at = (ahead, lat) => ({ x: c.x + fx * ahead + sx * lat, z: c.z + fz * ahead + sz * lat });
    const faceCenter = (p) => Math.atan2(c.x - p.x, c.z - p.z);
    for (const [ahead, lat, scl] of [[-3.5, 4.55, 0.84], [-3.7, -4.5, 0.8], [-6.1, 0.1, 0.7]]) {
      const p = at(ahead, lat), h = createHutModel(team, true);
      h.scale.setScalar(scl); h.position.set(p.x, terrainHeight(p.x, p.z) - 0.04, p.z); h.rotation.y = faceCenter(p); scene.add(h);
    }
    for (const lat of [-3.9, 3.9]) {
      const p = at(-1.7, lat); addBannerPole(scene, p.x, terrainHeight(p.x, p.z) - 0.05, p.z, team, 1.0, faceCenter(p));
    }
    for (const lat of [-5.0, 5.0]) {
      const p = at(2.0, lat); const st = new THREE.Group(); st.position.set(p.x, terrainHeight(p.x, p.z) - 0.04, p.z); st.rotation.y = faceCenter(p); st.add(createSmallTotem(team, 0.72)); scene.add(st);
    }
    const backA = Math.atan2(-fz, -fx);
    for (const off of [-0.72, -0.24, 0.24, 0.72]) {
      const a = backA + off, rr = 8.7, px = c.x + Math.cos(a) * rr, pz = c.z + Math.sin(a) * rr;
      const f = createFence(2.45, team); f.position.set(px, terrainHeight(px, pz) - 0.03, pz); f.rotation.y = -(a + Math.PI / 2); scene.add(f);
    }
    // a watch-fire circle in the middle of camp is the totem itself; add small woodpile
    const wp = at(1.2, -2.8); const pile = new THREE.Group(); pile.position.set(wp.x, terrainHeight(wp.x, wp.z), wp.z);
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.1, 6), M(i % 2 ? PAL.wood : PAL.woodDark)); m.rotation.z = Math.PI / 2; m.rotation.y = i * 0.5; m.position.set(0, 0.2 + (i === 2 ? 0.25 : 0), (i - 1) * 0.3); m.castShadow = true; pile.add(m); }
    scene.add(pile);
  }
}

// ------------------------------------------------------------ game setup --
function makeClanState(id) {
  const def = CLAN_DEFS[id];
  return {
    ...def, team: id, alive: true, totem: null, raidTimer: def.raidBase, raidCount: 0, guardT: 7,
    guardSpawned: 0, warned: false, underAttackT: 0, lastRaidToast: -10,
  };
}
function clanPoint(clanId, ahead, lat) {
  const c = CLAN_DEFS[clanId].center, fl = Math.hypot(c.x, c.z);
  const fx = -c.x / fl, fz = -c.z / fl, sx = -fz, sz = fx;
  return { x: c.x + fx * ahead + sx * lat, z: c.z + fz * ahead + sz * lat };
}
function spawnClanGuard(clanId, ahead, lat, quiet = true) {
  const p = clanPoint(clanId, ahead, lat), c = CLAN_DEFS[clanId].center;
  const u = spawnUnit(clanId, Math.random() < 0.58 ? 'warrior' : 'archer', p.x, p.z, {
    role: 'guard', anchor: { x: c.x, z: c.z }, guardPost: p, leash: 25,
    ry: Math.atan2(-p.x + c.x, -p.z + c.z),
  });
  u.guard = true;
  u.baseRot = u.group.rotation.y;
  return u;
}
function initGame() {
  G.clans = {}; for (const id of Object.keys(CLAN_DEFS)) G.clans[id] = makeClanState(id);
  G.entities = []; G.units = []; G.buildings = []; G.totems = []; G.byId = new Map(); G.selection = [];
  G.hearth = spawnHearth(HEARTH_POS.x, HEARTH_POS.z);
  for (const id of Object.keys(G.clans)) {
    spawnTotem(id);
    const posts = [[4.3, 1.7], [4.4, -1.8], [6.0, 0.2], [6.8, 2.2]];
    posts.forEach(([a, l], i) => spawnClanGuard(id, a, l));
  }
  if (!G.decorDone) { addNaturalDecor(); G.decorDone = true; }
  recalcIncome(); recalcPop();
  // starting warband near the hearth's open side
  spawnUnit('player', 'warrior', HEARTH_POS.x + 4.9, HEARTH_POS.z + 1.5, { role: 'army', ry: 0.5 });
  spawnUnit('player', 'warrior', HEARTH_POS.x + 5.9, HEARTH_POS.z + 0.1, { role: 'army', ry: 0.5 });
  spawnUnit('player', 'archer', HEARTH_POS.x + 4.3, HEARTH_POS.z + 3.3, { role: 'army', ry: 0.5 });
  selectEntity(G.hearth, true);
  fillCostLabels();
}

// ------------------------------------------------------- selection/orders --
function updateSelectionRings() {
  for (const e of G.entities) {
    const on = G.selection.includes(e);
    e._selected = on;
    if (e.ring) e.ring.visible = on && e.alive;
  }
}
function selectEntities(list, silent = false) {
  G.selection = list.filter(e => e && e.alive);
  updateSelectionRings();
  renderSelectionPanel();
  if (!silent && G.selection.length) audio.select();
}
function selectEntity(e, silent = false) { selectEntities([e], silent); }
function deselectAll() { selectEntities([], true); }
function selectArmy() {
  const army = G.units.filter(u => u.team === 'player' && u.alive);
  if (!army.length) { toast('No warriors yet — train some at the Hearth.', 'warn', 'warrior'); audio.error(); return; }
  selectEntities(army);
}
function selectedPlayerUnits() { return G.selection.filter(e => e.category === 'unit' && e.team === 'player' && e.alive); }

function issueMoveOrder(units, x, z) {
  // keep targets on dry land
  const depth = shoreDistance(x, z);
  if (depth < 1.6) {
    const r = Math.hypot(x, z) || 1, maxR = Math.max(6, islandRadiusAt(Math.atan2(z, x)) - 6.2);
    x = x / r * maxR; z = z / r * maxR;
  }
  const n = units.length;
  units.forEach((u, i) => {
    let ox = 0, oz = 0;
    if (n > 1) { const ring = Math.ceil(Math.sqrt(i + 0.5)), ang = i * 2.39996; ox = Math.cos(ang) * ring * 1.15; oz = Math.sin(ang) * ring * 1.15; }
    let tx = x + ox, tz = z + oz;
    if (shoreDistance(tx, tz) < 1.4) { const r = Math.hypot(tx, tz) || 1, mr = islandRadiusAt(Math.atan2(tz, tx)) - 5.2; tx = tx / r * mr; tz = tz / r * mr; }
    u.moveTarget = { x: tx, z: tz }; u.attackTarget = null; u.autoTarget = false; u.returning = false;
  });
  spawnMarker(x, z, 0xffe08a, 0.55, 0.65);
  for (const u of units) u.ringFlash = 0.45;
}
function issueAttackOrder(units, target) {
  if (!target || !target.alive) return;
  for (const u of units) {
    u.attackTarget = target; u.moveTarget = null; u.autoTarget = false; u.returning = false;
    u.anchorX = u.x; u.anchorZ = u.z; u.leash = 60;
  }
  spawnMarker(target.x, target.z, 0xff7568, target.radius + 0.5, 0.8);
  if (target.category === 'totem') toast(`Marching on the ${target.name}!`, 'gold', 'sword');
  else audio.click();
}

function ndcFromClient(cx, cy) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  return ndc;
}
function pickTerrain(cx, cy) {
  raycaster.setFromCamera(ndcFromClient(cx, cy), camera);
  const hits = raycaster.intersectObject(world.terrain, false);
  return hits.length ? hits[0].point : null;
}
function pickEntity(cx, cy) {
  raycaster.setFromCamera(ndcFromClient(cx, cy), camera);
  const roots = [];
  for (const e of G.entities) if (e.alive && !e.dead) roots.push(e.group);
  const hits = raycaster.intersectObjects(roots, true);
  for (const h of hits) {
    let o = h.object;
    while (o) { if (o.userData && o.userData.entity) { const e = o.userData.entity; if (e.alive) return e; break; } o = o.parent; }
  }
  return null;
}
function handleTap(cx, cy) {
  if (G.mode !== 'playing' || G.modal) return;
  if (G.placement) { tryPlaceAt(cx, cy); return; }
  const ent = pickEntity(cx, cy);
  const army = selectedPlayerUnits();
  if (ent) {
    if (ent.team !== 'player' && army.length) { issueAttackOrder(army, ent); return; }
    selectEntity(ent);
    return;
  }
  const pt = pickTerrain(cx, cy);
  if (!pt) { deselectAll(); return; }
  if (army.length) { issueMoveOrder(army, pt.x, pt.z); return; }
  deselectAll();
}

// ------------------------------------------------------ placement & build --
function canPlace(kind, x, z) {
  const def = BUILD_DEFS[kind], r = def.radius;
  if (shoreDistance(x, z) < 2.2 || terrainHeight(x, z) < 0.95) return { ok: false, msg: 'Must be built on open ground' };
  if (terrainSlope(x, z) > 0.78) return { ok: false, msg: 'The ground is too steep here' };
  for (const b of G.decorBlockers) if (Math.hypot(x - b.x, z - b.z) < b.r + r * 0.82) return { ok: false, msg: 'Blocked by the scenery' };
  for (const t of G.totems) if (Math.hypot(x - t.x, z - t.z) < t.radius + r + 0.9) return { ok: false, msg: 'Too close to a rival totem' };
  for (const b of G.buildings) {
    if (!b.alive && b.category === 'building') continue;
    if (Math.hypot(x - b.x, z - b.z) < b.radius + r + 0.3) return { ok: false, msg: b.category === 'hearth' ? 'Too close to the Great Hearth' : 'Too close to another building' };
  }
  for (const c of Object.values(G.clans)) if (Math.hypot(x - c.center.x, z - c.center.z) < 8.6) return { ok: false, msg: 'Too close to the clan camp' };
  for (const u of G.units) if (u.alive && Math.hypot(x - u.x, z - u.z) < r + 0.55) return { ok: false, msg: 'Warriors are standing there' };
  return { ok: true, msg: '' };
}
function tintGhost(valid) {
  const col = valid ? new THREE.Color(0x7dffa3) : new THREE.Color(0xff6d5e);
  for (const m of G.ghostMats) { m.mat.color.copy(m.base).lerp(col, 0.5); }
}
function updateGhostPosition(x, z) {
  if (!G.ghost) return;
  G.ghostPos.x = x; G.ghostPos.z = z;
  G.ghost.visible = true; G.ghost.position.set(x, terrainHeight(x, z) + 0.03, z);
  const ck = canPlace(G.placement, x, z);
  if (ck.ok !== G.ghostValid) { G.ghostValid = ck.ok; tintGhost(ck.ok); }
  G.ghostReason = ck.msg;
}
function updateGhostFromPointer(cx, cy) {
  if (!G.placement || !G.ghost) return;
  const pt = pickTerrain(cx, cy);
  if (pt) updateGhostPosition(pt.x, pt.z); else G.ghost.visible = false;
}
function startPlacement(kind) {
  if (G.mode !== 'playing' || G.modal) return;
  if (G.placement === kind) { cancelPlacement(); return; }
  const def = BUILD_DEFS[kind];
  if (!canAfford(G.res, def.cost)) { toast(missingToast(G.res, def.cost), 'warn', 'warn'); audio.error(); return; }
  cancelPlacement(true);
  const ghost = createBuildingModel(kind, TEAMS.player);
  const mats = [];
  ghost.traverse(o => {
    if (o.isSprite) { o.visible = false; return; }
    if (o.isLight) { o.visible = false; return; }
    if (o.isMesh) {
      o.castShadow = false; o.receiveShadow = false;
      const matsToClone = Array.isArray(o.material) ? o.material : [o.material];
      const cloned = matsToClone.map(m => { const c = m.clone(); c.transparent = true; c.opacity = 0.72; c.depthWrite = false; if (c.color) mats.push({ mat: c, base: c.color.clone() }); return c; });
      o.material = Array.isArray(o.material) ? cloned : cloned[0];
    }
  });
  G.ghost = ghost; G.ghostMats = mats; G.placement = kind; G.ghostValid = true; G.ghostReason = '';
  ghost.position.set(0, -50, 0); ghost.visible = false;
  scene.add(ghost); tintGhost(true);
  G.ghostValid = false; // force first validity tint
  // default ghost at the middle of the current view
  const centerPt = pickTerrain(window.innerWidth / 2, window.innerHeight * 0.46);
  if (centerPt) updateGhostPosition(centerPt.x, centerPt.z); else { G.ghost.visible = false; }
  const pb = $('#placement-banner'); pb.classList.remove('hidden');
  $('#placement-ico').innerHTML = `<svg><use href="#i-${def.icon}"/></svg>`;
  $('#placement-title').textContent = `Place your ${def.name}`;
  $('#placement-sub').textContent = 'Click the island to build · right-click or Esc to cancel';
  const card = $(`#cmd-${kind}`); if (card) card.classList.add('active');
  canvas.classList.add('placing');
  audio.click();
}
function cancelPlacement(silent = false) {
  if (G.ghost) {
    scene.remove(G.ghost);
    G.ghost.traverse(o => { if (o.isMesh) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { if (!matsShared(m)) m.dispose(); }); } });
  }
  if (G.placement) { const card = $(`#cmd-${G.placement}`); if (card) card.classList.remove('active'); }
  G.ghost = null; G.ghostMats = []; G.placement = null; G.ghostValid = false;
  $('#placement-banner').classList.add('hidden');
  canvas.classList.remove('placing');
  if (!silent) audio.click();
}
function matsShared(m) { return false; }
function tryPlaceAt(cx, cy) {
  const pt = pickTerrain(cx, cy);
  if (!pt) { toast('Cannot build there', 'warn'); audio.error(); return; }
  const ck = canPlace(G.placement, pt.x, pt.z);
  if (!ck.ok) { toast(ck.msg, 'warn', 'warn'); audio.error(); updateGhostPosition(pt.x, pt.z); return; }
  const kind = G.placement;
  cancelPlacement(true);
  placeBuilding(kind, pt.x, pt.z);
}
function placeBuilding(kind, x, z) {
  const def = BUILD_DEFS[kind];
  if (!canAfford(G.res, def.cost)) { toast(missingToast(G.res, def.cost), 'warn'); audio.error(); return false; }
  for (const [k, v] of Object.entries(def.cost)) G.res[k] -= v;
  const e = spawnBuilding(kind, x, z);
  e.buildAnim = 0; e.group.scale.setScalar(0.01);
  G.stats.built++; G.stats.builtByType[kind] = (G.stats.builtByType[kind] || 0) + 1;
  recalcIncome(); recalcPop();
  const gy = terrainHeight(x, z);
  smoke.burst(x, gy + 0.6, z, { color: 0xe0cba8, count: 9, s0: 0.6, s1: 2.6, o0: 0.48, spread: 2.2, life: 1.0 });
  spawnMarker(x, z, 0xffe08a, def.radius + 0.2, 0.7);
  audio.build();
  addFloat(x, gy + 2.4, z, `${def.name} built`, 'info');
  refreshHud(true);
  return true;
}

// --------------------------------------------------------------- training --
function trainUnit(kind) {
  if (G.mode !== 'playing' || G.modal) return;
  const def = UNIT_DEFS[kind];
  if (G.queue.length >= 3) { toast('The Hearth can train 3 warriors at a time.', 'warn'); audio.error(); return; }
  if (G.pop + G.queue.length >= G.popCap) { toast('Warband is full — build a Hut to raise the cap.', 'warn', 'hut'); audio.error(); return; }
  if (!canAfford(G.res, def.cost)) { toast(missingToast(G.res, def.cost), 'warn', 'warn'); audio.error(); return; }
  for (const [k, v] of Object.entries(def.cost)) G.res[k] -= v;
  G.queue.push({ kind, remaining: def.trainTime, total: def.trainTime });
  audio.train();
  addFloat(G.hearth.x, terrainHeight(G.hearth.x, G.hearth.z) + 4.4, G.hearth.z, `Training ${def.short}`, 'info');
  refreshHud(true);
}
function finishTraining(item) {
  const def = UNIT_DEFS[item.kind], h = G.hearth;
  const baseA = Math.atan2(1.4, 1.0);
  let x = h.x + 4.8, z = h.z + 1.4, best = -1;
  for (let i = 0; i < 14; i++) {
    const a = baseA + i * 0.72, sx = h.x + Math.cos(a) * (4.9 + (i % 3) * 0.5), sz = h.z + Math.sin(a) * (4.9 + (i % 3) * 0.5);
    if (shoreDistance(sx, sz) < 2.5) continue;
    let crowd = 0; for (const u of G.units) if (u.alive && Math.hypot(u.x - sx, u.z - sz) < 1.2) crowd++;
    if (crowd === 0) { x = sx; z = sz; best = 0; break; }
  }
  const u = spawnUnit('player', item.kind, x, z, { role: 'army', anchor: { x, z }, ry: Math.atan2(h.x - x, h.z - z) });
  G.stats.trained++; recalcPop();
  const gy = terrainHeight(x, z);
  smoke.burst(x, gy + 0.4, z, { color: 0xffddb0, count: 5, s0: 0.4, s1: 1.5, o0: 0.4, spread: 0.8, life: 0.7 });
  spawnMarker(x, z, 0xffe08a, 0.6, 0.55);
  addFloat(x, gy + 2.3, z, `${def.short} ready`, 'gain');
  toast(`${def.name} joins the warband.`, 'good', def.icon);
  audio.select();
  refreshHud(true);
}
function updateQueueDisplay() {
  const wrap = $('#train-queue'), sig = G.queue.map(q => q.kind).join(',');
  if (sig !== G.queueSig) {
    G.queueSig = sig;
    wrap.innerHTML = G.queue.map((q, i) => `<div class="tq-pill" data-i="${i}"><svg><use href="#i-${UNIT_DEFS[q.kind].icon}"/></svg><span>${UNIT_DEFS[q.kind].short}</span><div class="tq-bar"><div class="tq-fill"></div></div></div>`).join('');
  }
  wrap.classList.toggle('has-items', G.queue.length > 0);
  G.queue.forEach((q, i) => { const el = wrap.querySelector(`[data-i="${i}"] .tq-fill`); if (el) el.style.width = `${clamp(1 - q.remaining / q.total, 0, 1) * 100}%`; });
  const cmdW = $('#cmd-warrior'), cmdA = $('#cmd-archer');
  if (cmdW) cmdW.classList.toggle('active', G.queue.some(q => q.kind === 'warrior'));
  if (cmdA) cmdA.classList.toggle('active', G.queue.some(q => q.kind === 'archer'));
}

// ------------------------------------------------------- damage & death ----
let camShake = 0, lastTotemSfx = 0, lastHearthWarn = -20, lastTotemWarn = {};
function applyDamage(target, amount, source) {
  if (!target || !target.alive || G.mode !== 'playing') return;
  target.hp = Math.max(0, target.hp - amount);
  target.hitT = 0.16; target.lastHitAt = G.time;
  target._pct = -1;
  const now = G.time;
  if (now - target.lastFloat > 0.34 || target.hp <= 0) {
    target.lastFloat = now;
    const fy = terrainHeight(target.x, target.z) + (target.category === 'unit' ? 2.2 : target.category === 'totem' ? 5 : target.category === 'hearth' ? 4.6 : 3.2);
    addFloat(target.x + (Math.random() - 0.5) * 0.7, fy, target.z, `-${Math.round(amount)}`, target.team === 'player' ? 'dmg-player' : 'dmg-enemy');
  }
  if (target.category === 'hearth') {
    G.hearthAlertT = 4.5;
    if (G.time - lastHearthWarn > 14) { lastHearthWarn = G.time; toast('The Great Hearth is under attack!', 'warn', 'camp'); }
    if (G.hearth.hp <= 0) {
      audio.hit();
    }
  } else if (target.category === 'totem') {
    const clan = G.clans[target.clanId];
    if (clan) {
      clan.underAttackT = 5;
      if (G.mode === 'playing' && now - (lastTotemWarn[target.clanId] ?? -20) > 16) {
        lastTotemWarn[target.clanId] = now;
        toast(`${clan.name}'s totem is under attack!`, 'gold', 'sword');
      }
    }
    if (now - lastTotemSfx > 0.24) { lastTotemSfx = now; audio.totemHit(); }
  }
  if (target.category !== 'totem') audio.hit();
  if (target.hp <= 0) killEntity(target, source);
}
function markSelectedDead(e) {
  if (G.selection.includes(e)) {
    G.selection = G.selection.filter(x => x !== e);
    updateSelectionRings();
    renderSelectionPanel();
  }
}
function killEntity(e, source) {
  if (!e.alive) return;
  e.alive = false; e.hp = 0; e._deathT = 0; e.hitT = 0; e.moving = false;
  if (e.ring) e.ring.visible = false;
  markSelectedDead(e);
  const gy = terrainHeight(e.x, e.z);
  if (e.category === 'unit') {
    const wasPlayer = e.team === 'player';
    if (wasPlayer) {
      G.stats.lost++; recalcPop();
      addFloat(e.x, gy + 2.5, e.z, 'Fallen', 'warn');
    } else if (source && source.team === 'player') {
      G.stats.killed++;
      G.res.food += 2; G.res.wood += 1;
    }
    smoke.burst(e.x, gy + 0.5, e.z, { color: wasPlayer ? 0xffc28a : TEAMS[e.team].css, count: 5, s0: 0.35, s1: 1.4, o0: 0.36, spread: 0.5, life: 0.65 });
  } else if (e.category === 'building') {
    recalcIncome(); recalcPop();
    smoke.burst(e.x, gy + 1, e.z, { color: 0x9b8d7d, count: 8, s0: 0.7, s1: 2.8, o0: 0.45, spread: 2.2, life: 1.1 });
    addFloat(e.x, gy + 2.8, e.z, `${e.name} destroyed`, 'warn');
    toast(`Your ${e.name} was destroyed!`, 'warn', 'warn');
  } else if (e.category === 'totem') {
    handleTotemDestroyed(e, source);
  } else if (e.category === 'hearth') {
    e._endT = 1.25;
    camShake = Math.max(camShake, 0.35);
    audio.fall();
  }
}
function handleTotemDestroyed(totem, source) {
  const clan = G.clans[totem.clanId];
  if (!clan || !clan.alive) return;
  clan.alive = false; clan.underAttackT = 0; clan.raidTimer = Infinity;
  G.stats.totemsDown++;
  G.res.food += 45; G.res.wood += 40; G.res.stone += 30;
  camShake = Math.max(camShake, 0.34);
  audio.fall();
  const team = TEAMS[clan.team];
  smoke.burst(totem.x, terrainHeight(totem.x, totem.z) + 2.4, totem.z, { color: team.main, count: 16, s0: 0.8, s1: 3.8, o0: 0.5, spread: 3.2, vy: 1.4, life: 1.7 });
  smoke.burst(totem.x, terrainHeight(totem.x, totem.z) + 1, totem.z, { color: 0x8a7d70, count: 10, s0: 1.0, s1: 3.4, o0: 0.45, spread: 3, life: 1.6 });
  addFloat(totem.x, terrainHeight(totem.x, totem.z) + 5.2, totem.z, `+45 food  +40 wood  +30 stone`, 'gain');
  toast(`${clan.name} is broken! Their totem falls. Spoils: +45 food, +40 wood, +30 stone.`, 'gold', 'armor');
  // remaining clan warriors scatter with the totem
  for (const u of G.units) {
    if (u.alive && u.team === clan.team) killEntity(u, source && source.team === 'player' ? source : { team: 'player' });
  }
  totem.labelDead = true; if (totem.labelEl) { totem.labelEl.style.opacity = '0'; totem._labelVisible = false; }
  spawnMarker(totem.x, totem.z, 0xffe08a, 4.2, 1.6);
  refreshHud(true);
  if (G.stats.totemsDown >= TOTEMS_TO_WIN) { G.endAt = 1.9; G.endResult = 'victory'; }
}
function cleanupDead(e) {
  e.dead = true; e.labelDead = true;
  if (e.labelEl) { e.labelEl.remove(); e.labelEl = null; }
  if (e.category !== 'totem' && e.category !== 'hearth') scene.remove(e.group);
  G.entities = G.entities.filter(x => x !== e);
  if (e.category === 'unit') G.units = G.units.filter(x => x !== e);
  if (e.category === 'building') G.buildings = G.buildings.filter(x => x !== e);
  if (G.selection.includes(e)) { G.selection = G.selection.filter(x => x !== e); renderSelectionPanel(); }
}
function updateDeathAnims(dt) {
  for (const e of G.entities) {
    if (e.alive || e.dead) continue;
    if (e._endT !== undefined) {
      e._endT -= dt;
      if (e._endT <= 0 && G.mode === 'playing' && G.endResult !== 'defeat') startEnd('defeat');
    }
    if (e._deathT === undefined) continue;
    e._deathT += dt;
    const gy = terrainHeight(e.x, e.z);
    if (e.category === 'unit') {
      const k = clamp(e._deathT / 0.75, 0, 1);
      e.group.rotation.z = k * 1.25; e.group.position.y = gy - k * 0.45; e.group.scale.setScalar(Math.max(0.01, 1 - k * 0.55));
      if (k >= 1) cleanupDead(e);
    } else if (e.category === 'building') {
      const k = clamp(e._deathT / 0.9, 0, 1);
      e.group.position.y = gy - k * 2.2; e.group.rotation.z = k * 0.2;
      if (k >= 1) cleanupDead(e);
    } else if (e.category === 'totem') {
      const k = clamp(e._deathT / 1.15, 0, 1), ease = 1 - Math.pow(1 - k, 2.4);
      e.group.rotation.z = ease * 0.95; e.group.rotation.x = ease * -0.32;
      e.group.position.y = gy - ease * 0.35;
      if (k >= 1 && !e.dead) { e.dead = true; e._ruin = true; }
    }
  }
}

// ------------------------------------------------------------ unit AI ------
function hostileEntityForPlayer(e) {
  return (e.category === 'unit' || e.category === 'totem') && e.team !== 'player';
}
function playerEntityForEnemy(e) {
  return e.team === 'player' && (e.category === 'unit' || e.category === 'building' || e.category === 'hearth');
}
function findTargetFor(u) {
  let best = null, bestScore = Infinity;
  if (u.team === 'player') {
    for (const e of G.entities) {
      if (!e.alive || !hostileEntityForPlayer(e)) continue;
      const d = Math.hypot(e.x - u.x, e.z - u.z) - e.radius;
      if (d > u.aggro + 0.6) continue;
      let ok = Math.hypot(e.x - u.anchorX, e.z - u.anchorZ) <= u.leash + e.radius + 0.5;
      if (!ok && G.hearthAlertT > 0) {
        // hearth is in danger: nearby idle warriors rush to defend it
        if (Math.hypot(e.x - G.hearth.x, e.z - G.hearth.z) < 8 && Math.hypot(u.x - G.hearth.x, u.z - G.hearth.z) < 20) ok = true;
      }
      if (!ok) {
        // join an ally already fighting within sight
        for (const a of G.units) {
          if (a !== u && a.alive && a.team === 'player' && a.attackTarget && Math.hypot(a.x - u.x, a.z - u.z) < 8 && Math.hypot(a.x - e.x, a.z - e.z) < 8) { ok = true; break; }
        }
      }
      if (!ok) continue;
      const score = d + (e.category === 'totem' ? 2.5 : 0);
      if (score < bestScore) { bestScore = score; best = e; }
    }
  } else if (u.role === 'raid') {
    const hearth = G.hearth;
    for (const e of G.entities) {
      if (!e.alive || !playerEntityForEnemy(e)) continue;
      const d = Math.hypot(e.x - u.x, e.z - u.z) - e.radius;
      const scan = e.category === 'unit' ? 5.6 : 5.2;
      if (d <= scan) { const score = d + (e.category === 'hearth' ? 1.5 : 0); if (score < bestScore) { bestScore = score; best = e; } }
    }
    if (!best) best = hearth;
  } else {
    const clan = G.clans[u.team], c = clan.center;
    for (const e of G.entities) {
      if (!e.alive || !playerEntityForEnemy(e)) continue;
      const d = Math.hypot(e.x - u.x, e.z - u.z) - e.radius;
      const fromCamp = Math.hypot(e.x - c.x, e.z - c.z);
      const nearCamp = fromCamp < 16.5 + e.radius || (clan.underAttackT > 0 && fromCamp < 22);
      if (!nearCamp && d > u.aggro) continue;
      if (fromCamp > 23) continue;
      const score = Math.hypot(e.x - u.x, e.z - u.z) - e.radius + (e.category === 'unit' ? -1.2 : 0);
      if (score < bestScore) { bestScore = score; best = e; }
    }
  }
  return best;
}
function dropAutoTarget(u) {
  u.attackTarget = null; u.autoTarget = false; u.returning = true;
  if (u.team === 'player') { u.leash = 17; }
  if (u.role === 'guard') { u.leash = 25; }
}
function faceToward(u, tx, tz, dt) {
  const dx = tx - u.x, dz = tz - u.z;
  if (Math.abs(dx) + Math.abs(dz) < 1e-4) return;
  const target = Math.atan2(dx, dz), cur = u.group.rotation.y;
  let diff = ((target - cur + Math.PI) % TAU + TAU) % TAU - Math.PI;
  u.group.rotation.y = cur + diff * (1 - Math.exp(-12 * dt));
}
function moveUnitToward(u, tx, tz, dt, stopAt = 0) {
  const dx = tx - u.x, dz = tz - u.z, d = Math.hypot(dx, dz);
  if (d <= stopAt + 0.02) return true;
  const step = Math.min(u.speed * dt, d - stopAt);
  let nx = u.x + (dx / d) * step, nz = u.z + (dz / d) * step;
  if (shoreDistance(nx, nz) < 1.1) { // slide along the shoreline
    const r = Math.hypot(nx, nz), maxR = islandRadiusAt(Math.atan2(nz, nx)) - 4.2;
    nx = nx / r * maxR; nz = nz / r * maxR;
  }
  u.x = nx; u.z = nz; u.moving = true;
  faceToward(u, tx, tz, dt);
  return false;
}
function unitAttack(u, target) {
  u.cooldown = u.interval; u.attackT = 0.3;
  if (u.kind === 'archer') {
    tmpV.set(u.x + Math.sin(u.group.rotation.y) * 0.5, terrainHeight(u.x, u.z) + 1.15, u.z + Math.cos(u.group.rotation.y) * 0.5);
    spawnArrow(tmpV, target, 0.85, 0.28);
    audio.arrow();
    applyDamage(target, u.atk, u);
  } else {
    applyDamage(target, u.atk, u);
  }
}
function updateUnit(u, dt) {
  if (!u.alive) return;
  u.moving = false;
  if (u.hitT > 0) u.hitT = Math.max(0, u.hitT - dt);
  // Ember warriors recover beside their Hearth once they have been out of combat for a spell.
  if (u.team === 'player' && u.hp < u.maxHp && G.time - (u.lastHitAt ?? -99) > 5 && G.hearth && G.hearth.alive &&
      Math.hypot(u.x - G.hearth.x, u.z - G.hearth.z) < 15) {
    u.hp = Math.min(u.maxHp, u.hp + 2.4 * dt);
  }
  if (u.cooldown > 0) u.cooldown -= dt;
  if (u.attackT > 0) u.attackT = Math.max(0, u.attackT - dt);
  u.scanT = (u.scanT ?? 0) - dt;
  const target = u.attackTarget;
  if (target && !target.alive) {
    if (u.autoTarget) dropAutoTarget(u); else { u.attackTarget = null; u.moveTarget = null; u.anchorX = u.x; u.anchorZ = u.z; u.leash = u.team === 'player' ? 17 : 25; }
  }
  let cur = u.attackTarget;
  if (!cur && !u.moveTarget && u.scanT <= 0) {
    u.scanT = 0.22 + Math.random() * 0.08;
    const found = findTargetFor(u);
    if (found) { cur = found; u.attackTarget = found; u.autoTarget = true; u.returning = false; }
  }
  if (cur && cur.alive) {
    // leash checks for automatically acquired targets
    if (u.autoTarget) {
      if (u.team === 'player') {
        const farFromAnchor = Math.hypot(cur.x - u.anchorX, cur.z - u.anchorZ) > u.leash + cur.radius + 3.5 || Math.hypot(u.x - u.anchorX, u.z - u.anchorZ) > u.leash + 6;
        const defendingHearth = G.hearthAlertT > 0 && Math.hypot(u.x - G.hearth.x, u.z - G.hearth.z) < 24;
        if (farFromAnchor && !defendingHearth) { dropAutoTarget(u); cur = null; }
      } else if (u.role === 'guard') {
        const c = G.clans[u.team].center, fromCamp = Math.hypot(cur.x - c.x, cur.z - c.z);
        if (fromCamp > 24 || Math.hypot(u.x - c.x, u.z - c.z) > 28) { dropAutoTarget(u); cur = null; }
      }
    }
  }
  if (cur && cur.alive) {
    const dx = cur.x - u.x, dz = cur.z - u.z, dist = Math.hypot(dx, dz);
    const gap = dist - u.radius - cur.radius;
    const range = u.range;
    if (gap > range) {
      const stop = Math.max(0.05, range * 0.86 + (u.kind === 'archer' ? 0 : 0.15));
      moveUnitToward(u, cur.x, cur.z, dt, u.radius + cur.radius + stop);
    } else {
      faceToward(u, cur.x, cur.z, dt);
      if (u.cooldown <= 0 && gap <= range + 0.08) unitAttack(u, cur);
    }
    return;
  }
  if (u.moveTarget) {
    const arrived = moveUnitToward(u, u.moveTarget.x, u.moveTarget.z, dt, 0.12);
    if (arrived) {
      u.anchorX = u.moveTarget.x; u.anchorZ = u.moveTarget.z; u.leash = 17;
      u.moveTarget = null; u.scanT = 0; u._idleT = 0;
    }
    return;
  }
  // idle: drift back toward the guard post / anchor after a fight
  const role = u.team === 'player' ? 'player' : u.role;
  if (role === 'guard' && u.guardPost) {
    const d = Math.hypot(u.guardPost.x - u.x, u.guardPost.z - u.z);
    if (d > 1.1) moveUnitToward(u, u.guardPost.x, u.guardPost.z, dt, 0.25);
    else { u.group.rotation.y = damp(u.group.rotation.y, u.baseRot ?? u.group.rotation.y, 2.5, dt); }
  } else if (role !== 'raid') {
    const d = Math.hypot(u.anchorX - u.x, u.anchorZ - u.z);
    if (u.returning || d > 3.2) {
      if (d > 0.8) moveUnitToward(u, u.anchorX, u.anchorZ, dt, 0.55); else u.returning = false;
    }
  }
}
function separateUnits() {
  const list = G.units;
  for (let i = 0; i < list.length; i++) {
    const a = list[i]; if (!a.alive) continue;
    for (let j = i + 1; j < list.length; j++) {
      const b = list[j]; if (!b.alive) continue;
      let dx = b.x - a.x, dz = b.z - a.z; const d = Math.hypot(dx, dz);
      const min = (a.team === b.team ? 0.86 : 0.78);
      if (d < min && d > 1e-4) {
        const push = (min - d) * 0.5; dx /= d; dz /= d;
        a.x -= dx * push; a.z -= dz * push; b.x += dx * push; b.z += dz * push;
      } else if (d <= 1e-4) { a.x -= 0.15; b.x += 0.15; }
    }
  }
}

// ============================================================ SIMULATION ===
let aTapAt = 0;

function updateEconomy(dt) {
  for (const k in G.res) {
    const gain = (G.income[k] || 0) * dt;
    G.res[k] = Math.min(999, G.res[k] + gain);
    G.stats.resourcesGathered += gain;
  }
}

function updateTower(b, dt) {
  if (b.cooldown > 0) { b.cooldown -= dt; return; }
  let best = null, bestD = Infinity;
  for (const e of G.entities) {
    if (!e.alive || !hostileEntityForPlayer(e)) continue;
    const d = Math.hypot(e.x - b.x, e.z - b.z) - e.radius;
    if (d <= b.tower.range && d < bestD) { bestD = d; best = e; }
  }
  if (!best) { b.cooldown = 0.15; return; }
  b.cooldown = b.tower.interval;
  tmpV.copy(b.group.userData.towerOrigin || new THREE.Vector3(0, 4.05, 0));
  b.group.localToWorld(tmpV);
  spawnArrow(tmpV, best, 1.25, 0.34);
  audio.arrow();
  applyDamage(best, b.tower.dmg, { team: 'player' });
}

function updateBuildings(dt) {
  for (const b of G.buildings) {
    if (!b.alive) continue;
    if (b.hitT > 0) b.hitT = Math.max(0, b.hitT - dt);
    if (b.buildAnim < 1) b.buildAnim = Math.min(1, b.buildAnim + dt / 1.25);
    if (b.tower && b.buildAnim >= 1) updateTower(b, dt);
  }
}

function spawnRaid(clanId) {
  const clan = G.clans[clanId], def = CLAN_DEFS[clanId], team = TEAMS[clanId];
  if (!clan || !clan.alive || !G.hearth || !G.hearth.alive) return;
  const h = G.hearth;
  const count = Math.min(6, 2 + Math.floor(clan.raidCount * 0.8));
  let sx = 0, sz = 0;
  for (let i = 0; i < count; i++) {
    const p = clanPoint(clanId, 10.6 + (i % 2) * 1.25, (i - (count - 1) / 2) * 1.7);
    const kind = i % 3 === 2 ? 'archer' : 'warrior';
    const u = spawnUnit(clanId, kind, p.x, p.z, {
      role: 'raid', anchor: { x: h.x, z: h.z }, guardPost: { x: h.x, z: h.z }, leash: 999,
      ry: Math.atan2(h.x - p.x, h.z - p.z),
    });
    u.raid = true;
    if (i === 0) { sx = p.x; sz = p.z; }
  }
  spawnMarker(sx, sz, team.main, 1.4, 1.1);
  clan.raidCount++;
  clan.raidTimer = def.raidEvery;
  clan.warned = false;
  toast(`Raiders from the ${clan.name} are marching on your Hearth!`, 'warn', 'sword');
  audio.raidHorn();
}

function updateClans(dt) {
  for (const id of Object.keys(G.clans)) {
    const clan = G.clans[id], def = CLAN_DEFS[id];
    if (!clan.alive) continue;
    if (clan.underAttackT > 0) clan.underAttackT = Math.max(0, clan.underAttackT - dt);
    // guards trickle back to the camp while the totem stands (faster when the totem is under attack)
    clan.guardT -= dt;
    if (clan.underAttackT > 0 && clan.guardT > 3.6) clan.guardT = 3.6;
    if (clan.guardT <= 0) {
      clan.guardT = 9;
      let guards = 0;
      for (const u of G.units) if (u.alive && u.team === clan.team && u.role === 'guard') guards++;
      if (guards < def.guardCap) {
        const posts = [[4.3, 1.7], [4.4, -1.8], [6.0, 0.2], [6.8, 2.2]];
        const post = posts[clan.guardSpawned % posts.length];
        clan.guardSpawned++;
        spawnClanGuard(id, post[0], post[1]);
      }
    }
    if (!G.hearth || !G.hearth.alive) continue;
    clan.raidTimer -= dt;
    const warnAt = clan.raidCount === 0 ? 9 : 8;
    if (clan.raidTimer <= warnAt && !clan.warned) {
      clan.warned = true;
      toast(`${clan.name} war drums are sounding — a raid is coming.`, 'warn', 'clock');
      audio.raidHorn();
    }
    if (clan.raidTimer <= 0) spawnRaid(id);
  }
}

function updateSmoke(dt) {
  for (const e of G.entities) {
    if (!e.alive) continue;
    const ud = e.group.userData;
    const origin = ud && ud.smokeOrigin;
    if (!origin) continue;
    if (e.category === 'building' && e.buildAnim < 0.99) continue;
    e.smokeT = (e.smokeT ?? Math.random()) - dt;
    if (e.smokeT > 0) continue;
    if (e.category === 'hearth') {
      e.smokeT = 0.2 + Math.random() * 0.1;
      tmpV.copy(origin); e.group.localToWorld(tmpV);
      smoke.emit(tmpV.x + (Math.random() - 0.5) * 0.35, tmpV.y, tmpV.z + (Math.random() - 0.5) * 0.35, {
        life: 3.2 + Math.random(), s0: 0.55, s1: 3.8, o0: 0.28, vx: 0.6, vy: 0.85, vz: -0.16, drag: 0.12, color: 0xd8c6b2,
      });
      if (Math.random() < 0.55) smoke.emit(tmpV.x + (Math.random() - 0.5) * 0.55, tmpV.y - 0.25, tmpV.z + (Math.random() - 0.5) * 0.55, {
        life: 0.9, s0: 0.18, s1: 0.5, o0: 0.85, vx: 0.3 + Math.random() * 0.4, vy: 1.8, vz: -0.1 + Math.random() * 0.3, drag: 0.4, color: 0xffa63d,
      });
    } else if (e.kind === 'hut' || e.kind === 'tower') {
      e.smokeT = 0.55 + Math.random() * 0.35;
      tmpV.copy(origin); e.group.localToWorld(tmpV);
      smoke.emit(tmpV.x, tmpV.y, tmpV.z, {
        life: 2.4, s0: 0.3, s1: 2.0, o0: 0.2, vx: 0.45, vy: 0.6, vz: -0.12, drag: 0.15, color: 0xd8cec2,
      });
    }
  }
}

function updateGame(dt) {
  G.time += dt;
  G.dayT += dt;
  const day = 1 + Math.floor(G.time / DAY_LENGTH);
  if (day !== G.day) { G.day = day; toast(`Day ${day} dawns over the island.`, 'gold', 'spark'); }
  updateEconomy(dt);
  if (G.hearthAlertT > 0) G.hearthAlertT = Math.max(0, G.hearthAlertT - dt);

  // training queue: one warrior at a time at the Great Hearth
  if (G.queue.length) {
    const q = G.queue[0];
    q.remaining -= dt;
    if (q.remaining <= 0) { G.queue.shift(); finishTraining(q); }
  }

  for (const u of G.units) updateUnit(u, dt);
  separateUnits();
  updateBuildings(dt);
  updateClans(dt);
  updateSmoke(dt);
  updateDeathAnims(dt);

  if (G.endResult && G.endAt !== undefined) {
    G.endAt -= dt;
    if (G.endAt <= 0) { const res = G.endResult; G.endAt = undefined; startEnd(res); }
  }
  G.hudT -= dt;
  if (G.hudT <= 0) { G.hudT = 0.12; refreshHud(); }
}

// ------------------------------------------------------- entity animation --
function easeOutBack(t) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function animateEntities(dt, t) {
  const simActive = G.mode === 'playing' && !G.modal;
  for (const e of G.entities) {
    const g = e.group, ud = g.userData;
    if (ud && ud.anim && ud.anim.flames) {
      for (const f of ud.anim.flames) {
        const b = f.userData.baseScale; if (!b) continue;
        const ph = f.userData.phase || 0;
        const wob = Math.sin(t * 8.2 + ph) * 0.5 + Math.sin(t * 14.3 + ph * 1.9) * 0.3;
        f.scale.set(b.x * (1 - wob * 0.05), b.y * (1 + wob * 0.14), b.z * (1 - wob * 0.05));
        if (f.userData.baseY !== undefined) f.position.y = f.userData.baseY + Math.sin(t * 9 + ph) * 0.025;
      }
    }
    if (e.category === 'unit') {
      if (!e.alive) continue;
      const a = ud && ud.anim; if (!a) continue;
      const moving = simActive && e.moving;
      if (moving) e.walkPhase += dt * (e.speed || 4) * 2.45;
      const sw = Math.sin(e.walkPhase);
      a.legL.rotation.x = damp(a.legL.rotation.x, moving ? sw * 0.8 : 0, 14, dt);
      a.legR.rotation.x = damp(a.legR.rotation.x, moving ? -sw * 0.8 : 0, 14, dt);
      a.armL.rotation.x = damp(a.armL.rotation.x, moving ? -sw * 0.55 : 0, 14, dt);
      let armX = moving ? -0.55 + sw * 0.3 : -0.55, armZ = 0.16;
      if (e.attackT > 0) {
        const k = clamp(e.attackT / 0.3, 0, 1), swing = Math.sin(k * Math.PI);
        if (e.kind === 'warrior') { armX = -0.55 - swing * 1.95; armZ = 0.16 + swing * 0.22; }
        else { armX = -0.55 - swing * 0.65; }
      }
      a.armR.rotation.x = damp(a.armR.rotation.x, armX, 26, dt);
      a.armR.rotation.z = damp(a.armR.rotation.z, armZ, 26, dt);
      a.body.position.y = moving ? Math.abs(Math.cos(e.walkPhase)) * 0.075 : Math.sin(t * 1.8 + a.phase) * 0.018;
      a.body.rotation.x = damp(a.body.rotation.x, e.attackT > 0 ? 0.14 : (moving ? 0.07 : 0), 12, dt);
      a.ring.rotation.z += dt * 0.8;
      g.position.y = terrainHeight(e.x, e.z) + (e.hitT > 0 ? 0.05 : 0);
    } else if (e.alive && e.buildAnim !== undefined) {
      const target = e.buildAnim >= 1 ? 1 : easeOutBack(clamp(e.buildAnim, 0, 1));
      const cur = g.scale.x;
      if (Math.abs(cur - target) > 0.0005) g.scale.setScalar(damp(cur, target, 11, dt));
      if (e.hitT > 0) g.rotation.z = Math.sin(t * 62) * 0.014 * (e.hitT / 0.16);
      else g.rotation.z = damp(g.rotation.z, 0, 12, dt);
      g.position.y = terrainHeight(e.x, e.z);
    }
  }
}

// =============================================================== HUD ========
const RES_ICON = { food: 'wheat', wood: 'wood', stone: 'stone' };
function costHTML(cost = {}) {
  return Object.entries(cost).map(([k, v]) => `<span class="cost ${k}"><svg><use href="#i-${RES_ICON[k] || 'stone'}"/></svg>${v}</span>`).join('');
}
function fillCostLabels() {
  for (const kind of UNIT_ORDER) { const el = $(`[data-cost="${kind}"]`); if (el) el.innerHTML = costHTML(UNIT_DEFS[kind].cost); }
  for (const kind of BUILD_ORDER) { const el = $(`[data-cost="${kind}"]`); if (el) el.innerHTML = costHTML(BUILD_DEFS[kind].cost); }
}

function toast(msg, cls = 'info', icon = null) {
  const wrap = $('#toasts'); if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.innerHTML = `${icon ? `<svg><use href="#i-${icon}"/></svg>` : ''}<span>${msg}</span>`;
  wrap.appendChild(el);
  while (wrap.children.length > 4) wrap.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, 3600);
}

// ------------------------------------------------------------- quests ------
const QUESTS = [
  { id: 'farm', label: 'Build a Farm for steady food', goal: 1, get: () => G.stats.builtByType.farm || 0, done: 'Farm raised — food is flowing.' },
  { id: 'hut', label: 'Raise a Hut to grow the warband', goal: 1, get: () => G.stats.builtByType.hut || 0, done: 'Hut raised — warband capacity increased.' },
  { id: 'army', label: 'Grow your warband to 6 warriors', goal: 6, get: () => G.pop, done: 'Six warriors answer your call.' },
  { id: 'totems', label: 'Topple both rival totems', goal: TOTEMS_TO_WIN, get: () => G.stats.totemsDown, done: 'Both rival totems have fallen!' },
];
function updateQuests() {
  const list = $('#quest-list'); if (!list) return;
  const done = QUESTS.filter(q => G.questsDone[q.id]).length;
  const firstOpen = QUESTS.find(q => !G.questsDone[q.id]);
  const sig = QUESTS.map(q => `${G.questsDone[q.id] ? 1 : 0}:${Math.min(q.goal, Math.floor(q.get()))}`).join('|');
  if (sig === G._questSig) return;
  G._questSig = sig;
  list.innerHTML = QUESTS.map(q => {
    const isDone = !!G.questsDone[q.id];
    const cur = clamp(Math.floor(q.get()), 0, q.goal);
    const active = !isDone && firstOpen && firstOpen.id === q.id;
    const prog = q.goal > 1 ? `${cur}/${q.goal}` : (isDone ? 'Done' : '');
    return `<div class="quest-item ${isDone ? 'done' : ''} ${active ? 'active' : ''}"><span class="q-check"><svg><use href="#i-check"/></svg></span><span class="q-label">${q.label}</span>${prog ? `<span class="q-prog">${prog}</span>` : ''}</div>`;
  }).join('') + `<div class="quest-complete ${done === QUESTS.length ? 'active' : ''}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><use href="#i-check"/></svg><span>All paths walked, Chief.</span></div>`;
  const cnt = $('#quest-count'); if (cnt) cnt.textContent = `${done}/${QUESTS.length}`;
}
function checkQuests() {
  if (G.mode !== 'playing') return;
  for (const q of QUESTS) {
    if (G.questsDone[q.id]) continue;
    if (q.get() >= q.goal) {
      G.questsDone[q.id] = true;
      const count = QUESTS.filter(x => G.questsDone[x.id]).length;
      toast(`Chief's Path: ${q.done || q.label} (${count}/${QUESTS.length})`, 'gold', 'check');
      audio.select();
    }
  }
}

// -------------------------------------------------------- clan panel ------
function renderClanPanel() {
  const wrap = $('#clan-list'); if (!wrap) return;
  G.clanEls = {};
  wrap.innerHTML = Object.keys(G.clans).map(id => {
    const def = CLAN_DEFS[id], team = TEAMS[id];
    return `<div class="clan-row" data-clan="${id}" style="--faction:${team.css}">
      <div class="clan-top"><span class="clan-gem"></span><span class="clan-name">${def.name}</span><span class="clan-hpnum"></span><span class="clan-timer"><svg><use href="#i-clock"/></svg><span></span></span></div>
      <div class="clan-bar"><div class="clan-fill"></div></div>
    </div>`;
  }).join('') + `<div class="clan-note">Rival clans send raiders to your Hearth. Topple both totems to win the island.</div>`;
  for (const id of Object.keys(G.clans)) {
    const row = wrap.querySelector(`[data-clan="${id}"]`);
    if (!row) continue;
    G.clanEls[id] = { row, hp: row.querySelector('.clan-hpnum'), fill: row.querySelector('.clan-fill'), timer: row.querySelector('.clan-timer'), timerTxt: row.querySelector('.clan-timer span') };
  }
}
function refreshClanPanel() {
  if (!G.clanEls) return;
  for (const id of Object.keys(G.clans || {})) {
    const clan = G.clans[id], el = G.clanEls[id], totem = clan.totem;
    if (!el || !totem) continue;
    const pct = clamp(totem.hp / totem.maxHp, 0, 1);
    el.fill.style.width = `${(pct * 100).toFixed(1)}%`;
    if (!clan.alive) {
      el.row.classList.add('fallen'); el.hp.textContent = 'Fallen';
      el.timerTxt.textContent = 'Broken'; el.timer.classList.remove('soon');
    } else {
      el.row.classList.remove('fallen');
      el.hp.textContent = `${Math.ceil(totem.hp)} / ${totem.maxHp}`;
      el.timer.classList.toggle('soon', clan.raidTimer <= 8 || clan.underAttackT > 0);
      el.timerTxt.textContent = clan.underAttackT > 0 ? 'Under attack' : (clan.raidTimer >= 900 ? '—' : clock(clan.raidTimer));
    }
  }
}

// ---------------------------------------------------- selection panel -----
function selHpRow(hp, maxHp) {
  const pct = clamp(hp / maxHp, 0, 1);
  return `<div class="sel-hp-row"><div class="sel-hp-track"><div class="sel-hp-fill ${pct < 0.3 ? 'low' : ''}" style="width:${(pct * 100).toFixed(1)}%"></div></div><span class="sel-hp-text">${Math.ceil(hp)} / ${maxHp}</span></div>`;
}
function renderSelectionPanel() {
  const panel = $('#selection-panel'); if (!panel) return;
  const sel = G.selection.filter(e => e.alive);
  if (!sel.length) {
    if (!panel.classList.contains('hidden')) { panel.classList.add('hidden'); panel.innerHTML = ''; }
    return;
  }
  panel.classList.remove('hidden');
  let faction = TEAMS.player.css, kicker = '', name = '', icon = 'camp', hp = '', desc = '', stats = '', hint = '';
  if (sel.length > 1) {
    const total = sel.reduce((s, e) => s + e.hp, 0), max = sel.reduce((s, e) => s + e.maxHp, 0);
    const w = sel.filter(e => e.kind === 'warrior').length, a = sel.length - w;
    icon = 'army'; kicker = 'Ember Tribe · Warband'; name = `${sel.length} Warriors Ready`;
    hp = selHpRow(total, max);
    stats = `${w ? `<span class="sel-stat"><b>${w}</b> Club Warrior${w > 1 ? 's' : ''}</span>` : ''}${a ? `<span class="sel-stat"><b>${a}</b> Reed Archer${a > 1 ? 's' : ''}</span>` : ''}`;
    hint = 'Tap the island to march. Tap an enemy or totem to attack.';
  } else {
    const e = sel[0], team = TEAMS[e.team];
    faction = team.css;
    if (e.category === 'unit') {
      const def = e.team === 'player' ? UNIT_DEFS[e.kind] : ENEMY_DEFS[e.team][e.kind];
      icon = e.kind === 'warrior' ? 'warrior' : 'archer';
      kicker = e.team === 'player' ? 'Ember Tribe · Warband' : `${team.name} · ${e.role === 'raid' ? 'Raider' : 'Totem Guard'}`;
      name = e.team === 'player' ? def.name : `${team.short} ${e.kind === 'warrior' ? 'Warrior' : 'Archer'}`;
      desc = e.team === 'player' ? def.desc : `A ${team.name} fighter defending the ${CLAN_DEFS[e.team] ? CLAN_DEFS[e.team].totemName : 'camp'}.`;
      stats = `<span class="sel-stat">ATK <b>${def.atk}</b></span><span class="sel-stat">RANGE <b>${def.range}</b></span><span class="sel-stat">SPEED <b>${def.speed}</b></span>`;
      hint = e.team === 'player' ? 'Tap the ground to move · tap an enemy to attack.' : (selectedPlayerUnits().length ? 'Your warband is ready — tap here to attack.' : 'Tap A to rally your warband, then attack.');
    } else if (e.category === 'hearth') {
      icon = 'camp'; kicker = HEARTH_DEF.kicker; name = HEARTH_DEF.name; desc = HEARTH_DEF.desc;
      stats = `<span class="sel-stat">TRAIN <b>Q / E</b></span><span class="sel-stat">WARBAND <b>${G.pop}/${G.popCap}</b></span>`;
      hint = 'Train warriors from the dock below. If the Hearth falls, the tribe is lost.';
    } else if (e.category === 'building') {
      const def = BUILD_DEFS[e.kind];
      icon = def.icon; kicker = 'Ember Tribe · Building'; name = def.name; desc = def.desc;
      stats = e.buildAnim < 1 ? `<span class="sel-stat">RAISING <b>${Math.round(e.buildAnim * 100)}%</b></span>` : `<span class="sel-stat">${def.stat}</span>`;
      hint = 'Buildings work on their own. Keep raiders away from them.';
    } else if (e.category === 'totem') {
      icon = 'flag'; kicker = `${team.name} · Sacred Totem`; name = e.name;
      desc = `The sacred heart of the ${team.name}. Break it to scatter the clan and claim spoils.`;
      stats = `<span class="sel-stat">SPOILS <b>+45 food · +40 wood · +30 stone</b></span>`;
      hint = selectedPlayerUnits().length ? 'Your warband is ready — tap the totem to attack.' : 'Tap A to rally your warband, then tap the totem to attack.';
    }
    hp = selHpRow(e.hp, e.maxHp);
  }
  panel.style.setProperty('--faction', faction);
  panel.innerHTML = `
    <div class="sel-top">
      <div class="sel-portrait"><svg><use href="#i-${icon}"/></svg></div>
      <div class="sel-heading"><div class="sel-kicker">${kicker}</div><div class="sel-name">${name}</div></div>
    </div>
    ${hp}
    <div class="sel-stats">${stats}</div>
    ${desc ? `<p class="sel-desc">${desc}</p>` : ''}
    <div class="sel-hint"><svg><use href="#i-sword"/></svg><span>${hint}</span></div>`;
}

function refreshHud() {
  for (const k of ['food', 'wood', 'stone']) {
    const v = $(`#val-${k}`); if (v) v.textContent = Math.floor(G.res[k]);
    const r = $(`#rate-${k}`); if (r) r.textContent = `+${(G.income[k] || 0).toFixed(1)}/s`;
  }
  const vp = $('#val-pop'); if (vp) vp.textContent = G.pop;
  const vc = $('#val-cap'); if (vc) vc.textContent = G.popCap;
  const dl = $('#day-label'); if (dl) dl.textContent = `DAY ${G.day}`;
  const queueFull = G.queue.length >= 3, popFull = G.pop + G.queue.length >= G.popCap;
  for (const kind of UNIT_ORDER) {
    const card = $(`#cmd-${kind}`); if (!card) continue;
    card.classList.toggle('locked', !canAfford(G.res, UNIT_DEFS[kind].cost) || queueFull || popFull);
  }
  for (const kind of BUILD_ORDER) {
    const card = $(`#cmd-${kind}`); if (!card) continue;
    card.classList.toggle('locked', !canAfford(G.res, BUILD_DEFS[kind].cost));
  }
  updateQueueDisplay();
  checkQuests();
  updateQuests();
  refreshClanPanel();
  renderSelectionPanel();
  drawMinimap();
}

// ------------------------------------------------------------- minimap ----
const mini = $('#minimap');
const mctx = mini ? mini.getContext('2d') : null;
let miniBase = null, miniSize = 0, miniDrag = false;
const MINI_EXTENT = 52, MINI_DOT = 52;
function buildMiniBase() {
  if (!mini || !mini.clientWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = Math.max(64, Math.round(mini.clientWidth * dpr));
  miniSize = size;
  mini.width = size; mini.height = size;
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const x = c.getContext('2d');
  const R = size / 2, cx = R, cy = R, S = (R - 2) / MINI_EXTENT;
  // open sea
  const sea = x.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R);
  sea.addColorStop(0, '#1c6b78'); sea.addColorStop(0.55, '#12505f'); sea.addColorStop(1, '#082a38');
  x.fillStyle = sea; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill();
  // surf ring
  x.beginPath();
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * TAU, rr = islandRadiusAt(a) + 2.8;
    const px = cx + Math.cos(a) * rr * S, py = cy + Math.sin(a) * rr * S;
    if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.closePath(); x.fillStyle = 'rgba(150,225,214,.26)'; x.fill();
  x.strokeStyle = 'rgba(220,245,235,.35)'; x.lineWidth = Math.max(1, size * 0.006); x.stroke();
  // land mass
  x.beginPath();
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * TAU, rr = islandRadiusAt(a);
    const px = cx + Math.cos(a) * rr * S, py = cy + Math.sin(a) * rr * S;
    if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.closePath();
  const land = x.createRadialGradient(cx - R * 0.22, cy - R * 0.28, R * 0.08, cx, cy, R * 0.95);
  land.addColorStop(0, '#86ab5c'); land.addColorStop(0.5, '#58874c'); land.addColorStop(0.84, '#70914f'); land.addColorStop(1, '#d9b680');
  x.fillStyle = land; x.fill();
  // interior highland shading + forest speckle
  x.save(); x.clip();
  const hl = x.createRadialGradient(cx, cy, 0, cx, cy, R * 0.5);
  hl.addColorStop(0, 'rgba(40,80,45,.45)'); hl.addColorStop(1, 'rgba(40,80,45,0)');
  x.fillStyle = hl; x.beginPath(); x.arc(cx, cy, R * 0.5, 0, TAU); x.fill();
  for (const c2 of CLEARINGS) {
    x.beginPath(); x.arc(cx + c2.x * S, cy + c2.z * S, Math.max(2.5, (c2.r - 1.5) * S), 0, TAU);
    x.fillStyle = 'rgba(214,186,128,.42)'; x.fill();
  }
  // dock tick
  const da = DOCK_ANGLE, dr = islandRadiusAt(da) - 7.9;
  x.strokeStyle = '#c99a63'; x.lineWidth = Math.max(2, size * 0.012); x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx + Math.cos(da) * dr * S, cy + Math.sin(da) * dr * S); x.lineTo(cx + Math.cos(da) * (dr + 5) * S, cy + Math.sin(da) * (dr + 5) * S); x.stroke();
  x.restore();
  // rim vignette
  const rim = x.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
  rim.addColorStop(0, 'rgba(0,0,0,0)'); rim.addColorStop(1, 'rgba(2,12,12,.55)');
  x.fillStyle = rim; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill();
  miniBase = c;
}
function drawMinimap() {
  if (!mini || !mctx || !mini.clientWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const want = Math.max(64, Math.round(mini.clientWidth * dpr));
  if (!miniBase || miniSize !== want) buildMiniBase();
  if (!miniBase) return;
  const size = miniSize, R = size / 2, cx = R, cy = R, S = (R - 2) / MINI_EXTENT;
  const k = size / 172;
  mctx.clearRect(0, 0, size, size);
  mctx.save();
  mctx.beginPath(); mctx.arc(cx, cy, R, 0, TAU); mctx.clip();
  mctx.drawImage(miniBase, 0, 0);
  // camera view wedge
  const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);
  const L = 17, spread = 0.62;
  const ax = cx + cam.target.x * S, ay = cy + cam.target.z * S;
  const lx = fx * Math.cos(spread) - fz * Math.sin(spread), lz = fx * Math.sin(spread) + fz * Math.cos(spread);
  const rx = fx * Math.cos(-spread) - fz * Math.sin(-spread), rz = fx * Math.sin(-spread) + fz * Math.cos(-spread);
  mctx.beginPath();
  mctx.moveTo(ax, ay); mctx.lineTo(ax + lx * L * S, ay + lz * L * S); mctx.lineTo(ax + rx * L * S, ay + rz * L * S); mctx.closePath();
  mctx.fillStyle = 'rgba(255,255,255,.13)'; mctx.fill();
  mctx.strokeStyle = 'rgba(255,248,230,.55)'; mctx.lineWidth = Math.max(1, 1.1 * k); mctx.stroke();
  // entity blips
  const dot = (x, z, r, fill, stroke) => {
    mctx.beginPath(); mctx.arc(cx + x * S, cy + z * S, r, 0, TAU);
    mctx.fillStyle = fill; mctx.fill();
    if (stroke) { mctx.strokeStyle = stroke; mctx.lineWidth = Math.max(1, 1.1 * k); mctx.stroke(); }
  };
  const diamond = (x, z, r, fill, stroke, selected) => {
    const px = cx + x * S, py = cy + z * S;
    const path = (rr) => { mctx.beginPath(); mctx.moveTo(px, py - rr); mctx.lineTo(px + rr, py); mctx.lineTo(px, py + rr); mctx.lineTo(px - rr, py); mctx.closePath(); };
    path(r); mctx.fillStyle = fill; mctx.fill(); mctx.strokeStyle = stroke; mctx.lineWidth = Math.max(1, 1.2 * k); mctx.stroke();
    if (selected) { path(r + 2.4 * k); mctx.strokeStyle = '#fff6e0'; mctx.lineWidth = Math.max(1, 1.2 * k); mctx.stroke(); }
  };
  const square = (x, z, r, fill, selected) => {
    const px = cx + x * S, py = cy + z * S;
    mctx.fillStyle = fill; mctx.fillRect(px - r, py - r, r * 2, r * 2);
    mctx.strokeStyle = 'rgba(6,18,15,.8)'; mctx.lineWidth = Math.max(1, 0.9 * k); mctx.strokeRect(px - r, py - r, r * 2, r * 2);
    if (selected) { mctx.strokeStyle = '#fff6e0'; mctx.lineWidth = Math.max(1, 1.1 * k); mctx.strokeRect(px - r - 2.2 * k, py - r - 2.2 * k, (r + 2.2 * k) * 2, (r + 2.2 * k) * 2); }
  };
  for (const e of G.entities) {
    if (!e.alive) continue;
    const sel = G.selection.includes(e);
    if (e.category === 'totem') {
      const team = TEAMS[e.team] || TEAMS[e.clanId];
      diamond(e.x, e.z, 4.6 * k, team.css, 'rgba(5,16,13,.9)', sel);
    } else if (e.category === 'hearth') {
      dot(e.x, e.z, 5.2 * k, '#ffb04f', sel ? '#fff6e0' : 'rgba(20,10,4,.85)');
      dot(e.x, e.z, 2.0 * k, '#fff3c9');
    } else if (e.category === 'building') {
      square(e.x, e.z, 2.5 * k, e.buildAnim < 0.6 ? 'rgba(255,170,90,.55)' : '#ffa24a', sel);
    }
  }
  for (const u of G.units) {
    if (!u.alive) continue;
    const sel = G.selection.includes(u);
    if (u.team === 'player') dot(u.x, u.z, (sel ? 2.7 : 2.0) * k, '#ffe6b0', 'rgba(12,8,3,.85)');
    else dot(u.x, u.z, 2.0 * k, TEAMS[u.team].css, 'rgba(6,12,12,.8)');
    if (sel) { mctx.beginPath(); mctx.arc(cx + u.x * S, cy + u.z * S, 4 * k, 0, TAU); mctx.strokeStyle = '#fff6e0'; mctx.lineWidth = Math.max(1, 1 * k); mctx.stroke(); }
  }
  mctx.restore();
}
function miniJump(ev) {
  if (G.mode !== 'playing' || G.modal || !mini) return;
  const r = mini.getBoundingClientRect();
  const nx = (ev.clientX - r.left) / r.width - 0.5, ny = (ev.clientY - r.top) / r.height - 0.5;
  cam.tween = null;
  cam.target.x = clamp(nx * MINI_EXTENT * 2, -34, 34);
  cam.target.z = clamp(ny * MINI_EXTENT * 2, -34, 34);
}

// ============================================================== MODALS =====
function setModal(html, cls = '') {
  const card = $('#modal-card'), m = $('#modal');
  if (!card || !m) return;
  card.className = `modal-card ${cls}`.trim();
  card.innerHTML = html;
  m.classList.remove('hidden');
}

function helpHTML(fromTitle) {
  const steps = [
    ['Kindle the village', 'Gather food, wood and stone. Build a Farm first, then a Timber Camp and a Quarry so your income snowballs.'],
    ['Grow the warband', 'Train Club Warriors and Reed Archers at the Hearth — up to 3 are queued at once. Each Hut adds +4 warband capacity.'],
    ['Hold the Hearth', 'Rival clans send raiding parties. Your warriors fight back on their own; Watchtowers help, and tap A to rally everyone.'],
    ['Command the fighters', 'Tap A (or a single warrior) to select. Tap the ground to march, tap an enemy or totem to attack.'],
    ['Break the clans', 'March on the Ash and Frost camps. Totems are guarded — strike as one warband. Breaking one scatters its clan and pays spoils.'],
    ['Claim the dawn', 'Topple both rival totems to win the island. If the Great Hearth falls, the Ember Tribe is lost.'],
  ];
  const controls = [
    ['W A S D / arrows', 'Pan camera (hold A) · tap A to rally'],
    ['Right-drag', 'Rotate camera'],
    ['Scroll / pinch', 'Zoom in and out'],
    ['Z / C', 'Rotate camera by key'],
    ['Q / E', 'Train Warrior / Archer'],
    ['1 – 5', 'Build Hut · Farm · Timber · Quarry · Tower'],
    ['A', 'Select the whole warband'],
    ['Space', 'Center camera on the Hearth'],
    ['P / Esc', 'Pause · cancel placement'],
    ['M', 'Sound on / off'],
  ];
  return `
    <div class="modal-kicker"><svg><use href="#i-camp"/></svg> CHIEF'S FIELD GUIDE<button type="button" class="modal-x" data-action="close-modal" aria-label="Close guide"><svg><use href="#i-x"/></svg></button></div>
    <h2 class="modal-title" id="modal-title">How to rule the island</h2>
    <p class="modal-lead">You lead the Ember Tribe. Feed your people, grow a warband and topple both rival totems before they burn your Great Hearth to ash.</p>
    <div class="how-grid">
      ${steps.map(([t, d], i) => `<div class="how-item"><span class="how-num">${i + 1}</span><div><b>${t}</b><small>${d}</small></div></div>`).join('')}
    </div>
    <div class="modal-section">
      <h3><svg><use href="#i-warrior"/></svg> CONTROLS</h3>
      <div class="controls-grid">
        ${controls.map(([k, d]) => `<div class="ctrl"><span>${k.split(' / ').map(x => `<kbd>${x}</kbd>`).join(' / ')}</span><span>${d}</span></div>`).join('')}
      </div>
    </div>
    <div class="modal-note">On touch screens: drag to pan, pinch to zoom and twist, tap to select or place. Your warband defends the Hearth automatically, but it only attacks rival totems when you order it to.</div>
    <div class="modal-actions">
      ${fromTitle
        ? `<button class="btn-primary" data-action="play"><span>Play</span><span class="btn-arrow"><svg><use href="#i-arrow"/></svg></span></button><button class="btn-plain" data-action="close-modal">Not yet</button>`
        : `<button class="btn-primary" data-action="close-modal"><span>Back to the fight</span><span class="btn-arrow"><svg><use href="#i-arrow"/></svg></span></button>`}
    </div>`;
}

function pauseHTML() {
  return `
    <div class="modal-kicker"><svg><use href="#i-pause"/></svg> GAME PAUSED</div>
    <h2 class="modal-title" id="modal-title">The fires rest</h2>
    <p class="modal-lead">Take a breath, Chief. The island waits for your return.</p>
    <div class="controls-grid">
      <div class="ctrl"><span><kbd>Q</kbd> / <kbd>E</kbd></span><span>Train Warrior / Archer</span></div>
      <div class="ctrl"><span><kbd>1</kbd> – <kbd>5</kbd></span><span>Build from the dock</span></div>
      <div class="ctrl"><span><kbd>W A S D</kbd></span><span>Pan the camera</span></div>
      <div class="ctrl"><span><kbd>A</kbd></span><span>Rally the warband</span></div>
    </div>
    <div class="modal-actions">
      <button class="btn-primary" data-action="resume"><span>Resume</span><span class="btn-arrow"><svg><use href="#i-arrow"/></svg></span></button>
      <button class="btn-plain" data-action="help"><svg><use href="#i-help"/></svg> How to play</button>
      <button class="btn-plain" data-action="mute"><svg><use href="#i-sound"/></svg> Sound: ${audio.muted ? 'off' : 'on'}</button>
      <button class="btn-plain modal-close" data-action="restart" style="margin-left:0"><svg><use href="#i-x"/></svg> Restart</button>
    </div>`;
}

function endHTML(result) {
  const victory = result === 'victory';
  const cards = [
    [`${G.stats.totemsDown}/2`, 'Totems toppled'],
    [G.stats.trained, 'Warriors trained'],
    [G.stats.killed, 'Foes slain'],
    [clock(G.time), 'Time on the island'],
  ].map(([b, s]) => `<div class="end-stat"><b>${b}</b><span>${s}</span></div>`).join('');
  return `
    <div class="modal-kicker"><svg><use href="#i-${victory ? 'spark' : 'camp'}"/></svg>${victory ? 'THE ISLAND IS YOURS' : 'THE EMBER FADES'}</div>
    <h2 class="modal-title" id="modal-title">${victory ? 'VICTORY' : 'DEFEAT'}</h2>
    <p class="modal-lead">${victory
      ? 'Both rival totems lie broken in the dust. The Ash and Frost clans scatter to the winds, and the Ember Tribe wakes to a new dawn as masters of the island.'
      : 'The Great Hearth has gone dark. Without its flame the warband fractures, and the rival clans claim the island. But embers remember how to burn — rise, and try again.'}</p>
    <div class="end-stats">${cards}</div>
    <div class="modal-actions">
      <button class="btn-primary" data-action="restart"><span>${victory ? 'Play again' : 'Rise again'}</span><span class="btn-arrow"><svg><use href="#i-arrow"/></svg></span></button>
      <button class="btn-plain" data-action="help"><svg><use href="#i-help"/></svg> How to play</button>
    </div>`;
}
function endClass(result) { return `end-card ${result === 'victory' ? '' : 'defeat'}`; }
function startEnd(result) {
  if (G.mode !== 'playing') return;
  G.mode = result; G.endAt = undefined; G.endResult = result;
  cancelPlacement(true);
  keys.clear();
  G.helpFrom = null; G.modal = 'end';
  G.selection = []; updateSelectionRings(); renderSelectionPanel();
  overlayRoot.style.opacity = '0';
  setModal(endHTML(result), endClass(result));
  if (result === 'victory') audio.victory(); else audio.defeat();
}

function openHelp() {
  audio.init();
  if (G.mode === 'title') {
    G.helpFrom = 'title'; G.modal = 'help';
    setModal(helpHTML(true), 'wide'); audio.click();
    return;
  }
  if (G.mode === 'victory' || G.mode === 'defeat') {
    G.helpFrom = 'end'; G.helpEndMode = G.mode; G.modal = 'help';
    setModal(helpHTML(false), 'wide'); audio.click();
    return;
  }
  if (G.mode !== 'playing' && G.mode !== 'paused') return;
  const fromPause = G.modal === 'pause';
  keys.clear();
  if (G.placement) cancelPlacement(true);
  G.mode = 'paused'; G.modal = 'help'; G.helpFrom = fromPause ? 'pause' : 'game';
  setModal(helpHTML(false), 'wide'); audio.click();
}
function openPauseModal() {
  G.mode = 'paused'; G.modal = 'pause'; G.helpFrom = null;
  keys.clear(); aTapAt = 0;
  if (G.placement) cancelPlacement(true);
  setModal(pauseHTML(), ''); audio.click();
}
function openPause() {
  if (G.mode !== 'playing' || G.modal) return;
  openPauseModal();
}
function closeModal(silent = false) {
  const was = G.modal; if (!was) return;
  if (was === 'help' && G.helpFrom === 'pause') {
    G.modal = null; G.helpFrom = null;
    setModal(pauseHTML(), ''); G.modal = 'pause';
    return;
  }
  if (was === 'help' && G.helpFrom === 'end') {
    const res = G.helpEndMode || 'defeat';
    G.modal = 'end'; G.helpFrom = null;
    setModal(endHTML(res), endClass(res));
    return;
  }
  G.modal = null; G.helpFrom = null;
  $('#modal')?.classList.add('hidden');
  if (G.mode === 'paused') G.mode = 'playing';
  if (!silent) audio.click();
}
function toggleMute() {
  audio.init();
  audio.setMuted(!audio.muted);
  $('#btn-sound')?.classList.toggle('is-muted', audio.muted);
  if (G.modal === 'pause') setModal(pauseHTML(), '');
  else if (!audio.muted) audio.click();
}

// ======================================================== START / RESTART ==
function startGame() {
  audio.init(); audio.resume();
  G.mode = 'playing'; G.modal = null; G.helpFrom = null;
  $('#modal')?.classList.add('hidden');
  const title = $('#title-screen'); if (title) title.classList.add('is-leaving');
  $('#hud')?.classList.remove('hidden');
  overlayRoot.style.opacity = '1';
  G.stats.startedAt = performance.now();
  keys.clear(); aTapAt = 0;
  homeCamera(false);
  refreshHud();
  audio.build();
  if (title) {
    setTimeout(() => { if (G.mode === 'playing') toast('Welcome, Chief. Your warband stands ready.', 'gold', 'emblem'); }, 450);
    setTimeout(() => { if (G.mode === 'playing') toast('Build a Farm (2) and a Hut (1), then train more warriors (Q / E).', 'info', 'camp'); }, 2700);
    setTimeout(() => { if (G.mode === 'playing') toast('Tap A to gather your warband, then attack the rival totems.', 'info', 'sword'); }, 5400);
  }
}

function resetGame() {
  cancelPlacement(true);
  keys.clear(); aTapAt = 0;
  G.modal = null; G.helpFrom = null;
  $('#modal')?.classList.add('hidden');
  for (const e of G.entities) {
    if (e.labelEl) { e.labelEl.remove(); e.labelEl = null; }
    if (e.group && e.group.parent) e.group.parent.remove(e.group);
  }
  for (const m of markers) { if (m.g.parent) m.g.parent.remove(m.g); m.g.geometry.dispose(); m.g.material.dispose(); }
  markers.length = 0;
  for (const f of floaters) f.el.remove();
  floaters.length = 0;
  for (const a of arrows) { a.active = false; a.g.visible = false; a.target = null; }
  const tst = $('#toasts'); if (tst) tst.innerHTML = '';
  G.mode = 'title'; G.time = 0; G.day = 1; G.speed = 1; G.dayT = 0;
  G.res = { ...START_RESOURCES }; G.income = { ...BASE_INCOME }; G.baseIncome = { ...BASE_INCOME };
  G.entities = []; G.units = []; G.buildings = []; G.totems = []; G.selection = []; G.byId = new Map();
  G.queue = []; G.queueSig = null;
  G.stats = { trained: 0, killed: 0, lost: 0, built: 0, builtByType: {}, totemsDown: 0, resourcesGathered: 0, startedAt: 0 };
  G.questsDone = { farm: false, hut: false, army: false, totems: false };
  G.hearthAlertT = 0; G.endAt = undefined; G.endResult = null; G.hudT = 0; G._questSig = null; G.clanEls = null;
  G.pop = 0; G.popCap = BASE_POP_CAP;
  lastHearthWarn = -20; lastTotemWarn = {}; lastTotemSfx = 0; camShake = 0;
  cam.tween = null;
  overlayRoot.style.opacity = '0';
  $('#selection-panel')?.classList.add('hidden');
  initGame();
  renderClanPanel();
  G._questSig = null;
  refreshHud();
}
function restartGame() {
  resetGame();
  startGame();
}

// ============================================================== INPUT ======
let hoverCheckAt = 0;
function updateHoverCursor(cx, cy) {
  const now = performance.now(); if (now - hoverCheckAt < 70) return; hoverCheckAt = now;
  const ent = pickEntity(cx, cy);
  canvas.classList.toggle('pointing', !!ent && !G.placement);
}
function handleRightClick(cx, cy) {
  if (G.mode !== 'playing' || G.modal) return;
  if (G.placement) { cancelPlacement(); return; }
  const army = selectedPlayerUnits(); if (!army.length) return;
  const ent = pickEntity(cx, cy);
  if (ent && ent.team !== 'player') { issueAttackOrder(army, ent); return; }
  const pt = pickTerrain(cx, cy);
  if (pt) issueMoveOrder(army, pt.x, pt.z);
}
function onCanvasPointerDown(ev) {
  audio.init(); audio.resume();
  if (G.mode !== 'playing' || G.modal) return;
  if (ev.pointerType === 'mouse' && ev.button !== 0 && ev.button !== 1 && ev.button !== 2) return;
  try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
  pointerState.pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  if (pointerState.pointers.size === 1) {
    const rotate = ev.button === 2 || ev.button === 1;
    pointerState.drag = {
      id: ev.pointerId, button: ev.button, pointerType: ev.pointerType,
      x0: ev.clientX, y0: ev.clientY, lx: ev.clientX, ly: ev.clientY, moved: false, mode: rotate ? 'rotate' : 'pan',
    };
    pointerState.pinch = null;
  } else if (pointerState.pointers.size === 2) {
    pointerState.drag = null; pointerState.pinch = null;
  }
}
function onCanvasPointerMove(ev) {
  const p = pointerState.pointers.get(ev.pointerId);
  if (!p) {
    if (ev.pointerType === 'mouse' && G.mode === 'playing' && !G.modal) {
      if (G.placement) updateGhostFromPointer(ev.clientX, ev.clientY);
      else updateHoverCursor(ev.clientX, ev.clientY);
    }
    return;
  }
  p.x = ev.clientX; p.y = ev.clientY;
  if (pointerState.pointers.size >= 2) {
    const pts = Array.from(pointerState.pointers.values());
    const a = pts[0], b = pts[1];
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx);
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    if (pointerState.pinch) {
      const pz = pointerState.pinch;
      const wpp = (0.728 * cam.dist) / Math.max(240, window.innerHeight);
      const rgtX = Math.cos(cam.yaw), rgtZ = -Math.sin(cam.yaw), fwdX = -Math.sin(cam.yaw), fwdZ = -Math.cos(cam.yaw);
      cam.target.x += fwdX * (my - pz.my) * wpp - rgtX * (mx - pz.mx) * wpp;
      cam.target.z += fwdZ * (my - pz.my) * wpp - rgtZ * (mx - pz.mx) * wpp;
      cam.target.x = clamp(cam.target.x, -34, 34); cam.target.z = clamp(cam.target.z, -34, 34);
      cam.dist = clamp(cam.dist * (pz.dist / dist), 21, 86);
      let da = ang - pz.ang;
      while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
      cam.yaw += da * 0.9;
      cam.tween = null;
    }
    pointerState.pinch = { dist, ang, mx, my };
    return;
  }
  const d = pointerState.drag; if (!d || d.id !== ev.pointerId) return;
  const dx = ev.clientX - d.lx, dy = ev.clientY - d.ly;
  d.lx = ev.clientX; d.ly = ev.clientY;
  if (!d.moved && Math.hypot(ev.clientX - d.x0, ev.clientY - d.y0) > 7) d.moved = true;
  if (!d.moved) {
    if (G.placement && ev.pointerType === 'mouse') updateGhostFromPointer(ev.clientX, ev.clientY);
    return;
  }
  cam.tween = null;
  canvas.classList.add('dragging');
  if (d.mode === 'rotate') {
    cam.yaw -= dx * 0.0062;
    cam.pitch = clamp(cam.pitch + dy * 0.0045, 0.42, 1.25);
  } else {
    const wpp = (0.728 * cam.dist) / Math.max(240, window.innerHeight);
    const rgtX = Math.cos(cam.yaw), rgtZ = -Math.sin(cam.yaw), fwdX = -Math.sin(cam.yaw), fwdZ = -Math.cos(cam.yaw);
    cam.target.x += fwdX * dy * wpp - rgtX * dx * wpp;
    cam.target.z += fwdZ * dy * wpp - rgtZ * dx * wpp;
    cam.target.x = clamp(cam.target.x, -34, 34); cam.target.z = clamp(cam.target.z, -34, 34);
  }
}
function onCanvasPointerUp(ev) {
  const had = pointerState.pointers.delete(ev.pointerId);
  try { canvas.releasePointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
  if (pointerState.pointers.size < 2) pointerState.pinch = null;
  const d = pointerState.drag;
  if (!had || !d || d.id !== ev.pointerId) return;
  pointerState.drag = null;
  canvas.classList.remove('dragging');
  if (ev.type === 'pointercancel' || d.moved) return;
  if (G.mode !== 'playing' || G.modal) return;
  if (d.pointerType === 'mouse' && d.button === 2) handleRightClick(ev.clientX, ev.clientY);
  else if (d.pointerType !== 'mouse' || d.button === 0) handleTap(ev.clientX, ev.clientY);
}

window.addEventListener('keydown', (e) => {
  if (e.target && /^(input|textarea|select)$/i.test(e.target.tagName)) return;
  const k = e.code;
  if (k === 'Tab') return;
  audio.init(); audio.resume();
  if (G.mode === 'title') {
    if (G.modal) {
      if (k === 'Escape' || k === 'Enter') { e.preventDefault(); closeModal(); }
    } else if (k === 'Enter' || k === 'Space') { e.preventDefault(); startGame(); }
    else if (k === 'KeyH' && !e.repeat) openHelp();
    return;
  }
  if (G.mode === 'victory' || G.mode === 'defeat') {
    if (G.modal === 'help') {
      if ((k === 'Escape' || k === 'Enter') && !e.repeat) { e.preventDefault(); closeModal(); }
    } else if (k === 'Enter' && !e.repeat) { e.preventDefault(); restartGame(); }
    else if ((k === 'KeyH' || k === 'Escape') && !e.repeat) { e.preventDefault(); openHelp(); }
    return;
  }
  if (k === 'Escape') {
    if (e.repeat) return;
    e.preventDefault();
    if (G.placement) cancelPlacement();
    else if (G.modal) closeModal();
    else openPause();
    return;
  }
  if (G.modal) {
    if ((k === 'KeyP' || k === 'Enter') && !e.repeat && G.modal === 'pause') { e.preventDefault(); closeModal(); }
    return;
  }
  if (G.mode !== 'playing') return;
  keys.add(k);
  if (k === 'Space' || k === 'ArrowUp' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowRight') e.preventDefault();
  if (e.repeat) return;
  if (k === 'KeyA') aTapAt = performance.now();
  else if (k === 'KeyP') openPause();
  else if (k === 'KeyH') openHelp();
  else if (k === 'KeyM') toggleMute();
  else if (k === 'Space') homeCamera(false);
  else if (k === 'KeyQ') trainUnit('warrior');
  else if (k === 'KeyE') trainUnit('archer');
  else if (k === 'Digit1') startPlacement('hut');
  else if (k === 'Digit2') startPlacement('farm');
  else if (k === 'Digit3') startPlacement('timber');
  else if (k === 'Digit4') startPlacement('quarry');
  else if (k === 'Digit5') startPlacement('tower');
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code === 'KeyA' && aTapAt) {
    const held = performance.now() - aTapAt; aTapAt = 0;
    if (held < 260 && G.mode === 'playing' && !G.modal) selectArmy();
  }
});
window.addEventListener('blur', () => { keys.clear(); aTapAt = 0; });
document.addEventListener('visibilitychange', () => {
  if (document.hidden && G.mode === 'playing' && !G.modal) openPause();
});

function bindUI() {
  canvas.addEventListener('pointerdown', onCanvasPointerDown);
  canvas.addEventListener('pointermove', onCanvasPointerMove);
  canvas.addEventListener('pointerup', onCanvasPointerUp);
  canvas.addEventListener('pointercancel', onCanvasPointerUp);
  canvas.addEventListener('pointerleave', () => { canvas.classList.remove('pointing'); });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', (e) => {
    if (G.mode === 'title' || G.modal === 'help') return;
    e.preventDefault();
    cam.tween = null;
    cam.dist = clamp(cam.dist * Math.exp(e.deltaY * 0.0011), 21, 86);
  }, { passive: false });

  const playBtn = $('#btn-play'); if (playBtn) playBtn.addEventListener('click', startGame);
  $('#btn-how')?.addEventListener('click', openHelp);
  $('#btn-army')?.addEventListener('click', () => { audio.init(); selectArmy(); });
  $('#btn-sound')?.addEventListener('click', toggleMute);
  $('#btn-help')?.addEventListener('click', openHelp);
  $('#btn-pause')?.addEventListener('click', () => { audio.init(); openPause(); });
  $('#btn-home')?.addEventListener('click', () => { homeCamera(false); audio.click(); });
  $('#btn-cancel-place')?.addEventListener('click', () => cancelPlacement());
  for (const kind of UNIT_ORDER) {
    $(`#cmd-${kind}`)?.addEventListener('click', () => { audio.init(); trainUnit(kind); });
  }
  for (const kind of BUILD_ORDER) {
    $(`#cmd-${kind}`)?.addEventListener('click', () => { audio.init(); startPlacement(kind); });
  }
  $('#modal')?.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('[data-action]');
    if (!btn) {
      // Clicking the dimmed backdrop dismisses the guide or pause sheet (never the end-of-game summary).
      if (e.target === e.currentTarget && (G.modal === 'help' || G.modal === 'pause')) closeModal();
      return;
    }
    const act = btn.dataset.action;
    if (act === 'play') { startGame(); }
    else if (act === 'close-modal' || act === 'resume') { closeModal(); }
    else if (act === 'restart') { restartGame(); }
    else if (act === 'help') { openHelp(); }
    else if (act === 'mute') { toggleMute(); }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (b) b.blur();
  });

  if (mini) {
    mini.addEventListener('pointerdown', (ev) => {
      if (G.mode !== 'playing' || G.modal) return;
      ev.preventDefault(); ev.stopPropagation();
      try { mini.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      miniDrag = true; miniJump(ev);
    });
    mini.addEventListener('pointermove', (ev) => { if (miniDrag) { ev.preventDefault(); miniJump(ev); } });
    const endMini = () => { miniDrag = false; };
    mini.addEventListener('pointerup', endMini);
    mini.addEventListener('pointercancel', endMini);
  }
  window.addEventListener('resize', () => {
    world.resize(window.innerWidth, window.innerHeight);
    miniBase = null; miniSize = 0;
    if (G.mode !== 'title' && !G.modal) drawMinimap();
  });
}

// ============================================================ MAIN LOOP ====
let lastFrameT = 0;
function frame() {
  requestAnimationFrame(frame);
  const raw = Math.max(0.0001, clockDelta.getDelta());
  const dt = Math.min(0.05, raw);
  const t = performance.now() * 0.001;
  // Sub-step the simulation so slow devices stay near real-time without unstable large steps.
  if (G.mode === 'playing' && !G.modal) {
    let budget = Math.min(0.25, raw) * G.speed;
    while (budget > 0 && G.mode === 'playing' && !G.modal) {
      const d = Math.min(0.05, budget);
      updateGame(d);
      budget -= d;
    }
  }
  updateCamera(Math.min(0.5, raw));
  world.update(t);
  animateEntities(dt, t);
  smoke.update(dt * (G.modal ? 0.3 : 1));
  updateArrows(dt);
  updateMarkers(dt);
  updateFloaters(dt);
  updateAmbientParticles(dt, t);
  if (G.mode !== 'title') {
    const frac = (G.time % DAY_LENGTH) / DAY_LENGTH;
    world.sunLight.intensity = 2.7 * (0.9 + 0.12 * Math.sin(frac * TAU - 0.9));
  }
  if (camShake > 0.001) {
    camShake = Math.max(0, camShake - dt * 1.15);
    camera.position.x += (Math.random() - 0.5) * camShake * 2.0;
    camera.position.y += (Math.random() - 0.5) * camShake * 1.2;
    camera.position.z += (Math.random() - 0.5) * camShake * 2.0;
  }
  updateLabels();
  if (G.mode !== 'title') drawMinimap();
  renderer.render(scene, camera);
}

// ================================================================ BOOT =====
// Advance the simulation without waiting on rendering (used by automated checks and slow devices).
function step(seconds, stepSize = 1 / 30) {
  let left = Math.max(0, seconds);
  while (left > 0 && G.mode === 'playing' && !G.modal) {
    const d = Math.min(stepSize, left);
    updateGame(d);
    left -= d;
  }
  updateLabels();
  return G.mode;
}

function boot() {
  initGame();
  renderClanPanel();
  refreshHud();
  bindUI();
  if (mini) {
    mini.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  // expose a tiny debug handle for automated checks
  window.__tribes = {
    G, cam, startGame, restartGame, resetGame, startEnd, step, updateGame,
    canPlace, placeBuilding, trainUnit, startPlacement, cancelPlacement, issueAttackOrder, issueMoveOrder,
    selectArmy, selectEntity, deselectAll, spawnUnit, spawnRaid, applyDamage, homeCamera,
  };
  window.__debugStep = step;
  requestAnimationFrame(frame);
}
boot();
