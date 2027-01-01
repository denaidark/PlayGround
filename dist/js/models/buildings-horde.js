import * as THREE from 'three';
import {
  M, part, box, cyl, cone, sph, ico, dodeca, pivot, glowSprite,
  hangingBanner, poleFlag, gableRoof, slit, makeBrazier, makeScaffold,
} from './common.js';

// ===========================================================================
// GOLD MINE
// ===========================================================================
export function buildGoldMine() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];

  // Rock mound
  dodeca(inner, 2.2, M.stoneWarm, 0, 2.05, -1.0, { s: [1.32, 1.02, 1.0], r: [0.2, 0.5, 0.1] });
  dodeca(inner, 1.5, M.stone, -1.9, 1.25, -0.2, { s: [1.05, 0.95, 1.08], r: [0.4, 0.2, 0.3] });
  dodeca(inner, 1.6, M.stone, 1.88, 1.3, -0.32, { s: [1.0, 1.0, 1.05], r: [0.1, 0.9, 0.2] });
  dodeca(inner, 1.25, M.stoneDark, 0.3, 3.5, -1.45, { s: [1.25, 0.86, 1.0], r: [0.3, 1.1, 0.2] });
  dodeca(inner, 1.1, M.stoneWarm, -1.25, 2.9, -1.0, { s: [1.05, 0.9, 1.0], r: [0.6, 0.3, 0.5] });
  dodeca(inner, 1.1, M.stoneDark, 1.8, 2.65, -1.2, { s: [1.0, 0.92, 1.0], r: [0.1, 0.6, 0.4] });
  dodeca(inner, 0.82, M.stoneWarm, -1.5, 0.95, 0.88, { s: [1, 0.95, 1], r: [0.3, 0.8, 0.1] });
  dodeca(inner, 0.82, M.stoneWarm, 1.5, 0.95, 0.88, { s: [1, 0.95, 1], r: [0.7, 0.2, 0.3] });
  // Dark opening
  box(inner, 1.82, 2.15, 0.35, M.caveBlack, 0, 1.32, 1.02);
  box(inner, 1.9, 0.3, 0.5, M.stoneDark, 0, 2.45, 1.08);
  // Timber mine entrance
  for (const s of [-1, 1]) {
    box(inner, 0.3, 2.75, 0.32, M.wood, s * 1.08, 1.42, 1.36);
    box(inner, 0.22, 1.5, 0.26, M.woodDark, s * 1.32, 2.3, 1.36, { r: [0, 0, -s * 0.62] });
  }
  box(inner, 2.9, 0.34, 0.4, M.wood, 0, 2.9, 1.36);
  box(inner, 2.2, 0.22, 0.32, M.woodDark, 0, 3.14, 1.34);
  // Gold veins
  const veins = [
    [-1.95, 2.05, 0.55, 0.38], [1.52, 1.95, 0.72, 0.36], [-0.8, 2.95, 0.12, 0.34],
    [2.12, 1.0, 0.85, 0.26], [-2.55, 0.82, 0.42, 0.28], [0.72, 0.62, 1.25, 0.25],
    [-1.0, 0.35, 1.25, 0.22], [1.42, 3.0, -0.28, 0.3], [-0.2, 3.95, -0.68, 0.3],
    [2.2, 2.35, 0.12, 0.24], [-2.1, 1.55, 0.75, 0.2],
  ];
  for (const [x, y, z, r] of veins) {
    ico(inner, r, M.goldOre, x, y, z, { d: 0, r: [x * 2, y, z], cast: false });
  }
  // Extra crystal cluster
  for (const [x, y, z, r] of [[-0.72, 0.5, 1.55, 0.2], [-0.45, 0.42, 1.62, 0.15], [1.35, 2.55, 0.25, 0.2]]) {
    ico(inner, r, M.goldOre, x, y, z, { d: 0, cast: false });
  }
  // Rails and cart
  for (const s of [-1, 1]) box(inner, 0.09, 0.1, 3.0, M.iron, s * 0.36, 0.12, 2.65);
  for (const z of [1.35, 1.95, 2.55, 3.15, 3.75]) box(inner, 1.25, 0.08, 0.18, M.woodDark, 0, 0.07, z, { cast: false });
  box(inner, 1.0, 0.62, 0.8, M.wood, 0, 0.68, 2.62);
  box(inner, 0.84, 0.08, 0.64, M.caveBlack, 0, 0.99, 2.62, { cast: false });
  for (const s of [-1, 1]) {
    box(inner, 0.1, 0.66, 0.86, M.woodDark, s * 0.5, 0.7, 2.62);
    for (const dz of [-0.26, 0.26]) cyl(inner, 0.2, 0.2, 0.1, 8, M.darkIron, s * 0.56, 0.3, 2.62 + dz, { r: [0, 0, Math.PI / 2] });
  }
  for (const [x, y, z, r] of [[-0.25, 1.02, 2.55, 0.25], [0.14, 1.08, 2.72, 0.22], [0.28, 1.0, 2.46, 0.18], [-0.06, 1.18, 2.62, 0.17]]) {
    ico(inner, r, M.goldOre, x, y, z, { cast: false });
  }
  // Lantern on post
  box(inner, 0.15, 2.0, 0.15, M.woodDark, 1.95, 1.0, 1.65);
  box(inner, 0.34, 0.4, 0.34, M.window, 1.95, 2.15, 1.65, { cast: false, receive: false });
  cone(inner, 0.28, 0.22, 4, M.woodDark, 1.95, 2.46, 1.65);
  glowSprite(inner, 0xffb24a, 2.4, 1.95, 2.15, 1.8, 0.5);
  glowSprite(inner, 0xffcf5a, 2.6, 0, 1.6, 1.55, 0.32);
  // small barrel
  cyl(inner, 0.27, 0.31, 0.6, 7, M.woodLight, 2.3, 0.3, 0.95);
  return { group, inner, scaffold: null, flags, braziers, emitters: { smoke: [], fire: [] }, height: 5.0 };
}

