// STARCRAFT 3D — Frontier Siege
// Gameplay data, terrain and map layout. Everything is original and procedural.

export const MAP = {
  size: 126,
  half: 63,
  cell: 1.5,
  gridN: 84,
  playable: 55,
  playerBase: { x: -38, z: 36, y: 0.6 },
  enemyBase: { x: 38, z: -34, y: 0.5 },
  expansion: { x: -4, z: 4 },
};

export const COLORS = {
  player: 0x2f8cff,
  playerBright: 0x5cc8ff,
  playerAccent: 0xffb347,
  enemy: 0xc42b4a,
  enemyBright: 0xff5d3a,
  enemyAccent: 0x7a3da8,
  enemyFlesh: 0x5b355d,
  enemyBone: 0xd8c8a4,
  enemyGlow: 0xff8a2a,
  mineral: 0x4fd6ff,
  gas: 0x5dff9b,
  select: 0x52ffb8,
  danger: 0xff3b4e,
  valid: 0x48ff9a,
  invalid: 0xff4455,
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Analytic terrain height. Used by the mesh, pathing, picking and unit placement.
export function terrainHeight(x, z) {
  let h =
    0.55 * Math.sin(x * 0.105 + 0.8) * Math.cos(z * 0.085 - 0.6) +
    0.35 * Math.sin((x + z) * 0.07 + 0.3) +
    0.18 * Math.cos(x * 0.21) * Math.sin(z * 0.17 + 1.0);
  // Two broad strategic hills and a shallow central basin
  h += 2.15 * Math.exp(-((x - 14) ** 2 + (z - 18) ** 2) / 72);
  h += 2.5 * Math.exp(-((x + 16) ** 2 + (z + 20) ** 2) / 66);
  h += 1.1 * Math.exp(-((x - 5) ** 2 + (z - 9) ** 2) / 90);
  h -= 1.05 * Math.exp(-((x + 1) ** 2 + (z - 2) ** 2) / 150);
  // Flatten both main bases
  const pw = 1 - smoothstep(15, 25, Math.hypot(x + 38, z - 36));
  h = h * (1 - pw) + 0.6 * pw;
  const ew = 1 - smoothstep(16, 27, Math.hypot(x - 38, z + 34));
  h = h * (1 - ew) + 0.5 * ew;
  // Mountain rim around the playable valley
  const edge = Math.max(Math.abs(x), Math.abs(z));
  const em = smoothstep(53.5, 62.5, edge);
  h += em * em * (7.8 + 2.1 * Math.sin(x * 0.23 + 1.7) + 1.9 * Math.cos(z * 0.19 - 0.4));
  return h;
}

// ---------------------------------------------------------------- gameplay data

export const UNIT_DEFS = {
  scv: {
    id: 'scv', name: 'SCV', role: 'Harvester / Engineer', team: 'player', kind: 'unit',
    icon: 'scv', desc: 'Gathers minerals and Vespene gas. Constructs and repairs our structures.',
    hp: 60, speed: 5.8, radius: 0.55, supply: 1, cost: { m: 50, g: 0 }, buildTime: 7.5,
    weapon: { damage: 5, range: 1.6, cooldown: 1.0, type: 'melee', acquire: 0 },
    height: 2.5, barWidth: 1.5, barY: 2.9, score: 1,
  },
  marine: {
    id: 'marine', name: 'Marine', role: 'Infantry', team: 'player', kind: 'unit',
    icon: 'marine', desc: 'Versatile power-armored rifleman. Effective in numbers against light targets.',
    hp: 100, speed: 5.0, radius: 0.52, supply: 1, cost: { m: 50, g: 0 }, buildTime: 7,
    weapon: { damage: 8, range: 6.5, cooldown: 0.65, type: 'bullet', acquire: 8.6, muzzle: 0.95 },
    height: 2.5, barWidth: 1.6, barY: 3.0, score: 2,
  },
  marauder: {
    id: 'marauder', name: 'Marauder', role: 'Heavy Infantry', team: 'player', kind: 'unit',
    icon: 'marauder', desc: 'Armored grenadier. Heavy punishment against large targets.',
    hp: 170, speed: 4.5, radius: 0.66, supply: 2, cost: { m: 100, g: 25 }, buildTime: 11,
    weapon: { damage: 18, range: 7.0, cooldown: 1.25, type: 'grenade', acquire: 9.0, muzzle: 1.0, splash: 0.6 },
    height: 2.9, barWidth: 1.9, barY: 3.5, score: 4,
  },
  tank: {
    id: 'tank', name: 'Siege Tank', role: 'Armored Artillery', team: 'player', kind: 'unit',
    icon: 'tank', desc: 'Long-range cannon with splash damage. Slow, but devastating against swarms.',
    hp: 280, speed: 3.7, radius: 1.0, supply: 3, cost: { m: 150, g: 125 }, buildTime: 15,
    weapon: { damage: 42, range: 11.5, cooldown: 2.4, type: 'shell', acquire: 13.5, muzzle: 1.3, splash: 2.1, speed: 26 },
    height: 3.1, barWidth: 2.5, barY: 3.8, score: 8,
  },
  zergling: {
    id: 'zergling', name: 'Zergling', role: 'Swarm Melee', team: 'enemy', kind: 'unit',
    icon: 'zergling', desc: 'Fast, fragile melee attacker. Dangerous in packs.',
    hp: 55, speed: 6.6, radius: 0.46, supply: 0, cost: null, buildTime: 0,
    weapon: { damage: 8, range: 1.5, cooldown: 0.7, type: 'melee', acquire: 6.8 },
    height: 1.8, barWidth: 1.35, barY: 2.3, score: 1,
  },
  hydralisk: {
    id: 'hydralisk', name: 'Hydralisk', role: 'Swarm Ranged', team: 'enemy', kind: 'unit',
    icon: 'hydralisk', desc: 'Serpentine ranged attacker that launches armor-piercing spines.',
    hp: 105, speed: 4.7, radius: 0.62, supply: 0, cost: null, buildTime: 0,
    weapon: { damage: 12, range: 6.0, cooldown: 1.0, type: 'spine', acquire: 8.2, muzzle: 1.05, speed: 20 },
    height: 2.7, barWidth: 1.9, barY: 3.3, score: 4,
  },
  ultralisk: {
    id: 'ultralisk', name: 'Ultralisk', role: 'Swarm Behemoth', team: 'enemy', kind: 'unit',
    icon: 'ultralisk', desc: 'Massive living battering ram with bone scythes.',
    hp: 480, speed: 4.1, radius: 1.15, supply: 0, cost: null, buildTime: 0,
    weapon: { damage: 32, range: 2.3, cooldown: 1.25, type: 'cleave', acquire: 8.8, splash: 0.9 },
    height: 3.7, barWidth: 2.9, barY: 4.4, score: 12,
  },
};

export const BUILDING_DEFS = {
  commandcenter: {
    id: 'commandcenter', name: 'Command Center', role: 'Command Hub', team: 'player', kind: 'building',
    icon: 'commandcenter', desc: 'Trains SCVs and receives harvested resources. Provides 10 supply.',
    hp: 1600, size: [6, 6], cost: { m: 400, g: 0 }, buildTime: 40, supply: 10, dropoff: 'mineral',
    trains: ['scv'], hotkey: 'Z', buildKey: 'Z', buildable: true,
  },
  supplydepot: {
    id: 'supplydepot', name: 'Supply Depot', role: 'Logistics', team: 'player', kind: 'building',
    icon: 'supplydepot', desc: 'Increases supply cap by 8.',
    hp: 420, size: [3, 3], cost: { m: 100, g: 0 }, buildTime: 10, supply: 8,
    hotkey: 'X', buildKey: 'X', buildable: true,
  },
  barracks: {
    id: 'barracks', name: 'Barracks', role: 'Infantry Production', team: 'player', kind: 'building',
    icon: 'barracks', desc: 'Trains Marines and Marauders. Unlocks Factory and Missile Turret.',
    hp: 850, size: [5, 4], cost: { m: 150, g: 0 }, buildTime: 19, supply: 0,
    trains: ['marine', 'marauder'], hotkey: 'C', buildKey: 'C', buildable: true,
  },
  refinery: {
    id: 'refinery', name: 'Refinery', role: 'Gas Processing', team: 'player', kind: 'building',
    icon: 'refinery', desc: 'Must be built on a Vespene geyser. Enables SCVs to harvest gas.',
    hp: 520, size: [3, 3], cost: { m: 75, g: 0 }, buildTime: 13, supply: 0,
    onGeyser: true, buildKey: 'V', buildable: true,
  },
  factory: {
    id: 'factory', name: 'Factory', role: 'Armor Production', team: 'player', kind: 'building',
    icon: 'factory', desc: 'Produces Siege Tanks. Requires a Barracks.',
    hp: 1050, size: [5, 4], cost: { m: 200, g: 100 }, buildTime: 25, supply: 0,
    trains: ['tank'], requires: 'barracks', hotkey: 'B', buildKey: 'B', buildable: true,
  },
  turret: {
    id: 'turret', name: 'Missile Turret', role: 'Base Defense', team: 'player', kind: 'building',
    icon: 'turret', desc: 'Automated long-range defense tower. Requires a Barracks.',
    hp: 430, size: [2, 2], cost: { m: 100, g: 0 }, buildTime: 13, supply: 0,
    requires: 'barracks', buildKey: 'N', buildable: true,
    weapon: { damage: 14, range: 9.0, cooldown: 0.7, type: 'missile', acquire: 9.0, muzzle: 2.6 },
  },
  // Enemy structures
  hive: {
    id: 'hive', name: 'Hive', role: 'Swarm Nexus', team: 'enemy', kind: 'building',
    icon: 'hive', desc: 'The heart of the Swarm infestation. Destroy it to cripple their production.',
    hp: 2400, size: [7, 7], supply: 0, weapon: null, barWidth: 5.5, barY: 6.8,
  },
  spawningpool: {
    id: 'spawningpool', name: 'Spawning Pool', role: 'Swarm Brood Pit', team: 'enemy', kind: 'building',
    icon: 'spawningpool', desc: 'A writhing biomass that births Zerglings.',
    hp: 1000, size: [5, 5], supply: 0, barWidth: 4.2, barY: 3.6,
  },
  hydraden: {
    id: 'hydraden', name: 'Hydralisk Den', role: 'Swarm Warren', team: 'enemy', kind: 'building',
    icon: 'hydraden', desc: 'A spired warren that nurtures Hydralisks.',
    hp: 1100, size: [5, 5], supply: 0, barWidth: 4.2, barY: 5.0,
  },
  sporecolony: {
    id: 'sporecolony', name: 'Spore Colony', role: 'Swarm Defense', team: 'enemy', kind: 'building',
    icon: 'sporecolony', desc: 'Living anti-ground tower that hurls corrosive spores.',
    hp: 400, size: [2, 2], supply: 0, barWidth: 2.6, barY: 4.6,
    weapon: { damage: 14, range: 8.6, cooldown: 0.9, type: 'spore', acquire: 8.6, muzzle: 3.6 },
  },
};

export const GAS_CAPACITY = 10;

export const MINERAL_FIELDS = [
  // Main base — eight rich blue crystal formations
  { pos: [-50.5, 32.0], rich: true },
  { pos: [-52.6, 36.3], rich: true },
  { pos: [-52.0, 40.8], rich: true },
  { pos: [-50.0, 45.0], rich: true },
  { pos: [-46.4, 48.4], rich: true },
  { pos: [-42.0, 50.3], rich: true },
  { pos: [-37.2, 50.7], rich: true },
  { pos: [-32.6, 49.2], rich: true },
  // Contested expansion field near the valley center
  { pos: [-14.0, -2.0], rich: false },
  { pos: [-16.6, 1.5], rich: false },
  { pos: [-17.0, 5.6], rich: false },
  { pos: [-15.5, 9.6], rich: false },
  { pos: [-12.4, 12.6], rich: false },
  { pos: [-8.4, 14.4], rich: false },
  // Enemy base — cosmetic / capturable field
  { pos: [49.0, -46.5], rich: true },
  { pos: [51.5, -42.5], rich: true },
  { pos: [51.8, -38.0], rich: true },
  { pos: [50.2, -33.8], rich: true },
];

export const GEYSERS = [
  { pos: [-28.5, 46.5], amount: 1800 },
  { pos: [-51.5, 27.0], amount: 1800 },
  { pos: [-19.5, 13.2], amount: 1500 },
  { pos: [49.5, -28.0], amount: 1600 },
];

export const EXPANSION_SPOTS = [
  { x: -4.5, z: 5.0, mineralCenter: [-15.5, 6.0] },
];

export const DIFFICULTIES = {
  recruit: {
    id: 'recruit', name: 'Recruit', tag: 'Forgiving', desc: 'Slower swarm strikes. More starting supplies.',
    startM: 500, startG: 125, waveInterval: 78, firstWave: 125, waveScale: 0.78, hpScale: 0.85, dmgScale: 0.9,
    intervalDecay: 0, spawnEvery: 22,
  },
  veteran: {
    id: 'veteran', name: 'Veteran', tag: 'Standard', desc: 'The intended frontier experience.',
    startM: 400, startG: 100, waveInterval: 60, firstWave: 100, waveScale: 1.0, hpScale: 1.0, dmgScale: 1.0,
    intervalDecay: 1.5, spawnEvery: 19,
  },
  commander: {
    id: 'commander', name: 'Commander', tag: 'Brutal', desc: 'Relentless strikes and hardened broods. For veterans.',
    startM: 350, startG: 75, waveInterval: 48, firstWave: 82, waveScale: 1.22, hpScale: 1.16, dmgScale: 1.12,
    intervalDecay: 2.2, spawnEvery: 15,
  },
};

export const STARTING_SCVS = 5;
export const STARTING_MARINES = 2;
export const SUPPLY_CAP_MAX = 100;
export const SCV_CARRY_MINERALS = 8;

export const PATH_BUILD = {
  player: ['supplydepot', 'barracks', 'refinery', 'factory', 'turret', 'commandcenter'],
  order: ['commandcenter', 'supplydepot', 'barracks', 'refinery', 'factory', 'turret'],
};

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
