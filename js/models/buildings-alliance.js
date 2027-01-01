import * as THREE from 'three';
import {
  M, part, box, cyl, cone, sph, ico, pivot, glowSprite,
  hangingBanner, poleFlag, gableRoof, windowUnit, slit, makeBrazier, makeScaffold,
} from './common.js';

// ===========================================================================
// TOWN HALL
// ===========================================================================
export function buildTownHall() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];

  // Stone plinth and steps
  box(inner, 7.2, 0.9, 5.8, M.stone, 0, 0.45, 0);
  box(inner, 7.5, 0.22, 6.1, M.stoneDark, 0, 0.11, 0);
  box(inner, 3.6, 0.2, 1.2, M.stoneLight, 0, 0.16, 3.3);
  box(inner, 3.0, 0.2, 0.7, M.stoneLight, 0, 0.34, 2.95);
  // keep wall blocks for texture
  for (const x of [-2.7, -0.9, 0.9, 2.7]) box(inner, 1.35, 0.5, 0.14, M.stoneDark, x, 0.45, 2.92, { cast: false });
  // Main hall
  box(inner, 5.2, 2.9, 4.2, M.plaster, 0, 2.35, 0);
  // timber frame
  for (const x of [-2.5, 2.5]) for (const z of [-2.0, 2.0]) box(inner, 0.26, 2.9, 0.26, M.woodDark, x, 2.35, z);
  for (const y of [1.25, 3.6]) {
    box(inner, 5.24, 0.18, 0.16, M.woodDark, 0, y, 2.12);
    box(inner, 5.24, 0.18, 0.16, M.woodDark, 0, y, -2.12);
    box(inner, 0.16, 0.18, 4.22, M.woodDark, 2.62, y, 0);
    box(inner, 0.16, 0.18, 4.22, M.woodDark, -2.62, y, 0);
  }
  // diagonal braces on front
  box(inner, 0.16, 1.3, 0.12, M.woodDark, -2.05, 1.72, 2.15, { r: [0, 0, -0.62] });
  box(inner, 0.16, 1.3, 0.12, M.woodDark, 2.05, 1.72, 2.15, { r: [0, 0, 0.62] });
  box(inner, 0.16, 1.3, 0.12, M.woodDark, -2.05, 3.02, 2.15, { r: [0, 0, 0.62] });
  box(inner, 0.16, 1.3, 0.12, M.woodDark, 2.05, 3.02, 2.15, { r: [0, 0, -0.62] });
  // Roof
  gableRoof(inner, { width: 5.2, depth: 4.2, height: 2.55, mat: M.roofBlue, y: 3.8, overhang: 0.55, thickness: 0.22, trimMat: M.roofBlueDark });
  // Roof tile accent strips
  for (const s of [-1, 1]) {
    const ang = Math.atan2(2.55, (5.2 + 1.1) / 2);
    box(inner, 0.18, 0.08, 5.55, M.roofBlueDark, s * 1.55, 5.3, 0, { r: [0, 0, -s * ang], cast: false });
    box(inner, 0.15, 0.08, 5.55, M.roofBlueLight, s * 0.85, 6.0, 0, { r: [0, 0, -s * ang], cast: false });
  }
  // Round gable window
  cyl(inner, 0.42, 0.42, 0.12, 12, M.woodDark, 0, 4.9, 2.16, { r: [Math.PI / 2, 0, 0], cast: false });
  cyl(inner, 0.32, 0.32, 0.14, 12, M.window, 0, 4.9, 2.18, { r: [Math.PI / 2, 0, 0], cast: false, receive: false });
  box(inner, 0.06, 0.62, 0.06, M.woodDark, 0, 4.9, 2.25, { cast: false });
  box(inner, 0.62, 0.06, 0.06, M.woodDark, 0, 4.9, 2.25, { cast: false });
  // Grand door and stone arch
  box(inner, 1.3, 2.1, 0.18, M.woodDark, 0, 1.93, 2.13);
  box(inner, 0.07, 2.05, 0.2, M.wood, -0.32, 1.93, 2.16, { cast: false });
  box(inner, 0.07, 2.05, 0.2, M.wood, 0.32, 1.93, 2.16, { cast: false });
  box(inner, 1.34, 0.14, 0.22, M.darkIron, 0, 1.55, 2.18, { cast: false });
  box(inner, 1.34, 0.14, 0.22, M.darkIron, 0, 2.55, 2.18, { cast: false });
  sph(inner, 0.09, M.gold, 0.28, 1.95, 2.28, { ws: 6, hs: 4, cast: false });
  // arch / columns
  for (const s of [-1, 1]) {
    box(inner, 0.34, 2.35, 0.38, M.stoneLight, s * 0.86, 2.07, 2.22);
    box(inner, 0.46, 0.2, 0.5, M.stone, s * 0.86, 0.98, 2.23);
    box(inner, 0.46, 0.2, 0.5, M.stone, s * 0.86, 3.18, 2.23);
  }
  box(inner, 2.16, 0.3, 0.44, M.stoneLight, 0, 3.3, 2.24);
  // banners beside the door
  hangingBanner(inner, 'alliance', -1.78, 2.6, 2.16, 0.86, 1.68);
  hangingBanner(inner, 'alliance', 1.78, 2.6, 2.16, 0.86, 1.68);
  // side windows
  windowUnit(inner, 2.63, 2.55, 0.85, 0.55, 0.9, Math.PI / 2);
  windowUnit(inner, 2.63, 2.55, -0.85, 0.55, 0.9, Math.PI / 2);
  windowUnit(inner, -2.63, 2.55, 0.85, 0.55, 0.9, -Math.PI / 2);
  windowUnit(inner, -2.63, 2.55, -0.85, 0.55, 0.9, -Math.PI / 2);
  // lantern posts flanking the steps
  for (const s of [-1, 1]) {
    cyl(inner, 0.075, 0.1, 2.2, 6, M.woodDark, s * 2.55, 1.1, 3.15);
    box(inner, 0.34, 0.42, 0.34, M.window, s * 2.55, 2.34, 3.15, { cast: false, receive: false });
    box(inner, 0.42, 0.08, 0.42, M.woodDark, s * 2.55, 2.59, 3.15, { cast: false });
    cone(inner, 0.32, 0.22, 4, M.roofBlueDark, s * 2.55, 2.74, 3.15);
    glowSprite(inner, 0xffb04a, 2.0, s * 2.55, 2.34, 3.3, 0.45);
  }
  // Central tower
  cyl(inner, 1.55, 1.8, 1.3, 8, M.stoneDark, -1.25, 1.55, -1.35);
  cyl(inner, 1.32, 1.52, 4.6, 8, M.plaster, -1.25, 4.45, -1.35);
  cyl(inner, 1.55, 1.58, 0.22, 8, M.woodDark, -1.25, 5.55, -1.35);
  cyl(inner, 1.48, 1.54, 0.22, 8, M.woodDark, -1.25, 4.2, -1.35);
  cyl(inner, 1.52, 1.55, 0.3, 8, M.stoneDark, -1.25, 6.78, -1.35);
  // tower battlements
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    box(inner, 0.42, 0.45, 0.28, M.stoneDark, -1.25 + Math.sin(a) * 1.4, 7.08, -1.35 + Math.cos(a) * 1.4, { r: [0, a, 0] });
  }
  // tower conical roof
  cone(inner, 2.02, 3.0, 8, M.roofBlue, -1.25, 8.2, -1.35);
  cyl(inner, 2.06, 2.06, 0.16, 8, M.roofBlueDark, -1.25, 6.76, -1.35, { cast: false });
  sph(inner, 0.19, M.gold, -1.25, 9.78, -1.35, { ws: 7, hs: 5 });
  // roof shingle accent
  cone(inner, 0.62, 1.1, 8, M.roofBlueDark, -1.25, 9.2, -1.35, { cast: false });
  // tower windows
  windowUnit(inner, -1.25, 6.11, 0.03, 0.36, 0.72, 0);
  slit(inner, -2.63, 5.9, -1.35, 0.7, -Math.PI / 2 + 0.4);
  poleFlag(inner, flags, 'alliance', -1.25, 9.55, -1.35, 2.9, 1.3, 1.95, -0.35, 0.8);
  // Corner turret (right rear)
  cyl(inner, 0.88, 1.05, 4.3, 8, M.plaster, 2.25, 3.15, -1.85);
  cyl(inner, 0.93, 1.0, 0.35, 8, M.stoneDark, 2.25, 2.0, -1.85);
  cyl(inner, 0.98, 1.02, 0.22, 8, M.woodDark, 2.25, 4.3, -1.85);
  cone(inner, 1.28, 1.95, 8, M.roofBlue, 2.25, 5.87, -1.85);
  sph(inner, 0.12, M.gold, 2.25, 6.88, -1.85, { ws: 6, hs: 4 });
  windowUnit(inner, 2.25, 4.7, -0.77, 0.3, 0.62, 0);
  slit(inner, 3.15, 3.9, -1.85, 0.55, Math.PI / 2);
  // Chimney
  box(inner, 0.56, 1.9, 0.56, M.stoneDark, 1.5, 6.1, -0.7);
  box(inner, 0.72, 0.2, 0.72, M.stone, 1.5, 7.1, -0.7);
  box(inner, 0.46, 0.14, 0.46, M.stoneDark, 1.5, 7.23, -0.7);
  // shield crest over the door
  ico(inner, 0.16, M.gold, 0, 3.38, 2.47, { cast: false });
  // scaffold (hidden until construction)
  const scaffold = makeScaffold(7.6, 6.2, 7.6, 2);
  group.add(scaffold);
  return {
    group, inner, scaffold, flags, braziers,
    emitters: { smoke: [{ x: 1.5, y: 7.35, z: -0.7, kind: 'chimney' }], fire: [] },
    height: 11.8,
  };
}

