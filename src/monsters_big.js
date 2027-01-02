import * as THREE from 'three'
import { ico, dode, box, cyl, cone, sph, mergeGroup, createMatSet, addGlowSprite } from './rig.js'

/* =============================== BRUTE =========================== */
export function buildBrute (tex) {
  const { mats, flash } = createMatSet({
    body: { color: 0x4d2c28, emissive: 0x260604, intensity: 0.7 },
    armor: { color: 0x4a3d3a, emissive: 0x140606, intensity: 0.5 },
    dark: { color: 0x1c1215, emissive: 0x090203, intensity: 0.5 },
    bone: { color: 0xd6b78c, emissive: 0x1f0e07, intensity: 0.35 },
    eye: { color: 0xffb23a, basic: true },
    core: { color: 0xff5a1a, basic: true }
  })
  const model = new THREE.Group()

  model.add(mergeGroup([
    [dode(0.95), mats.body, [0, 2.34, 0], [0.05, 0, 0], [1.14, 1.02, 0.88]],
    [ico(0.72), mats.body, [0, 1.95, 0.26], [0, 0, 0], [1.0, 0.84, 0.86]],
    [cyl(0.35, 0.46, 0.36, 8), mats.body, [0, 3.22, 0.12]],
    [ico(0.37), mats.body, [0, 3.52, 0.28], [0, 0, 0], [1.05, 0.92, 1.05]],
    [ico(0.52), mats.body, [1.02, 2.86, 0], [0, 0, 0], [1.05, 0.96, 1.0]],
    [ico(0.52), mats.body, [-1.02, 2.86, 0], [0, 0, 0], [1.05, 0.96, 1.0]]
  ]))
  model.add(mergeGroup([
    // armour plates
    [dode(0.66), mats.armor, [0, 2.62, 0.48], [0, 0, 0], [1.25, 0.74, 0.55]],
    [ico(0.58), mats.armor, [0, 2.88, -0.38], [0, 0, 0], [1.25, 0.82, 0.72]],
    [ico(0.44), mats.armor, [1.18, 3.1, -0.02], [0, 0, 0], [1.15, 0.62, 1.12]],
    [ico(0.44), mats.armor, [-1.18, 3.1, -0.02], [0, 0, 0], [1.15, 0.62, 1.12]],
    [ico(0.58), mats.armor, [0, 1.4, 0], [0, 0, 0], [1.18, 0.55, 0.9]],
    [box(0.76, 0.15, 0.34), mats.armor, [0, 3.64, 0.52], [0.15, 0, 0]],
    [box(0.5, 0.82, 0.32), mats.armor, [0, 2.28, 0.74], [0.08, 0, 0], [1, 1, 0.7]],
    // jaw, shoulders underside
    [box(0.48, 0.22, 0.4), mats.dark, [0, 3.27, 0.47], [0.14, 0, 0]],
    [box(0.3, 0.26, 0.15), mats.dark, [0, 1.06, 0.35], [0.1, 0, 0]],
    [ico(0.58), mats.dark, [1.08, 2.62, 0.02], [0, 0, 0], [0.95, 0.7, 0.95]],
    [ico(0.58), mats.dark, [-1.08, 2.62, 0.02], [0, 0, 0], [0.95, 0.7, 0.95]]
  ]))
  model.add(mergeGroup([
    // horns & spikes
    [cone(0.18, 1.05, 7), mats.bone, [0.43, 3.78, 0.18], [0.24, 0, -0.82]],
    [cone(0.18, 1.05, 7), mats.bone, [-0.43, 3.78, 0.18], [0.24, 0, 0.82]],
    [cone(0.12, 0.6, 6), mats.bone, [0.52, 3.57, 0.0], [0.4, 0, -1.14]],
    [cone(0.12, 0.6, 6), mats.bone, [-0.52, 3.57, 0.0], [0.4, 0, 1.14]],
    [cone(0.09, 0.4, 6), mats.bone, [0, 3.86, 0.32], [-0.1, 0, 0]],
    // shoulder spikes
    [cone(0.15, 0.7, 6), mats.bone, [1.38, 3.52, 0], [0, 0, -0.52]],
    [cone(0.15, 0.7, 6), mats.bone, [-1.38, 3.52, 0], [0, 0, 0.52]],
    [cone(0.11, 0.5, 6), mats.bone, [1.08, 3.58, -0.1], [-0.15, 0, -0.18]],
    [cone(0.11, 0.5, 6), mats.bone, [-1.08, 3.58, -0.1], [-0.15, 0, 0.18]],
    // spine ridge
    [cone(0.15, 0.62, 6), mats.bone, [0, 3.2, -0.72], [-0.85, 0, 0]],
    [cone(0.16, 0.68, 6), mats.bone, [0, 2.85, -0.92], [-0.95, 0, 0]],
    [cone(0.14, 0.58, 6), mats.bone, [0, 2.45, -0.92], [-1.05, 0, 0]],
    [cone(0.11, 0.46, 6), mats.bone, [0, 2.08, -0.8], [-1.12, 0, 0]],
    // tusks
    [cone(0.075, 0.38, 6), mats.bone, [0.23, 3.42, 0.63], [0.15, 0, 0.12]],
    [cone(0.075, 0.38, 6), mats.bone, [-0.23, 3.42, 0.63], [0.15, 0, -0.12]],
    [cone(0.055, 0.22, 5), mats.bone, [0.11, 3.41, 0.66], [0.08, 0, 0]],
    [cone(0.055, 0.22, 5), mats.bone, [-0.11, 3.41, 0.66], [0.08, 0, 0]]
  ]))
  model.add(mergeGroup([
    [sph(0.085), mats.eye, [0.17, 3.57, 0.62], [0, 0, 0], [1.15, 0.72, 0.6]],
    [sph(0.085), mats.eye, [-0.17, 3.57, 0.62], [0, 0, 0], [1.15, 0.72, 0.6]],
    [ico(0.26, 1), mats.core, [0, 2.62, 0.82], [0, 0, 0], [1.05, 1.15, 0.6]],
    [octaLike(0.1), mats.core, [0, 3.72, 0.7]]
  ]))

  const arm = (side) => {
    return mergeGroup([
      [cyl(0.31, 0.39, 0.94, 8), mats.body, [0, -0.46, 0]],
      [ico(0.35), mats.body, [0, -0.94, 0.02]],
      [cyl(0.29, 0.4, 0.92, 8), mats.body, [side * 0.05, -1.29, 0.13], [-0.24, 0, 0]],
      [cyl(0.39, 0.45, 0.44, 8), mats.armor, [side * 0.05, -1.28, 0.13], [-0.24, 0, 0]],
      [ico(0.47), mats.body, [side * 0.06, -1.66, 0.28], [0, 0, 0], [1.05, 1.0, 1.06]],
      [ico(0.3), mats.armor, [side * 0.1, -1.5, 0.1], [0, 0, 0], [1.25, 0.75, 1.1]],
      [cone(0.09, 0.36, 6), mats.bone, [side * 0.06 - 0.22, -1.72, 0.7], [-1.5, 0, 0]],
      [cone(0.09, 0.38, 6), mats.bone, [side * 0.06, -1.74, 0.73], [-1.5, 0, 0]],
      [cone(0.09, 0.36, 6), mats.bone, [side * 0.06 + 0.22, -1.72, 0.7], [-1.5, 0, 0]]
    ])
  }
  const armR = arm(1); armR.position.set(1.1, 2.78, 0.02)
  const armL = arm(-1); armL.position.set(-1.1, 2.78, 0.02)
  model.add(armR, armL)

  const leg = (side) => {
    return mergeGroup([
      [cyl(0.35, 0.31, 0.64, 8), mats.body, [0, -0.31, 0]],
      [ico(0.31), mats.armor, [0, -0.61, 0.14], [0, 0, 0], [1, 0.85, 0.9]],
      [cyl(0.28, 0.37, 0.64, 8), mats.body, [0, -0.94, 0], [0.07, 0, 0]],
      [box(0.54, 0.27, 0.8), mats.dark, [0, -1.19, 0.16]],
      [cone(0.1, 0.34, 6), mats.bone, [0.16, -1.2, 0.62], [1.4, 0, 0]],
      [cone(0.1, 0.34, 6), mats.bone, [-0.16, -1.2, 0.62], [1.4, 0, 0]]
    ])
  }
  const legR = leg(1); legR.position.set(0.52, 1.33, 0)
  const legL = leg(-1); legL.position.set(-0.52, 1.33, 0)
  model.add(legR, legL)

  const glow = addGlowSprite(model, tex.glow, 0xff6a22, [0, 3.57, 0.72], 1.15, 0.5)
  const coreGlow = addGlowSprite(model, tex.glow, 0xff4a16, [0, 2.62, 1.04], 1.9, 0.6)
  const charge = addGlowSprite(armR, tex.glow, 0xff5a18, [0.06, -1.95, 0.72], 1.3, 0.85)
  charge.visible = false

  return {
    model, armR, armL, legR, legL, glow, coreGlow, charge, mats, flash,
    armsBase: -0.14, armSpread: 0.26, legSwing: 0.42, bob: 0.035
  }
}

