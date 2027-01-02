import * as THREE from 'three'
import { EYE } from './world.js'
import { buildImp, buildHound } from './monsters_small.js'
import { buildBrute, buildBoss } from './monsters_big.js'
import { disposeObject } from './rig.js'

const TAU = Math.PI * 2
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3)
const easeInOut = (t) => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }
function easeOutBack (t) {
  t = clamp(t, 0, 1)
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}
function angleLerp (a, b, t) {
  let d = (b - a) % TAU
  if (d > Math.PI) d -= TAU
  if (d < -Math.PI) d += TAU
  return a + d * clamp(t, 0, 1)
}

export const ENEMY_DEFS = {
  imp: {
    name: 'Бес', hp: 58, speed: 5.15, radius: 0.6, height: 2.35, centerY: 1.35, hitRadius: 0.88,
    headY: 1.95, score: 100, attackRange: 17, meleeRange: 2.65, meleeDmg: 11, rangedDmg: 15,
    fireSpeed: 20, cooldown: 1.65, build: buildImp, deathDur: 1.45, scale: 0.94, spawnDur: 0.85
  },
  hound: {
    name: 'Гончая', hp: 38, speed: 7.4, radius: 0.68, height: 1.75, centerY: 1.0, hitRadius: 0.95,
    headY: 1.25, score: 80, meleeRange: 2.7, meleeDmg: 10, cooldown: 1.05, build: buildHound,
    deathDur: 1.25, scale: 0.95, spawnDur: 0.7
  },
  brute: {
    name: 'Громила', hp: 330, speed: 2.95, radius: 1.05, height: 4.4, centerY: 2.25, hitRadius: 1.65,
    headY: 3.22, score: 400, slamRange: 4.5, slamRadius: 4.9, slamDmg: 26, cooldown: 2.1,
    build: buildBrute, deathDur: 2.1, scale: 0.94, spawnDur: 1.2
  },
  boss: {
    name: 'Владыка Бездны', hp: 2500, speed: 2.3, radius: 1.65, height: 6.1, centerY: 3.3, hitRadius: 2.5,
    headY: 4.55, score: 5000, slamRange: 6.7, slamRadius: 7.0, slamDmg: 32, rangedDmg: 18,
    cooldown: 1.55, build: buildBoss, deathDur: 3.2, scale: 1.04, spawnDur: 2.2
  }
}

export class Enemy {
  constructor (game, type, x, z, opts = {}) {
    this.game = game
    this.type = type
    this.def = ENEMY_DEFS[type]
    this.isBoss = type === 'boss'
    const diff = game.diff
    this.maxHp = Math.round(this.def.hp * (this.isBoss ? 1.0 : diff.hp))
    this.hp = this.maxHp
    this.speed = this.def.speed * (this.isBoss ? 1.0 : diff.speed)
    this.radius = this.def.radius
    this.pos = new THREE.Vector3(x, 0, z)
    const rig = this.def.build(game.tex)
    this.rig = rig
    this.model = rig.model
    this.model.rotation.order = 'YXZ'
    this.scale = this.def.scale
    this.model.position.set(x, 0.02, z)
    this.model.scale.setScalar(this.scale)
    game.scene.add(this.model)

    this.yaw = Math.atan2(game.player.pos.x - x, game.player.pos.z - z)
    this.model.rotation.y = this.yaw
    this.state = opts.instant ? 'chase' : 'spawn'
    this.stateT = 0
    this.spawnDur = this.def.spawnDur
    this.time = Math.random() * 10
    this.walkPhase = Math.random() * 6
    this.moveBlend = 0
    this.cooldown = 0.7 + Math.random() * 0.8
    this.decisionT = 0.2 + Math.random() * 0.2
    this.attackKind = null
    this.attackT = 0
    this.windup = 0.4
    this.recover = 0.35
    this.hitDone = false
    this.lungeDir = { x: 0, z: 1 }
    this.hurtT = 0
    this.deathT = 0
    this.removeMe = false
    this.los = false
    this.losT = Math.random() * 0.1
    this.summonIndex = 0
    this.bossPhase2 = false
    this.trailT = 0
    this.radiusJitter = 0.9 + Math.random() * 0.2
    this.restoreFlash()
    if (this.isBoss && game.state !== 'menu') {
      this.model.rotation.y = 0
      this.yaw = 0
    }
  }