// ===========================================================================
// BARRACKS
// ===========================================================================
export function buildBarracks() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];

  // Plinth & steps
  box(inner, 6.5, 0.8, 5.0, M.stone, 0, 0.4, 0);
  box(inner, 6.8, 0.18, 5.3, M.stoneDark, 0, 0.09, 0);
  box(inner, 2.4, 0.22, 1.1, M.stoneLight, 0, 0.14, 3.0);
  box(inner, 2.0, 0.2, 0.6, M.stoneLight, 0, 0.32, 2.8);
  // Hall
  box(inner, 4.6, 2.8, 3.8, M.plaster, 0, 2.2, 0);
  box(inner, 4.72, 1.0, 3.92, M.stone, 0, 1.3, 0);
  for (const x of [-2.3, 2.3]) for (const z of [-1.9, 1.9]) box(inner, 0.24, 2.8, 0.24, M.woodDark, x, 2.2, z);
  box(inner, 4.7, 0.18, 0.16, M.woodDark, 0, 3.52, 1.93);
  box(inner, 4.7, 0.18, 0.16, M.woodDark, 0, 1.82, 1.93);
  box(inner, 0.16, 0.18, 3.84, M.woodDark, 2.33, 3.52, 0);
  box(inner, 0.16, 0.18, 3.84, M.woodDark, -2.33, 3.52, 0);
  // Roof
  gableRoof(inner, { width: 4.6, depth: 3.8, height: 2.15, mat: M.roofBlue, y: 3.6, overhang: 0.5, thickness: 0.2, trimMat: M.roofBlueDark });
  for (const s of [-1, 1]) {
    const ang = Math.atan2(2.15, (4.6 + 1.0) / 2);
    box(inner, 0.16, 0.075, 5.05, M.roofBlueDark, s * 1.3, 4.92, 0, { r: [0, 0, -s * ang], cast: false });
  }
  // Flanking towers
  for (const s of [-1, 1]) {
    const tx = s * 2.55, tz = 1.3;
    cyl(inner, 1.0, 1.16, 3.6, 8, M.stone, tx, 1.8, tz);
    cyl(inner, 1.02, 1.08, 1.2, 8, M.plaster, tx, 2.55, tz);
    cyl(inner, 1.06, 1.1, 0.2, 8, M.woodDark, tx, 3.2, tz);
    cyl(inner, 1.14, 1.16, 0.22, 8, M.stoneDark, tx, 3.55, tz);
    cone(inner, 1.38, 1.95, 8, M.roofBlue, tx, 4.62, tz);
    sph(inner, 0.12, M.gold, tx, 5.62, tz, { ws: 6, hs: 4 });
    // banner + slit facing front
    hangingBanner(inner, 'alliance', tx, 2.12, tz + 1.13, 0.72, 1.42);
    slit(inner, tx, 3.0, tz + 1.02, 0.5, 0);
    // crenel ring on base of cone
    for (let i = 0; i < 4; i++) {
      const a = s > 0 ? (i / 4) * Math.PI * 2 + 0.4 : (i / 4) * Math.PI * 2 + 1.1;
      box(inner, 0.34, 0.3, 0.24, M.stoneDark, tx + Math.sin(a) * 1.08, 3.82, tz + Math.cos(a) * 1.08, { r: [0, a, 0] });
    }
    // small flags
    poleFlag(inner, flags, 'alliance', tx, 5.5, tz, s > 0 ? 1.75 : 2.05, 0.95, 1.45, s > 0 ? -0.3 : -0.15, s > 0 ? 2.1 : 0.5);
  }
  // Gate
  box(inner, 1.75, 2.15, 0.18, M.woodDark, 0, 1.88, 1.95);
  for (const x of [-0.45, 0, 0.45]) box(inner, 0.06, 2.1, 0.2, M.wood, x, 1.88, 1.98, { cast: false });
  box(inner, 1.79, 0.14, 0.22, M.darkIron, 0, 1.5, 2.01, { cast: false });
  box(inner, 1.79, 0.14, 0.22, M.darkIron, 0, 2.45, 2.01, { cast: false });
  for (const s of [-1, 1]) {
    box(inner, 0.34, 2.4, 0.36, M.stoneLight, s * 1.05, 1.95, 2.0);
    box(inner, 0.44, 0.18, 0.48, M.stone, s * 1.05, 3.12, 2.0);
  }
  box(inner, 2.5, 0.28, 0.44, M.stoneLight, 0, 3.13, 2.0);
  // Crest above the gate: round shield + crossed swords
  cyl(inner, 0.36, 0.36, 0.09, 12, M.gold, 0, 3.42, 1.98, { r: [Math.PI / 2, 0, 0] });
  cyl(inner, 0.3, 0.3, 0.11, 12, M.clothBlue, 0, 3.42, 1.985, { r: [Math.PI / 2, 0, 0] });
  ico(inner, 0.1, M.gold, 0, 3.42, 2.06, { cast: false });
  box(inner, 0.085, 1.28, 0.055, M.steel, -0.03, 3.42, 2.06, { r: [0, 0, 0.72] });
  box(inner, 0.085, 1.28, 0.055, M.steel, 0.03, 3.42, 2.06, { r: [0, 0, -0.72] });
  for (const [sx, rot] of [[-1, 0.72], [1, -0.72]]) {
    box(inner, 0.34, 0.08, 0.07, M.gold, sx * 0.42, 3.42 + (sx < 0 ? 0.01 : -0.01), 2.07, { r: [0, 0, rot], cast: false });
  }
  // Windows
  windowUnit(inner, 2.34, 2.1, -0.8, 0.52, 0.9, Math.PI / 2);
  windowUnit(inner, -2.34, 2.1, -0.8, 0.52, 0.9, -Math.PI / 2);
  // Braziers by the steps
  makeBrazier(inner, braziers, -1.55, 0.85, 2.95, 0.85, 0.95);
  makeBrazier(inner, braziers, 1.55, 0.85, 2.95, 0.85, 0.95);

  const scaffold = makeScaffold(6.6, 5.3, 5.7, 2);
  group.add(scaffold);
  return {
    group, inner, scaffold, flags, braziers,
    emitters: {
      smoke: [],
      fire: [{ x: -1.55, y: 2.15, z: 2.95, scale: 0.85 }, { x: 1.55, y: 2.15, z: 2.95, scale: 0.85 }],
    },
    height: 6.8,
  };
}

