// Scenic props: camp decorations, the dock, ancient stones and reusable plant geometry.
import * as THREE from 'three';
import {
  M, PAL, addMesh, box, cyl, cone, ico, dodeca, octa, sph, torus, addGlow, glowMat, addBannerPole,
} from './models.js';

export function createSmallTotem(team, scale = 1) {
  const g = new THREE.Group();
  addMesh(g, cyl(0.52, 0.66, 0.3, 7), M(PAL.stoneDark), 0, 0.15, 0);
  addMesh(g, cyl(0.26, 0.34, 2.2, 6), M(PAL.woodDark), 0, 1.35, 0);
  addMesh(g, cyl(0.33, 0.33, 0.16, 6), M(team.main), 0, 1.25, 0);
  addMesh(g, box(0.62, 0.55, 0.42), M(PAL.wood), 0, 2.32, 0.02);
  for (const sx of [-1, 1]) {
    addMesh(g, sph(0.065, 6, 5), glowMat(team.glow, 2.2), sx * 0.16, 2.4, 0.24, { cast: false });
    addMesh(g, box(0.46, 0.25, 0.08), M(team.main), sx * 0.46, 2.38, 0, { rz: sx * 0.25 });
    addMesh(g, dodeca(0.075), M(PAL.gold), sx * 0.64, 2.28, 0);
  }
  addMesh(g, box(0.34, 0.12, 0.06), M(PAL.dark), 0, 2.14, 0.23);
  for (let i = -2; i <= 2; i++) {
    addMesh(g, cone(0.075, 0.72 - Math.abs(i) * 0.08, 4), M(i % 2 === 0 ? team.main : PAL.bone), i * 0.08, 3.0, -0.02, { rz: i * 0.26 });
  }
  // little wing boards
  for (const sx of [-1, 1]) {
    addMesh(g, box(0.85, 0.12, 0.2), M(team.dark), sx * 0.85, 2.78, -0.04, { rz: sx * 0.18 });
    addMesh(g, box(0.65, 0.11, 0.18), M(PAL.bone), sx * 0.8, 2.58, -0.04, { rz: sx * -0.1 });
  }
  // hanging pennant and beads
  addMesh(g, box(0.06, 0.95, 0.2), M(team.dark), 0.5, 1.95, 0.06);
  addMesh(g, dodeca(0.07), M(PAL.gold), 0.5, 1.42, 0.06);
  g.scale.setScalar(scale);
  return g;
}

export function createFence(length = 4, team) {
  const g = new THREE.Group();
  const n = Math.max(2, Math.round(length / 1.0));
  for (let i = 0; i <= n; i++) {
    const x = -length / 2 + (i / n) * length;
    const h = 1.25 + (i % 2) * 0.18;
    addMesh(g, cyl(0.12, 0.15, h, 5), M(i % 2 ? PAL.wood : PAL.woodDark), x, h / 2, 0, { rz: (i % 3 - 1) * 0.05 });
    addMesh(g, cone(0.15, 0.28, 5), M(PAL.woodPale), x, h + 0.13, 0);
  }
  addMesh(g, box(length, 0.11, 0.09), M(PAL.wood), 0, 0.82, 0.09);
  addMesh(g, box(length, 0.1, 0.09), M(PAL.woodDark), 0, 0.42, 0.09);
  // lashed hide strips
  if (team) addMesh(g, box(0.5, 0.3, 0.045), M(team.dark, { side: THREE.DoubleSide }), 0, 0.92, 0.16);
  return g;
}

