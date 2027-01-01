import * as THREE from 'three';
import {
  M, part, box, cyl, cone, sph, ico, pivot, addBlob, glowSprite,
} from './common.js';

// Small prop helpers ---------------------------------------------------------
function makePickaxe(parent) {
  const g = new THREE.Group(); parent.add(g);
  cyl(g, 0.03, 0.04, 0.95, 5, M.woodLight, 0, 0.34, 0);
  box(g, 0.46, 0.09, 0.11, M.iron, 0, 0.8, 0);
  cone(g, 0.075, 0.2, 4, M.iron, 0.31, 0.8, 0, { r: [0, 0, -Math.PI / 2] });
  cone(g, 0.075, 0.2, 4, M.iron, -0.31, 0.8, 0, { r: [0, 0, Math.PI / 2] });
  return g;
}

export function makeSword(parent, { bladeMat = M.steel, guardMat = M.gold, len = 0.95, scale = 1 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  cyl(g, 0.04, 0.045, 0.3, 6, M.leatherDark, 0, 0, 0);
  sph(g, 0.075, guardMat, 0, -0.17, 0, { ws: 6, hs: 4 });
  box(g, 0.36 * scale, 0.07 * scale, 0.1 * scale, guardMat, 0, 0.17, 0);
  const bladeH = len;
  box(g, 0.105 * scale, bladeH, 0.036 * scale, bladeMat, 0, 0.22 + bladeH / 2, 0);
  const tipGeo = new THREE.ConeGeometry(0.078 * scale, 0.2 * scale, 4);
  part(g, tipGeo, bladeMat, 0, 0.22 + bladeH + 0.085 * scale, 0, { r: [0, Math.PI / 4, 0] });
  // fuller line
  box(g, 0.024 * scale, bladeH * 0.8, 0.045 * scale, guardMat, 0, 0.24 + bladeH / 2, 0, { cast: false });
  return g;
}

export function makeShield(parent, { r = 0.36, main = M.clothBlue, rim = M.gold } = {}) {
  const g = new THREE.Group(); parent.add(g);
  cyl(g, r, r, 0.08, 12, rim, 0, 0, 0, { r: [0, 0, Math.PI / 2] });
  cyl(g, r * 0.84, r * 0.84, 0.1, 12, main, -0.012, 0, 0, { r: [0, 0, Math.PI / 2] });
  sph(g, r * 0.27, rim, -0.085, 0, 0, { ws: 8, hs: 5, s: [0.65, 1, 1] });
  // heraldic cross
  box(g, 0.025, r * 1.12, 0.07, rim, -0.07, 0, 0, { cast: false });
  box(g, 0.025, 0.07, r * 1.12, rim, -0.07, 0, 0, { cast: false });
  return g;
}

function humanLegs(inner, { hip = 0.6, gap = 0.17, legMat, bootMat, kneeMat = null }) {
  const mk = (side) => {
    const p = pivot(inner, side * gap, hip, 0);
    box(p, 0.2, 0.48, 0.22, legMat, 0, -0.23, 0);
    box(p, 0.23, 0.18, 0.32, bootMat, 0, -0.48, 0.055);
    box(p, 0.24, 0.07, 0.34, M.leatherDark, 0, -0.555, 0.055);
    if (kneeMat) sph(p, 0.125, kneeMat, 0, -0.25, 0.12, { ws: 6, hs: 4, s: [1, 1, 0.7] });
    return p;
  };
  return { legL: mk(-1), legR: mk(1) };
}

function faceDetails(headGroup, y, z, eyeColor = 0x2a1c12, eyeSize = 0.036) {
  const mat = new THREE.MeshStandardMaterial({ color: eyeColor, roughness: 0.5 });
  sph(headGroup, eyeSize, mat, -0.085, y, z, { ws: 5, hs: 4, cast: false });
  sph(headGroup, eyeSize, mat, 0.085, y, z, { ws: 5, hs: 4, cast: false });
}

// ===========================================================================
// PEASANT
// ===========================================================================
export function buildPeasant() {
  const group = new THREE.Group();
  addBlob(group, 0.48);
  const inner = new THREE.Group(); group.add(inner);

  const { legL, legR } = humanLegs(inner, { legMat: M.leather, bootMat: M.leatherDark });
  // torso: cream shirt + leather vest
  box(inner, 0.54, 0.56, 0.34, M.clothCream, 0, 0.95, 0);
  box(inner, 0.58, 0.4, 0.38, M.leather, 0, 0.9, 0.01);
  box(inner, 0.6, 0.09, 0.4, M.leatherDark, 0, 0.69, 0);
  box(inner, 0.12, 0.1, 0.05, M.gold, 0, 0.69, 0.21, { cast: false });
  // suspenders / collar
  box(inner, 0.1, 0.5, 0.04, M.leatherDark, -0.16, 1.04, 0.19, { r: [0, 0, 0.12], cast: false });
  box(inner, 0.1, 0.5, 0.04, M.leatherDark, 0.16, 1.04, 0.19, { r: [0, 0, -0.12], cast: false });
  // arms
  const armL = pivot(inner, -0.37, 1.16, 0);
  const armR = pivot(inner, 0.37, 1.16, 0);
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    sph(arm, 0.13, M.clothCream, 0, 0, 0, { ws: 7, hs: 5, s: [1, 0.9, 1] });
    box(arm, 0.16, 0.4, 0.18, M.clothCream, 0, -0.22, 0);
    sph(arm, 0.095, M.skin, 0, -0.44, 0.01, { ws: 7, hs: 5 });
  }
  const pick = makePickaxe(armR);
  pick.position.set(0, -0.44, 0.04);
  pick.rotation.x = 0.3;
  // head + straw hat
  sph(inner, 0.235, M.skin, 0, 1.46, 0.02, { ws: 10, hs: 7 });
  sph(inner, 0.058, M.skinDark, 0, 1.43, 0.25, { ws: 6, hs: 4, cast: false });
  faceDetails(inner, 1.5, 0.215);
  sph(inner, 0.24, M.hair, 0, 1.52, -0.045, { ws: 9, hs: 5, s: [1, 0.78, 0.95] });
  cyl(inner, 0.36, 0.39, 0.05, 12, M.straw, 0, 1.64, 0.0);
  cyl(inner, 0.21, 0.29, 0.22, 9, M.straw, 0, 1.76, 0.0);
  cyl(inner, 0.215, 0.235, 0.06, 9, M.leather, 0, 1.69, 0.0, { cast: false });
  // carried goods (toggled by game code)
  const carryGold = new THREE.Group();
  carryGold.position.set(-0.26, 1.25, -0.16);
  sph(carryGold, 0.24, M.thatch, 0, 0.02, 0, { ws: 8, hs: 6, s: [0.86, 1.2, 0.86] });
  cyl(carryGold, 0.09, 0.11, 0.1, 6, M.leatherDark, 0, 0.29, 0);
  carryGold.visible = false; inner.add(carryGold);
  const carryWood = new THREE.Group();
  carryWood.position.set(-0.05, 1.25, -0.25);
  for (let i = 0; i < 3; i++) {
    cyl(carryWood, 0.075, 0.08, 0.85, 6, M.woodLight, 0, (i - 1) * 0.13 + (i === 1 ? 0.07 : 0), Math.abs(i - 1) * -0.03, { r: [0, 0, Math.PI / 2] });
    cyl(carryWood, 0.06, 0.06, 0.02, 6, M.thatch, 0.43, (i - 1) * 0.13 + (i === 1 ? 0.07 : 0), Math.abs(i - 1) * -0.03, { r: [0, 0, Math.PI / 2], cast: false });
  }
  carryWood.visible = false; inner.add(carryWood);

  const rig = {
    type: 'biped', inner, legL, legR, armL, armR,
    restArmL: 0.05, restArmR: -0.22, carryGold, carryWood, gatherStyle: 'swing',
  };
  return { group, inner, rig, height: 1.95 };
}

