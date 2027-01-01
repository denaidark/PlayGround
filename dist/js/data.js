// Game data & balance for Warcraft 3D — Siege of Duskvale

export const BOUNDS = { minX: -46, maxX: 40, minZ: -35, maxZ: 35 };

export const PLAYER_BASE = { x: -26, z: 5 };
export const ENEMY_BASE = { x: 25, z: -8 };
export const GOLD_MINE_POS = { x: -37, z: -4 };
export const OUTPOST_POS = { x: 2.5, z: 1.5 };

// Winding dirt road from the Alliance keep, through the valley, to the Blackfang gates.
export const ROAD = [
  [-26, 5], [-19, 5.5], [-11, 3.5], [-3, 0.5], [4, -2.5], [11, -5.5], [17, -8], [24, -8],
];
export const MINE_ROAD = [[-26, 5], [-31, 2.5], [-35, -1], [-37, -4]];

export const START_RESOURCES = { gold: 520, lumber: 210 };

export const UNIT_TYPES = {
  peasant: {
    name: 'Peasant', faction: 'alliance', role: 'peasant', icon: 'peasant',
    hp: 55, dmg: 5, range: 1.1, cooldown: 1.2, speed: 4.25, aggro: 0, radius: 0.55, food: 1,
    cost: { gold: 60, lumber: 0 }, trainTime: 7, hotkey: 'P', hotkeyCode: 'KeyP',
    desc: 'Gathers gold and lumber, constructs and repairs buildings. Can fight in a pinch.',
    stats: ['Gatherer', 'Builder'],
  },
  footman: {
    name: 'Footman', faction: 'alliance', role: 'soldier', icon: 'footman',
    hp: 140, dmg: 14, range: 1.35, cooldown: 1.1, speed: 3.9, aggro: 8.5, radius: 0.7, food: 2,
    cost: { gold: 110, lumber: 25 }, trainTime: 11, hotkey: 'R', hotkeyCode: 'KeyR',
    desc: 'Stalwart shield-bearer of Duskvale. Tough in melee and quick to defend his allies.',
    stats: ['Melee', 'Tank'],
  },
  archer: {
    name: 'Archer', faction: 'alliance', role: 'soldier', icon: 'archer',
    hp: 90, dmg: 17, range: 9.0, cooldown: 1.45, speed: 4.0, aggro: 9.5, radius: 0.62, food: 2,
    cost: { gold: 95, lumber: 30 }, trainTime: 10, hotkey: 'T', hotkeyCode: 'KeyT',
    projectile: 'arrow',
    desc: 'Longbow skirmisher. Deadly at range, but fragile if caught in melee.',
    stats: ['Ranged', 'Fragile'],
  },
  knight: {
    name: 'Knight', faction: 'alliance', role: 'soldier', icon: 'knight',
    hp: 235, dmg: 24, range: 1.5, cooldown: 1.15, speed: 4.35, aggro: 8.5, radius: 1.0, food: 3,
    cost: { gold: 170, lumber: 60 }, trainTime: 15, hotkey: 'Y', hotkeyCode: 'KeyY',
    desc: 'Armoured cavalry on a barded warhorse. A thundering hammer blow for any battle line.',
    stats: ['Cavalry', 'Heavy'],
  },
  hero: {
    name: 'Sir Aldric', title: 'Knight-Captain of Duskvale', faction: 'alliance', role: 'soldier', icon: 'hero',
    hp: 430, dmg: 31, range: 1.65, cooldown: 1.0, speed: 4.4, aggro: 9.5, radius: 1.12, food: 3,
    hero: true, respawnTime: 18,
    desc: 'Your champion. His banner inspires nearby soldiers to strike 20% harder. Returns to the fight if he falls.',
    stats: ['Hero', 'Inspiring Aura'],
  },
  grunt: {
    name: 'Orc Grunt', faction: 'horde', role: 'soldier', icon: 'grunt', xp: 22,
    hp: 112, dmg: 12, range: 1.3, cooldown: 1.15, speed: 3.55, aggro: 9, radius: 0.72,
    desc: 'Bulk of the Blackfang Horde. Brutal in close combat.',
    stats: ['Melee'],
  },
  axethrower: {
    name: 'Orc Axethrower', faction: 'horde', role: 'soldier', icon: 'axethrower', xp: 20,
    hp: 80, dmg: 14, range: 8.5, cooldown: 1.6, speed: 3.75, aggro: 9.5, radius: 0.62,
    projectile: 'axe',
    desc: 'Horde skirmisher who hurls hand axes with frightening accuracy.',
    stats: ['Ranged'],
  },
  chieftain: {
    name: 'Chief Bonecleaver', faction: 'horde', role: 'soldier', icon: 'chieftain', xp: 100,
    hp: 620, dmg: 27, range: 1.8, cooldown: 1.25, speed: 3.5, aggro: 10.5, radius: 1.2, boss: true,
    desc: 'Warchief of the Blackfang clan. A towering brute in black iron and horned steel.',
    stats: ['Boss', 'Melee'],
  },
};