export function createDock() {
  const g = new THREE.Group();
  const planks = 15;
  for (let i = 0; i < planks; i++) {
    const z = 0.5 + i * 0.68;
    const y = -i * 0.032;
    addMesh(g, box(2.05, 0.14, 0.56), M(i % 3 === 0 ? PAL.woodLight : i % 3 === 1 ? PAL.wood : PAL.woodPale), 0, y, z, { ry: (i % 2 ? 1 : -1) * 0.02 });
  }
  // two long runners underneath
  for (const sx of [-0.72, 0.72]) {
    addMesh(g, box(0.18, 0.2, planks * 0.68 + 0.8), M(PAL.woodDark), sx, -0.25, 0.5 + planks * 0.34, { rx: 0.03 });
    for (let i = 0; i < 5; i++) {
      const z = 1.2 + i * 2.35;
      addMesh(g, cyl(0.15, 0.18, 3.6, 6), M(PAL.woodDark), sx, -0.5 - i * 0.1, z, { rz: sx * -0.04 });
    }
  }
  // mooring posts with rope
  for (const [sx, sz] of [[-1, 0.9], [1, 0.9], [-1, 9.2], [1, 9.2]]) {
    addMesh(g, cyl(0.16, 0.19, 1.7, 6), M(PAL.woodDark), sx * 1.02, 0.45, sz);
    addMesh(g, torus(0.2, 0.06, 5, 8), M(PAL.straw), sx * 1.02, 1.02, sz, { rx: Math.PI / 2 });
  }
  addMesh(g, torus(0.21, 0.055, 5, 8), M(PAL.straw), -1.02, 0.86, 1.35, { rx: Math.PI / 2 });
  // rail on one side
  for (const z of [1.5, 4.2, 6.9]) addMesh(g, cyl(0.055, 0.06, 0.95, 5), M(PAL.woodDark), 0.86, 0.62, z);
  addMesh(g, box(0.08, 0.08, 6.0), M(PAL.wood), 0.86, 1.04, 4.2);
  // crate, sack, lantern pole
  addMesh(g, box(0.58, 0.55, 0.6), M(PAL.woodLight), -0.45, 0.45, 1.05, { ry: 0.2 });
  addMesh(g, sph(0.28, 7, 5), M(PAL.mudDark), 0.4, 0.34, 0.72, { sy: 0.85 });
  addMesh(g, cyl(0.04, 0.05, 1.8, 5), M(PAL.woodDark), -0.82, 1.1, 8.5);
  addMesh(g, box(0.22, 0.3, 0.22), M(0xffd27a, { emissive: 0xffa63d, emissiveIntensity: 0.9, transparent: true, opacity: 0.9 }), -0.82, 2.05, 8.55, { cast: false });
  addGlow(g, 0xffb45a, -0.82, 2.05, 8.55, 2.2, 0.45);
  return g;
}

export function createCanoe(color = 0x9b6a3f) {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(sph(1, 8, 6), M(color));
  hull.scale.set(0.52, 0.36, 2.1); hull.position.y = 0.22; hull.castShadow = true; hull.receiveShadow = true; g.add(hull);
  const inner = new THREE.Mesh(sph(1, 8, 5), M(0x3d2a1c));
  inner.scale.set(0.4, 0.28, 1.8); inner.position.y = 0.32; g.add(inner);
  for (const z of [-0.6, 0.6]) addMesh(g, box(0.8, 0.07, 0.22), M(PAL.woodLight), 0, 0.4, z);
  addMesh(g, cyl(0.035, 0.035, 2.0, 5), M(PAL.woodLight), 0.42, 0.5, 0.2, { rx: 1.15, ry: 0.15 });
  addMesh(g, box(0.24, 0.05, 0.38), M(PAL.woodPale), 0.65, 0.5, 1.06, { rx: 0.15, ry: 0.15 });
  return g;
}