// ===========================================================================
// FARM
// ===========================================================================
export function buildFarm() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];
  const cx = -0.85;

  // Foundation
  box(inner, 2.95, 0.45, 3.15, M.stone, cx, 0.225, -0.05);
  // walls
  box(inner, 2.55, 2.0, 2.9, M.plaster, cx, 1.45, -0.1);
  for (const x of [cx - 1.275, cx + 1.275]) for (const z of [-1.55, 1.35]) box(inner, 0.2, 2.0, 0.2, M.woodDark, x, 1.45, z);
  for (const y of [0.68, 2.4]) {
    box(inner, 2.62, 0.15, 0.14, M.woodDark, cx, y, 1.37);
    box(inner, 2.62, 0.15, 0.14, M.woodDark, cx, y, -1.57);
    box(inner, 0.14, 0.15, 2.94, M.woodDark, cx - 1.3, y, -0.1);
    box(inner, 0.14, 0.15, 2.94, M.woodDark, cx + 1.3, y, -0.1);
  }
  // Thatched roof
  gableRoof(inner, { width: 2.55, depth: 2.9, height: 1.68, mat: M.thatch, y: 2.45, x: cx, z: -0.1, overhang: 0.45, thickness: 0.3, trimMat: M.thatchDark, gableMat: M.plasterWarm });
  // loose straw ridge tufts
  for (const z of [-0.95, -0.25, 0.5]) sph(inner, 0.26, z === -0.25 ? M.thatchDark : M.thatch, cx, 4.17, z, { ws: 6, hs: 4, s: [1.25, 0.55, 1.1], cast: false });
  // door
  box(inner, 0.74, 1.42, 0.15, M.wood, -1.22, 1.17, 1.36);
  box(inner, 0.12, 1.55, 0.22, M.woodDark, -1.64, 1.22, 1.38);
  box(inner, 0.12, 1.55, 0.22, M.woodDark, -0.8, 1.22, 1.38);
  box(inner, 1.0, 0.14, 0.26, M.woodDark, -1.22, 2.02, 1.38);
  box(inner, 0.06, 1.4, 0.17, M.woodDark, -1.22, 1.17, 1.4, { cast: false });
  sph(inner, 0.055, M.gold, -1.02, 1.18, 1.46, { ws: 5, hs: 4, cast: false });
  // front window + flower box
  windowUnit(inner, -0.25, 1.62, 1.37, 0.58, 0.62, 0);
  box(inner, 0.74, 0.14, 0.22, M.woodDark, -0.25, 1.2, 1.46);
  for (const [dx, mat] of [[-0.24, M.clothRed], [0, M.clothCream], [0.24, M.gold]]) {
    sph(inner, 0.085, mat, -0.25 + dx, 1.34, 1.48, { ws: 6, hs: 4, cast: false });
  }
  // side window
  windowUnit(inner, 0.44, 1.62, -0.45, 0.44, 0.6, Math.PI / 2);
  // chimney
  box(inner, 0.5, 1.65, 0.5, M.stoneDark, 0.18, 3.25, -0.8);
  box(inner, 0.66, 0.18, 0.66, M.stone, 0.18, 4.12, -0.8);
  box(inner, 0.38, 0.12, 0.38, M.stoneDark, 0.18, 4.25, -0.8);
  // Wheat field on the right
  box(inner, 2.0, 0.18, 2.2, M.soil, 1.62, 0.09, -0.02);
  for (const fx of [0.92, 1.39, 1.86, 2.33]) {
    box(inner, 0.32, 0.1, 2.0, M.clothGreen, fx, 0.2, -0.02, { cast: false });
    box(inner, 0.28, 0.34, 1.92, M.straw, fx, 0.38, -0.02);
    for (const wz of [-0.7, 0, 0.7]) sph(inner, 0.13, M.thatch, fx, 0.56, wz, { ws: 5, hs: 4, s: [1, 1.2, 1.2], cast: false });
  }
  // fence around field
  for (const [fx, fz] of [[0.55, -1.08], [0.55, 1.1], [2.7, -1.08], [2.7, 1.1]]) {
    box(inner, 0.11, 0.86, 0.11, M.woodLight, fx, 0.43, fz);
  }
  box(inner, 2.3, 0.08, 0.07, M.woodLight, 1.62, 0.64, 1.1, { cast: false });
  box(inner, 2.3, 0.08, 0.07, M.woodLight, 1.62, 0.34, 1.1, { cast: false });
  box(inner, 0.07, 0.08, 2.26, M.woodLight, 2.7, 0.64, 0.01, { cast: false });
  // barrel & crate props
  cyl(inner, 0.26, 0.3, 0.56, 7, M.woodLight, -2.25, 0.28, 1.0);
  box(inner, 0.44, 0.44, 0.44, M.wood, -2.22, 0.22, 0.35, { r: [0, 0.4, 0] });

  const scaffold = makeScaffold(4.0, 3.6, 3.3, 1);
  group.add(scaffold);
  return {
    group, inner, scaffold, flags, braziers,
    emitters: { smoke: [{ x: 0.18, y: 4.3, z: -0.8, kind: 'chimney' }], fire: [] },
    height: 4.5,
  };
}