// ===========================================================================
// BLACKFANG STRONGHOLD
// ===========================================================================
export function buildStronghold() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];

  // Dais
  cyl(inner, 5.1, 5.75, 0.95, 9, M.hordeStoneDark, 0, 0.47, 0);
  cyl(inner, 4.3, 4.8, 0.45, 8, M.hordeStone, 0, 1.15, 0);
  // front steps
  box(inner, 4.2, 0.28, 1.3, M.hordeStone, 0, 0.2, 5.55);
  box(inner, 3.5, 0.26, 0.95, M.hordeStone, 0, 0.46, 5.3);
  box(inner, 2.85, 0.24, 0.7, M.hordeStone, 0, 0.7, 5.05);

  // Palisade ring (back & sides)
  for (let k = 0; k < 13; k++) {
    const a = (62 + k * (236 / 12)) * Math.PI / 180;
    const x = Math.sin(a) * 4.7, z = Math.cos(a) * 4.7;
    const h = 3.2 + ((k * 37) % 5) * 0.16;
    const p = pivot(inner, x, 0, z); p.rotation.y = a;
    cyl(p, 0.17, 0.38, h, 5, M.hordeWood, 0, 0.7 + h / 2, 0);
    cone(p, 0.3, 0.66, 5, M.hordeWoodDark, 0, 0.7 + h + 0.28, 0);
    if (k % 3 === 0) cyl(p, 0.42, 0.4, 0.22, 5, M.hordeIron, 0, 0.7 + h * 0.64, 0);
  }
  // rear palisade beams
  for (const h of [1.9, 3.2]) {
    box(inner, 6.4, 0.18, 0.18, M.hordeWoodDark, 0, h, -4.55);
    box(inner, 0.18, 0.18, 3.4, M.hordeWoodDark, -4.15, h, -2.9, { r: [0, 0.5, 0] });
    box(inner, 0.18, 0.18, 3.4, M.hordeWoodDark, 4.15, h, -2.9, { r: [0, -0.5, 0] });
  }

  // Main keep
  box(inner, 5.3, 4.2, 4.4, M.hordeWood, 0, 3.2, 0);
  box(inner, 5.68, 1.55, 4.78, M.hordeStone, 0, 1.85, 0);
  for (const y of [2.78, 4.6]) {
    box(inner, 5.46, 0.26, 4.56, M.hordeIron, 0, y, 0);
  }
  for (const s of [-1, 1]) {
    box(inner, 0.24, 3.7, 0.18, M.hordeIron, s * 2.3, 3.45, 2.22);
    box(inner, 0.24, 3.7, 0.18, M.hordeIron, s * 2.3, 3.45, -2.22);
  }
  // timber braces on front wall
  box(inner, 0.22, 1.4, 0.16, M.hordeWoodDark, -2.55, 4.2, 2.22, { r: [0, 0, -0.7] });
  box(inner, 0.22, 1.4, 0.16, M.hordeWoodDark, 2.55, 4.2, 2.22, { r: [0, 0, 0.7] });
  // Roof
  gableRoof(inner, { width: 5.3, depth: 4.4, height: 2.65, mat: M.hordeRoof, y: 5.3, overhang: 0.58, thickness: 0.27, trimMat: M.hordeIron, gableMat: M.hordeWoodDark });
  for (const s of [-1, 1]) {
    const ang = Math.atan2(2.65, (5.3 + 1.16) / 2);
    box(inner, 0.2, 0.08, 5.7, M.hordeRoofLight, s * 1.45, 6.86, 0, { r: [0, 0, -s * ang], cast: false });
    box(inner, 0.18, 0.08, 5.7, M.hordeIron, s * 2.3, 6.22, 0, { r: [0, 0, -s * ang], cast: false });
  }
  // Iron spikes on the ridge
  for (let i = 0; i < 5; i++) {
    cone(inner, 0.18, i === 2 ? 1.25 : 0.95, 5, M.hordeIron, 0, 8.22 + (i === 2 ? 0.15 : 0), -1.9 + i * 0.95);
  }
  // Gate
  box(inner, 2.15, 2.75, 0.22, M.hordeWoodDark, 0, 2.68, 2.23);
  for (const x of [-0.7, -0.35, 0, 0.35, 0.7]) box(inner, 0.07, 2.7, 0.24, M.hordeWood, x, 2.68, 2.26, { cast: false });
  for (const y of [1.78, 2.68, 3.45]) box(inner, 2.2, 0.2, 0.27, M.hordeIron, 0, y, 2.28, { cast: false });
  box(inner, 0.2, 2.72, 0.25, M.hordeIron, 0, 2.68, 2.29, { cast: false });
  for (const [x, y] of [[-0.8, 2.05], [0.8, 2.05], [-0.8, 3.15], [0.8, 3.15]]) ico(inner, 0.105, M.hordeIron, x, y, 2.42, { cast: false });
  // Gate posts
  for (const s of [-1, 1]) {
    box(inner, 0.56, 3.6, 0.56, M.hordeStoneDark, s * 1.38, 2.75, 2.38);
    cone(inner, 0.34, 0.75, 5, M.hordeIron, s * 1.38, 4.92, 2.38);
    sph(inner, 0.2, M.hordeIron, s * 1.38, 4.52, 2.38, { ws: 6, hs: 4 });
  }
  // Banners flanking gate
  hangingBanner(inner, 'horde', -2.0, 3.9, 2.32, 1.0, 2.2);
  hangingBanner(inner, 'horde', 2.0, 3.9, 2.32, 1.0, 2.2);

  // Great horned skull on the front gable
  const skull = pivot(inner, 0, 6.55, 2.3);
  sph(skull, 0.58, M.bone, 0, 0.04, 0.08, { ws: 10, hs: 7, s: [1, 1.06, 0.68] });
  box(skull, 0.72, 0.44, 0.5, M.bone, 0, -0.36, 0.1);
  for (const s of [-1, 1]) {
    ico(skull, 0.2, M.caveBlack, s * 0.23, 0.08, 0.36, { s: [1, 1.15, 0.45], cast: false, receive: false });
    sph(skull, 0.085, M.emberEye, s * 0.23, 0.08, 0.47, { ws: 6, hs: 4, cast: false, receive: false });
    // curved horns in two segments
    cone(skull, 0.19, 1.0, 6, M.bone, s * 0.7, 0.34, -0.02, { r: [0.1, 0, s > 0 ? -1.12 : 1.12] });
    cone(skull, 0.12, 0.86, 6, M.bone, s * 1.16, 0.72, -0.02, { r: [0.1, 0, s > 0 ? -0.28 : 0.28] });
    // cheekbone
    ico(skull, 0.14, M.boneDark, s * 0.35, -0.1, 0.22, { s: [0.8, 0.9, 0.6], cast: false });
  }
  ico(skull, 0.11, M.caveBlack, 0, -0.12, 0.43, { s: [0.9, 1.35, 0.5], cast: false, receive: false });
  for (const x of [-0.24, -0.08, 0.08, 0.24]) box(skull, 0.1, 0.24, 0.12, M.boneDark, x, -0.62, 0.3);
  for (const [x, y] of [[-0.3, 0.4], [0.3, 0.4], [0, 0.5]]) cone(skull, 0.09, 0.3, 4, M.bone, x * 0.8, y, 0.22, { cast: false });

  // Flanking towers
  for (const s of [-1, 1]) {
    const tx = s * 3.3, tz = 0.95;
    cyl(inner, 1.42, 1.74, 5.3, 7, M.hordeStone, tx, 3.6, tz);
    cyl(inner, 1.56, 1.6, 0.42, 7, M.hordeWoodDark, tx, 4.5, tz);
    cyl(inner, 1.5, 1.56, 0.3, 7, M.hordeIron, tx, 2.4, tz);
    cyl(inner, 1.82, 1.82, 0.26, 8, M.hordeWood, tx, 6.25, tz);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      cone(inner, 0.25, 0.7, 4, M.hordeIron, tx + Math.sin(a) * 1.56, 6.72, tz + Math.cos(a) * 1.56);
      if (i % 2 === 0) box(inner, 0.38, 0.4, 0.3, M.hordeStoneDark, tx + Math.sin(a) * 1.58, 6.5, tz + Math.cos(a) * 1.58, { r: [0, a, 0] });
    }
    cone(inner, 1.98, 2.5, 7, M.hordeRoof, tx, 7.65, tz);
    cyl(inner, 2.04, 2.04, 0.16, 7, M.hordeIron, tx, 6.42, tz, { cast: false });
    sph(inner, 0.16, M.bone, tx, 8.92, tz, { ws: 6, hs: 4 });
    poleFlag(inner, flags, 'horde', tx, 8.82, tz, 2.45, 1.15, 1.75, s > 0 ? -0.3 : -0.15, s > 0 ? 2.4 : 0.3);
    hangingBanner(inner, 'horde', tx, 4.05, tz + 1.53, 0.88, 2.05);
    slit(inner, tx, 5.5, tz + 1.32, 0.6, 0);
    slit(inner, tx + s * 1.62, 5.5, tz + s * 0.2, 0.6, s * Math.PI / 2);
  }

  // Fire braziers at the gate
  makeBrazier(inner, braziers, -1.3, 1.35, 3.55, 1.25, 1.0);
  makeBrazier(inner, braziers, 1.3, 1.35, 3.55, 1.25, 1.0);

  // Jagged barricades in front
  for (const s of [-1, 1]) {
    const bx = s * 3.55, bz = 3.65;
    const p = pivot(inner, bx, 0, bz); p.rotation.y = s * 0.42;
    cyl(p, 0.16, 0.16, 2.3, 6, M.hordeWood, 0, 0.32, 0, { r: [0, 0, Math.PI / 2] });
    for (const dx of [-0.75, -0.25, 0.25, 0.75]) {
      cone(p, 0.14, 1.15, 5, M.hordeWoodDark, dx, 0.55, 0.0, { r: [1.05, 0, 0] });
      cone(p, 0.08, 0.28, 5, M.hordeIron, dx, 0.62, 0.5, { r: [1.05, 0, 0], cast: false });
    }
  }
  // Skull trophies on the steps
  for (const [x, z, r] of [[-2.2, 4.3, 0.18], [2.3, 4.25, 0.2], [2.1, 4.55, 0.14], [-2.0, 4.58, 0.13]]) {
    ico(inner, r, M.bone, x, 0.85 + r * 0.5, z, { cast: false });
  }

  return {
    group, inner, scaffold: null, flags, braziers,
    emitters: {
      smoke: [],
      fire: [{ x: -1.3, y: 2.68, z: 3.55, scale: 1.25 }, { x: 1.3, y: 2.68, z: 3.55, scale: 1.25 }],
    },
    height: 11.0,
  };
}