export function createAncientRing() {
  const g = new THREE.Group();
  // mossy dais
  addMesh(g, cyl(5.2, 5.6, 0.24, 14), M(0x6f7f63), 0, 0.12, 0);
  addMesh(g, cyl(4.2, 4.5, 0.18, 14), M(0x7f9071), 0, 0.32, 0);
  // standing stones
  const count = 7;
  for (let i = 0; i < count; i++) {
    const a = i * Math.PI * 2 / count + 0.25;
    const h = 2.5 + (i % 3) * 0.55;
    const stone = new THREE.Group();
    stone.position.set(Math.cos(a) * 4.15, 0.4, Math.sin(a) * 4.15);
    stone.rotation.y = -a + Math.PI / 2; stone.rotation.z = (i % 2 ? 1 : -1) * 0.045;
    g.add(stone);
    addMesh(stone, box(0.95, h, 0.58), M(i % 2 ? 0x8b969a : 0x788589), 0, h / 2, 0);
    addMesh(stone, dodeca(0.42), M(0x6d7a7e), 0, h + 0.08, 0, { sx: 1.1, sy: 0.75 });
    // glowing rune seams on the inward face
    const rune = M(PAL.rune, { emissive: 0x59d9d0, emissiveIntensity: 1.2, roughness: 0.8 });
    addMesh(stone, box(0.07, h * 0.42, 0.05), rune, 0, h * 0.56, 0.31, { cast: false });
    addMesh(stone, box(0.32, 0.07, 0.05), rune, 0, h * 0.48, 0.31, { cast: false, rz: 0.5 });
    addMesh(stone, box(0.24, 0.07, 0.05), rune, 0, h * 0.64, 0.31, { cast: false, rz: -0.5 });
  }
  // central altar and floating sunstone
  addMesh(g, cyl(1.05, 1.35, 0.55, 6), M(0x7f8c88), 0, 0.68, 0);
  addMesh(g, cyl(0.7, 0.9, 0.26, 6), M(0xa3aaa0), 0, 1.06, 0);
  const crystal = new THREE.Group(); crystal.position.y = 2.35; g.add(crystal);
  addMesh(crystal, octa(0.56), glowMat(0xffd77a, 1.7), 0, 0, 0, { sy: 1.55, cast: false });
  addMesh(crystal, torus(0.95, 0.055, 5, 20), M(PAL.gold, { metalness: 0.45, roughness: 0.4 }), 0, 0.15, 0, { rx: Math.PI / 2 });
  addMesh(crystal, torus(1.2, 0.045, 5, 20), M(PAL.gold, { metalness: 0.45, roughness: 0.4 }), 0, -0.1, 0, { rx: Math.PI / 2.3, rz: 0.4 });
  addGlow(g, 0xffd18a, 0, 2.35, 0, 5.2, 0.5);
  // stepping-stone ring
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 + 0.1;
    addMesh(g, dodeca(0.38), M(0x98a59a), Math.cos(a) * 2.65, 0.38, Math.sin(a) * 2.65, { sy: 0.35, sx: 1.2, ry: i });
  }
  g.userData.anim = { crystal, glow: g.children[g.children.length - 1], smokeOrigin: null, flames: [], flags: [] };
  return g;
}

// Small grass tuft built from 3 leaning blade triangles.
export function tuftGeometry() {
  const pts = [];
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI / 3 + 0.25, lean = 0.18;
    const cx = Math.cos(a), cz = Math.sin(a), px = -cz, pz = cx;
    const w = 0.09, h = 0.62 + i * 0.08;
    const bx = cx * 0.04, bz = cz * 0.04;
    const tipX = cx * lean + bx, tipZ = cz * lean + bz;
    pts.push(bx - px * w, 0, bz - pz * w, bx + px * w, 0, bz + pz * w, tipX, h, tipZ);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  g.computeVertexNormals();
  return g;
}

// One palm frond, built as a folded leaf strip with a raised centre ridge.
export function frondGeometry(len = 3.2, width = 0.42) {
  const seg = 5, pos = [], idx = [];
  const prof = [0, 0.72, 1, 0.82, 0.48, 0.05];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, z = t * len, y = -0.145 * t * t * len + 0.24 * t - 0.04;
    const w = width * prof[i];
    pos.push(-w, y - 0.035 * w, z, 0, y + 0.12 * w, z, w, y - 0.035 * w, z);
  }
  for (let i = 0; i < seg; i++) {
    const a = i * 3, b = (i + 1) * 3;
    idx.push(a, b, a + 1, b, b + 1, a + 1, a + 1, b + 1, a + 2, b + 1, b + 2, a + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export { addBannerPole };
