import * as THREE from 'three'
import { ico, dode, box, cyl, cone, sph, mergeGroup, createMatSet, addGlowSprite } from './rig.js'

/* ================================ IMP ============================= */
export function buildImp (tex) {
  const { mats, flash } = createMatSet({
    body: { color: 0xa62a1c, emissive: 0x3d0804, intensity: 0.75 },
    dark: { color: 0x3a1418, emissive: 0x120304, intensity: 0.5 },
    bone: { color: 0xd8bd94, emissive: 0x1c0e08, intensity: 0.3 },
    eye: { color: 0xffd35a, basic: true }
  })
  const model = new THREE.Group()

  // torso, head, horns and spines
  model.add(mergeGroup([
    [ico(0.56), mats.body, [0, 1.48, 0.02], [0.1, 0, 0], [1.04, 1.14, 0.8]],
    [ico(0.38), mats.body, [0, 1.04, 0.0], [0, 0, 0], [1.05, 0.82, 0.84]],
    [cyl(0.19, 0.25, 0.32, 7), mats.body, [0, 1.9, 0.14], [0.32, 0, 0]],
    [dode(0.35), mats.body, [0, 2.12, 0.24], [0, 0, 0], [1.02, 0.94, 1.08]],
    [box(0.5, 0.12, 0.22), mats.body, [0, 2.23, 0.48], [0.22, 0, 0]],
    [ico(0.28), mats.body, [0.58, 1.85, 0.02], [0, 0, 0], [1, 0.95, 0.95]],
    [ico(0.28), mats.body, [0.58 - 1.16, 1.85, 0.02], [0, 0, 0], [1, 0.95, 0.95]],
    [ico(0.17), mats.body, [0, 1.02, -0.36], [0, 0, 0], [1, 0.9, 1.25]],
    [ico(0.12), mats.body, [0, 0.88, -0.62], [0, 0, 0], [1, 0.9, 1.35]],
    [cone(0.1, 0.46, 5), mats.body, [0, 0.94, -0.86], [-1.95, 0, 0]]
  ]))
  model.add(mergeGroup([
    // lower jaw + lips
    [box(0.38, 0.15, 0.32), mats.dark, [0, 1.93, 0.44], [0.2, 0, 0]],
    [ico(0.24), mats.dark, [0, 1.36, 0.36], [0, 0, 0], [1.25, 0.8, 0.62]],
    [ico(0.25), mats.dark, [0, 1.12, 0.05], [0, 0, 0], [1.45, 0.62, 1.2]],
    [box(0.22, 0.34, 0.1), mats.dark, [0, 0.86, 0.3], [0.12, 0, 0]],
    // back spines
    [cone(0.1, 0.46, 6), mats.dark, [0, 1.92, -0.34], [-0.95, 0, 0]],
    [cone(0.085, 0.38, 6), mats.dark, [0, 1.66, -0.45], [-1.05, 0, 0]],
    [cone(0.07, 0.32, 6), mats.dark, [0, 1.42, -0.42], [-1.15, 0, 0]]
  ]))
  model.add(mergeGroup([
    // horns
    [cone(0.105, 0.72, 7), mats.bone, [0.3, 2.47, 0.16], [0.32, 0, -0.62]],
    [cone(0.105, 0.72, 7), mats.bone, [-0.3, 2.47, 0.16], [0.32, 0, 0.62]],
    [cone(0.075, 0.4, 6), mats.bone, [0.44, 2.24, 0.24], [0.5, 0, -1.02]],
    [cone(0.075, 0.4, 6), mats.bone, [-0.44, 2.24, 0.24], [0.5, 0, 1.02]],
    // shoulder spikes
    [cone(0.08, 0.4, 6), mats.bone, [0.74, 2.08, 0.02], [0, 0, -0.9]],
    [cone(0.08, 0.4, 6), mats.bone, [-0.74, 2.08, 0.02], [0, 0, 0.9]],
    // upper fangs
    [cone(0.045, 0.17, 5), mats.bone, [0.16, 1.955, 0.59], [Math.PI, 0, 0]],
    [cone(0.05, 0.2, 5), mats.bone, [0.06, 1.95, 0.6], [Math.PI, 0, 0]],
    [cone(0.05, 0.2, 5), mats.bone, [-0.06, 1.95, 0.6], [Math.PI, 0, 0]],
    [cone(0.045, 0.17, 5), mats.bone, [-0.16, 1.955, 0.59], [Math.PI, 0, 0]],
    // lower tusks
    [cone(0.04, 0.16, 5), mats.bone, [0.14, 1.98, 0.52], [0.15, 0, 0]],
    [cone(0.04, 0.16, 5), mats.bone, [-0.14, 1.98, 0.52], [0.15, 0, 0]]
  ]))
  model.add(mergeGroup([
    [sph(0.082), mats.eye, [0.15, 2.145, 0.5], [0, 0, 0], [1.1, 0.72, 0.55]],
    [sph(0.082), mats.eye, [-0.15, 2.145, 0.5], [0, 0, 0], [1.1, 0.72, 0.55]]
  ]))

  const arm = (side) => {
    const g = mergeGroup([
      [ico(0.3), mats.dark, [side * 0.04, 0.08, 0], [0, 0, 0], [1.2, 0.78, 1.02]],
      [cyl(0.17, 0.21, 0.64, 7), mats.body, [side * 0.02, -0.32, 0]],
      [ico(0.18), mats.body, [side * 0.02, -0.64, 0.03]],
      [cyl(0.13, 0.18, 0.66, 7), mats.body, [side * 0.02, -0.89, 0.29], [-0.82, 0, 0]],
      [ico(0.2), mats.body, [side * 0.04, -1.12, 0.54], [0, 0, 0], [1.05, 0.9, 1.18]],
      [cone(0.085, 0.42, 6), mats.bone, [side * 0.12, 0.3, 0], [0, 0, -side * 0.82]],
      [cone(0.055, 0.3, 5), mats.bone, [side * 0.04 - 0.11, -1.25, 0.67], [-1.3, 0, 0]],
      [cone(0.055, 0.32, 5), mats.bone, [side * 0.04, -1.27, 0.69], [-1.3, 0, 0]],
      [cone(0.055, 0.3, 5), mats.bone, [side * 0.04 + 0.11, -1.25, 0.67], [-1.3, 0, 0]]
    ])
    return g
  }
  const armR = arm(1)
  armR.position.set(0.61, 1.85, 0.04)
  const armL = arm(-1)
  armL.position.set(-0.61, 1.85, 0.04)
  model.add(armR, armL)

  const leg = (side) => {
    const g = mergeGroup([
      [cyl(0.2, 0.17, 0.5, 7), mats.body, [side * 0.02, -0.25, 0.02]],
      [ico(0.17), mats.body, [side * 0.02, -0.51, 0.05]],
      [cyl(0.13, 0.17, 0.5, 7), mats.body, [side * 0.02, -0.76, 0], [0.08, 0, 0]],
      [box(0.3, 0.17, 0.48), mats.dark, [side * 0.02, -0.968, 0.14]],
      [cone(0.065, 0.22, 5), mats.bone, [side * 0.02 + 0.08, -0.97, 0.4], [1.35, 0, 0]],
      [cone(0.065, 0.22, 5), mats.bone, [side * 0.02 - 0.08, -0.97, 0.4], [1.35, 0, 0]]
    ])
    return g
  }
  const legR = leg(1)
  legR.position.set(0.27, 1.04, 0)
  const legL = leg(-1)
  legL.position.set(-0.27, 1.04, 0)
  model.add(legR, legL)

  const glow = addGlowSprite(model, tex.glow, 0xff8a32, [0, 2.14, 0.6], 0.95, 0.5)
  const charge = addGlowSprite(armR, tex.glow, 0xff5a1a, [0.04, -1.35, 0.75], 1.25, 0.95)
  charge.visible = false

  return {
    model, armR, armL, legR, legL, glow, charge, mats, flash,
    armsBase: -0.38, armSpread: 0.42, legSwing: 0.72, bob: 0.055
  }
}