// ===========================================================================
// FOOTMAN
// ===========================================================================
export function buildFootman() {
  const group = new THREE.Group();
  addBlob(group, 0.62);
  const inner = new THREE.Group(); group.add(inner);

  const { legL, legR } = humanLegs(inner, { gap: 0.18, legMat: M.steelDark, bootMat: M.leatherDark, kneeMat: M.steelBlue });
  // blue tassets
  box(inner, 0.22, 0.3, 0.06, M.clothBlue, -0.19, 0.47, 0.17, { r: [0.1, 0, 0.06], cast: false });
  box(inner, 0.22, 0.3, 0.06, M.clothBlue, 0.19, 0.47, 0.17, { r: [0.1, 0, -0.06], cast: false });
  // cuirass
  box(inner, 0.66, 0.6, 0.42, M.steelBlue, 0, 1.0, 0);
  box(inner, 0.48, 0.34, 0.08, M.steel, 0, 1.1, 0.22);
  ico(inner, 0.075, M.gold, 0, 1.11, 0.28, { cast: false });
  box(inner, 0.68, 0.1, 0.46, M.leatherDark, 0, 0.72, 0);
  box(inner, 0.13, 0.12, 0.05, M.gold, 0, 0.72, 0.245, { cast: false });
  // tabard
  box(inner, 0.25, 0.55, 0.055, M.clothBlue, 0, 0.5, 0.23, { r: [0.06, 0, 0] });
  box(inner, 0.25, 0.06, 0.06, M.gold, 0, 0.22, 0.25, { cast: false });
  // cape
  box(inner, 0.62, 0.96, 0.045, M.clothBlueDark, 0, 0.88, -0.27, { r: [0.14, 0, 0] });
  box(inner, 0.64, 0.07, 0.055, M.goldDark, 0, 0.42, -0.335, { r: [0.14, 0, 0], cast: false });
  // shoulders
  sph(inner, 0.27, M.steelBlue, -0.45, 1.3, 0, { ws: 8, hs: 5, s: [1, 0.66, 1.08] });
  sph(inner, 0.27, M.steelBlue, 0.45, 1.3, 0, { ws: 8, hs: 5, s: [1, 0.66, 1.08] });
  sph(inner, 0.17, M.gold, -0.49, 1.37, 0, { ws: 6, hs: 4, s: [1, 0.6, 1], cast: false });
  sph(inner, 0.17, M.gold, 0.49, 1.37, 0, { ws: 6, hs: 4, s: [1, 0.6, 1], cast: false });
  // arms
  const armL = pivot(inner, -0.45, 1.2, 0);
  const armR = pivot(inner, 0.45, 1.2, 0);
  for (const arm of [armL, armR]) {
    box(arm, 0.19, 0.4, 0.21, M.steelDark, 0, -0.21, 0);
    box(arm, 0.2, 0.14, 0.22, M.steelBlue, 0, -0.38, 0, { cast: false });
    sph(arm, 0.13, M.steel, 0, -0.47, 0.02, { ws: 7, hs: 5 });
  }
  const sword = makeSword(armR, { len: 0.92 });
  sword.position.set(0, -0.46, 0.05); sword.rotation.x = 0.95;
  const shield = makeShield(armL, { r: 0.38 });
  shield.position.set(-0.12, -0.3, 0.07); shield.rotation.y = 0.5;
  // head + helm
  sph(inner, 0.235, M.skin, 0, 1.5, 0.03, { ws: 10, hs: 7 });
  faceDetails(inner, 1.52, 0.225);
  sph(inner, 0.06, M.skinDark, 0, 1.46, 0.255, { ws: 6, hs: 4, cast: false });
  sph(inner, 0.275, M.steel, 0, 1.6, 0.01, { ws: 10, hs: 6, s: [1, 0.9, 1.02] });
  cyl(inner, 0.285, 0.29, 0.07, 12, M.gold, 0, 1.57, 0.01);
  box(inner, 0.055, 0.25, 0.05, M.steel, 0, 1.55, 0.285, { cast: false });
  box(inner, 0.42, 0.07, 0.06, M.steel, 0, 1.48, 0.24, { r: [-0.2, 0, 0], cast: false });
  // blue horsehair plume
  sph(inner, 0.13, M.clothBlueLight, 0, 1.92, 0.08, { ws: 7, hs: 5, s: [0.8, 1, 1.2] });
  sph(inner, 0.13, M.clothBlue, 0, 1.94, -0.08, { ws: 7, hs: 5, s: [0.85, 0.9, 1.25] });
  sph(inner, 0.12, M.clothBlueDark, 0, 1.84, -0.25, { ws: 7, hs: 5, s: [0.8, 0.9, 1.3] });

  const rig = { type: 'biped', inner, legL, legR, armL, armR, restArmL: -0.28, restArmR: -0.38, sword, shield };
  return { group, inner, rig, height: 2.15 };
}