// ===========================================================================
// GUARD TOWER
// ===========================================================================
export function buildTower() {
  const group = new THREE.Group();
  const inner = new THREE.Group(); group.add(inner);
  const flags = [], braziers = [];

  cyl(inner, 1.92, 2.12, 0.72, 8, M.stoneDark, 0, 0.36, 0);
  cyl(inner, 1.3, 1.68, 4.65, 8, M.stone, 0, 2.92, 0);
  cyl(inner, 1.68, 1.75, 0.32, 8, M.stoneDark, 0, 1.25, 0);
  cyl(inner, 1.43, 1.52, 0.3, 8, M.stoneDark, 0, 3.25, 0);
  // stone block accents
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const r = 1.47;
    box(inner, 0.5, 0.32, 0.2, M.stoneLight, Math.sin(a) * r, 2.25 + (i % 2) * 0.45, Math.cos(a) * r, { r: [0, a, 0], cast: false });
  }
  // hoarding & parapet
  cyl(inner, 2.02, 1.52, 0.56, 8, M.wood, 0, 5.2, 0);
  cyl(inner, 2.0, 2.0, 0.22, 8, M.woodLight, 0, 5.55, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    box(inner, 0.52, 0.62, 0.3, M.stone, Math.sin(a) * 1.82, 5.95, Math.cos(a) * 1.82, { r: [0, a, 0] });
  }
  // roof posts
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * Math.PI / 2;
    box(inner, 0.17, 2.35, 0.17, M.wood, Math.sin(a) * 1.3, 6.65, Math.cos(a) * 1.3, { r: [0, a, 0] });
  }
  // blue conical roof
  cone(inner, 2.18, 2.05, 8, M.roofBlue, 0, 8.82, 0);
  cyl(inner, 2.22, 2.22, 0.16, 8, M.roofBlueDark, 0, 7.83, 0);
  cone(inner, 0.68, 0.8, 8, M.roofBlueDark, 0, 9.68, 0, { cast: false });
  sph(inner, 0.14, M.gold, 0, 10.14, 0, { ws: 6, hs: 4 });
  poleFlag(inner, flags, 'alliance', 0, 9.85, 0, 2.5, 1.0, 1.5, -0.3, 1.9);
  // door
  box(inner, 0.72, 1.36, 0.16, M.woodDark, 0, 1.4, 1.57);
  box(inner, 0.13, 1.55, 0.2, M.wood, -0.47, 1.44, 1.6);
  box(inner, 0.13, 1.55, 0.2, M.wood, 0.47, 1.44, 1.6);
  box(inner, 1.18, 0.18, 0.26, M.stoneLight, 0, 2.25, 1.62);
  // banner + arrow slits
  hangingBanner(inner, 'alliance', 0, 3.62, 1.54, 0.72, 1.42);
  slit(inner, 0, 4.45, 1.4, 0.7, 0);
  slit(inner, 1.4, 4.45, 0, 0.7, Math.PI / 2);
  slit(inner, -1.4, 4.45, 0, 0.7, -Math.PI / 2);
  slit(inner, 0.45, 3.6, 1.46, 0.5, 0.32);
  slit(inner, -0.45, 3.6, 1.46, 0.5, -0.32);

  const scaffold = makeScaffold(3.8, 3.8, 7.0, 2);
  group.add(scaffold);
  return { group, inner, scaffold, flags, braziers, emitters: { smoke: [], fire: [] }, height: 12.2 };
}
