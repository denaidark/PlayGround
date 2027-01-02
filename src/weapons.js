import * as THREE from 'three'
import { ico, box, cyl, torus, mergeGroup } from './rig.js'

const phong = (color, specular = 0xbfc8d8, shininess = 70, emissive = 0x000000) =>
  new THREE.MeshPhongMaterial({ color, specular, shininess, emissive, emissiveIntensity: 0.5 })
const matte = (color, emissive = 0x000000, ei = 0.4) =>
  new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: ei })
const glowMat = (color) => new THREE.MeshBasicMaterial({ color })

function spriteGlow (tex, color, opacity = 1) {
  const m = new THREE.SpriteMaterial({ map: tex.glow, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false })
  const s = new THREE.Sprite(m)
  s.visible = false
  return s
}

function buildShotgun (tex) {
  const steel = phong(0x4d5360, 0xd8e0f0, 90)
  const darkSteel = phong(0x22252e, 0x8c96aa, 55)
  const brightSteel = phong(0x8e96a6, 0xffffff, 110)
  const wood = matte(0x6b3b22, 0x1d0b04, 0.55)
  const woodDark = matte(0x3c2015, 0x0d0502, 0.4)
  const glove = matte(0x2a2828, 0x0c0806, 0.4)
  const armor = phong(0x3c3228, 0x9a8a70, 40, 0x2a1205)
  const orange = matte(0xe8751c, 0x7a2c06, 0.8)
  const brass = phong(0xc89a3a, 0xffe8a0, 80)
  const red = matte(0x9a2018, 0x3a0806, 0.6)

  const group = new THREE.Group()
  // receiver & furniture
  group.add(mergeGroup([
    [box(0.17, 0.2, 0.52), steel, [0, 0, 0.02]],
    [box(0.12, 0.055, 0.48), darkSteel, [0, 0.125, 0.0]],
    [box(0.15, 0.06, 0.2), steel, [0, -0.1, 0.0]],
    [box(0.01, 0.09, 0.3), brightSteel, [0.091, 0.0, 0.04]],
    [box(0.01, 0.09, 0.3), brightSteel, [-0.091, 0.0, 0.04]],
    // barrel
    [cyl(0.053, 0.053, 1.02, 12), brightSteel, [0, 0.058, -0.68], [Math.PI / 2, 0, 0]],
    [cyl(0.064, 0.064, 0.07, 12), darkSteel, [0, 0.058, -1.17], [Math.PI / 2, 0, 0]],
    [cyl(0.07, 0.06, 0.08, 12), darkSteel, [0, 0.058, -1.22], [Math.PI / 2, 0, 0]],
    // heat shroud
    [box(0.135, 0.125, 0.36), darkSteel, [0, 0.058, -0.36]],
    [box(0.15, 0.03, 0.03), brightSteel, [0, 0.058, -0.21]],
    [box(0.15, 0.03, 0.03), brightSteel, [0, 0.058, -0.43]],
    // magazine tube
    [cyl(0.043, 0.043, 0.9, 10), steel, [0, -0.038, -0.58], [Math.PI / 2, 0, 0]],
    [cyl(0.052, 0.052, 0.05, 10), darkSteel, [0, -0.038, -1.04], [Math.PI / 2, 0, 0]],
    // clamp
    [box(0.155, 0.16, 0.055), darkSteel, [0, 0.012, -1.02]],
    // sights
    [box(0.032, 0.07, 0.05), brass, [0, 0.145, -1.08]],
    [box(0.055, 0.035, 0.06), brass, [0, 0.145, 0.08]],
    [box(0.075, 0.04, 0.04), darkSteel, [0, 0.145, 0.13]],
    // stock
    [box(0.15, 0.18, 0.46), wood, [0, -0.055, 0.5], [-0.11, 0, 0]],
    [box(0.16, 0.055, 0.3), woodDark, [0, 0.05, 0.52], [-0.1, 0, 0]],
    [box(0.17, 0.23, 0.065), darkSteel, [0, -0.105, 0.74], [-0.1, 0, 0]],
    // grip
    [box(0.095, 0.23, 0.12), woodDark, [0, -0.16, 0.19], [-0.32, 0, 0]],
    [box(0.05, 0.02, 0.16), darkSteel, [0, -0.115, 0.13]],
    // shell rack on the left side
    [box(0.04, 0.14, 0.25), woodDark, [-0.112, -0.015, 0.02]],
    [cyl(0.03, 0.03, 0.13, 8), red, [-0.14, -0.015, -0.06], [Math.PI / 2, 0, 0]],
    [cyl(0.03, 0.03, 0.13, 8), red, [-0.14, -0.015, 0.03], [Math.PI / 2, 0, 0]],
    [cyl(0.03, 0.03, 0.13, 8), red, [-0.14, -0.015, 0.12], [Math.PI / 2, 0, 0]],
    [cyl(0.033, 0.033, 0.035, 8), brass, [-0.14, -0.015, 0.0], [Math.PI / 2, 0, 0]],
    [cyl(0.033, 0.033, 0.035, 8), brass, [-0.14, -0.015, 0.09], [Math.PI / 2, 0, 0]],
    [cyl(0.033, 0.033, 0.035, 8), brass, [-0.14, -0.015, 0.18], [Math.PI / 2, 0, 0]]
  ]))

  // pumping forend + supporting hand
  const pump = new THREE.Group()
  pump.add(mergeGroup([
    [box(0.16, 0.13, 0.3), wood, [0, -0.04, -0.47]],
    [box(0.17, 0.145, 0.03), woodDark, [0, -0.04, -0.37]],
    [box(0.17, 0.145, 0.03), woodDark, [0, -0.04, -0.46]],
    [box(0.17, 0.145, 0.03), woodDark, [0, -0.04, -0.55]],
    [box(0.13, 0.03, 0.34), steel, [0, 0.035, -0.26]],
    [box(0.035, 0.06, 0.2), brightSteel, [0.085, -0.02, -0.2]],
    // left glove
    [ico(0.082, 1), glove, [-0.025, -0.125, -0.46], [0, 0, 0], [1.05, 0.85, 1.35]],
    [box(0.05, 0.06, 0.13), glove, [0.04, -0.075, -0.4], [0.2, -0.35, 0]],
    // forearm
    [box(0.115, 0.13, 0.52), glove, [-0.07, -0.26, -0.17], [0.3, -0.22, 0.16]],
    [box(0.13, 0.14, 0.2), armor, [-0.12, -0.33, -0.03], [0.3, -0.22, 0.16]],
    [box(0.075, 0.025, 0.16), orange, [-0.112, -0.26, -0.04], [0.3, -0.22, 0.16]]
  ]))
  group.add(pump)

  // right hand on the grip
  group.add(mergeGroup([
    [ico(0.083, 1), glove, [0.03, -0.15, 0.22], [0.2, 0, 0], [1.05, 0.85, 1.25]],
    [box(0.05, 0.06, 0.14), glove, [-0.025, -0.09, 0.22], [0.25, 0.4, 0]],
    [box(0.12, 0.135, 0.52), glove, [0.1, -0.32, 0.53], [-0.28, 0.24, -0.12]],
    [box(0.14, 0.145, 0.22), armor, [0.15, -0.26, 0.68], [-0.28, 0.24, -0.12]],
    [box(0.08, 0.028, 0.16), orange, [0.148, -0.19, 0.68], [-0.28, 0.24, -0.12]]
  ]))

  const flashA = spriteGlow(tex, 0xffc06a, 1)
  flashA.position.set(0, 0.058, -1.34)
  flashA.scale.set(0.85, 0.85, 1)
  group.add(flashA)
  const flashB = spriteGlow(tex, 0xff7a2a, 0.9)
  flashB.position.set(0, 0.058, -1.32)
  flashB.scale.set(1.35, 0.42, 1)
  group.add(flashB)
  const flashC = spriteGlow(tex, 0xffe0a0, 0.95)
  flashC.position.set(0, 0.058, -1.31)
  flashC.scale.set(0.38, 1.25, 1)
  group.add(flashC)
  // scorched muzzle glow kept faintly visible
  const ember = spriteGlow(tex, 0xff5a18, 0.25)
  ember.visible = true
  ember.position.set(0, 0.058, -1.26)
  ember.scale.set(0.35, 0.35, 1)
  group.add(ember)

  return {
    group, pump,
    pumpBaseZ: pump.position.z,
    basePos: new THREE.Vector3(0.335, -0.285, -0.66),
    baseRot: new THREE.Euler(0.015, 0.07, -0.035),
    flash: [flashA, flashB, flashC, ember],
    flashCount: 3,
    flashColor: 0xffa04a,
    adds: [],
    kick: 1.0,
    kickRot: 0.17
  }
}

