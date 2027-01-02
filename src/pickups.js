import * as THREE from 'three'
import { ico, octa, box, cyl, cone, torus, mergeGroup, lmat, bmat, disposeObject } from './rig.js'

const TAU = Math.PI * 2

function crossParts (m, s = 1, zFront = 0.22, thick = 0.075) {
  return [
    [box(0.3 * s, thick * s, 0.035), m, [0, 0, zFront * s]],
    [box(thick * s, 0.3 * s, 0.035), m, [0, 0, zFront * s]],
    [box(0.3 * s, thick * s, 0.035), m, [0, 0, -zFront * s]],
    [box(thick * s, 0.3 * s, 0.035), m, [0, 0, -zFront * s]],
    [box(thick * s, 0.3 * s, 0.03), m, [0, 0.2 * s, 0]],
    [box(0.3 * s, thick * s, 0.03), m, [0, 0.2 * s, 0]]
  ]
}

export const PICKUP_DEFS = {
  health_small: {
    color: 0x57ff96,
    glow: 0x2dff7a,
    label: '+15 ЗДОРОВЬЯ',
    apply (p) {
      if (p.hp >= p.maxHp) return false
      p.hp = Math.min(p.maxHp, p.hp + 15)
      return true
    },
    build (tex) {
      const body = lmat(0xdfe9df, 0x1c3a26, 0.5)
      const cross = bmat(0x46ff8a)
      const dark = lmat(0x233028)
      return mergeGroup([
        [box(0.62, 0.4, 0.46), body],
        [box(0.66, 0.09, 0.5), dark, [0, 0.2, 0]],
        [box(0.26, 0.09, 0.08), dark, [0, 0.28, 0]],
        [box(0.12, 0.06, 0.05), cross, [0, 0.12, 0.235]],
        ...crossParts(cross, 1, 0.24)
      ])
    }
  },
  health_large: {
    color: 0x57ff96,
    glow: 0x2dff7a,
    label: '+35 ЗДОРОВЬЯ',
    apply (p) {
      if (p.hp >= p.maxHp) return false
      p.hp = Math.min(p.maxHp, p.hp + 35)
      return true
    },
    build (tex) {
      const body = lmat(0x1f7a4c, 0x0e3a26, 0.9)
      const cross = bmat(0x62ffa0)
      const dark = lmat(0x14241d)
      const steel = lmat(0x8e9aa0)
      return mergeGroup([
        [box(0.8, 0.55, 0.56), body],
        [box(0.84, 0.1, 0.6), steel, [0, 0.28, 0]],
        [box(0.32, 0.1, 0.09), dark, [0, 0.37, 0]],
        [box(0.1, 0.2, 0.6), dark, [0.28, 0.02, 0]],
        ...crossParts(cross, 1.35, 0.29, 0.085)
      ])
    }
  },
  armor: {
    color: 0x5bc8ff,
    glow: 0x2fa8ff,
    label: '+25 БРОНИ',
    apply (p) {
      if (p.armor >= p.maxArmor) return false
      p.armor = Math.min(p.maxArmor, p.armor + 25)
      return true
    },
    build (tex) {
      const plate = lmat(0x28618c, 0x0c4a78, 1.0)
      const trim = lmat(0xa9c4d6, 0x19384a, 0.6)
      const core = bmat(0x6fdcff)
      return mergeGroup([
        [octa(0.42), plate, [0, 0, 0], [0, 0, 0], [0.98, 1.2, 0.42]],
        [octa(0.44), trim, [0, 0.02, 0.02], [0, 0, 0], [0.74, 0.92, 0.4]],
        [octa(0.44), plate, [0, 0.02, 0.07], [0, 0, 0], [0.62, 0.8, 0.38]],
        [ico(0.14, 1), core, [0, 0.04, 0.26], [0, 0, 0], [1, 1.25, 0.5]],
        [box(0.3, 0.08, 0.12), trim, [0, 0.42, 0]],
        [box(0.34, 0.08, 0.12), trim, [0, -0.42, 0]]
      ])
    }
  },
  shells: {
    color: 0xffb04a,
    glow: 0xff7a2a,
    label: '+12 КАРТЕЧИ',
    apply (p) {
      const w = p.weapons[0]
      if (w.reserve >= w.maxReserve) return false
      w.reserve = Math.min(w.maxReserve, w.reserve + 12)
      return true
    },
    build (tex) {
      const boxMat = lmat(0x6e2018, 0x2a0a06, 0.6)
      const band = bmat(0xe7a63a)
      const shellRed = lmat(0xc4291e, 0x4a0c08, 0.8)
      const brass = lmat(0xe8b44d, 0x5a3a10, 0.7)
      const parts = [
        [box(0.72, 0.3, 0.44), boxMat],
        [box(0.76, 0.07, 0.48), band, [0, 0.1, 0]],
        [box(0.3, 0.06, 0.1), lmat(0xd9d2c2), [0, 0.2, 0]]
      ]
      const xs = [-0.27, -0.135, 0, 0.135, 0.27]
      for (const x of xs) {
        parts.push([cyl(0.058, 0.058, 0.34, 7), shellRed, [x, 0.31, 0]])
        parts.push([cyl(0.064, 0.064, 0.075, 7), brass, [x, 0.125, 0]])
      }
      return mergeGroup(parts)
    }
  },
  cells: {
    color: 0x63eaff,
    glow: 0x21c8ff,
    label: '+35 ЯЧЕЕК',
    apply (p) {
      const w = p.weapons[1]
      if (w.reserve >= w.maxReserve) return false
      w.reserve = Math.min(w.maxReserve, w.reserve + 35)
      return true
    },
    build (tex) {
      const metal = lmat(0x242c3a, 0x0a1626, 0.7)
      const cyan = bmat(0x35ddff)
      const core = bmat(0x9ff4ff)
      return mergeGroup([
        [cyl(0.2, 0.22, 0.72, 8), metal],
        [cyl(0.23, 0.23, 0.1, 8), metal, [0, 0.32, 0]],
        [cyl(0.23, 0.23, 0.1, 8), metal, [0, -0.32, 0]],
        [torus(0.215, 0.04, 6, 12), cyan, [0, 0.17, 0], [Math.PI / 2, 0, 0]],
        [torus(0.22, 0.04, 6, 12), cyan, [0, -0.02, 0], [Math.PI / 2, 0, 0]],
        [torus(0.215, 0.04, 6, 12), cyan, [0, -0.2, 0], [Math.PI / 2, 0, 0]],
        [cyl(0.11, 0.11, 0.74, 8), core, [0, 0, 0]],
        [box(0.34, 0.14, 0.08), metal, [0, 0.37, 0]]
      ])
    }
  }
}