  get alive () { return this.state !== 'dying' && !this.removeMe }

  flash () {
    this.hurtT = 0.085
    for (const f of this.rig.flash) {
      f.mat.emissive.setHex(0xffd8b0)
      f.mat.emissiveIntensity = 1.35
    }
  }

  restoreFlash () {
    for (const f of this.rig.flash) {
      f.mat.emissive.setHex(f.emissive)
      f.mat.emissiveIntensity = f.intensity
    }
  }

  hasLOS (player, high = false) {
    const y = high ? this.def.headY + 0.5 : Math.min(this.def.centerY + 0.25, this.def.height - 0.5)
    return this.game.world.losClear(this.pos.x, y, this.pos.z, player.pos.x, EYE + (this.isBoss ? -0.2 : 0), player.pos.z)
  }

  startAttack (kind) {
    this.state = 'attack'
    this.attackKind = kind
    this.attackT = 0
    this.hitDone = false
    const t = this.type
    if (t === 'imp') {
      this.windup = kind === 'fire' ? 0.5 : 0.28
      this.recover = kind === 'fire' ? 0.32 : 0.36
    } else if (t === 'hound') {
      this.windup = kind === 'lunge' ? 0.27 : 0.22
      this.recover = kind === 'lunge' ? 0.5 : 0.48
      if (kind === 'lunge') {
        const p = this.game.player.pos
        const dx = p.x - this.pos.x
        const dz = p.z - this.pos.z
        const l = Math.hypot(dx, dz) || 1
        this.lungeDir.x = dx / l
        this.lungeDir.z = dz / l
      }
    } else if (t === 'brute') {
      this.windup = 0.82
      this.recover = 0.66
    } else {
      if (kind === 'fan') { this.windup = 0.72; this.recover = 0.55 } else if (kind === 'slam') { this.windup = 0.92; this.recover = 0.72 } else { this.windup = 1.15; this.recover = 0.85 }
    }
    if (kind === 'fire' || kind === 'fan') {
      this.rig.charge.visible = true
      this.game.audio.enemyCast(this.isBoss ? 'boss' : 'imp')
    }
  }

  chooseAttack (dist, player, los) {
    const def = this.def
    const t = this.type
    if (this.cooldown > 0) return
    if (t === 'imp') {
      if (dist < def.meleeRange) this.startAttack('claw')
      else if (dist < def.attackRange && los) this.startAttack('fire')
      else this.decisionT = 0.14
    } else if (t === 'hound') {
      if (dist > 1.6 && dist < 9.5 && los) this.startAttack('lunge')
      else if (dist < def.meleeRange) this.startAttack('bite')
      else this.decisionT = 0.1
    } else if (t === 'brute') {
      if (dist < def.slamRange) this.startAttack('slam')
      else this.decisionT = 0.12
    } else if (t === 'boss') {
      const thresholds = [0.7, 0.4]
      if (this.summonIndex < thresholds.length && this.hp / this.maxHp <= thresholds[this.summonIndex]) {
        this.summonIndex++
        this.startAttack('summon')
        return
      }
      if (dist < def.slamRange) this.startAttack('slam')
      else if (los && dist < 60) this.startAttack('fan')
      else this.decisionT = 0.1
    }
  }