/* =============================== HOUND =========================== */
export function buildHound (tex) {
  const { mats, flash } = createMatSet({
    body: { color: 0x3f2022, emissive: 0x3c0a05, intensity: 0.85 },
    dark: { color: 0x1b0e13, emissive: 0x0d0204, intensity: 0.6 },
    bone: { color: 0xc9a67e, emissive: 0x241008, intensity: 0.35 },
    hot: { color: 0xff7a24, basic: true },
    eye: { color: 0xffc23c, basic: true }
  })
  const model = new THREE.Group()
  model.add(mergeGroup([
    [ico(0.52), mats.body, [0, 0.93, -0.05], [0, 0, 0], [0.86, 0.8, 1.66]],
    [ico(0.48), mats.body, [0, 1.0, 0.48], [0, 0, 0], [0.96, 0.92, 1.02]],
    [cyl(0.22, 0.3, 0.56, 7), mats.body, [0, 1.08, 0.82], [1.05, 0, 0]],
    [dode(0.33), mats.body, [0, 1.13, 1.1], [0, 0, 0], [1.06, 0.9, 1.15]],
    [box(0.3, 0.2, 0.44), mats.body, [0, 1.09, 1.42], [0.05, 0, 0]],
    [ico(0.14), mats.body, [0.23, 1.33, 0.98], [0, 0, 0], [0.72, 1.35, 0.9]],
    [ico(0.14), mats.body, [-0.23, 1.33, 0.98], [0, 0, 0], [0.72, 1.35, 0.9]],
    // tail
    [cyl(0.09, 0.15, 0.62, 6), mats.body, [0, 1.04, -1.0], [-1.05, 0, 0]],
    [cyl(0.045, 0.09, 0.42, 6), mats.body, [0, 1.3, -1.38], [-0.65, 0, 0]],
    // shoulder boulders
    [ico(0.28), mats.body, [0.4, 0.98, 0.6], [0, 0, 0], [0.7, 1, 1.05]],
    [ico(0.28), mats.body, [-0.4, 0.98, 0.6], [0, 0, 0], [0.7, 1, 1.05]]
  ]))
  model.add(mergeGroup([
    // lower jaw agape
    [box(0.28, 0.1, 0.42), mats.dark, [0, 0.86, 1.37], [0.22, 0, 0]],
    [box(0.32, 0.24, 0.55), mats.dark, [0, 0.86, 0.56], [0, 0, 0]],
    [box(0.36, 0.24, 0.55), mats.dark, [0, 0.87, -0.66], [0, 0, 0]],
    // molten maw
    [box(0.2, 0.06, 0.34), mats.hot, [0, 0.985, 1.4], [0.05, 0, 0]]
  ]))
  model.add(mergeGroup([
    // spine ridge
    [cone(0.11, 0.5, 5), mats.bone, [0, 1.42, 0.42], [-0.5, 0, 0], [0.8, 1, 0.55]],
    [cone(0.13, 0.58, 5), mats.bone, [0, 1.44, 0.12], [-0.6, 0, 0], [0.8, 1, 0.55]],
    [cone(0.12, 0.52, 5), mats.bone, [0, 1.4, -0.18], [-0.72, 0, 0], [0.8, 1, 0.55]],
    [cone(0.1, 0.44, 5), mats.bone, [0, 1.31, -0.46], [-0.82, 0, 0], [0.8, 1, 0.55]],
    [cone(0.08, 0.38, 5), mats.bone, [0, 1.2, -0.72], [-0.95, 0, 0], [0.8, 1, 0.55]],
    // ear horns
    [cone(0.11, 0.46, 5), mats.bone, [0.24, 1.48, 0.92], [-0.45, 0, -0.38]],
    [cone(0.11, 0.46, 5), mats.bone, [-0.24, 1.48, 0.92], [-0.45, 0, 0.38]],
    // teeth
    [cone(0.05, 0.2, 5), mats.bone, [0.12, 1.0, 1.62], [Math.PI, 0, 0]],
    [cone(0.055, 0.24, 5), mats.bone, [0.18, 1.03, 1.48], [Math.PI, 0, 0]],
    [cone(0.055, 0.24, 5), mats.bone, [-0.18, 1.03, 1.48], [Math.PI, 0, 0]],
    [cone(0.05, 0.2, 5), mats.bone, [-0.12, 1.0, 1.62], [Math.PI, 0, 0]],
    [cone(0.045, 0.18, 5), mats.bone, [0.12, 0.93, 1.58], [0, 0, 0]],
    [cone(0.045, 0.18, 5), mats.bone, [-0.12, 0.93, 1.58], [0, 0, 0]],
    // paw claws are merged into legs, tail ember here
  ]))
  model.add(mergeGroup([
    [sph(0.078), mats.eye, [0.18, 1.2, 1.32], [0, 0, 0], [1.1, 0.72, 0.62]],
    [sph(0.078), mats.eye, [-0.18, 1.2, 1.32], [0, 0, 0], [1.1, 0.72, 0.62]],
    [sph(0.055), mats.hot, [0.24, 1.13, 1.17]],
    [sph(0.055), mats.hot, [-0.24, 1.13, 1.17]],
    [sph(0.075), mats.hot, [0, 1.5, -1.58]]
  ]))

  const leg = (side, x, z) => {
    return mergeGroup([
      [cyl(0.13, 0.17, 0.44, 6), mats.body, [0, -0.22, 0.01], [0.1, 0, 0]],
      [ico(0.13), mats.body, [0, -0.44, 0.04]],
      [cyl(0.075, 0.11, 0.42, 6), mats.body, [0, -0.64, 0.0], [-0.16, 0, 0]],
      [ico(0.15), mats.dark, [0, -0.83, 0.1], [0, 0, 0], [1.0, 0.62, 1.42]],
      [cone(0.05, 0.22, 5), mats.bone, [0.07, -0.86, 0.31], [1.4, 0, 0]],
      [cone(0.05, 0.22, 5), mats.bone, [-0.07, -0.86, 0.31], [1.4, 0, 0]]
    ])
  }
  const legFR = leg(1, 0.36, 0.58); legFR.position.set(0.38, 0.87, 0.58)
  const legFL = leg(-1, 0.36, 0.58); legFL.position.set(-0.38, 0.87, 0.58)
  const legBR = leg(1, 0.38, -0.62); legBR.position.set(0.4, 0.87, -0.62)
  const legBL = leg(-1, 0.38, -0.62); legBL.position.set(-0.4, 0.87, -0.62)
  model.add(legFR, legFL, legBR, legBL)

  const glow = addGlowSprite(model, tex.glow, 0xff7a28, [0, 1.18, 1.42], 1.15, 0.48)
  const mawGlow = addGlowSprite(model, tex.glow, 0xff5a18, [0, 1.0, 1.6], 0.75, 0.7)

  return {
    model, legFR, legFL, legBR, legBL, glow, mawGlow, charge: mawGlow, mats, flash,
    biped: false
  }
}
