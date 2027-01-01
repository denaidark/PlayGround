// Tunable game data. Keeping numbers in one place makes the simulation easy to reason about.
export const TEAMS = {
  player: { id: 'player', name: 'Ember Tribe', short: 'Ember', main: 0xff8a3d, dark: 0xa8421b, glow: 0xffd56b, css: '#ff9a4f', darkCss: '#b55022', soft: 'rgba(255,138,61,.16)' },
  ash: { id: 'ash', name: 'Ash Clan', short: 'Ash', main: 0x8f72f5, dark: 0x4a33a3, glow: 0xdccbff, css: '#a78bfa', darkCss: '#5b3fc4', soft: 'rgba(143,114,245,.16)' },
  frost: { id: 'frost', name: 'Frost Clan', short: 'Frost', main: 0x3fc8ee, dark: 0x1a6f92, glow: 0xc9f4ff, css: '#55d4f5', darkCss: '#1c7c9e', soft: 'rgba(63,200,238,.16)' },
};

export const HEARTH_DEF = {
  name: 'Great Hearth', kicker: 'Home of the Ember Tribe', icon: 'camp', hp: 480, radius: 3.2,
  desc: 'The heart of your village. If the Hearth falls, the Ember Tribe is lost. Train warriors here and protect it.',
};

export const BUILD_DEFS = {
  hut: { name: 'Hut', icon: 'hut', cost: { wood: 35 }, hp: 95, radius: 1.65, desc: 'A warm roof for new warriors. Adds +4 warband capacity.', stat: '+4 capacity' },
  farm: { name: 'Farm', icon: 'farm', cost: { wood: 25 }, hp: 75, radius: 1.85, desc: 'Tilled soil and golden grain. Produces +0.8 food every second.', income: { food: 0.8 }, stat: '+0.8 food/s' },
  timber: { name: 'Timber Camp', icon: 'timber', cost: { wood: 30 }, hp: 85, radius: 1.85, desc: 'Felled logs and a patient axe. Produces +0.75 wood every second.', income: { wood: 0.75 }, stat: '+0.75 wood/s' },
  quarry: { name: 'Quarry', icon: 'quarry', cost: { wood: 30, stone: 10 }, hp: 100, radius: 1.85, desc: 'A stone hoist over a rich vein. Produces +0.65 stone every second.', income: { stone: 0.65 }, stat: '+0.65 stone/s' },
  tower: { name: 'Watchtower', icon: 'tower', cost: { wood: 45, stone: 25 }, hp: 185, radius: 1.6, desc: 'A high thatched lookout. Looses arrows at foes within 14 metres.', tower: { range: 14, dmg: 14, interval: 1.05 }, stat: '14 dmg · 14m range' },
};
export const BUILD_ORDER = ['hut', 'farm', 'timber', 'quarry', 'tower'];

export const UNIT_DEFS = {
  warrior: { name: 'Club Warrior', short: 'Warrior', icon: 'warrior', cost: { food: 25, wood: 10 }, trainTime: 4, hp: 96, atk: 12, range: 0.9, speed: 4.6, interval: 0.95, aggro: 9.5, desc: 'A sturdy front-line bruiser with a stone club and painted shield.' },
  archer: { name: 'Reed Archer', short: 'Archer', icon: 'archer', cost: { food: 25, wood: 20 }, trainTime: 5, hp: 66, atk: 10, range: 8, speed: 4.2, interval: 1.15, aggro: 11.5, desc: 'Ranged support who picks off raiders from behind the shield line.' },
};
export const UNIT_ORDER = ['warrior', 'archer'];

export const ENEMY_DEFS = {
  ash: {
    warrior: { hp: 88, atk: 10, range: 0.9, speed: 3.45, interval: 1.0, aggro: 9.5 },
    archer: { hp: 56, atk: 8, range: 8, speed: 3.25, interval: 1.25, aggro: 10.5 },
  },
  frost: {
    warrior: { hp: 98, atk: 11, range: 0.9, speed: 3.6, interval: 1.0, aggro: 9.5 },
    archer: { hp: 62, atk: 9, range: 8.5, speed: 3.4, interval: 1.2, aggro: 11 },
  },
};

export const CLAN_DEFS = {
  ash: { id: 'ash', name: 'Ash Clan', totemName: 'Ash Totem', totemHp: 400, raidBase: 46, raidEvery: 40, guardCap: 4, center: { x: -23, z: -14 }, spawnA: 40 },
  frost: { id: 'frost', name: 'Frost Clan', totemName: 'Frost Totem', totemHp: 460, raidBase: 62, raidEvery: 45, guardCap: 4, center: { x: 24, z: -11 }, spawnA: -0.4 },
};

export const BASE_INCOME = { food: 0.35, wood: 0.28, stone: 0.12 };
export const START_RESOURCES = { food: 100, wood: 120, stone: 45 };
export const BASE_POP_CAP = 8;
export const HUT_POP_BONUS = 4;
export const DAY_LENGTH = 70;
export const TOTEMS_TO_WIN = 2;

export const RES_COLOR = { food: '#ffd166', wood: '#e4a672', stone: '#c4ced6' };

export function fmtCost(cost = {}) {
  return Object.entries(cost).map(([k, v]) => `${v} ${k}`).join(', ');
}
export function canAfford(res, cost) {
  return Object.entries(cost).every(([k, v]) => Math.floor(res[k]) >= v);
}
export function missingToast(res, cost) {
  for (const [k, v] of Object.entries(cost)) {
    const miss = v - Math.floor(res[k]);
    if (miss > 0) return `Need ${miss} more ${k}`;
  }
  return '';
}
export function clock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