  executeAttack (player) {
    const def = this.def
    const diff = this.game.diff
    const dx = player.pos.x - this.pos.x
    const dz = player.pos.z - this.pos.z
    const dist = Math.hypot(dx, dz)
    const l = dist || 1
    const kind = this.attackKind
    const g = this.game
    if (this.type === 'imp') {
      if (kind === 'fire') {
        const ox = this.pos.x + Math.sin(this.yaw) * 0.95
        const oy = 1.55 + (this.model.position.y - 0.02)
        const oz = this.pos.z + Math.cos(this.yaw) * 0.95
        const tx = player.pos.x
        const ty = 1.15
        const tz = player.pos.z
        const dl = Math.hypot(tx - ox, ty - oy, tz - oz) || 1
        const sp = def.fireSpeed
        g.spawnEnemyFireball(ox, oy, oz, (tx - ox) / dl * sp, (ty - oy) / dl * sp + 1.2, (tz - oz) / dl * sp, def.rangedDmg * diff.dmg, 'imp')
        this.rig.charge.visible = false
      } else {
        if (dist < def.meleeRange + 0.55) g.damagePlayer(def.meleeDmg * diff.dmg, 'Бес')
        g.meleeFX(this, 'claw')
      }
    } else if (this.type === 'hound') {
      if (kind === 'lunge') {
        if (dist < 2.9) g.damagePlayer(def.meleeDmg * diff.dmg, 'Гончая')
        else g.meleeFX(this, 'miss')
      } else {
        if (dist < def.meleeRange + 0.5) g.damagePlayer(def.meleeDmg * diff.dmg, 'Гончая')
        g.meleeFX(this, 'bite')
      }
    } else if (this.type === 'brute') {
      g.slamFX(this.pos.x, this.pos.z, def.slamRadius, 0xff6a24)
      if (dist < def.slamRadius + 0.35) g.damagePlayer(def.slamDmg * diff.dmg, 'Громила')
    } else if (this.type === 'boss') {
      if (kind === 'fan') {
        this.rig.charge.visible = false
        const n = this.bossPhase2 ? 7 : 5
        const spread = 0.62
        const ox = this.pos.x + Math.sin(this.yaw) * 1.4
        const oy = 3.9
        const oz = this.pos.z + Math.cos(this.yaw) * 1.4
        const baseA = Math.atan2(player.pos.x - ox, player.pos.z - oz)
        for (let i = 0; i < n; i++) {
          const a = baseA + (i / (n - 1) - 0.5) * spread
          const sp = 17.5
          const dxf = Math.sin(a)
          const dzf = Math.cos(a)
          const dl = Math.hypot(player.pos.x - ox, 1.1 - oy, player.pos.z - oz) * 0.015
          g.spawnEnemyFireball(ox, oy, oz, dxf * sp, (1.15 - oy) / Math.max(1.5, dl * 18) * sp * 0.5, dzf * sp, def.rangedDmg * diff.dmg, 'boss')
        }
        g.addShake(0.32)
      } else if (kind === 'slam') {
        g.slamFX(this.pos.x, this.pos.z, def.slamRadius, 0xff4a1c)
        if (dist < def.slamRadius + 0.5) g.damagePlayer(def.slamDmg * diff.dmg, 'Владыка Бездны')
      } else {
        this.rig.charge.visible = false
        g.summonMinions(this)
      }
    }
  }