export const BUILDING_TYPES = {
  townhall: {
    name: 'Town Hall', faction: 'alliance', icon: 'townhall', selectable: true,
    hp: 1700, radius: 4.2, food: 24, trains: ['peasant'], hotkey: 'P',
    desc: 'Seat of power in Duskvale. Trains Peasants and shelters your people. If it falls, the valley is lost.',
    stats: ['Fortress', '+24 Food'],
  },
  barracks: {
    name: 'Barracks', faction: 'alliance', icon: 'barracks', selectable: true,
    hp: 920, radius: 3.3, food: 0, trains: ['footman', 'archer', 'knight'],
    cost: { gold: 150, lumber: 60 }, buildTime: 13,
    desc: 'Trains Footmen, Archers and Knights. Must be completed before units can be recruited.',
    stats: ['Military', 'Trains 3 units'],
  },
  farm: {
    name: 'Farm', faction: 'alliance', icon: 'farm', selectable: true,
    hp: 440, radius: 2.6, food: 8,
    cost: { gold: 80, lumber: 20 }, buildTime: 8,
    desc: 'Tilled fields and a warm hearth. Increases your food capacity by 8.',
    stats: ['+8 Food'],
  },
  tower: {
    name: 'Guard Tower', faction: 'alliance', icon: 'tower', selectable: true,
    hp: 650, radius: 2.05, food: 0,
    cost: { gold: 110, lumber: 45 }, buildTime: 10,
    attack: { dmg: 16, range: 14, cooldown: 1.2, projectile: 'arrow' },
    desc: 'A stone watchtower whose archers loose arrows at any enemy within 14 paces.',
    stats: ['Defence', 'Range 14'],
  },
  goldmine: {
    name: 'Gold Mine', faction: 'neutral', icon: 'goldmine', selectable: true,
    hp: Infinity, radius: 3.5, food: 0, gold: 3200,
    desc: 'Rich seams of gold. Select Peasants and right-click the mine to begin mining.',
    stats: ['Resource', '3200 Gold'],
  },
  stronghold: {
    name: 'Blackfang Stronghold', faction: 'horde', icon: 'stronghold', selectable: true,
    hp: 1500, radius: 5.6, food: 0,
    desc: 'The Blackfang Horde\'s seat of power. Tear it down to break their grip on the valley.',
    stats: ['Fortress', 'Primary Objective'],
  },
  watchtower: {
    name: 'Orc Watchtower', faction: 'horde', icon: 'watchtower', selectable: true,
    hp: 460, radius: 2.0, food: 0,
    attack: { dmg: 13, range: 13, cooldown: 1.6, projectile: 'firearrow' },
    desc: 'A spike-ringed Horde tower. Its defenders hurl firebrands at intruders.',
    stats: ['Defence', 'Range 13'],
  },
  tree: {
    name: 'Ancient Timber', faction: 'neutral', icon: 'tree', hp: 9999, radius: 0.45,
    selectable: false, wood: 70, desc: 'Sturdy Duskvale pine. Right-click with Peasants to harvest lumber.', stats: ['Wood'],
  },
};

export const BUILD_OPTIONS = [
  { type: 'farm', hotkey: '1', code: 'Digit1' },
  { type: 'barracks', hotkey: '2', code: 'Digit2' },
  { type: 'tower', hotkey: '3', code: 'Digit3' },
];

export const RESOURCE_LABELS = {
  gold: 'Gold', lumber: 'Lumber', food: 'Food',
};

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}
