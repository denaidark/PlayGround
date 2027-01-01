// Original inline vector icon set. Icons inherit `currentColor` so the UI can tint them.
const wrap = (body) =>
  `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

const S = 'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';

export const ICONS = {
  mineral: wrap(`
    <path d="M13 41 L6.5 24 L14.5 9 L20.5 22 L18 41Z" fill="currentColor" opacity=".55"/>
    <path d="M17 41 L21 18 L28 5 L34 21 L29.5 41Z" fill="currentColor"/>
    <path d="M29 41 L35 23 L42 30 L38.5 41Z" fill="currentColor" opacity=".7"/>
    <path d="M21 18 L28 5 L30 21 L25 25Z" fill="#fff" opacity=".28"/>
  `),
  gas: wrap(`
    <path d="M24 5 C19 14 11 20 11 29 A13 13 0 0 0 37 29 C37 20 29 14 24 5Z" fill="currentColor" opacity=".85"/>
    <path d="M17 29 A7 7 0 0 0 24 36" ${S} opacity=".8"/>
    <circle cx="38" cy="11" r="3.2" fill="currentColor" opacity=".55"/>
    <circle cx="9" cy="15" r="2.2" fill="currentColor" opacity=".55"/>
  `),
  supply: wrap(`
    <path d="M8 17 L24 8 L40 17 V34 L24 43 L8 34Z" fill="currentColor" opacity=".25"/>
    <path d="M8 17 L24 8 L40 17 V34 L24 43 L8 34Z" ${S}/>
    <path d="M8 17 L24 26 L40 17 M24 26 V43" ${S}/>
    <path d="M16 12.5 L32 21.5" ${S} opacity=".55"/>
  `),
  scv: wrap(`
    <rect x="14" y="18" width="21" height="17" rx="4" fill="currentColor" opacity=".3"/>
    <rect x="14" y="18" width="21" height="17" rx="4" ${S}/>
    <path d="M18 24 H29" ${S}/>
    <path d="M23 18 V12 M28 12 H20" ${S}/>
    <path d="M12 25 L5 29 L5 36 M36 25 L43 29 L43 36" ${S}/>
    <rect x="12" y="36" width="25" height="6" rx="3" fill="currentColor"/>
    <circle cx="19" cy="39" r="1.4" fill="#08121f"/><circle cx="30" cy="39" r="1.4" fill="#08121f"/>
  `),
  marine: wrap(`
    <path d="M10 39 C10 29 15 25 24 25 C33 25 38 29 38 39Z" fill="currentColor" opacity=".35"/>
    <path d="M15 24 C15 13 33 13 33 24 L33 29 H15Z" fill="currentColor"/>
    <path d="M16 20 L32 17 L32 22 L16 24Z" fill="#07111e"/>
    <path d="M24 13 V8 M28 14 L33 11" ${S}/>
    <path d="M33 34 L44 27" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M9 39 V31 M39 39 V31" ${S}/>
  `),
  marauder: wrap(`
    <path d="M6 26 L12 16 H36 L42 26 V39 H6Z" fill="currentColor" opacity=".32"/>
    <path d="M6 27 L12 17 H36 L42 27 V40 H6Z" ${S}/>
    <circle cx="24" cy="22" r="7" fill="currentColor"/>
    <path d="M20 21 H28" stroke="#07111e" stroke-width="3" stroke-linecap="round"/>
    <path d="M37 30 L45 30 L45 38 L37 38Z" fill="currentColor"/>
    <path d="M12 33 H18 M30 33 H36" ${S}/>
  `),
  tank: wrap(`
    <rect x="5" y="31" width="38" height="10" rx="5" fill="currentColor"/>
    <circle cx="12" cy="36" r="2" fill="#07111e"/><circle cx="24" cy="36" r="2" fill="#07111e"/><circle cx="36" cy="36" r="2" fill="#07111e"/>
    <path d="M12 24 H33 L38 31 H9Z" fill="currentColor" opacity=".55"/>
    <rect x="18" y="16" width="14" height="10" rx="3" fill="currentColor"/>
    <path d="M29 20 L46 15" ${S} stroke-width="4"/>
    <path d="M24 12 V16" ${S}/>
  `),
  zergling: wrap(`
    <path d="M9 11 C6 22 10 31 18 34" ${S}/>
    <path d="M39 11 C42 22 38 31 30 34" ${S}/>
    <path d="M14 27 C14 18 34 18 34 27 C34 36 29 41 24 41 C19 41 14 36 14 27Z" fill="currentColor" opacity=".85"/>
    <path d="M24 19 L20 9 L24 14 L28 8 L28 19" fill="currentColor"/>
    <circle cx="19" cy="29" r="2" fill="#1a0710"/><circle cx="29" cy="29" r="2" fill="#1a0710"/>
    <path d="M21 36 L19 43 M27 36 L29 43" ${S}/>
  `),
  hydralisk: wrap(`
    <path d="M24 5 C13 13 13 27 18 32 H30 C35 27 35 13 24 5Z" fill="currentColor" opacity=".35"/>
    <path d="M24 9 V34" ${S}/>
    <path d="M16 35 C17 28 31 28 32 35 L30 43 H18Z" fill="currentColor"/>
    <path d="M17 31 C8 28 7 20 10 14 M31 31 C40 28 41 20 38 14" ${S}/>
    <circle cx="21" cy="27" r="1.8" fill="#1a0710"/><circle cx="27" cy="27" r="1.8" fill="#1a0710"/>
  `),
  ultralisk: wrap(`
    <path d="M24 15 C14 15 8 22 6 31 C4 22 4 14 8 8 C9 18 14 20 17 20Z" fill="currentColor"/>
    <path d="M24 15 C34 15 40 22 42 31 C44 22 44 14 40 8 C39 18 34 20 31 20Z" fill="currentColor"/>
    <path d="M13 25 C13 16 35 16 35 25 C35 36 30 42 24 42 C18 42 13 36 13 25Z" fill="currentColor" opacity=".85"/>
    <path d="M17 31 L21 35 M31 31 L27 35" stroke="#1a0710" stroke-width="3" stroke-linecap="round"/>
    <path d="M20 19 L24 13 L28 19" fill="currentColor"/>
  `),
  commandcenter: wrap(`
    <path d="M6 36 L10 25 H38 L42 36 V41 H6Z" fill="currentColor" opacity=".4"/>
    <path d="M6 36 L10 25 H38 L42 36 V41 H6Z" ${S}/>
    <path d="M12 25 L17 15 H31 L36 25" fill="currentColor" opacity=".85"/>
    <path d="M24 15 V5 M19 8 H29" ${S}/>
    <path d="M17 33 H31 M21 33 V41 M27 33 V41" ${S}/>
    <path d="M2 41 H46" ${S}/>
  `),
  supplydepot: wrap(`
    <path d="M7 20 L24 10 L41 20 V39 H7Z" fill="currentColor" opacity=".35"/>
    <path d="M7 20 L24 10 L41 20 V39 H7Z" ${S}/>
    <path d="M13 25 H35 M13 31 H35" ${S} opacity=".65"/>
    <rect x="20" y="32" width="8" height="7" rx="1" fill="currentColor"/>
  `),
  barracks: wrap(`
    <path d="M6 39 V20 L16 13 V20 L26 13 V20 L40 13 V39Z" fill="currentColor" opacity=".35"/>
    <path d="M6 39 V20 L16 13 V20 L26 13 V20 L40 13 V39Z" ${S}/>
    <rect x="18" y="27" width="11" height="12" rx="1" fill="currentColor"/>
    <path d="M9 26 H14 M32 26 H37" ${S}/>
    <path d="M40 16 V8 L46 11 L40 14" fill="currentColor"/>
  `),
  refinery: wrap(`
    <path d="M10 42 V19 L20 13 V19 L30 13 V42Z" fill="currentColor" opacity=".35"/>
    <path d="M10 42 V19 L20 13 V19 L30 13 V42Z" ${S}/>
    <path d="M30 30 H39 V42 H30Z" fill="currentColor" opacity=".65"/>
    <path d="M34 30 V21 C34 17 39 17 40 21" ${S}/>
    <path d="M20 42 V26 M15 31 H25" ${S}/>
    <path d="M36 10 C36 10 40 15 40 18 A4 4 0 0 1 32 18 C32 15 36 10 36 10Z" fill="currentColor"/>
  `),
  factory: wrap(`
    <path d="M5 41 V23 L15 17 V24 L25 17 V24 L39 16 V41Z" fill="currentColor" opacity=".35"/>
    <path d="M5 41 V23 L15 17 V24 L25 17 V24 L39 16 V41Z" ${S}/>
    <path d="M39 23 H43 V41" ${S}/>
    <circle cx="20" cy="33" r="5" ${S}/>
    <path d="M20 28 V33 L24 35" ${S}/>
    <path d="M9 30 H12 M31 32 H35" ${S}/>
  `),
  turret: wrap(`
    <path d="M14 42 L18 29 H30 L34 42Z" fill="currentColor" opacity=".4"/>
    <path d="M14 42 L18 29 H30 L34 42Z" ${S}/>
    <path d="M11 25 L17 17 H31 L37 25 V30 H11Z" fill="currentColor"/>
    <path d="M17 18 L13 7 M31 18 L35 7" ${S} stroke-width="3.4"/>
    <path d="M24 17 V11" ${S}/>
    <path d="M8 42 H40" ${S}/>
  `),
  hive: wrap(`
    <path d="M6 36 C6 22 15 12 24 8 C33 12 42 22 42 36 C42 41 36 43 24 43 C12 43 6 41 6 36Z" fill="currentColor" opacity=".45"/>
    <path d="M6 36 C6 22 15 12 24 8 C33 12 42 22 42 36 C42 41 36 43 24 43 C12 43 6 41 6 36Z" ${S}/>
    <path d="M11 25 L6 11 L17 18 M37 25 L42 11 L31 18 M24 8 L24 2" fill="currentColor"/>
    <path d="M16 29 C18 25 22 25 24 29 C26 25 30 25 32 29 C31 36 17 36 16 29Z" fill="currentColor"/>
    <circle cx="19" cy="35" r="2" fill="currentColor"/><circle cx="29" cy="35" r="2" fill="currentColor"/>
  `),
  spawningpool: wrap(`
    <ellipse cx="24" cy="34" rx="19" ry="9" ${S}/>
    <ellipse cx="24" cy="33" rx="13" ry="5.5" fill="currentColor" opacity=".7"/>
    <path d="M11 27 C8 20 11 14 16 12 M37 27 C40 20 37 14 32 12 M24 24 C20 17 24 9 28 7" ${S}/>
    <circle cx="17" cy="22" r="2.4" fill="currentColor"/><circle cx="30" cy="18" r="3" fill="currentColor" opacity=".6"/>
  `),
  hydraden: wrap(`
    <path d="M7 42 C10 31 16 26 24 25 C32 26 38 31 41 42Z" fill="currentColor" opacity=".45"/>
    <path d="M7 42 C10 31 16 26 24 25 C32 26 38 31 41 42Z" ${S}/>
    <path d="M12 30 C6 24 6 14 12 8 C12 18 16 21 19 24Z" fill="currentColor"/>
    <path d="M36 30 C42 24 42 14 36 8 C36 18 32 21 29 24Z" fill="currentColor"/>
    <path d="M24 25 V9 L28 15 L24 19 L20 15Z" fill="currentColor"/>
    <path d="M18 37 L21 34 M30 37 L27 34" ${S}/>
  `),
  sporecolony: wrap(`
    <path d="M20 42 C21 34 21 30 24 27 C27 30 27 34 28 42Z" fill="currentColor" opacity=".5"/>
    <circle cx="24" cy="19" r="11" fill="currentColor" opacity=".45"/>
    <circle cx="24" cy="19" r="11" ${S}/>
    <path d="M14 12 L9 5 M24 8 V1 M34 12 L39 5 M13 24 L7 28 M35 24 L41 28" ${S}/>
    <circle cx="20" cy="18" r="2" fill="currentColor"/><circle cx="28" cy="18" r="2" fill="currentColor"/>
    <path d="M15 42 H33" ${S}/>
  `),
  attack: wrap(`
    <circle cx="24" cy="24" r="13" ${S}/>
    <path d="M24 4 V15 M24 33 V44 M4 24 H15 M33 24 H44" ${S}/>
    <circle cx="24" cy="24" r="3" fill="currentColor"/>
  `),
  smart: wrap(`
    <path d="M12 7 L37 21 L26 25 L34 38 L28 41 L20 28 L12 37Z" fill="currentColor" opacity=".3"/>
    <path d="M12 7 L37 21 L26 25 L34 38 L28 41 L20 28 L12 37Z" ${S}/>
  `),
  move: wrap(`
    <path d="M24 5 L36 20 H29 V36 H19 V20 H12Z" fill="currentColor" opacity=".85"/>
    <path d="M8 42 H40" ${S}/>
  `),
  stop: wrap(`
    <rect x="10" y="10" width="28" height="28" rx="4" fill="currentColor" opacity=".25"/>
    <rect x="10" y="10" width="28" height="28" rx="4" ${S}/>
    <path d="M24 16 V32 M16 24 H32" ${S} opacity=".5"/>
  `),
  cancel: wrap(`
    <path d="M12 12 L36 36 M36 12 L12 36" ${S} stroke-width="4"/>
  `),
  rally: wrap(`
    <path d="M14 6 V43" ${S}/>
    <path d="M14 8 H38 L31 17 L38 26 H14Z" fill="currentColor" opacity=".65"/>
  `),
  soundOn: wrap(`
    <path d="M7 19 H14 L23 11 V37 L14 29 H7Z" fill="currentColor"/>
    <path d="M29 17 C33 21 33 27 29 31 M34 12 C41 19 41 29 34 36" ${S}/>
  `),
  soundOff: wrap(`
    <path d="M7 19 H14 L23 11 V37 L14 29 H7Z" fill="currentColor"/>
    <path d="M31 18 L41 30 M41 18 L31 30" ${S}/>
  `),
  pause: wrap(`
    <rect x="12" y="9" width="8" height="30" rx="2" fill="currentColor"/>
    <rect x="28" y="9" width="8" height="30" rx="2" fill="currentColor"/>
  `),
  play: wrap(`
    <path d="M14 8 L39 24 L14 40Z" fill="currentColor"/>
  `),
  menu: wrap(`
    <path d="M8 13 H40 M8 24 H40 M8 35 H40" ${S} stroke-width="4"/>
  `),
  chevron: wrap(`<path d="M12 18 L24 30 L36 18" ${S} stroke-width="4"/>`),
  skull: wrap(`
    <path d="M10 28 C10 13 38 13 38 28 C38 34 35 37 31 38 V43 H17 V38 C13 37 10 34 10 28Z" fill="currentColor" opacity=".35"/>
    <path d="M10 28 C10 13 38 13 38 28 C38 34 35 37 31 38 V43 H17 V38 C13 37 10 34 10 28Z" ${S}/>
    <circle cx="18" cy="27" r="3.5" fill="currentColor"/><circle cx="30" cy="27" r="3.5" fill="currentColor"/>
    <path d="M22 43 V38 M26 43 V38" ${S}/>
  `),
  trophy: wrap(`
    <path d="M14 9 H34 V22 C34 31 28 35 24 35 C20 35 14 31 14 22Z" fill="currentColor" opacity=".35"/>
    <path d="M14 9 H34 V22 C34 31 28 35 24 35 C20 35 14 31 14 22Z" ${S}/>
    <path d="M14 13 H7 C7 21 10 25 16 25 M34 13 H41 C41 21 38 25 32 25" ${S}/>
    <path d="M24 35 V42 M15 42 H33" ${S}/>
  `),
  clock: wrap(`
    <circle cx="24" cy="24" r="17" ${S}/>
    <path d="M24 14 V25 L32 30" ${S}/>
  `),
  alert: wrap(`
    <path d="M24 6 L45 41 H3Z" fill="currentColor" opacity=".25"/>
    <path d="M24 6 L45 41 H3Z" ${S}/>
    <path d="M24 19 V29" ${S}/><circle cx="24" cy="34.5" r="1.8" fill="currentColor"/>
  `),
  target: wrap(`
    <circle cx="24" cy="24" r="16" ${S}/>
    <circle cx="24" cy="24" r="7" ${S}/>
    <path d="M24 3 V10 M24 38 V45 M3 24 H10 M38 24 H45" ${S}/>
  `),
  worker: wrap(`
    <path d="M24 45 V25" ${S}/>
    <path d="M24 25 L9 14 M24 25 L39 14" ${S}/>
    <path d="M24 25 L24 8" ${S}/>
    <circle cx="24" cy="7" r="3.5" fill="currentColor"/>
    <path d="M15 45 H33" ${S}/>
  `),
};

export function icon(name, cls = '') {
  const svg = ICONS[name] || ICONS.alert;
  return `<span class="ic ${cls}">${svg}</span>`;
}