  updateAttack (dt, player, dist) {
    this.attackT += dt
    const kind = this.attackKind
    if (this.isBoss) {
      if (!this.bossPhase2 && this.hp / this.maxHp < 0.5) {
        this.bossPhase2 = true
        this.game.audio.bossRoar()
        this.game.addShake(0.6)
        this.game.showToast('ЯРОСТЬ БЕЗДНЫ', 'Владыка призвал пламя Пекла', 'danger')
        this.cooldown = 0
      }
    }
    if (!this.hitDone) {
      if (this.type === 'hound' && kind === 'lunge' && this.attackT > this.windup * 0.45) {
        const sp = 17.5
        this.game.world.resolveMove(this.pos, this.lungeDir.x * sp * dt, this.lungeDir.z * sp * dt, this.radius)
        this.trailT -= dt
        if (this.trailT <= 0) {
          this.trailT = 0.035
          this.game.particles.burst(this.pos.x, 0.35, this.pos.z, 2, { speed: 1.6, up: 1.4, color: [1, 0.35, 0.1], life: 0.4, size: 0.42, gravity: 0.5, floor: 0.04 })
        }
      }
      if (this.attackT >= this.windup) {
        this.hitDone = true
        this.executeAttack(player)
      }
    }
    if (this.hitDone && this.attackT >= this.windup + this.recover) {
      this.state = 'chase'
      this.attackKind = null
      this.rig.charge.visible = false
      this.cooldown = this.def.cooldown * (0.78 + Math.random() * 0.32)
      if (this.isBoss) this.cooldown *= this.bossPhase2 ? 0.72 : 0.9
      this.decisionT = 0.08
    }
  }

  updateChase (dt, player, dist, dx, dz, los) {
    const def = this.def
    if (this.cooldown <= 0) {
      this.decisionT -= dt
      if (this.decisionT <= 0) this.chooseAttack(dist, player, los)
      if (this.state !== 'chase') return 0
    }
    let dirX, dirZ
    if (dist > 0.001) { dirX = dx / dist; dirZ = dz / dist } else { dirX = 0; dirZ = 0 }
    let mx = dirX
    let mz = dirZ
    if (!los || dist > 22) {
      const f = this.game.world.flowDir(this.pos.x, this.pos.z, player.pos.x, player.pos.z)
      if (los && dist < 26) { mx = dirX * 0.72 + f.x * 0.28; mz = dirZ * 0.72 + f.z * 0.28 } else { mx = f.x; mz = f.z }
    }
    const ml = Math.hypot(mx, mz) || 1
    mx /= ml; mz /= ml

    // melee demons slow down when already breathing on the player
    const maxAdvance = (this.type === 'hound' || this.isBoss) ? this.radius + 0.5 : this.radius + 0.85
    let sp = this.speed * this.radiusJitter
    if (this.isBoss) sp *= this.bossPhase2 ? 1.22 : 1
    let stepX = 0
    let stepZ = 0
    if (dist > maxAdvance) {
      stepX = mx * sp * dt
      stepZ = mz * sp * dt
    }

    // separation from other demons
    const enemies = this.game.enemies
    for (let i = 0; i < enemies.length; i++) {
      const o = enemies[i]
      if (o === this || !o.alive) continue
      const ox = this.pos.x - o.pos.x
      const oz = this.pos.z - o.pos.z
      const d2 = ox * ox + oz * oz
      const min = this.radius + o.radius + 0.2
      if (d2 > 0.0001 && d2 < min * min) {
        const d = Math.sqrt(d2)
        const push = (min - d) / min
        stepX += (ox / d) * push * 5.2 * dt
        stepZ += (oz / d) * push * 5.2 * dt
      }
    }
    if (stepX !== 0 || stepZ !== 0) {
      this.game.world.resolveMove(this.pos, stepX, stepZ, this.radius)
    }
    // never stand inside the player
    const px = this.pos.x - player.pos.x
    const pz = this.pos.z - player.pos.z
    const pd = Math.hypot(px, pz) || 1
    const minP = this.radius + 0.48
    if (pd < minP) {
      const push = (minP - pd)
      this.game.world.resolveMove(this.pos, (px / pd) * push, (pz / pd) * push, this.radius)
    }
    return Math.hypot(stepX, stepZ) > 0.002 ? sp : 0
  }

  faceTowards (tx, tz, dt, rate = 9) {
    const dx = tx - this.pos.x
    const dz = tz - this.pos.z
    if (Math.abs(dx) + Math.abs(dz) < 0.001) return
    const target = Math.atan2(dx, dz)
    this.yaw = angleLerp(this.yaw, target, dt * rate)
  }

