import * as THREE from 'three';
import { makeBannerTexture, makeClothGeometry } from '../world.js';

// ===========================================================================
// Shared materials
// ===========================================================================
const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.0, flatShading: true, ...opts });

export const M = {
  blob: new THREE.MeshBasicMaterial({ color: 0x0b140c, transparent: true, opacity: 0.34, depthWrite: false }),
  stone: std(0x9b988d, { roughness: 0.96 }),
  stoneLight: std(0xbbb5a5, { roughness: 0.96 }),
  stoneWarm: std(0x8d8374, { roughness: 0.97 }),
  stoneDark: std(0x6f6c64, { roughness: 0.97 }),
  plaster: std(0xebddbf, { roughness: 0.93 }),
  plasterWarm: std(0xdcc8a0, { roughness: 0.93 }),
  wood: std(0x6b4829, { roughness: 0.9 }),
  woodDark: std(0x3f2819, { roughness: 0.92 }),
  woodLight: std(0x9c6f3e, { roughness: 0.9 }),
  scaffold: std(0xb58b57, { roughness: 0.92 }),
  roofBlue: std(0x2d5d9e, { roughness: 0.72 }),
  roofBlueDark: std(0x203f70, { roughness: 0.75 }),
  roofBlueLight: std(0x3d74ba, { roughness: 0.72 }),
  gold: std(0xe9b646, { roughness: 0.34, metalness: 0.65 }),
  goldDark: std(0xb8872e, { roughness: 0.42, metalness: 0.55 }),
  iron: std(0x555d66, { roughness: 0.5, metalness: 0.55 }),
  darkIron: std(0x30343a, { roughness: 0.55, metalness: 0.55 }),
  steel: std(0xbcc6cf, { roughness: 0.32, metalness: 0.72 }),
  steelBlue: std(0x8da2b9, { roughness: 0.36, metalness: 0.62 }),
  steelDark: std(0x586472, { roughness: 0.42, metalness: 0.6 }),
  runeblade: std(0xf1f7ff, { roughness: 0.2, metalness: 0.55, emissive: 0x7fb8ff, emissiveIntensity: 0.85 }),
  window: std(0xffd480, { roughness: 0.5, emissive: 0xffa63a, emissiveIntensity: 2.4 }),
  thatch: std(0xcaa052, { roughness: 0.97 }),
  thatchDark: std(0x9d7838, { roughness: 0.97 }),
  soil: std(0x5c412a, { roughness: 1 }),
  bark: std(0x5c4028, { roughness: 1 }),
  bone: std(0xe6dcc3, { roughness: 0.8 }),
  boneDark: std(0xbfb193, { roughness: 0.85 }),
  clothBlue: std(0x2c63ab, { roughness: 0.85 }),
  clothBlueDark: std(0x1d467f, { roughness: 0.88 }),
  clothBlueLight: std(0x4a88d0, { roughness: 0.82 }),
  clothRed: std(0x9a2420, { roughness: 0.88 }),
  clothRedDark: std(0x641512, { roughness: 0.9 }),
  clothCream: std(0xe9dec2, { roughness: 0.9 }),
  clothGreen: std(0x4a6b3c, { roughness: 0.9 }),
  leather: std(0x6d492b, { roughness: 0.88 }),
  leatherDark: std(0x47301c, { roughness: 0.9 }),
  leatherLight: std(0x947044, { roughness: 0.88 }),
  skin: std(0xe4b38a, { roughness: 0.85 }),
  skinDark: std(0xc9946c, { roughness: 0.85 }),
  hair: std(0x3b2a1c, { roughness: 0.9 }),
  straw: std(0xd2b063, { roughness: 0.95 }),
  orcSkin: std(0x739b4b, { roughness: 0.86 }),
  orcSkinDark: std(0x54793a, { roughness: 0.86 }),
  orcSkinBoss: std(0x50773a, { roughness: 0.86 }),
  orcHair: std(0x1c1b1a, { roughness: 0.92 }),
  hordeIron: std(0x393c42, { roughness: 0.55, metalness: 0.55 }),
  hordeDark: std(0x2a2523, { roughness: 0.9 }),
  hordeWood: std(0x42322b, { roughness: 0.92 }),
  hordeWoodDark: std(0x2b211d, { roughness: 0.94 }),
  hordeStone: std(0x5b5752, { roughness: 0.97 }),
  hordeStoneDark: std(0x403d3a, { roughness: 0.97 }),
  hordeRoof: std(0x3b2a2b, { roughness: 0.8 }),
  hordeRoofLight: std(0x54383a, { roughness: 0.8 }),
  horseIvory: std(0xe9e3d6, { roughness: 0.85 }),
  horseGrey: std(0xc7c3ba, { roughness: 0.85 }),
  horseBay: std(0x76553e, { roughness: 0.88 }),
  horseMane: std(0x2e231c, { roughness: 0.9 }),
  horseManeIvory: std(0xb9b3a7, { roughness: 0.9 }),
  flame: new THREE.MeshBasicMaterial({ color: 0xff8a24, fog: false }),
  flameCore: new THREE.MeshBasicMaterial({ color: 0xffd35a, fog: false }),
  emberEye: new THREE.MeshBasicMaterial({ color: 0xff3b1f, fog: false }),
  goldOre: std(0xf5c843, { roughness: 0.3, metalness: 0.5, emissive: 0xcf8f16, emissiveIntensity: 0.55 }),
  caveBlack: new THREE.MeshBasicMaterial({ color: 0x0c0a09, fog: false }),
};