function buildPlasma (tex) {
  const graphite = phong(0x2c303b, 0xb8c4dc, 65)
  const dark = phong(0x171a22, 0x7886a0, 45)
  const steel = phong(0x677083, 0xe8f0ff, 95)
  const accent = phong(0xb85a1b, 0xffbe7a, 45, 0x401804)
  const glove = matte(0x272627, 0x0c0806, 0.4)
  const armor = phong(0x3d3329, 0x9a8a70, 40, 0x2a1205)
  const orange = matte(0xe8751c, 0x7a2c06, 0.8)
  const cyan = glowMat(0x4de6ff)
  const cyanHot = glowMat(0xb6f7ff)

  const group = new THREE.Group()
  group.add(mergeGroup([
    // receiver
    [box(0.22, 0.22, 0.64), graphite, [0, 0.0, 0.02]],
    [box(0.18, 0.07, 0.6), dark, [0, 0.14, 0.0]],
    [box(0.1, 0.055, 0.52), accent, [0, 0.19, 0.02]],
    [box(0.028, 0.15, 0.32), accent, [0.122, 0.0, 0.03]],
    [box(0.028, 0.15, 0.32), accent, [-0.122, 0.0, 0.03]],
    [box(0.06, 0.08, 0.28), dark, [0.135, 0.02, 0.05]],
    [box(0.04, 0.12, 0.36), steel, [-0.13, 0.04, 0.02]],
    // cooling fins
    [box(0.25, 0.035, 0.035), steel, [0, 0.075, -0.24]],
    [box(0.25, 0.035, 0.035), steel, [0, 0.075, -0.3]],
    [box(0.25, 0.035, 0.035), steel, [0, 0.075, -0.36]],
    // barrel
    [cyl(0.062, 0.07, 0.68, 12), dark, [0, 0.03, -0.61], [Math.PI / 2, 0, 0]],
    [box(0.15, 0.055, 0.56), graphite, [0, 0.085, -0.64]],
    [cyl(0.09, 0.075, 0.13, 12), steel, [0, 0.03, -0.99], [Math.PI / 2, 0, 0]],
    [cyl(0.062, 0.062, 0.03, 12), cyanHot, [0, 0.03, -1.058], [Math.PI / 2, 0, 0]],
    [box(0.045, 0.06, 0.07), steel, [0, 0.165, -0.97]],
    // coils
    [torus(0.108, 0.03, 8, 18), cyan, [0, 0.03, -0.48]],
    [torus(0.108, 0.03, 8, 18), cyan, [0, 0.03, -0.66]],
    [torus(0.108, 0.03, 8, 18), cyan, [0, 0.03, -0.84]],
    [torus(0.122, 0.026, 6, 16), dark, [0, 0.03, -0.39]],
    [torus(0.122, 0.026, 6, 16), dark, [0, 0.03, -0.75]],
    // energy cell under the receiver
    [box(0.16, 0.13, 0.3), dark, [0, -0.155, -0.03]],
    [box(0.17, 0.045, 0.22), cyan, [0, -0.15, -0.03]],
    [box(0.1, 0.08, 0.06), steel, [0, -0.16, 0.14]],
    // optic
    [box(0.11, 0.1, 0.2), dark, [0, 0.245, -0.02]],
    [box(0.08, 0.055, 0.025), cyan, [0, 0.245, 0.088]],
    [box(0.08, 0.055, 0.025), cyanHot, [0, 0.245, -0.128]],
    // stock & grip
    [box(0.17, 0.18, 0.38), graphite, [0, -0.025, 0.5], [-0.04, 0, 0]],
    [box(0.13, 0.055, 0.28), dark, [0, 0.075, 0.5]],
    [box(0.19, 0.23, 0.075), dark, [0, -0.05, 0.7]],
    [box(0.105, 0.22, 0.12), dark, [0, -0.18, 0.22], [-0.3, 0, 0]],
    [box(0.06, 0.03, 0.18), graphite, [0, -0.125, 0.15]],
    // fore grip
    [box(0.095, 0.21, 0.11), dark, [0, -0.215, -0.34], [0.18, 0, 0]]
  ]))

  // supporting hand
  group.add(mergeGroup([
    [ico(0.085, 1), glove, [-0.015, -0.19, -0.35], [0, 0, 0], [1.08, 0.85, 1.35]],
    [box(0.05, 0.06, 0.14), glove, [0.04, -0.13, -0.33], [0.15, -0.3, 0]],
    [box(0.115, 0.13, 0.5), glove, [-0.075, -0.32, -0.08], [0.34, -0.2, 0.15]],
    [box(0.13, 0.14, 0.2), armor, [-0.125, -0.39, 0.05], [0.34, -0.2, 0.15]],
    [box(0.075, 0.025, 0.16), orange, [-0.118, -0.32, 0.04], [0.34, -0.2, 0.15]]
  ]))
  // trigger hand
  group.add(mergeGroup([
    [ico(0.083, 1), glove, [0.025, -0.18, 0.25], [0.2, 0, 0], [1.05, 0.85, 1.25]],
    [box(0.05, 0.06, 0.14), glove, [-0.03, -0.12, 0.25], [0.25, 0.4, 0]],
    [box(0.12, 0.135, 0.52), glove, [0.1, -0.34, 0.55], [-0.28, 0.24, -0.12]],
    [box(0.14, 0.145, 0.22), armor, [0.15, -0.28, 0.7], [-0.28, 0.24, -0.12]],
    [box(0.08, 0.028, 0.16), orange, [0.148, -0.21, 0.7], [-0.28, 0.24, -0.12]]
  ]))

  const flashA = spriteGlow(tex, 0x64e8ff, 1)
  flashA.position.set(0, 0.03, -1.12)
  flashA.scale.set(0.7, 0.7, 1)
  group.add(flashA)
  const flashB = spriteGlow(tex, 0x2a9cff, 0.9)
  flashB.position.set(0, 0.03, -1.1)
  flashB.scale.set(1.0, 0.4, 1)
  group.add(flashB)
  const flashC = spriteGlow(tex, 0xd8fbff, 0.9)
  flashC.position.set(0, 0.03, -1.1)
  flashC.scale.set(0.32, 1.0, 1)
  group.add(flashC)
  const ember = spriteGlow(tex, 0x35c8ff, 0.3)
  ember.visible = true
  ember.position.set(0, 0.03, -1.1)
  ember.scale.set(0.36, 0.36, 1)
  group.add(ember)

  return {
    group,
    basePos: new THREE.Vector3(0.33, -0.29, -0.68),
    baseRot: new THREE.Euler(0.012, 0.055, -0.03),
    flash: [flashA, flashB, flashC, ember],
    flashCount: 3,
    flashColor: 0x5ad8ff,
    extras: [{ mat: cyan, base: 0x4de6ff }, { mat: cyanHot, base: 0xb6f7ff }],
    kick: 0.22,
    kickRot: 0.045
  }
}

