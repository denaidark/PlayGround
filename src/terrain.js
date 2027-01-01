// Island shape and height field. Pure math so the terrain mesh, placement rules,
// water shader and unit movement all agree on where the land is.

export const WATER_LEVEL = 0.04;
export const BASE_LAND_HEIGHT = 1.9;

export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function islandRadiusAt(angle) {
  return 45.6 + 2.8 * Math.sin(angle * 3 + 0.6) + 1.7 * Math.sin(angle * 5 + 2.1) + 0.8 * Math.cos(angle * 2 - 0.5);
}

// Flattened village clearings. Heights stay inside the cleared circle and feather
// out so the ground reads as a plateau rather than a hard disc.
export const CLEARINGS = [
  { x: -10, z: 22, r: 8.8, feather: 6.5, y: 1.92 },   // Ember hearth
  { x: -23, z: -14, r: 8.4, feather: 6.5, y: 1.98 },  // Ash clan
  { x: 24, z: -11, r: 8.4, feather: 6.5, y: 1.92 },   // Frost clan
  { x: 1.5, z: -1.5, r: 5.6, feather: 6.0, y: 1.84 }, // Ancient ring
];

export function terrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const a = Math.atan2(z, x);
  const R = islandRadiusAt(a);
  const t = clamp((R - r) / 10.5, 0, 1);
  const s = t * t * (3 - 2 * t);
  const bumps =
    0.52 * Math.sin(x * 0.11 + 1.2) * Math.cos(z * 0.13 - 0.4) +
    0.30 * Math.sin((x + z) * 0.16 + 0.8) +
    0.20 * Math.cos((x - z) * 0.21);
  let h = s * (BASE_LAND_HEIGHT + bumps * s) + (s - 1) * 1.65;
  for (const c of CLEARINGS) {
    const d = Math.hypot(x - c.x, z - c.z);
    const w = 1 - smoothstep(c.r, c.r + c.feather, d);
    if (w > 0) h = lerp(h, c.y, w);
  }
  return h;
}

// Signed distance from the visual waterline (positive = inland, negative = water).
export function shoreDistance(x, z) {
  const r = Math.hypot(x, z);
  const a = Math.atan2(z, x);
  return islandRadiusAt(a) - 4.6 - r;
}

export function landDepth(x, z) {
  const r = Math.hypot(x, z);
  return islandRadiusAt(Math.atan2(z, x)) - r;
}

export function terrainSlope(x, z, d = 1.25) {
  const h = terrainHeight(x, z);
  let lo = h, hi = h;
  for (const [dx, dz] of [[d, 0], [-d, 0], [0, d], [0, -d]]) {
    const v = terrainHeight(x + dx, z + dz);
    lo = Math.min(lo, v); hi = Math.max(hi, v);
  }
  return hi - lo;
}

// Deterministic PRNG for scenery placement.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