  applyPose (dt, moving) {
    const r = this.rig
    const targetBlend = moving > 0.4 ? 1 : 0
    this.moveBlend += (targetBlend - this.moveBlend) * Math.min(1, dt * 9)
    const mb = this.moveBlend
    const spd = this.type === 'hound' ? 11.5 : this.isBoss ? 3.0 : this.type === 'brute' ? 4.4 : 8.8
    this.walkPhase += dt * (1.3 + mb * spd)

    let extraY = 0
    let lean = 0
    let armRX = r.armsBase + Math.sin(this.walkPhase) * r.armSpread * mb
    let armLX = r.armsBase - Math.sin(this.walkPhase) * r.armSpread * mb
    let armRZ = this.isBoss ? -0.2 : -0.13
    let armLZ = this.isBoss ? 0.2 : 0.13
    let legR = Math.sin(this.walkPhase) * r.legSwing * mb
    let legL = -Math.sin(this.walkPhase) * r.legSwing * mb

    if (this.state === 'attack' && this.attackKind) {
      const k = this.attackT
      const w = this.windup
      const kind = this.attackKind
      if (this.type === 'imp' || this.type === 'brute' || this.isBoss) {
        if (kind === 'fire' || kind === 'fan' || kind === 'summon') {
          const up = easeOut(k / w)
          const blast = k > w ? easeOut((k - w) / 0.14) : 0
          const back = k > w + 0.14 ? easeInOut((k - w - 0.14) / Math.max(0.01, this.recover - 0.14)) : 0
          if (kind === 'summon') {
            armRX = lerp(armRX, -1.35, up) - 0.25 * Math.sin(k * 14)
            armLX = lerp(armLX, -1.35, up) - 0.25 * Math.sin(k * 14)
            armRZ = -lerp(0.13, 1.05, up)
            armLZ = lerp(0.13, 1.05, up)
            extraY = Math.sin(clamp(k / (w + this.recover), 0, 1) * Math.PI) * 0.65
            lean = -0.08 * up
          } else {
            const raise = kind === 'fan' ? -2.5 : -2.42
            const endPose = kind === 'fan' ? -0.95 : -0.78
            let poseR = lerp(r.armsBase, raise, up)
            let poseL = lerp(r.armsBase, kind === 'fan' ? -2.25 : -0.62, up)
            if (blast > 0) {
              poseR = lerp(raise, endPose, blast)
              poseL = lerp(kind === 'fan' ? -2.25 : -0.62, kind === 'fan' ? -0.9 : r.armsBase, blast)
              lean = 0.09 * blast
            }
            if (back > 0) {
              poseR = lerp(endPose, r.armsBase, back)
              poseL = lerp(kind === 'fan' ? -0.9 : r.armsBase, r.armsBase, back)
              lean = 0.09 * (1 - back)
            }
            armRX = poseR
            armLX = poseL
            if (this.isBoss && kind === 'fan') {
              armRZ = -0.35
              armLZ = 0.35
            }
          }
        } else if (kind === 'slam') {
          const up = easeOut(k / w)
          const smash = k > w ? easeOut((k - w) / 0.12) : 0
          const back = k > w + 0.12 ? easeInOut((k - w - 0.12) / Math.max(0.01, this.recover - 0.12)) : 0
          let pose = lerp(r.armsBase, -2.62, up)
          if (smash > 0) pose = lerp(-2.62, -0.12, smash)
          if (back > 0) pose = lerp(-0.12, r.armsBase, back)
          armRX = pose
          armLX = pose
          armRZ = -0.3 - up * 0.1
          armLZ = 0.3 + up * 0.1
          extraY = up * (this.isBoss ? 0.45 : 0.28) * (1 - smash * 0.8)
          lean = 0.06 * up + 0.16 * smash * (1 - back)
          legR = -0.2 * up * (1 - smash)
          legL = -0.2 * up * (1 - smash)
        } else if (kind === 'claw') {
          const up = easeOut(k / w)
          const slash = k > w ? easeOut((k - w) / 0.1) : 0
          const back = k > w + 0.1 ? easeInOut((k - w - 0.1) / Math.max(0.01, this.recover - 0.1)) : 0
          let pose = lerp(r.armsBase, -2.25, up)
          if (slash > 0) pose = lerp(-2.25, -0.55, slash)
          if (back > 0) pose = lerp(-0.55, r.armsBase, back)
          armRX = pose
          armRZ = -0.13 - up * 0.45 + slash * 0.5
          armLX = lerp(r.armsBase, -0.75, up * (1 - back))
          lean = 0.1 * (slash * (1 - back))
        }
      }
    }

    this.model.position.y = 0.02 + Math.abs(Math.sin(this.walkPhase)) * r.bob * mb + extraY
    this.model.rotation.y = this.yaw
    this.model.rotation.x = lean
    this.model.rotation.z = 0

    if (r.biped === false) {
      // quadruped
      const sw = 0.68 * mb
      const ph = this.walkPhase
      r.legFR.rotation.x = Math.sin(ph) * sw
      r.legBL.rotation.x = Math.sin(ph) * sw
      r.legFL.rotation.x = -Math.sin(ph) * sw
      r.legBR.rotation.x = -Math.sin(ph) * sw
      this.model.position.y = 0.02 + Math.abs(Math.sin(ph * 2)) * 0.045 * mb
      let crouch = 0
      let pitch = 0
      if (this.state === 'attack' && this.attackKind) {
        const k = this.attackT
        const w = this.windup
        if (!this.hitDone) {
          const up = easeOut(k / w)
          pitch = 0.22 * up
          crouch = -0.16 * up
          r.legFR.rotation.x = -0.3 * up
          r.legFL.rotation.x = -0.3 * up
          r.legBR.rotation.x = 0.35 * up
          r.legBL.rotation.x = 0.35 * up
        } else {
          const t = clamp((k - w) / this.recover, 0, 1)
          pitch = lerp(-0.12, 0, easeInOut(t))
          crouch = lerp(0.12, 0, easeInOut(t)) * (1 - t)
        }
      }
      this.model.position.y += crouch
      this.model.rotation.x = pitch
      this.model.rotation.z = Math.sin(this.walkPhase) * 0.035 * mb
      return
    }

    r.armR.rotation.x = armRX
    r.armL.rotation.x = armLX
    r.armR.rotation.z = armRZ
    r.armL.rotation.z = armLZ
    r.legR.rotation.x = legR
    r.legL.rotation.x = legL
    if (this.isBoss) {
      const flap = Math.sin(this.time * 2.6) * 0.15 + (this.state === 'attack' && this.attackKind === 'summon' ? 0.45 : 0)
      r.wingL.rotation.z = -(0.14 + flap)
      r.wingR.rotation.z = 0.14 + flap
      r.wingL.rotation.x = Math.sin(this.time * 1.7) * 0.06
      r.wingR.rotation.x = Math.sin(this.time * 1.7) * 0.06
    }
    if (r.charge && r.charge.visible) {
      const pulse = 1 + 0.22 * Math.sin(this.time * 30)
      r.charge.scale.setScalar((this.isBoss ? 2.1 : this.type === 'brute' ? 1.3 : 1.25) * pulse * (0.6 + 0.6 * easeOut(this.attackT / Math.max(0.01, this.windup))))
    }
  }