export class WeaponSystem {
  constructor (renderer, tex) {
    this.tex = tex
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(57, 16 / 9, 0.01, 12)
    this.scene.add(this.camera)
    this.scene.add(new THREE.HemisphereLight(0xffe2d2, 0x2b1c26, 2.1))
    const key = new THREE.DirectionalLight(0xffd2a8, 2.7)
    key.position.set(-1.2, 1.6, 1.4)
    this.scene.add(key)
    const rim = new THREE.DirectionalLight(0x6f8cff, 1.8)
    rim.position.set(1.8, 0.4, -1.2)
    this.scene.add(rim)
    const fire = new THREE.PointLight(0xff5a1c, 2.2, 4)
    fire.position.set(-0.6, -0.2, -1.4)
    this.scene.add(fire)

    this.root = new THREE.Group()
    this.scene.add(this.root)
    this.guns = [buildShotgun(tex), buildPlasma(tex)]
    this.guns.forEach((g, i) => {
      g.group.position.copy(g.basePos)
      g.group.rotation.copy(g.baseRot)
      g.group.visible = i === 0
      this.root.add(g.group)
    })
    this.current = 0
    this.pending = 0
    this.switching = false
    this.switchT = 0
    this.switchDur = 0.44
    this.switchMid = false
    this.reloading = false
    this.reloadT = 0
    this.reloadDur = 1.8
    this.recoil = 0
    this.recoilVel = 0
    this.flashT = 0
    this.flashSeed = 0
    this.swayX = 0
    this.swayY = 0
    this.bobT = 0
    this.visible = false
    this.muzzleLock = false
    this.pumpT = 1
    this.pumpDur = 0.5
    this.root.visible = false
  }