function octaLike (r) {
  return new THREE.OctahedronGeometry(r, 0)
}

/* =============================== BOSS ============================ */
function wingGeometry (side) {
  const pts = [
    [0, 0, 0],
    [side * 1.5, 1.25, -0.25],
    [side * 3.2, 2.15, -0.5],
    [side * 2.95, 0.95, -0.68],
    [side * 4.15, 0.5, -0.5],
    [side * 2.85, -0.15, -0.76],
    [side * 3.55, -0.95, -0.55],
    [side * 2.2, -0.62, -0.76],
    [side * 2.6, -1.65, -0.5],
    [side * 1.42, -0.95, -0.7],
    [side * 1.0, -0.28, -0.45],
    [0, -0.5, 0]
  ]
  const tris = []
  for (let i = 1; i < pts.length - 1; i++) tris.push(0, i, i + 1)
  const pos = new Float32Array(tris.length * 3)
  for (let i = 0; i < tris.length; i++) {
    const p = pts[tris[i]]
    pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2))
  g.computeVertexNormals()
  return g
}

export function buildBoss (tex) {
  const { mats, flash } = createMatSet({
    body: { color: 0x4a2028, emissive: 0x32070a, intensity: 0.8 },
    armor: { color: 0x3a2629, emissive: 0x160506, intensity: 0.6 },
    trim: { color: 0xa06a2e, emissive: 0x5a2a0a, intensity: 0.8 },
    dark: { color: 0x170c11, emissive: 0x080204, intensity: 0.6 },
    bone: { color: 0xe6ca9e, emissive: 0x241208, intensity: 0.35 },
    wing: { color: 0x56171e, emissive: 0x4a0808, intensity: 0.8, extra: { side: THREE.DoubleSide } },
    eye: { color: 0xffc84a, basic: true },
    core: { color: 0xff4a16, basic: true }
  })
  const model = new THREE.Group()

  model.add(mergeGroup([
    [dode(1.12), mats.body, [0, 3.32, 0], [0.04, 0, 0], [1.08, 1.14, 0.86]],
    [ico(0.85), mats.body, [0, 2.8, 0.3], [0, 0, 0], [1.0, 0.9, 0.88]],
    [cyl(0.4, 0.52, 0.42, 8), mats.body, [0, 4.46, 0.12]],
    [dode(0.5), mats.body, [0, 4.92, 0.3], [0, 0, 0], [1.06, 0.94, 1.08]],
    [ico(0.68), mats.body, [1.28, 3.95, 0], [0, 0, 0], [1.0, 0.92, 0.96]],
    [ico(0.68), mats.body, [-1.28, 3.95, 0], [0, 0, 0], [1.0, 0.92, 0.96]]
  ]))
  model.add(mergeGroup([
    // cuirass, pauldrons & waist
    [dode(0.8), mats.armor, [0, 3.66, 0.56], [0, 0, 0], [1.26, 0.8, 0.56]],
    [ico(0.78), mats.armor, [0, 3.95, -0.48], [0, 0, 0], [1.3, 0.9, 0.82]],
    [ico(0.62), mats.armor, [1.46, 4.16, -0.04], [0, 0, 0], [1.18, 0.66, 1.1]],
    [ico(0.62), mats.armor, [-1.46, 4.16, -0.04], [0, 0, 0], [1.18, 0.66, 1.1]],
    [ico(0.72), mats.armor, [0, 1.94, 0], [0, 0, 0], [1.18, 0.58, 0.9]],
    [box(0.86, 0.17, 0.36), mats.armor, [0, 5.06, 0.58], [0.15, 0, 0]],
    [box(0.62, 0.22, 0.46), mats.dark, [0, 4.62, 0.5], [0.14, 0, 0]],
    [box(0.34, 0.34, 0.16), mats.dark, [0, 1.5, 0.42], [0.1, 0, 0]],
    [box(0.4, 0.8, 0.2), mats.armor, [0.62, 1.6, 0.32], [0.08, 0, 0.2]],
    [box(0.4, 0.8, 0.2), mats.armor, [-0.62, 1.6, 0.32], [0.08, 0, -0.2]],
    [box(0.86, 0.08, 0.34), mats.dark, [0, 2.2, 0.72]],
    [box(0.66, 0.08, 0.3), mats.dark, [0, 2.62, 0.82]],
    [box(0.5, 0.08, 0.26), mats.dark, [0, 3.02, 0.9]]
  ]))
  // golden trim bands across chest and collar
  model.add(mergeGroup([
    [torusGeo(0.74, 0.065), mats.trim, [0, 4.38, 0.14], [Math.PI / 2 - 0.14, 0, 0], [1.05, 1.0, 0.82]],
    [box(1.0, 0.1, 0.18), mats.trim, [0, 3.98, 0.86]],
    [box(0.7, 0.09, 0.16), mats.trim, [0, 3.44, 0.88]],
    [box(0.36, 0.16, 0.22), mats.trim, [0, 2.05, 0.66]],
    [box(1.12, 0.13, 1.42), mats.trim, [1.46, 4.42, -0.04], [0, 0, -0.16]],
    [box(1.12, 0.13, 1.42), mats.trim, [-1.46, 4.42, -0.04], [0, 0, 0.16]],
    // crown
    [cone(0.12, 0.72, 6), mats.trim, [0, 5.48, 0.36], [-0.08, 0, 0]],
    [cone(0.11, 0.64, 6), mats.trim, [0.28, 5.42, 0.3], [-0.08, 0, -0.32]],
    [cone(0.11, 0.64, 6), mats.trim, [-0.28, 5.42, 0.3], [-0.08, 0, 0.32]],
    [cone(0.1, 0.56, 6), mats.trim, [0.5, 5.3, 0.2], [-0.08, 0, -0.62]],
    [cone(0.1, 0.56, 6), mats.trim, [-0.5, 5.3, 0.2], [-0.08, 0, 0.62]],
    // crown band
    [torusGeo(0.47, 0.055), mats.trim, [0, 5.22, 0.3], [Math.PI / 2 - 0.15, 0, 0]]
  ]))
  model.add(mergeGroup([
    // great horns
    [cone(0.23, 1.5, 7), mats.bone, [0.55, 5.25, 0.12], [0.22, 0, -0.72]],
    [cone(0.23, 1.5, 7), mats.bone, [-0.55, 5.25, 0.12], [0.22, 0, 0.72]],
    [cone(0.14, 0.98, 6), mats.bone, [0.63, 5.02, -0.06], [0.38, 0, -1.06]],
    [cone(0.14, 0.98, 6), mats.bone, [-0.63, 5.02, -0.06], [0.38, 0, 1.06]],
    [cone(0.09, 0.5, 6), mats.bone, [0.4, 5.0, 0.34], [0.2, 0, -1.35]],
    [cone(0.09, 0.5, 6), mats.bone, [-0.4, 5.0, 0.34], [0.2, 0, 1.35]],
    // pauldron spikes
    [cone(0.19, 0.95, 6), mats.bone, [1.76, 4.7, -0.04], [0, 0, -0.52]],
    [cone(0.19, 0.95, 6), mats.bone, [-1.76, 4.7, -0.04], [0, 0, 0.52]],
    [cone(0.14, 0.72, 6), mats.bone, [1.38, 4.82, -0.1], [-0.12, 0, -0.16]],
    [cone(0.14, 0.72, 6), mats.bone, [-1.38, 4.82, -0.1], [-0.12, 0, 0.16]],
    [cone(0.13, 0.64, 6), mats.bone, [1.94, 4.38, 0.22], [0.2, 0, -1.12]],
    [cone(0.13, 0.64, 6), mats.bone, [-1.94, 4.38, 0.22], [0.2, 0, 1.12]],
    // spine ridge
    [cone(0.18, 0.78, 6), mats.bone, [0, 4.32, -0.98], [-0.85, 0, 0]],
    [cone(0.19, 0.84, 6), mats.bone, [0, 3.9, -1.16], [-0.95, 0, 0]],
    [cone(0.17, 0.74, 6), mats.bone, [0, 3.42, -1.12], [-1.04, 0, 0]],
    [cone(0.14, 0.62, 6), mats.bone, [0, 2.95, -0.98], [-1.1, 0, 0]],
    [cone(0.11, 0.5, 6), mats.bone, [0, 2.5, -0.82], [-1.16, 0, 0]],
    // teeth & tusks
    [cone(0.085, 0.44, 6), mats.bone, [0.3, 4.78, 0.72], [0.12, 0, 0.12]],
    [cone(0.085, 0.44, 6), mats.bone, [-0.3, 4.78, 0.72], [0.12, 0, -0.12]],
    [cone(0.06, 0.26, 5), mats.bone, [0.15, 4.77, 0.72], [0.06, 0, 0]],
    [cone(0.06, 0.26, 5), mats.bone, [-0.15, 4.77, 0.72], [0.06, 0, 0]],
    [cone(0.05, 0.2, 5), mats.bone, [0.38, 4.95, 0.68], [Math.PI, 0, 0]],
    [cone(0.05, 0.2, 5), mats.bone, [-0.38, 4.95, 0.68], [Math.PI, 0, 0]]
  ]))
  model.add(mergeGroup([
    [sph(0.1), mats.eye, [0.22, 4.98, 0.74], [0, 0, 0], [1.15, 0.7, 0.6]],
    [sph(0.1), mats.eye, [-0.22, 4.98, 0.74], [0, 0, 0], [1.15, 0.7, 0.6]],
    [sph(0.06), mats.eye, [0.36, 5.08, 0.66]],
    [sph(0.06), mats.eye, [-0.36, 5.08, 0.66]],
    [sph(0.07), mats.core, [0.5, 4.72, 0.7]],
    [sph(0.07), mats.core, [-0.5, 4.72, 0.7]],
    [ico(0.33, 1), mats.core, [0, 3.64, 0.92], [0, 0, 0], [1.08, 1.2, 0.62]],
    [octaLike(0.14), mats.core, [0, 5.38, 0.68]]
  ]))

  const arm = (side) => {
    return mergeGroup([
      [cyl(0.4, 0.5, 1.2, 8), mats.body, [0, -0.6, 0]],
      [ico(0.45), mats.body, [0, -1.2, 0.02]],
      [cyl(0.37, 0.52, 1.16, 8), mats.body, [side * 0.06, -1.68, 0.16], [-0.23, 0, 0]],
      [cyl(0.49, 0.57, 0.56, 8), mats.armor, [side * 0.06, -1.66, 0.16], [-0.23, 0, 0]],
      [torusGeo(0.52, 0.06), mats.trim, [side * 0.06, -1.42, 0.08], [0.1, 0, 0]],
      [torusGeo(0.54, 0.06), mats.trim, [side * 0.06, -1.9, 0.24], [-0.23, 0, 0]],
      [ico(0.6), mats.body, [side * 0.08, -2.22, 0.36], [0, 0, 0], [1.05, 1.0, 1.1]],
      [ico(0.4), mats.armor, [side * 0.1, -2.05, 0.15], [0, 0, 0], [1.3, 0.72, 1.1]],
      [cone(0.11, 0.52, 6), mats.bone, [side * 0.08 - 0.28, -2.34, 0.9], [-1.5, 0, 0]],
      [cone(0.11, 0.56, 6), mats.bone, [side * 0.08, -2.36, 0.94], [-1.5, 0, 0]],
      [cone(0.11, 0.52, 6), mats.bone, [side * 0.08 + 0.28, -2.34, 0.9], [-1.5, 0, 0]],
      [cone(0.13, 0.6, 6), mats.bone, [side * 0.5, -1.1, 0], [0, 0, -side * 1.0]]
    ])
  }
  const armR = arm(1); armR.position.set(1.42, 3.96, 0.02)
  const armL = arm(-1); armL.position.set(-1.42, 3.96, 0.02)
  model.add(armR, armL)

  const leg = (side) => {
    return mergeGroup([
      [cyl(0.45, 0.39, 0.86, 8), mats.body, [0, -0.42, 0]],
      [ico(0.4), mats.armor, [0, -0.85, 0.2], [0, 0, 0], [1, 0.95, 0.85]],
      [box(0.44, 0.38, 0.2), mats.trim, [0, -0.85, 0.46], [0.15, 0, 0]],
      [cyl(0.35, 0.47, 0.92, 8), mats.body, [0, -1.27, 0], [0.08, 0, 0]],
      [box(0.64, 0.34, 1.02), mats.dark, [0, -1.68, 0.2]],
      [box(0.66, 0.13, 0.34), mats.trim, [0, -1.62, 0.62]],
      [cone(0.13, 0.44, 6), mats.bone, [0.2, -1.68, 0.78], [1.4, 0, 0]],
      [cone(0.13, 0.44, 6), mats.bone, [-0.2, -1.68, 0.78], [1.4, 0, 0]]
    ])
  }
  const legR = leg(1); legR.position.set(0.64, 1.85, 0)
  const legL = leg(-1); legL.position.set(-0.64, 1.85, 0)
  model.add(legR, legL)

  // wings
  const wingL = mergeGroup([[wingGeometry(-1), mats.wing]])
  wingL.position.set(-1.0, 4.55, -0.6)
  const wingR = mergeGroup([[wingGeometry(1), mats.wing]])
  wingR.position.set(1.0, 4.55, -0.6)
  wingL.rotation.y = 0.34
  wingR.rotation.y = -0.34
  model.add(wingL, wingR)

  const glow = addGlowSprite(model, tex.glow, 0xff7a2a, [0, 4.98, 0.86], 1.9, 0.55)
  const coreGlow = addGlowSprite(model, tex.glow, 0xff3e12, [0, 3.64, 1.14], 2.9, 0.62)
  const charge = addGlowSprite(armR, tex.glow, 0xff5a18, [0.08, -2.55, 0.95], 2.1, 0.95)
  charge.visible = false

  return {
    model, armR, armL, legR, legL, wingL, wingR, glow, coreGlow, charge, mats, flash,
    armsBase: -0.12, armSpread: 0.22, legSwing: 0.34, bob: 0.05
  }
}

function torusGeo (r, t) {
  return new THREE.TorusGeometry(r, t, 6, 14)
}