  update (dt, player) {
    if (this.state === 'dying') { this.updateDeath(dt); return }
    this.time += dt
    if (this.hurtT > 0) {
      this.hurtT -= dt
      if (this.hurtT <= 0) this.restoreFlash()
    }
    const dx = player.pos.x - this.pos.x
    const dz = player.pos.z - this.pos.z
    const dist = Math.hypot(dx, dz)

    if (this.state === 'spawn') {
      this.stateT += dt
      const k = clamp(this.stateT / this.spawnDur, 0, 1)
      const s = Math.max(0.01, easeOutBack(k)) * this.scale
      this.model.scale.setScalar(s)
      this.faceTowards(player.pos.x, player.pos.z, dt, 4)
      this.model.rotation.y = this.yaw
      if (k >= 1) {
        this.state = 'chase'
        this.model.scale.setScalar(this.scale)
      }
      return
    }

    this.losT -= dt
    if (this.losT <= 0) {
      this.losT = 0.12 + Math.random() * 0.08
      this.losCached = this.hasLOS(player, this.isBoss)
    }
    const los = this.losCached

    if (this.cooldown > 0) this.cooldown -= dt
    let moving = 0
    if (this.state === 'chase') {
      moving = this.updateChase(dt, player, dist, dx, dz, los)
      this.faceTowards(player.pos.x, player.pos.z, dt, this.type === 'hound' ? 10 : 7)
    } else if (this.state === 'attack') {
      if (this.type === 'hound' && this.attackKind === 'lunge') {
        // face is locked to lunge direction
      } else {
        this.faceTowards(player.pos.x, player.pos.z, dt, this.isBoss ? 2.6 : 6)
      }
      this.updateAttack(dt, player, dist)
    }
    this.applyPose(dt, moving)
    if (this.isBoss) this.model.position.y += 0.03 + Math.sin(this.time * 1.4) * 0.05
  }