// ===========================================================================
// Primitive helpers
// ===========================================================================
export function part(parent, geo, mat, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (o.r) m.rotation.set(o.r[0], o.r[1], o.r[2]);
  if (o.s !== undefined) {
    if (Array.isArray(o.s)) m.scale.set(o.s[0], o.s[1], o.s[2]); else m.scale.setScalar(o.s);
  }
  m.castShadow = o.cast !== false;
  m.receiveShadow = o.receive !== false;
  parent.add(m);
  return m;
}
export const box = (p, w, h, d, mat, x, y, z, o = {}) => part(p, new THREE.BoxGeometry(w, h, d), mat, x, y, z, o);
export const cyl = (p, rt, rb, h, seg, mat, x, y, z, o = {}) => part(p, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, o);
export const cone = (p, r, h, seg, mat, x, y, z, o = {}) => part(p, new THREE.ConeGeometry(r, h, seg), mat, x, y, z, o);
export const sph = (p, r, mat, x, y, z, o = {}) => part(p, new THREE.SphereGeometry(r, o.ws ?? 10, o.hs ?? 7), mat, x, y, z, o);
export const ico = (p, r, mat, x, y, z, o = {}) => part(p, new THREE.IcosahedronGeometry(r, o.d ?? 0), mat, x, y, z, o);
export const dodeca = (p, r, mat, x, y, z, o = {}) => part(p, new THREE.DodecahedronGeometry(r, 0), mat, x, y, z, o);
export function pivot(parent, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g;
}

export function addBlob(group, radius) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(radius, 18), M.blob);
  m.rotation.x = -Math.PI / 2; m.position.y = 0.045; m.renderOrder = 1;
  group.add(m);
  return m;
}

// Soft additive sprite glow
let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.7)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  _glowTex = new THREE.CanvasTexture(c);
  return _glowTex;
}

export function glowSprite(parent, color, scale, x, y, z, opacity = 0.75) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(), color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.position.set(x, y, z); s.scale.setScalar(scale); s.renderOrder = 3;
  parent.add(s);
  return s;
}

// Cached banner materials
const bannerMats = {};
export function bannerMaterial(faction) {
  if (!bannerMats[faction]) {
    bannerMats[faction] = new THREE.MeshStandardMaterial({
      map: makeBannerTexture(faction), roughness: 0.9, side: THREE.DoubleSide,
    });
  }
  return bannerMats[faction];
}

export function hangingBanner(parent, faction, x, y, z, w, h, rotY = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), bannerMaterial(faction));
  m.position.set(x, y, z); m.rotation.y = rotY;
  m.castShadow = false; m.receiveShadow = false;
  parent.add(m);
  return m;
}

export function poleFlag(parent, flags, faction, x, y, z, poleH, w = 1.05, h = 1.6, rotY = -0.25, phase = 0) {
  cyl(parent, 0.045, 0.065, poleH, 5, M.woodDark, x, y + poleH / 2, z, { cast: false });
  sph(parent, 0.1, M.gold, x, y + poleH + 0.04, z, { ws: 6, hs: 4, cast: false });
  const flag = new THREE.Mesh(makeClothGeometry(w, h), bannerMaterial(faction));
  flag.position.set(x, y + poleH - h / 2 - 0.04, z);
  flag.rotation.y = rotY;
  flag.userData.phase = phase;
  flag.castShadow = true;
  parent.add(flag);
  flags.push(flag);
  return flag;
}