export class Pickup {
  constructor (game, type, x, z, opts = {}) {
    this.game = game
    this.type = type
    this.def = PICKUP_DEFS[type]
    this.pos = new THREE.Vector3(x, 0, z)
    this.ttl = opts.ttl ?? Infinity
    this.age = 0
    this.phase = Math.random() * TAU
    this.collected = false
    this.spawnT = 0
    const group = new THREE.Group()
    this.group = group
    group.position.set(x, 0.82, z)
    const built = this.def.build(game.tex)
    group.add(built)
    this.mesh = built
    const gm = new THREE.SpriteMaterial({ map: game.tex.glow, color: this.def.glow, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
    this.glow = new THREE.Sprite(gm)
    this.glow.scale.set(2.5, 2.5, 1)
    group.add(this.glow)
    // soft pillar of light so pickups can be spotted across the arena
    const pm = new THREE.MeshBasicMaterial({ color: this.def.glow, transparent: true, opacity: 0.085, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.5, 4.6, 10, 1, true), pm)
    pillar.position.y = 1.7
    group.add(pillar)
    this.pillar = pillar
    group.scale.setScalar(0.01)
    game.scene.add(group)
  }

  update (dt) {
    this.age += dt
    this.spawnT = Math.min(1, this.spawnT + dt * 2.6)
    const k = this.spawnT
    const back = 1 + 1.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2)
    this.group.scale.setScalar(Math.max(0.01, k < 1 ? back : 1))
    this.group.position.y = 0.84 + Math.sin(this.age * 2.2 + this.phase) * 0.11
    this.group.rotation.y += dt * 1.55
    this.glow.material.opacity = 0.36 + 0.12 * Math.sin(this.age * 3.4 + this.phase)
    this.pillar.material.opacity = 0.06 + 0.035 * Math.sin(this.age * 2.6 + this.phase)
    if (this.ttl !== Infinity && this.age > this.ttl) this.collected = true
  }

  canPickup (player) {
    if (this.collected) return false
    const r2 = (this.group.position.x - player.pos.x) ** 2 + (this.group.position.z - player.pos.z) ** 2
    if (r2 > 1.65 * 1.65) return false
    // test without mutating
    const snap = { hp: player.hp, armor: player.armor, weapons: player.weapons.map((w) => ({ reserve: w.reserve, maxReserve: w.maxReserve })) }
    return this.def.apply(snap)
  }

  collect (player) {
    if (!this.def.apply(player)) return false
    this.collected = true
    return true
  }

  dispose () {
    this.game.scene.remove(this.group)
    disposeObject(this.group)
    if (this.glow.material) this.glow.material.dispose()
    if (this.pillar.geometry) this.pillar.geometry.dispose()
    if (this.pillar.material) this.pillar.material.dispose()
  }
}