  updateDeath (dt) {
    this.deathT += dt
    const dur = this.def.deathDur
    const k = clamp(this.deathT / dur, 0, 1)
    const e = easeOut(k)
    if (this.isBoss) {
      this.model.position.y = 0.02 - Math.max(0, k - 0.45) * 0.9
      this.model.rotation.x = -Math.min(0.55, e * 0.55)
      this.model.rotation.z = Math.sin(this.deathT * 13) * 0.035 * (1 - k)
      if (this.rig.wingL) {
        this.rig.wingL.rotation.z = -0.14 - e * 0.5
        this.rig.wingR.rotation.z = 0.14 + e * 0.5
      }
    } else if (this.type === 'hound') {
      this.model.rotation.z = lerp(0, 1.42, e)
      this.model.rotation.x = 0
      this.model.position.y = 0.02 - Math.max(0, k - 0.5) * 0.5
    } else {
      this.model.rotation.x = lerp(0, -1.38, e)
      this.model.position.y = 0.02 - Math.max(0, k - 0.45) * 0.7
      if (this.rig.armR) {
        this.rig.armR.rotation.x = lerp(this.rig.armR.rotation.x, -0.1, Math.min(1, dt * 8))
        this.rig.armL.rotation.x = lerp(this.rig.armL.rotation.x, -0.1, Math.min(1, dt * 8))
      }
    }
    if (k >= 1) this.removeMe = true
  }

  takeDamage (amount, dir, opts = {}) {
    if (this.state === 'dying' || this.removeMe) return { dealt: 0, killed: false }
    let dmg = amount
    if (this.state === 'spawn' && this.type === 'boss') dmg *= 0.5
    const dealt = Math.min(this.hp, dmg)
    this.hp -= dmg
    this.flash()
    // knockback
    if (dir && this.type !== 'boss') {
      const kb = this.type === 'hound' ? 0.22 : this.type === 'imp' ? 0.13 : 0.035
      this.game.world.resolveMove(this.pos, dir.x * kb, dir.z * kb, this.radius)
    }
    let killed = false
    if (this.hp <= 0) {
      this.hp = 0
      killed = true
      this.die(dir, opts)
    }
    return { dealt, killed }
  }

  die (dir, opts) {
    if (this.state === 'dying') return
    this.state = 'dying'
    this.deathT = 0
    this.rig.charge.visible = false
    this.deathDir = dir
    this.game.onEnemyKilled(this, opts)
  }

  dispose () {
    this.game.scene.remove(this.model)
    disposeObject(this.model)
  }
}