// Gable roof made of two thick slabs + plaster gable triangles
export function gableRoof(parent, { width, depth, height, mat, x = 0, y = 0, z = 0, overhang = 0.4, thickness = 0.2, trimMat = M.woodDark, gableMat = M.plaster }) {
  const w = width + overhang * 2, d = depth + overhang * 2, half = w / 2;
  const ang = Math.atan2(height, half);
  const len = Math.hypot(half, height);
  for (const s of [-1, 1]) {
    box(parent, len + 0.08, thickness, d, mat, x + s * half / 2, y + height / 2 + thickness * 0.25, z, { r: [0, 0, -s * ang] });
  }
  // ridge cap
  cyl(parent, 0.14, 0.14, d + 0.16, 6, trimMat, x, y + height + thickness * 0.62, z, { r: [Math.PI / 2, 0, 0] });
  // gable ends
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0); shape.lineTo(width / 2, 0); shape.lineTo(0, height); shape.closePath();
  const sg = new THREE.ShapeGeometry(shape);
  const front = new THREE.Mesh(sg, gableMat);
  front.position.set(x, y, z + depth / 2 + 0.015); front.castShadow = false; front.receiveShadow = true; parent.add(front);
  const back = new THREE.Mesh(sg, gableMat);
  back.position.set(x, y, z - depth / 2 - 0.015); back.rotation.y = Math.PI; back.castShadow = false; parent.add(back);
  return { topY: y + height, angle: ang };
}

// Glowing window with a dark timber frame, facing +z before rotation
export function windowUnit(parent, x, y, z, w, h, rotY = 0) {
  const g = pivot(parent, x, y, z); g.rotation.y = rotY;
  box(g, w + 0.2, h + 0.2, 0.08, M.woodDark, 0, 0, 0, { cast: false });
  box(g, w, h, 0.12, M.window, 0, 0, 0.015, { cast: false, receive: false });
  box(g, 0.05, h, 0.05, M.woodDark, 0, 0, 0.08, { cast: false });
  box(g, w, 0.05, 0.05, M.woodDark, 0, 0, 0.08, { cast: false });
  if (w > 0.42) box(g, 0.035, h, 0.05, M.woodDark, -w * 0.22, 0, 0.085, { cast: false });
  if (w > 0.42) box(g, 0.035, h, 0.05, M.woodDark, w * 0.22, 0, 0.085, { cast: false });
  return g;
}

export function slit(parent, x, y, z, h = 0.75, rotY = 0) {
  const g = pivot(parent, x, y, z); g.rotation.y = rotY;
  box(g, 0.3, h, 0.14, M.woodDark, 0, 0, 0, { cast: false });
  box(g, 0.14, h - 0.12, 0.16, M.window, 0, 0, 0.01, { cast: false, receive: false });
  return g;
}

// Brazier with animated flame + additive glow
export function makeBrazier(parent, braziers, x, y, z, scale = 1, poleH = 0.9) {
  cyl(parent, 0.065, 0.09, poleH, 5, M.darkIron, x, y + poleH / 2, z);
  cyl(parent, 0.34 * scale, 0.2 * scale, 0.24 * scale, 7, M.darkIron, x, y + poleH + 0.06, z);
  const fg = pivot(parent, x, y + poleH + 0.12 * scale, z);
  cone(fg, 0.24 * scale, 0.7 * scale, 6, M.flame, 0, 0.34 * scale, 0, { cast: false, receive: false });
  cone(fg, 0.13 * scale, 0.48 * scale, 5, M.flameCore, 0.03, 0.25 * scale, 0.02, { cast: false, receive: false });
  braziers.push(fg);
  glowSprite(parent, 0xff8a2a, 2.3 * scale, x, y + poleH + 0.35 * scale, z, 0.55);
  return fg;
}

// Wooden construction scaffold. Hidden by default.
export function makeScaffold(w, d, h, floors = 2) {
  const g = new THREE.Group();
  const t = 0.13;
  const xs = [-w / 2, 0, w / 2], zs = [-d / 2, d / 2];
  for (const x of xs) for (const z of zs) {
    box(g, t, h, t, M.scaffold, x, h / 2, z);
  }
  for (let f = 1; f <= floors; f++) {
    const y = Math.min(h - 0.15, (h * 0.92) * (f / (floors + 0.25)));
    box(g, w + 0.25, 0.11, 0.11, M.scaffold, 0, y, d / 2 + 0.08);
    box(g, w + 0.25, 0.11, 0.11, M.scaffold, 0, y, -d / 2 - 0.08);
    for (const x of xs) box(g, 0.11, 0.11, d + 0.2, M.scaffold, x, y, 0);
    if (f < floors) {
      // plank walkway
      box(g, w * 0.55, 0.07, 0.7, M.scaffold, 0, y + 0.1, d / 2 - 0.25);
    }
  }
  // diagonal braces on both long sides
  const diagLen = Math.hypot(w * 0.55, h * 0.45);
  const ang = Math.atan2(h * 0.45, w * 0.55);
  box(g, diagLen, 0.09, 0.09, M.scaffold, -w * 0.12, h * 0.45, d / 2 + 0.1, { r: [0, 0, ang] });
  box(g, diagLen, 0.09, 0.09, M.scaffold, w * 0.12, h * 0.45, -d / 2 - 0.1, { r: [0, 0, -ang] });
  g.visible = false;
  return g;
}