  setAspect (aspect) {
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  setVisible (v) {
    this.visible = v
    this.root.visible = v
  }

  reset () {
    this.current = 0
    this.pending = 0
    this.switching = false
    this.reloading = false
    this.recoil = 0
    this.recoilVel = 0
    this.flashT = 0
    this.swayX = 0
    this.swayY = 0
    this.pumpT = 1
    this.guns.forEach((g, i) => {
      g.group.visible = i === 0
      if (g.pump) g.pump.position.z = g.pumpBaseZ
      for (let k = 0; k < g.flashCount; k++) g.flash[k].visible = false
    })
  }

  get gun () { return this.guns[this.current] }

  selectWeapon (idx) {
    if (idx === this.current && !this.switching) return false
    if (this.switching) return false
    if (idx === this.pending) return false
    this.switching = true
    this.switchT = 0
    this.switchMid = false
    this.pending = idx
    this.reloading = false
    return true
  }

  startReload (dur) {
    this.reloading = true
    this.reloadT = 0
    this.reloadDur = dur
  }

  cancelReload () { this.reloading = false }

  fireKick (seconds = 0.055) {
    const g = this.gun
    this.recoilVel += 9.5 * g.kick
    this.flashT = seconds
    this.flashSeed = Math.random() * 100
    for (let i = 0; i < g.flashCount; i++) {
      const f = g.flash[i]
      f.visible = true
      const base = i === 0 ? 0.85 : 1.35
      const s = (i === 0 ? 0.85 : 0.5) * (0.75 + Math.random() * 0.6)
      f.material.rotation = i === 0 ? Math.random() * 6.28 : Math.random() * 1.2 - 0.6
      f.scale.set(i === 2 ? 0.38 * (0.8 + Math.random() * 0.5) : (i === 0 ? s : 1.35) * (0.7 + Math.random() * 0.6), i === 2 ? 1.2 * (0.7 + Math.random() * 0.5) : s, 1)
    }
    if (g.pump) this.pumpT = 0
  }

  update (dt, st) {
    if (!this.visible) return
    const g = this.gun
    // switch
    if (this.switching) {
      this.switchT += dt
      const k = this.switchT / this.switchDur
      if (!this.switchMid && k >= 0.5) {
        this.switchMid = true
        this.current = this.pending
        for (let i = 0; i < this.guns.length; i++) this.guns[i].group.visible = i === this.current
      }
      if (k >= 1) {
        this.switching = false
        this.switchMid = false
      }
    }
    // recoil spring
    this.recoilVel += (-this.recoil * 190 - this.recoilVel * 19) * dt
    this.recoil += this.recoilVel * dt
    if (Math.abs(this.recoil) < 0.0002 && Math.abs(this.recoilVel) < 0.002) { this.recoil = 0; this.recoilVel = 0 }

    // reload dip
    if (this.reloading) this.reloadT += dt
    const reloadK = this.reloading ? Math.min(1, this.reloadT / this.reloadDur) : 0
    const rl = this.reloading ? Math.sin(Math.min(1, reloadK * 1.15) * Math.PI) : 0

    // switching dip
    let sw = 0
    if (this.switching) sw = Math.sin(Math.min(1, this.switchT / this.switchDur) * Math.PI)

    // look sway
    const sxT = THREE.MathUtils.clamp(-(st.lookDX || 0) * 5.5, -0.075, 0.075)
    const syT = THREE.MathUtils.clamp(-(st.lookDY || 0) * 4.5, -0.055, 0.055)
    const swf = Math.min(1, dt * 11)
    this.swayX += (sxT - this.swayX) * swf
    this.swayY += (syT - this.swayY) * swf

    // bob
    const mb = THREE.MathUtils.clamp((st.speed || 0) / 7, 0, 1.3) * (st.grounded === false ? 0.2 : 1)
    this.bobT += dt * (st.bobRate || 8.5) * (0.35 + mb * 0.65)
    const bobX = Math.sin(this.bobT) * 0.016 * mb
    const bobY = Math.abs(Math.cos(this.bobT)) * 0.015 * mb
    const idle = Math.sin(st.time * 1.6) * 0.0035
    const idleY = Math.sin(st.time * 2.1) * 0.003

    // pump animation
    if (g.pump) {
      if (this.pumpT < 1) {
        this.pumpT = Math.min(1, this.pumpT + dt / this.pumpDur)
        const p = this.pumpT
        let dz = 0
        if (p < 0.35) dz = Math.sin((p / 0.35) * Math.PI / 2)
        else if (p < 0.7) dz = 1 - Math.sin(((p - 0.35) / 0.35) * Math.PI / 2)
        g.pump.position.z = g.pumpBaseZ + dz * 0.16
        g.pump.position.y = -dz * 0.015
      } else {
        g.pump.position.z = g.pumpBaseZ
        g.pump.position.y = 0
      }
    }

    const rc = this.recoil
    const gx = g.basePos.x + this.swayX * 0.95 + bobX + idle
    const gy = g.basePos.y + this.swayY * 0.8 + bobY + idleY - rl * 0.42 - sw * 0.36 - (st.land || 0) * 0.04
    const gz = g.basePos.z + rc * 0.12 + sw * 0.5
    g.group.position.set(gx, gy, gz)
    g.group.rotation.set(
      g.baseRot.x + rc * g.kickRot - rl * 0.62 + this.swayY * 1.5 + sw * 0.2 + idle * 2,
      g.baseRot.y + this.swayX * 1.25 + rl * 0.34 + sw * 0.35,
      g.baseRot.z + this.swayX * 0.85 - rl * 0.3 + (g.pump ? (1 - this.pumpT) * 0.035 : 0) + sw * 0.15
    )

    // muzzle flash
    if (this.flashT > 0) {
      this.flashT -= dt
      const t = st.time * 90 + this.flashSeed
      for (let i = 0; i < g.flashCount; i++) {
        const f = g.flash[i]
        f.visible = this.flashT > 0
        f.material.opacity = 0.82 + 0.18 * Math.sin(t + i)
      }
      if (this.flashT <= 0) {
        for (let i = 0; i < g.flashCount; i++) g.flash[i].visible = false
      }
    }
    // ember pulse
    const ember = g.flash[g.flashCount]
    if (ember) ember.material.opacity = 0.22 + 0.1 * Math.sin(st.time * 7 + this.current * 2)
  }
}