// ===========================================================================
// ORC WATCHTOWER
// ===========================================================================
export function buildWatchtower() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];

  cyl(inner, 1.86, 2.1, 0.7, 7, M.hordeStoneDark, 0, 0.35, 0);
  cyl(inner, 1.18, 1.62, 4.35, 7, M.hordeStone, 0, 2.82, 0);
  cyl(inner, 1.48, 1.54, 0.28, 7, M.hordeIron, 0, 2.15, 0);
  cyl(inner, 1.25, 1.32, 0.28, 7, M.hordeIron, 0, 4.05, 0);
  // Iron spikes ringing the shaft
  for (const [yy, rad] of [[2.15, 1.5], [4.05, 1.28]]) {
    for (let i = 0; i < 7; i++) {
      const p = pivot(inner, 0, yy, 0); p.rotation.y = (i / 7) * Math.PI * 2 + 0.25;
      cone(p, 0.1, 0.55, 5, M.hordeIron, 0, 0, rad + 0.25, { r: [Math.PI / 2, 0, 0] });
    }
  }
  // wooden platform with sharpened stakes
  cyl(inner, 1.88, 1.88, 0.26, 8, M.hordeWood, 0, 5.12, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    cone(inner, 0.18, 0.76, 4, M.hordeIron, Math.sin(a) * 1.62, 5.6, Math.cos(a) * 1.62, { r: [Math.cos(a) * 0.32, 0, -Math.sin(a) * 0.32] });
  }
  // corner posts
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * Math.PI / 2;
    box(inner, 0.2, 1.7, 0.2, M.hordeWoodDark, Math.sin(a) * 1.25, 6.02, Math.cos(a) * 1.25, { r: [0, a, 0] });
  }
  // brazier top
  cyl(inner, 0.3, 0.42, 1.1, 7, M.hordeIron, 0, 5.78, 0);
  cyl(inner, 0.64, 0.38, 0.34, 7, M.hordeIron, 0, 6.46, 0);
  const fg = pivot(inner, 0, 6.62, 0);
  cone(fg, 0.46, 1.3, 6, M.flame, 0, 0.64, 0, { cast: false, receive: false });
  cone(fg, 0.27, 0.9, 5, M.flameCore, 0.06, 0.48, 0.04, { cast: false, receive: false });
  cone(fg, 0.2, 0.7, 5, M.flame, -0.2, 0.42, -0.06, { cast: false, receive: false });
  braziers.push(fg);
  glowSprite(inner, 0xff7930, 5.2, 0, 7.1, 0, 0.62);
  // banner + skull on the front
  slit(inner, 0, 5.35, 1.22, 0.62, 0);
  hangingBanner(inner, 'horde', 0, 3.45, 1.42, 0.82, 1.85);
  const sk = pivot(inner, 0, 4.92, 1.26);
  sph(sk, 0.24, M.bone, 0, 0, 0.05, { ws: 8, hs: 5, s: [1, 1.05, 0.72] });
  box(sk, 0.3, 0.18, 0.22, M.bone, 0, -0.16, 0.05);
  ico(sk, 0.075, M.emberEye, -0.09, 0.02, 0.2, { cast: false, receive: false });
  ico(sk, 0.075, M.emberEye, 0.09, 0.02, 0.2, { cast: false, receive: false });
  cone(sk, 0.09, 0.52, 5, M.bone, -0.3, 0.15, 0.0, { r: [0, 0, 1.15] });
  cone(sk, 0.09, 0.52, 5, M.bone, 0.3, 0.15, 0.0, { r: [0, 0, -1.15] });
  // leaning defensive spikes around base
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.5;
    const p = pivot(inner, 0, 0, 0); p.rotation.y = a;
    cone(p, 0.12, 1.5, 5, M.hordeWoodDark, 0, 0.74, 1.9, { r: [0.55, 0, 0] });
    cone(p, 0.075, 0.34, 5, M.hordeIron, 0, 1.38, 2.45, { r: [0.55, 0, 0], cast: false });
  }
  // rungs / ladder on the side
  for (let i = 0; i < 4; i++) box(inner, 0.5, 0.07, 0.1, M.hordeWood, 1.55, 1.4 + i * 0.7, -0.5, { r: [0, -0.8, 0], cast: false });
  return {
    group, inner, scaffold: null, flags, braziers,
    emitters: { smoke: [], fire: [{ x: 0, y: 6.95, z: 0, scale: 1.35 }] },
    height: 8.1,
  };
}