// ===========================================================================
// ARCHER
// ===========================================================================
export function buildArcher() {
  const group = new THREE.Group();
  addBlob(group, 0.56);
  const inner = new THREE.Group(); group.add(inner);

  const { legL, legR } = humanLegs(inner, { gap: 0.16, legMat: M.leather, bootMat: M.leatherDark });
  // tunic & leather jerkin
  box(inner, 0.55, 0.56, 0.34, M.clothGreen, 0, 0.95, 0);
  box(inner, 0.59, 0.4, 0.38, M.leather, 0, 0.92, 0);
  box(inner, 0.6, 0.08, 0.4, M.leatherDark, 0, 0.68, 0);
  // blue sash & scarf (Alliance colours)
  box(inner, 0.62, 0.1, 0.4, M.clothBlue, 0, 1.21, 0.01);
  box(inner, 0.13, 0.72, 0.04, M.clothBlue, 0.22, 0.95, -0.21, { r: [-0.12, 0, -0.14] });
  // cloak
  box(inner, 0.66, 0.92, 0.045, M.clothGreen, 0, 0.9, -0.25, { r: [0.14, 0, 0] });
  box(inner, 0.68, 0.08, 0.05, M.clothBlueDark, 0, 0.92, -0.31, { r: [0.14, 0, 0], cast: false });
  // quiver on back
  cyl(inner, 0.115, 0.1, 0.66, 6, M.leather, 0.26, 1.05, -0.28, { r: [0.22, 0, -0.3] });
  for (let i = 0; i < 3; i++) {
    box(inner, 0.035, 0.36, 0.035, M.woodLight, 0.2 + i * 0.06, 1.42 + (i === 1 ? 0.05 : 0), -0.34, { r: [0.22, 0, -0.3], cast: false });
    box(inner, 0.075, 0.14, 0.02, M.clothBlueLight, 0.2 + i * 0.06, 1.54 + (i === 1 ? 0.05 : 0), -0.36, { r: [0.22, 0, -0.3], cast: false });
  }
  // arms
  const armL = pivot(inner, -0.36, 1.15, 0);
  const armR = pivot(inner, 0.36, 1.15, 0);
  for (const arm of [armL, armR]) {
    sph(arm, 0.12, M.clothGreen, 0, 0, 0, { ws: 7, hs: 5 });
    box(arm, 0.15, 0.38, 0.17, M.clothGreen, 0, -0.21, 0);
    box(arm, 0.17, 0.16, 0.19, M.leather, 0, -0.35, 0, { cast: false });
    sph(arm, 0.09, M.skin, 0, -0.45, 0.01, { ws: 7, hs: 5 });
  }
  // longbow in left hand
  const bow = new THREE.Group();
  armL.add(bow);
  bow.position.set(0, -0.45, 0.02);
  bow.rotation.set(0, Math.PI / 2, Math.PI);
  part(bow, new THREE.TorusGeometry(0.56, 0.035, 5, 14, Math.PI * 0.9), M.woodLight, 0, 0, 0);
  // bow string (connecting the tips)
  const strLen = 1.08;
  const string = cyl(bow, 0.012, 0.012, strLen, 4, M.clothCream, 0, -0.085, 0.0, { cast: false });
  string.rotation.x = Math.atan2(0.17, 1.05);
  // grip wrap
  box(bow, 0.08, 0.2, 0.09, M.leatherDark, 0, -0.56, 0, { cast: false });
  // hood & head
  sph(inner, 0.225, M.skin, 0, 1.45, 0.06, { ws: 10, hs: 7 });
  faceDetails(inner, 1.47, 0.245);
  sph(inner, 0.06, M.skinDark, 0, 1.42, 0.28, { ws: 6, hs: 4, cast: false });
  sph(inner, 0.285, M.clothGreen, 0, 1.54, -0.05, { ws: 9, hs: 6, s: [1.02, 1, 1.02] });
  // hood peak
  cone(inner, 0.16, 0.42, 5, M.clothGreen, 0, 1.82, -0.18, { r: [-0.75, 0, 0] });
  // hair fringe
  box(inner, 0.3, 0.07, 0.08, M.hair, 0, 1.65, 0.22, { r: [-0.25, 0, 0], cast: false });

  const rig = {
    type: 'biped', inner, legL, legR, armL, armR,
    restArmL: -1.25, restArmR: -0.55, ranged: 'bow', bow,
  };
  return { group, inner, rig, height: 2.05 };
}

