export const TOTAL_WAVES = 8

export const DIFFS = {
  recruit: { key: 'recruit', label: 'СТАЖЁР', desc: 'Для первого спуска в Пекло', hp: 0.82, dmg: 0.68, speed: 0.88, score: 0.8, spawn: 0.85 },
  veteran: { key: 'veteran', label: 'ВЕТЕРАН', desc: 'Честный бой. Картечь решает', hp: 1.0, dmg: 1.0, speed: 1.0, score: 1.0, spawn: 1.0 },
  nightmare: { key: 'nightmare', label: 'КОШМАР', desc: 'Они быстрее. Они злее. Ты — нет', hp: 1.24, dmg: 1.38, speed: 1.08, score: 1.6, spawn: 1.15 }
}

export const WEAPON_DEFS = [
  {
    id: 'shotgun',
    name: 'ДРОБОВИК «МОЛОТ»',
    short: 'МОЛОТ',
    ammoLabel: 'КАРТЕЧЬ',
    magSize: 6,
    cooldown: 0.78,
    auto: false,
    reloadDur: 1.85,
    pellets: 9,
    pelletDmg: 11,
    spread: 0.064,
    range: 72
  },
  {
    id: 'plasma',
    name: 'ПЛАЗМЕР «ЖНЕЦ»',
    short: 'ЖНЕЦ',
    ammoLabel: 'ПЛАЗМА',
    magSize: 50,
    cooldown: 0.105,
    auto: true,
    reloadDur: 1.6,
    pelletDmg: 23,
    spread: 0.009,
    projectileSpeed: 82,
    range: 85
  }
]

export const WAVES = [
  {
    title: 'ПЕРВАЯ КРОВЬ',
    sub: 'Бесы почуяли твой запах',
    groups: [
      { type: 'imp', count: 6, portals: ['north', 'east', 'west'], interval: 0.55, delay: 0.2 }
    ]
  },
  {
    title: 'ГОНЧИЕ АДА',
    sub: 'Они быстрее, чем кажутся',
    groups: [
      { type: 'imp', count: 5, portals: ['north', 'west', 'east'], interval: 0.5, delay: 0.2 },
      { type: 'hound', count: 4, portals: ['east', 'west', 'north'], interval: 0.36, delay: 3.2 }
    ]
  },
  {
    title: 'ТЯЖЁЛАЯ ПОСТУПЬ',
    sub: 'Громила идёт за тобой',
    groups: [
      { type: 'imp', count: 5, portals: ['east', 'west', 'north'], interval: 0.52, delay: 0.2 },
      { type: 'hound', count: 4, portals: ['north', 'east'], interval: 0.38, delay: 3.0 },
      { type: 'brute', count: 1, portals: ['north'], interval: 1, delay: 5.4 }
    ]
  },
  {
    title: 'РОЙ',
    sub: 'Не дай окружить себя',
    groups: [
      { type: 'hound', count: 8, portals: ['north', 'east', 'west', 'south'], interval: 0.3, delay: 0.2 },
      { type: 'imp', count: 6, portals: ['east', 'west', 'north'], interval: 0.55, delay: 3.2 }
    ]
  },
  {
    title: 'ОСАДА',
    sub: 'Два громилы ломают круг',
    groups: [
      { type: 'brute', count: 2, portals: ['north', 'south'], interval: 1.6, delay: 0.5 },
      { type: 'imp', count: 6, portals: ['east', 'west', 'north'], interval: 0.52, delay: 1.4 },
      { type: 'hound', count: 4, portals: ['east', 'west'], interval: 0.36, delay: 5.0 }
    ]
  },
  {
    title: 'ЖАТВА',
    sub: 'Врата изрыгают легион',
    groups: [
      { type: 'imp', count: 10, portals: ['north', 'east', 'west', 'south'], interval: 0.45, delay: 0.2 },
      { type: 'hound', count: 5, portals: ['east', 'west'], interval: 0.36, delay: 4.0 },
      { type: 'brute', count: 2, portals: ['north', 'south'], interval: 1.6, delay: 5.6 }
    ]
  },
  {
    title: 'ПОСЛЕДНИЙ РУБЕЖ',
    sub: 'Ад бросает в бой всё, что у него есть',
    groups: [
      { type: 'imp', count: 10, portals: ['east', 'west', 'north', 'south'], interval: 0.42, delay: 0.2 },
      { type: 'hound', count: 6, portals: ['north', 'south', 'east'], interval: 0.34, delay: 3.8 },
      { type: 'brute', count: 3, portals: ['north', 'east', 'west'], interval: 1.5, delay: 5.6 }
    ]
  },
  {
    title: 'ВЛАДЫКА БЕЗДНЫ',
    sub: 'Архидемон вышел из своих врат',
    boss: true,
    groups: [
      { type: 'imp', count: 4, portals: ['west', 'east'], interval: 0.55, delay: 0.3 },
      { type: 'hound', count: 4, portals: ['east', 'west'], interval: 0.4, delay: 0.6 },
      { type: 'boss', count: 1, portals: ['north'], interval: 1, delay: 2.2 }
    ]
  }
]

export const INITIAL_PICKUPS = [
  ['health_large', -35, 0],
  ['health_small', 35, 0],
  ['armor', 0, -33],
  ['shells', -8, 0],
  ['cells', 8, 0],
  ['health_small', -30, 28],
  ['cells', 30, 28],
  ['shells', -22, 26],
  ['armor', 0, 22]
]

export const RESUPPLY_PICKUPS = [
  ['health_large', 34, 28],
  ['health_small', -34, -28],
  ['shells', -28, 28],
  ['cells', 28, 28],
  ['armor', 0, 26],
  ['shells', 28, -28],
  ['cells', -28, -28],
  ['health_small', 0, 13]
]

export const BEST_KEY = 'hellbreach.best.v1'
export const SETTINGS_KEY = 'hellbreach.settings.v1'

export function defaultSettings () {
  return { diff: 'veteran', sens: 1.0, volume: 0.82, music: 0.58, muted: false }
}

export function loadSettings () {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null')
    if (raw && typeof raw === 'object') return { ...defaultSettings(), ...raw }
  } catch (e) {}
  return defaultSettings()
}

export function saveSettings (s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)) } catch (e) {}
}

export function loadBest () {
  try {
    const raw = JSON.parse(localStorage.getItem(BEST_KEY) || 'null')
    if (raw && typeof raw.score === 'number') return raw
  } catch (e) {}
  return null
}

export function saveBest (b) {
  try { localStorage.setItem(BEST_KEY, JSON.stringify(b)) } catch (e) {}
}

export function fmtInt (n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export function fmtTime (sec) {
  sec = Math.max(0, Math.floor(sec))
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function fmtScore (n) {
  return String(Math.max(0, Math.round(n))).padStart(6, '0')
}

export function padWave (n) {
  return String(n).padStart(2, '0')
}
