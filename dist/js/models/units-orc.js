import * as THREE from 'three';
import {
  M, part, box, cyl, cone, sph, ico, pivot, addBlob,
} from './common.js';

// A wedge-shaped axe blade whose base sits on the haft and tip points along dir (+1/-1 in X)
function axeBlade(parent, len, radius, mat, x, y, z, dir) {
  const g = new THREE.ConeGeometry(radius, len, 4);
  g.translate(0, len / 2, 0);
  const m = part(parent, g, mat, x, y, z, { r: [0, 0, dir > 0 ? -Math.PI / 2 : Math.PI / 2], s: [1, 1, 0.24] });
  return m;
}

function makeOrcAxe(parent, { big = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const s = big ? 1.32 : 1.0;
  cyl(g, 0.055 * s, 0.068 * s, 1.2 * s, 6, M.wood, 0, 0.3 * s, 0);
  // double blades
  axeBlade(g, 0.56 * s, 0.42 * s, M.iron, 0, 0.82 * s, 0, 1);
  axeBlade(g, 0.56 * s, 0.42 * s, M.iron, 0, 0.82 * s, 0, -1);
  // bright edges
  axeBlade(g, 0.14 * s, 0.42 * s, M.steel, 0.44 * s, 0.82 * s, 0, 1).scale.z = 1.05;
  axeBlade(g, 0.14 * s, 0.42 * s, M.steel, -0.44 * s, 0.82 * s, 0, -1).scale.z = 1.05;
  // collar
  box(g, 0.2 * s, 0.36 * s, 0.18 * s, big ? M.hordeIron : M.leatherDark, 0, 0.82 * s, 0);
  ico(g, 0.08 * s, M.goldDark, 0, 0.82 * s, 0.11 * s, { cast: false });
  // top spike and pommel
  cone(g, 0.065 * s, 0.26 * s, 5, M.iron, 0, 1.0 * s, 0);
  cone(g, 0.07 * s, 0.16 * s, 5, M.iron, 0, -0.36 * s, 0, { r: [Math.PI, 0, 0] });
  return g;
}

function makeThrowingAxe(parent) {
  const g = new THREE.Group(); parent.add(g);
  cyl(g, 0.038, 0.045, 0.82, 5, M.wood, 0, 0.2, 0);
  axeBlade(g, 0.34, 0.26, M.iron, 0, 0.52, 0, 1);
  axeBlade(g, 0.1, 0.12, M.iron, 0, 0.52, 0, -1);
  box(g, 0.11, 0.2, 0.1, M.leatherDark, 0, 0.52, 0, { cast: false });
  return g;
}

function orcHead(parent, { y = 1.82, z = 0.16, scale = 1, boss = false, eyeMat = M.emberEye } = {}) {
  const h = new THREE.Group(); h.position.set(0, y, z); h.scale.setScalar(scale); parent.add(h);
  sph(h, 0.3, boss ? M.orcSkinBoss : M.orcSkin, 0, 0.02, 0, { ws: 10, hs: 7 });
  box(h, 0.44, 0.23, 0.3, boss ? M.orcSkinBoss : M.orcSkin, 0, -0.15, 0.14);
  box(h, 0.52, 0.12, 0.16, M.orcSkinDark, 0, 0.13, 0.22, { r: [0.2, 0, 0] });
  // muzzle/nose
  sph(h, 0.09, M.orcSkinDark, 0, -0.02, 0.29, { ws: 6, hs: 4, s: [1, 0.8, 0.7] });
  // eyes
  const eMat = eyeMat === M.emberEye ? new THREE.MeshBasicMaterial({ color: boss ? 0xff2a12 : 0xffb03a, fog: false }) : eyeMat;
  sph(h, boss ? 0.06 : 0.046, eMat, -0.115, 0.06, 0.265, { ws: 6, hs: 4, cast: false });
  sph(h, boss ? 0.06 : 0.046, eMat, 0.115, 0.06, 0.265, { ws: 6, hs: 4, cast: false });
  // tusks
  cone(h, boss ? 0.075 : 0.058, boss ? 0.36 : 0.27, 5, M.bone, -0.17, -0.1, 0.25, { r: [-0.12, 0, -0.2] });
  cone(h, boss ? 0.075 : 0.058, boss ? 0.36 : 0.27, 5, M.bone, 0.17, -0.1, 0.25, { r: [-0.12, 0, 0.2] });
  // lower teeth
  for (const x of [-0.06, 0.06]) cone(h, 0.03, 0.1, 4, M.bone, x, -0.11, 0.33, { cast: false });
  // ears
  cone(h, 0.075, 0.24, 4, boss ? M.orcSkinBoss : M.orcSkin, -0.32, 0.05, 0.0, { r: [0, 0, 1.1] });
  cone(h, 0.075, 0.24, 4, boss ? M.orcSkinBoss : M.orcSkin, 0.32, 0.05, 0.0, { r: [0, 0, -1.1] });
  // topknot
  cone(h, 0.13, 0.38, 5, M.orcHair, 0, 0.36, -0.06, { r: [-0.4, 0, 0] });
  sph(h, 0.11, M.orcHair, -0.1, 0.28, -0.05, { ws: 6, hs: 4, s: [0.8, 0.8, 1] });
  sph(h, 0.1, M.orcHair, 0.11, 0.27, -0.04, { ws: 6, hs: 4, s: [0.8, 0.8, 1] });
  return h;
}

// ===========================================================================
// GRUNT / CHIEFTAIN
// ===========================================================================
export function buildGrunt(boss = false) {
  const group = new THREE.Group();
  addBlob(group, boss ? 0.95 : 0.66);
  const inner = new THREE.Group(); group.add(inner);
  const skin = boss ? M.orcSkinBoss : M.orcSkin;

  // Legs
  const mkLeg = (side) => {
    const p = pivot(inner, side * 0.23, 0.6, 0);
    box(p, 0.25, 0.44, 0.27, M.leatherDark, 0, -0.2, 0);
    cyl(p, 0.165, 0.175, 0.16, 7, M.leatherLight, 0, -0.4, 0.01);
    box(p, 0.29, 0.2, 0.38, M.leather, 0, -0.5, 0.06);
    box(p, 0.3, 0.08, 0.4, M.leatherDark, 0, -0.565, 0.06);
    if (boss) {
      // iron greave + knee spike
      box(p, 0.28, 0.22, 0.3, M.hordeIron, 0, -0.32, 0.01);
      cone(p, 0.08, 0.24, 5, M.bone, 0, -0.2, 0.2, { r: [Math.PI / 2, 0, 0] });
    }
    return p;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  // Torso
  box(inner, 0.8, 0.52, 0.52, boss ? M.hordeIron : M.leather, 0, 0.97, 0);
  sph(inner, 0.45, skin, 0, 1.16, 0.07, { ws: 9, hs: 6, s: [1, 0.92, 0.9] });
  box(inner, 0.84, 0.38, 0.54, skin, 0, 1.37, 0.04);
  box(inner, 0.88, 0.11, 0.58, M.woodDark, 0, 0.77, 0);
  ico(inner, 0.11, M.bone, 0, 0.77, 0.31, { cast: false });
  box(inner, 0.34, 0.46, 0.06, M.clothRed, 0, 0.55, 0.3, { r: [0.08, 0, 0] });
  // Harness strap across chest
  box(inner, 0.15, 1.0, 0.06, boss ? M.hordeIron : M.leatherDark, -0.02, 1.2, 0.33, { r: [0, 0, 0.72] });
  // Shoulder plate(s)
  sph(inner, 0.3, boss ? M.hordeIron : M.darkIron, -0.58, 1.54, 0.02, { ws: 8, hs: 5, s: [1, 0.78, 1.08] });
  cone(inner, 0.12, 0.4, 5, M.iron, -0.68, 1.86, 0.0, { r: [0, 0, 0.38] });
  sph(inner, 0.26, boss ? M.hordeIron : M.leather, 0.58, 1.52, 0.02, { ws: 8, hs: 5, s: [1, 0.8, 1.08] });
  if (boss) {
    cone(inner, 0.12, 0.4, 5, M.iron, 0.68, 1.84, 0.0, { r: [0, 0, -0.38] });
    // bone horns on pauldrons
    cone(inner, 0.09, 0.46, 5, M.bone, -0.82, 1.7, 0.0, { r: [0, 0, 1.25] });
    cone(inner, 0.09, 0.46, 5, M.bone, 0.82, 1.7, 0.0, { r: [0, 0, -1.25] });
    // tattered cape
    box(inner, 0.95, 1.75, 0.055, M.clothRedDark, 0, 1.35, -0.36, { r: [0.17, 0, 0] });
    for (const [x, h] of [[-0.32, 0.34], [0.02, 0.22], [0.33, 0.4]]) box(inner, 0.25, h, 0.05, M.hordeWoodDark, x, 0.42 - h * 0.2, -0.53, { r: [0.17, 0, 0], cast: false });
    box(inner, 0.98, 0.08, 0.06, M.boneDark, 0, 2.2, -0.43, { r: [0.17, 0, 0], cast: false });
    // chest plate + skulls on belt
    box(inner, 0.7, 0.44, 0.12, M.hordeIron, 0, 1.36, 0.3);
    ico(inner, 0.14, M.bone, 0, 1.4, 0.39, { cast: false });
    ico(inner, 0.11, M.bone, -0.3, 0.76, 0.31, { cast: false });
    ico(inner, 0.11, M.bone, 0.3, 0.76, 0.31, { cast: false });
    // chest scars
    box(inner, 0.38, 0.05, 0.05, M.orcSkinDark, -0.12, 1.22, 0.34, { r: [0, 0, 0.45], cast: false });
    box(inner, 0.38, 0.05, 0.05, M.orcSkinDark, -0.12, 1.12, 0.35, { r: [0, 0, 0.45], cast: false });
  }
  // Arms
  const armL = pivot(inner, -0.58, 1.4, 0);
  const armR = pivot(inner, 0.58, 1.4, 0);
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    sph(arm, 0.19, skin, 0, 0, 0, { ws: 7, hs: 5 });
    box(arm, 0.28, 0.5, 0.3, skin, 0, -0.23, 0);
    cyl(arm, 0.17, 0.18, 0.22, 6, boss ? M.hordeIron : M.leatherDark, 0, -0.4, 0);
    if (boss) cone(arm, 0.06, 0.2, 4, M.iron, side * 0.17, -0.4, 0, { r: [0, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2], cast: false });
    sph(arm, 0.17, skin, 0, -0.56, 0.03, { ws: 7, hs: 5 });
  }
  const axe = makeOrcAxe(armR, { big: boss });
  axe.position.set(0, -0.56, 0.06); axe.rotation.x = 0.75;
  // Head
  orcHead(inner, { boss });
  if (boss) {
    // Horned iron helm
    cyl(inner, 0.34, 0.37, 0.26, 8, M.hordeIron, 0, 2.0, 0.12);
    sph(inner, 0.33, M.hordeIron, 0, 2.12, 0.12, { ws: 9, hs: 5, s: [1, 0.78, 1] });
    box(inner, 0.1, 0.26, 0.08, M.darkIron, 0, 1.96, 0.43);
    // Great horns sweeping out then up
    cone(inner, 0.14, 0.62, 6, M.bone, -0.53, 2.22, 0.1, { r: [0, 0, 1.22] });
    cone(inner, 0.1, 0.55, 6, M.bone, -0.86, 2.48, 0.1, { r: [0, 0, 0.32] });
    cone(inner, 0.14, 0.62, 6, M.bone, 0.53, 2.22, 0.1, { r: [0, 0, -1.22] });
    cone(inner, 0.1, 0.55, 6, M.bone, 0.86, 2.48, 0.1, { r: [0, 0, -0.32] });
    inner.scale.setScalar(1.3);
  }

  const rig = {
    type: 'biped', inner, legL, legR, armL, armR,
    restArmL: -0.15, restArmR: -0.42, axe, boss,
  };
  return { group, inner, rig, height: boss ? 3.25 : 2.45 };
}

// ===========================================================================
// AXETHROWER
// ===========================================================================
export function buildAxethrower() {
  const group = new THREE.Group();
  addBlob(group, 0.56);
  const inner = new THREE.Group(); group.add(inner);

  const mkLeg = (side) => {
    const p = pivot(inner, side * 0.17, 0.6, 0);
    box(p, 0.2, 0.45, 0.22, M.clothRedDark, 0, -0.21, 0);
    cyl(p, 0.13, 0.14, 0.14, 6, M.leather, 0, -0.39, 0.01);
    box(p, 0.22, 0.18, 0.32, M.leatherDark, 0, -0.49, 0.06);
    return p;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  // Torso
  box(inner, 0.6, 0.54, 0.36, M.leather, 0, 0.98, 0);
  box(inner, 0.64, 0.1, 0.4, M.leatherDark, 0, 0.74, 0);
  box(inner, 0.3, 0.38, 0.05, M.clothRed, 0, 0.52, 0.2);
  box(inner, 0.62, 0.12, 0.38, M.clothRedDark, 0, 1.2, 0.02);
  // strap with spare throwing axes on chest
  box(inner, 0.13, 0.86, 0.05, M.leatherDark, 0, 1.08, 0.215, { r: [0, 0, 0.78] });
  for (const s of [-1, 0, 1]) {
    box(inner, 0.045, 0.34, 0.045, M.woodLight, 0.2 * s, 0.92, 0.235, { r: [0, 0, 0.78], cast: false });
    box(inner, 0.13, 0.1, 0.05, M.iron, 0.2 * s + 0.08, 1.02, 0.235, { r: [0, 0, 0.78], cast: false });
  }
  // shoulder pads (small)
  sph(inner, 0.22, M.leatherDark, -0.44, 1.28, 0, { ws: 8, hs: 5, s: [1, 0.72, 1.08] });
  sph(inner, 0.22, M.leather, 0.44, 1.28, 0, { ws: 8, hs: 5, s: [1, 0.72, 1.08] });
  // Arms
  const armL = pivot(inner, -0.44, 1.17, 0);
  const armR = pivot(inner, 0.44, 1.17, 0);
  for (const arm of [armL, armR]) {
    sph(arm, 0.15, M.orcSkin, 0, 0, 0, { ws: 7, hs: 5 });
    box(arm, 0.2, 0.42, 0.22, M.orcSkin, 0, -0.22, 0);
    cyl(arm, 0.13, 0.14, 0.2, 6, M.leatherDark, 0, -0.37, 0);
    sph(arm, 0.135, M.orcSkin, 0, -0.5, 0.02, { ws: 7, hs: 5 });
  }
  const axe = makeThrowingAxe(armR);
  axe.position.set(0, -0.5, 0.05); axe.rotation.x = 0.65;
  // Head with hood
  orcHead(inner, { y: 1.62, z: 0.08, scale: 0.9 });
  // hood back & peak
  sph(inner, 0.3, M.clothRedDark, 0, 1.7, -0.11, { ws: 9, hs: 6, s: [1.05, 1.02, 0.95] });
  cone(inner, 0.19, 0.46, 5, M.clothRedDark, 0, 1.97, -0.3, { r: [-1.0, 0, 0] });
  // scarf tail
  box(inner, 0.16, 0.5, 0.04, M.clothRed, 0.22, 1.15, -0.21, { r: [-0.15, 0, -0.15], cast: false });

  const rig = {
    type: 'biped', inner, legL, legR, armL, armR,
    restArmL: -0.1, restArmR: -0.25, ranged: 'throw', axe,
  };
  return { group, inner, rig, height: 2.25 };
}