// ===========================================================================
// KNIGHT / SIR ALDRIC — armoured rider on a barded warhorse
// ===========================================================================
export function buildCavalry(isHero = false) {
  const group = new THREE.Group();
  addBlob(group, isHero ? 1.18 : 1.06);
  const inner = new THREE.Group(); group.add(inner);
  const horseMat = isHero ? M.horseIvory : M.horseBay;
  const maneMat = isHero ? M.horseManeIvory : M.horseMane;
  const armor = isHero ? M.gold : M.steelBlue;
  const armorTrim = isHero ? M.goldDark : M.steel;
  const muzzle = isHero ? M.horseGrey : M.leatherDark;

  // Barrel, chest and rump
  box(inner, 0.64, 0.62, 1.24, horseMat, 0, 1.25, 0);
  sph(inner, 0.4, horseMat, 0, 1.28, 0.5, { ws: 9, hs: 6, s: [0.9, 1.0, 0.95] });
  sph(inner, 0.42, horseMat, 0, 1.33, -0.45, { ws: 9, hs: 6, s: [0.92, 1.0, 0.95] });
  // Saddle blanket & barding cloth
  box(inner, 0.74, 0.13, 0.92, M.clothBlue, 0, 1.6, -0.06);
  box(inner, 0.06, 0.3, 0.92, M.gold, -0.375, 1.5, -0.06, { cast: false });
  box(inner, 0.06, 0.3, 0.92, M.gold, 0.375, 1.5, -0.06, { cast: false });
  box(inner, 0.76, 0.06, 0.06, M.gold, 0, 1.56, 0.405, { cast: false });
  box(inner, 0.76, 0.06, 0.06, M.gold, 0, 1.56, -0.525, { cast: false });
  // Saddle
  box(inner, 0.5, 0.14, 0.5, M.leatherDark, 0, 1.7, -0.09, { cast: false });
  // Neck and head
  box(inner, 0.36, 0.82, 0.42, horseMat, 0, 1.86, 0.58, { r: [0.42, 0, 0] });
  box(inner, 0.3, 0.34, 0.6, horseMat, 0, 2.21, 0.93, { r: [0.3, 0, 0] });
  box(inner, 0.25, 0.23, 0.3, muzzle, 0, 2.05, 1.24, { r: [0.3, 0, 0] });
  sph(inner, 0.045, M.horseMane, -0.16, 2.24, 1.0, { ws: 5, hs: 4, cast: false });
  sph(inner, 0.045, M.horseMane, 0.16, 2.24, 1.0, { ws: 5, hs: 4, cast: false });
  // Ears
  cone(inner, 0.075, 0.24, 4, horseMat, -0.11, 2.5, 0.74, { r: [0, 0, -0.14] });
  cone(inner, 0.075, 0.24, 4, horseMat, 0.11, 2.5, 0.74, { r: [0, 0, 0.14] });
  // Mane: row of chunky tufts down the crest
  for (let i = 0; i < 5; i++) {
    box(inner, 0.11, 0.2, 0.25, maneMat, 0, 2.33 - i * 0.115, 0.64 - i * 0.155, { r: [0.36, 0, 0], cast: false });
  }
  box(inner, 0.12, 0.24, 0.14, maneMat, 0, 2.25, 0.82, { r: [0.6, 0, 0], cast: false });
  // Chamfron (face armour) & chest plate
  box(inner, 0.34, 0.1, 0.44, armor, 0, 2.36, 0.82, { r: [0.56, 0, 0] });
  box(inner, 0.34, 0.38, 0.12, armor, 0, 2.1, 1.08, { r: [0.25, 0, 0], cast: false });
  if (isHero) cone(inner, 0.08, 0.44, 5, M.gold, 0, 2.66, 1.0, { r: [0.5, 0, 0] });
  box(inner, 0.56, 0.5, 0.14, armor, 0, 1.33, 0.76, { r: [-0.12, 0, 0] });
  ico(inner, 0.09, armorTrim, 0, 1.35, 0.85, { cast: false });
  // Tail
  const tail = pivot(inner, 0, 1.36, -0.68);
  tail.rotation.x = 0.62;
  cyl(tail, 0.11, 0.09, 0.36, 5, maneMat, 0, -0.16, 0);
  cyl(tail, 0.09, 0.055, 0.42, 5, maneMat, 0, -0.52, 0.0);
  cone(tail, 0.08, 0.34, 5, maneMat, 0, -0.9, 0, { r: [Math.PI, 0, 0] });
  // Four legs (pivot at shoulder/hip height 1.02)
  const mkLeg = (x, z) => {
    const p = pivot(inner, x, 1.02, z);
    box(p, 0.17, 0.5, 0.2, horseMat, 0, -0.22, 0);
    sph(p, 0.115, horseMat, 0, -0.48, 0, { ws: 6, hs: 4 });
    box(p, 0.125, 0.46, 0.15, horseMat, 0, -0.71, 0.01);
    box(p, 0.18, 0.15, 0.22, M.darkIron, 0, -0.95, 0.03);
    // armoured shin for hero
    if (isHero) box(p, 0.16, 0.2, 0.17, M.gold, 0, -0.64, 0.01, { cast: false });
    return p;
  };
  const legs = [mkLeg(-0.23, 0.46), mkLeg(0.23, 0.46), mkLeg(-0.23, -0.47), mkLeg(0.23, -0.47)];

  // ------------------------------ Rider
  const rider = pivot(inner, 0, 1.68, -0.08);
  const riderMat = M.steelBlue;
  // torso
  box(rider, 0.52, 0.56, 0.36, riderMat, 0, 0.5, 0);
  box(rider, 0.4, 0.3, 0.08, isHero ? M.steel : M.steel, 0, 0.57, 0.2);
  ico(rider, 0.07, M.gold, 0, 0.58, 0.255, { cast: false });
  box(rider, 0.55, 0.09, 0.39, M.leatherDark, 0, 0.24, 0);
  box(rider, 0.12, 0.11, 0.05, M.gold, 0, 0.24, 0.21, { cast: false });
  box(rider, 0.22, 0.46, 0.05, M.clothBlue, 0, 0.1, 0.2);
  box(rider, 0.22, 0.06, 0.055, M.gold, 0, -0.11, 0.215, { cast: false });
  // legs astride the saddle
  for (const s of [-1, 1]) {
    box(rider, 0.19, 0.48, 0.24, M.clothBlueDark, s * 0.35, 0.08, 0.07, { r: [0.22, 0, 0] });
    box(rider, 0.2, 0.24, 0.26, M.steelDark, s * 0.38, -0.18, 0.14, { r: [0.2, 0, 0] });
    box(rider, 0.2, 0.14, 0.34, M.leatherDark, s * 0.38, -0.33, 0.22);
  }
  // shoulders
  for (const s of [-1, 1]) {
    sph(rider, 0.25, armor, s * 0.4, 0.77, 0, { ws: 8, hs: 5, s: [1, 0.67, 1.08] });
    sph(rider, 0.15, isHero ? M.goldDark : M.gold, s * 0.43, 0.84, 0, { ws: 6, hs: 4, s: [1, 0.6, 1], cast: false });
  }
  // arms
  const armL = pivot(rider, -0.4, 0.68, 0);
  const armR = pivot(rider, 0.4, 0.68, 0);
  for (const arm of [armL, armR]) {
    box(arm, 0.18, 0.4, 0.2, M.steelDark, 0, -0.2, 0);
    box(arm, 0.19, 0.13, 0.21, armor, 0, -0.37, 0, { cast: false });
    sph(arm, 0.125, M.steel, 0, -0.46, 0.02, { ws: 7, hs: 5 });
  }
  const shield = makeShield(armL, { r: isHero ? 0.42 : 0.38, main: M.clothBlue, rim: isHero ? M.gold : M.gold });
  shield.position.set(-0.13, -0.3, 0.08); shield.rotation.y = 0.5;
  // little gold crown on hero's shield
  if (isHero) {
    box(shield, 0.03, 0.14, 0.24, M.gold, -0.1, 0.04, 0, { cast: false });
    box(shield, 0.03, 0.05, 0.3, M.gold, -0.11, -0.02, 0, { cast: false });
  }
  const sword = makeSword(armR, { len: isHero ? 1.18 : 1.0, bladeMat: isHero ? M.runeblade : M.steel, guardMat: M.gold, scale: isHero ? 1.25 : 1.1 });
  sword.position.set(0, -0.46, 0.05); sword.rotation.x = 0.9;
  if (isHero) glowSprite(sword, 0x8fc6ff, 1.5, 0, 0.86, 0, 0.48);
  // head & helm
  sph(rider, 0.225, M.skin, 0, 1.0, 0.03, { ws: 10, hs: 7 });
  faceDetails(rider, 1.02, 0.215);
  sph(rider, 0.06, M.skinDark, 0, 0.97, 0.245, { ws: 6, hs: 4, cast: false });
  sph(rider, 0.265, armor, 0, 1.1, 0.0, { ws: 10, hs: 6, s: [1, 0.9, 1.02] });
  box(rider, 0.05, 0.2, 0.05, armorTrim, 0, 1.05, 0.27, { cast: false });
  if (isHero) {
    cyl(rider, 0.28, 0.29, 0.09, 10, M.gold, 0, 1.18, 0.0);
    for (let i = 0; i < 5; i++) {
      const a = -0.8 + i * 0.4;
      cone(rider, 0.055, 0.16, 4, M.gold, Math.sin(a) * 0.27, 1.3, Math.cos(a) * 0.27 - 0.02);
    }
  } else {
    cyl(rider, 0.28, 0.29, 0.07, 10, M.gold, 0, 1.17, 0.0);
  }
  // plumes
  const plumeCol = M.clothBlueLight;
  sph(rider, 0.13, plumeCol, 0, 1.4, 0.08, { ws: 7, hs: 5, s: [0.8, 1.05, 1.25] });
  sph(rider, 0.14, M.clothBlue, 0, 1.43, -0.09, { ws: 7, hs: 5, s: [0.85, 0.95, 1.3] });
  sph(rider, 0.13, M.clothBlueDark, 0, 1.33, -0.26, { ws: 7, hs: 5, s: [0.8, 0.95, 1.35] });
  if (isHero) sph(rider, 0.08, M.gold, 0, 1.46, -0.22, { ws: 6, hs: 4, cast: false });
  // cape (hero has a longer, grander one)
  const capeW = isHero ? 0.86 : 0.72, capeH = isHero ? 1.56 : 1.24;
  box(rider, capeW, capeH, 0.045, M.clothBlue, 0, 0.82 - capeH / 2, -0.25, { r: [-0.16, 0, 0] });
  box(rider, capeW + 0.02, 0.08, 0.055, M.gold, 0, 0.82 - capeH + 0.02, -0.25 - capeH * 0.16, { r: [-0.16, 0, 0], cast: false });
  if (isHero) {
    // embroidered stripe down the back
    box(rider, 0.1, capeH - 0.16, 0.05, M.goldDark, 0, 0.82 - capeH / 2, -0.26, { r: [-0.16, 0, 0], cast: false });
  }

  if (isHero) inner.scale.setScalar(1.06);
  const rig = {
    type: 'cavalry', inner, legs, armL, armR, tail,
    restArmL: -0.5, restArmR: -0.45, sword, shield, horse: true,
  };
  return { group, inner, rig, height: isHero ? 3.75 : 3.45 };
}
