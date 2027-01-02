import * as THREE from 'three'
import { rng, canvas, toTexture, paintStone, paintMetal, paintPillar, paintFloor, paintCrate } from './textures.js'

/* ----------------------- WOUNDED SKY / ECLIPSE -------------------- */
function paintSky () {
  const W = 2048
  const H = 1024
  const HORIZON = 520
  const c = canvas(W, H)
  const ctx = c.getContext('2d')
  const rand = rng(66613)

  // vertical furnace gradient
  const g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0.0, '#030203')
  g.addColorStop(0.2, '#0a0307')
  g.addColorStop(0.36, '#210608')
  g.addColorStop(0.45, '#5d100c')
  g.addColorStop(0.495, '#c03414')
  g.addColorStop(0.508, '#ff7c2b')
  g.addColorStop(0.53, '#50100b')
  g.addColorStop(0.64, '#160506')
  g.addColorStop(1.0, '#040203')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)

  // cold stars high above
  for (let i = 0; i < 420; i++) {
    const y = rand() * 330
    const x = rand() * W
    const a = (1 - y / 330) * (0.25 + rand() * 0.55)
    ctx.fillStyle = `rgba(255,${190 + Math.floor(rand() * 40)},${150 + Math.floor(rand() * 60)},${a})`
    const s = rand() > 0.9 ? 2 : 1
    ctx.fillRect(x, y, s, s)
  }

  // far ash-cloud bands (blurred ellipses)
  ctx.save()
  ctx.filter = 'blur(16px)'
  for (let i = 0; i < 95; i++) {
    const x = rand() * W
    const y = 280 + rand() * 250
    const w = 100 + rand() * 360
    const h = 12 + rand() * 44
    const bright = rand() > 0.72
    ctx.fillStyle = bright
      ? `rgba(255,${86 + Math.floor(rand() * 50)},34,${0.05 + rand() * 0.12})`
      : `rgba(${16 + Math.floor(rand() * 26)},4,8,${0.25 + rand() * 0.35})`
    ctx.beginPath()
    ctx.ellipse(x, y, w, h, (rand() - 0.5) * 0.16, 0, Math.PI * 2)
    ctx.fill()
    if (x < 300) { ctx.beginPath(); ctx.ellipse(x + W, y, w, h, 0, 0, Math.PI * 2); ctx.fill() }
    if (x > W - 300) { ctx.beginPath(); ctx.ellipse(x - W, y, w, h, 0, 0, Math.PI * 2); ctx.fill() }
  }
  ctx.restore()

  // the black eclipse
  const ex = 1380
  const ey = 245
  const er = 112
  const halo = ctx.createRadialGradient(ex, ey, er * 0.9, ex, ey, er * 4.6)
  halo.addColorStop(0, 'rgba(255,196,110,0.95)')
  halo.addColorStop(0.12, 'rgba(255,96,32,0.72)')
  halo.addColorStop(0.38, 'rgba(190,32,10,0.32)')
  halo.addColorStop(1, 'rgba(80,8,4,0)')
  ctx.fillStyle = halo
  ctx.fillRect(ex - 560, ey - 560, 1120, 1120)

  // corona rays
  ctx.save()
  ctx.translate(ex, ey)
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2 + rand() * 0.05
    const len = er * (1.16 + rand() * 0.62)
    ctx.strokeStyle = `rgba(255,${120 + Math.floor(rand() * 70)},40,${0.08 + rand() * 0.22})`
    ctx.lineWidth = 1 + rand() * 3
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * er * 1.08, Math.sin(a) * er * 1.08)
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len)
    ctx.stroke()
  }
  ctx.restore()
  // bright ring
  ctx.save()
  ctx.shadowColor = '#ff8c36'
  ctx.shadowBlur = 38
  ctx.strokeStyle = '#ffd18a'
  ctx.lineWidth = 8
  ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.stroke()
  ctx.strokeStyle = 'rgba(255,120,36,0.9)'
  ctx.lineWidth = 20
  ctx.beginPath(); ctx.arc(ex, ey, er + 10, 0, Math.PI * 2); ctx.stroke()
  ctx.restore()
  // devourer disc
  ctx.fillStyle = '#040203'
  ctx.beginPath(); ctx.arc(ex, ey, er - 3, 0, Math.PI * 2); ctx.fill()
  // faint blood rim on the disc edge
  ctx.strokeStyle = 'rgba(120,20,8,0.55)'
  ctx.lineWidth = 3
  ctx.beginPath(); ctx.arc(ex, ey, er - 7, 0, Math.PI * 2); ctx.stroke()

  // distant jagged mountain skyline + gothic ruins
  const drawRidge = (baseY, amp, color, seed, step) => {
    const rr = rng(seed)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, HORIZON + 30)
    let y = baseY
    for (let x = -step; x <= W + step; x += step) {
      y = baseY - rr() * amp
      ctx.lineTo(x, y)
    }
    ctx.lineTo(W + step, HORIZON + 30)
    ctx.closePath()
    ctx.fill()
  }
  drawRidge(HORIZON - 26, 78, '#180607', 411, 34)
  drawRidge(HORIZON - 12, 46, '#0c0305', 712, 22)

  // ruined cathedral spires
  const spire = (x, h, w, color) => {
    ctx.fillStyle = color
    ctx.fillRect(x - w / 2, HORIZON - h * 0.56, w, h * 0.62)
    ctx.beginPath()
    ctx.moveTo(x - w * 0.62, HORIZON - h * 0.55)
    ctx.lineTo(x, HORIZON - h)
    ctx.lineTo(x + w * 0.62, HORIZON - h * 0.55)
    ctx.closePath(); ctx.fill()
    ctx.fillRect(x - w * 0.9, HORIZON - h * 0.44, w * 0.25, h * 0.5)
    ctx.fillRect(x + w * 0.65, HORIZON - h * 0.44, w * 0.25, h * 0.5)
  }
  for (const [x, h, w] of [[250, 190, 26], [292, 110, 18], [520, 150, 22], [1160, 170, 24], [1700, 210, 30], [1746, 130, 18], [930, 120, 20]]) {
    spire(x, h, w, '#090305')
  }

  // horizon furnace bloom
  const hg = ctx.createLinearGradient(0, HORIZON - 90, 0, HORIZON + 50)
  hg.addColorStop(0, 'rgba(255,80,24,0)')
  hg.addColorStop(0.58, 'rgba(255,98,30,0.32)')
  hg.addColorStop(0.7, 'rgba(255,150,60,0.6)')
  hg.addColorStop(1, 'rgba(40,8,6,0)')
  ctx.fillStyle = hg
  ctx.fillRect(0, HORIZON - 90, W, 140)

  // soft dark vignette at zenith and nadir
  const top = ctx.createLinearGradient(0, 0, 0, 260)
  top.addColorStop(0, 'rgba(0,0,0,0.55)')
  top.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = top
  ctx.fillRect(0, 0, W, 260)

  const tex = toTexture(c, { nearest: false, aniso: 4 })
  tex.wrapT = THREE.ClampToEdgeWrapping
  tex.wrapS = THREE.RepeatWrapping
  return tex
}

/* ------------------------ RITUAL FLOOR SIGIL ---------------------- */
function paintSigil () {
  const S = 1024
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(777)
  const cx = S / 2
  const cy = S / 2

  const glowStroke = (draw, color, width, blur) => {
    ctx.save()
    ctx.shadowColor = color
    ctx.shadowBlur = blur
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    draw()
    ctx.stroke()
    ctx.restore()
  }

  // broad base glow
  const bg = ctx.createRadialGradient(cx, cy, 80, cx, cy, 505)
  bg.addColorStop(0, 'rgba(255,78,22,0.20)')
  bg.addColorStop(0.55, 'rgba(190,30,12,0.11)')
  bg.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, S, S)

  glowStroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 486, 0, 7) }, '#ff5d22', 5, 22)
  glowStroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 452, 0, 7) }, '#ff8a3c', 2.5, 12)

  // tick marks & runes between 400 and 450
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2
    const long = i % 3 === 0
    const r1 = long ? 396 : 418
    const r2 = 446
    glowStroke(() => {
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2)
    }, '#ff7430', long ? 4 : 2, long ? 10 : 4)
  }

  // invented demonic alphabet
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2 + 0.03
    const rr = 424
    const x = cx + Math.cos(a) * rr
    const y = cy + Math.sin(a) * rr
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(a + Math.PI / 2)
    ctx.shadowColor = '#ff6a26'
    ctx.shadowBlur = 9
    ctx.strokeStyle = '#ffa14f'
    ctx.lineWidth = 2.6
    ctx.lineCap = 'round'
    ctx.beginPath()
    const strokes = 2 + Math.floor(rand() * 3)
    for (let s = 0; s < strokes; s++) {
      const x1 = (rand() - 0.5) * 18
      const y1 = -12 + rand() * 24
      ctx.moveTo(x1, y1)
      ctx.lineTo((rand() - 0.5) * 18, -12 + rand() * 24)
    }
    ctx.stroke()
    if (rand() > 0.6) { ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.stroke() }
    ctx.restore()
  }

  // outer ring + broken inner ring
  glowStroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 376, 0, 7) }, '#ff5a20', 7, 24)
  glowStroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 350, 0.2, 2.2); ctx.arc(cx, cy, 350, 2.5, 4.6); ctx.arc(cx, cy, 350, 5.0, 7); }, '#ff9a4a', 3, 10)
  glowStroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 132, 0, 7) }, '#ff7c32', 5, 18)

  // pentagram {5/2}
  const R = 350
  const pts = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R])
  }
  glowStroke(() => {
    ctx.beginPath()
    ctx.moveTo(pts[0][0], pts[0][1])
    for (let i = 1; i <= 5; i++) ctx.lineTo(pts[(i * 2) % 5][0], pts[(i * 2) % 5][1])
  }, '#ff4b18', 9, 28)
  glowStroke(() => {
    ctx.beginPath()
    ctx.moveTo(pts[0][0], pts[0][1])
    for (let i = 1; i <= 5; i++) ctx.lineTo(pts[(i * 2) % 5][0], pts[(i * 2) % 5][1])
  }, '#ffd493', 2.2, 5)

  // inner inverted star
  const r2 = 170
  glowStroke(() => {
    ctx.beginPath()
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + (i * 2 * Math.PI) / 5
      const x = cx + Math.cos(a) * r2
      const y = cy + Math.sin(a) * r2
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
    }
    ctx.closePath()
  }, '#ff6c2a', 4, 14)

  // glyphs at the star points
  for (const [px, py] of pts) {
    ctx.save()
    ctx.translate(px, py)
    ctx.shadowColor = '#ff722c'
    ctx.shadowBlur = 16
    ctx.strokeStyle = '#ffbd75'
    ctx.lineWidth = 5
    ctx.beginPath(); ctx.arc(0, 0, 25, 0, 7); ctx.stroke()
    ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.stroke()
    for (let k = 0; k < 3; k++) {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 3
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * 25, Math.sin(a) * 25)
      ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42)
      ctx.stroke()
    }
    ctx.restore()
  }

  // central eye / sigil
  ctx.save()
  ctx.translate(cx, cy)
  ctx.shadowColor = '#ff6a20'
  ctx.shadowBlur = 22
  ctx.strokeStyle = '#ffd393'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(-74, 0); ctx.quadraticCurveTo(0, -56, 74, 0); ctx.quadraticCurveTo(0, 56, -74, 0); ctx.stroke()
  ctx.fillStyle = '#ff7a2b'
  ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fill()
  ctx.fillStyle = '#170504'
  ctx.beginPath(); ctx.ellipse(0, 0, 5, 15, 0, 0, 7); ctx.fill()
  ctx.restore()

  // ground cracks radiating from the seal
  for (let i = 0; i < 54; i++) {
    const a = rand() * Math.PI * 2
    let r = 486
    let x = cx + Math.cos(a) * r
    let y = cy + Math.sin(a) * r
    ctx.strokeStyle = `rgba(255,${70 + Math.floor(rand() * 60)},24,${0.12 + rand() * 0.25})`
    ctx.lineWidth = 1 + rand() * 2
    ctx.beginPath(); ctx.moveTo(x, y)
    for (let k = 0; k < 3; k++) {
      r += 6 + rand() * 14
      x = cx + Math.cos(a + (rand() - 0.5) * 0.12) * r
      y = cy + Math.sin(a + (rand() - 0.5) * 0.12) * r
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }

  return toTexture(c, { repeat: false, nearest: false, aniso: 4 })
}

/* ------------------------- GLOW / SPRITES ------------------------- */
function paintGlow (size = 128) {
  const c = canvas(size, size)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.18, 'rgba(255,255,255,0.85)')
  g.addColorStop(0.42, 'rgba(255,255,255,0.34)')
  g.addColorStop(0.72, 'rgba(255,255,255,0.08)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function paintSpawnRing () {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const cx = S / 2
  ctx.shadowColor = '#ff5a1a'
  ctx.shadowBlur = 12
  ctx.strokeStyle = '#ffd09a'
  ctx.lineWidth = 5
  ctx.beginPath(); ctx.arc(cx, cx, 112, 0, 7); ctx.stroke()
  ctx.lineWidth = 2.5
  ctx.strokeStyle = '#ff8a3a'
  ctx.beginPath(); ctx.arc(cx, cx, 90, 0, 7); ctx.stroke()
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * 90, cx + Math.sin(a) * 90)
    ctx.lineTo(cx + Math.cos(a + 0.22) * 112, cx + Math.sin(a + 0.22) * 112)
    ctx.stroke()
  }
  ctx.lineWidth = 3
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * 36, cx + Math.sin(a) * 36)
    ctx.lineTo(cx + Math.cos(a + 2.1) * 62, cx + Math.sin(a + 2.1) * 62)
    ctx.lineTo(cx + Math.cos(a + 4.2) * 36, cx + Math.sin(a + 4.2) * 36)
    ctx.stroke()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function paintSmoke () {
  const S = 128
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(31337)
  for (let i = 0; i < 28; i++) {
    const x = S / 2 + (rand() - 0.5) * 52
    const y = S / 2 + (rand() - 0.5) * 52
    const r = 14 + rand() * 28
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(255,255,255,0.16)')
    g.addColorStop(0.6, 'rgba(255,255,255,0.07)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function paintHudSigil (color = '#ff5b22') {
  const S = 128
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  ctx.strokeStyle = color
  ctx.lineWidth = 6
  ctx.shadowColor = color
  ctx.shadowBlur = 10
  ctx.beginPath(); ctx.arc(64, 64, 46, 0, Math.PI * 2); ctx.stroke()
  ctx.beginPath()
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * 4 * Math.PI / 5
    const x = 64 + Math.cos(a) * 42
    const y = 64 + Math.sin(a) * 42
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
  }
  ctx.closePath(); ctx.stroke()
  return c.toDataURL()
}

export function createTextures () {
  return {
    stone: paintStone(),
    metal: paintMetal(),
    pillar: paintPillar(),
    floor: paintFloor(),
    crate: paintCrate(),
    sky: paintSky(),
    sigil: paintSigil(),
    glow: paintGlow(),
    spawnRing: paintSpawnRing(),
    smoke: paintSmoke()
  }
}

export { paintSky, paintSigil, paintGlow, paintSpawnRing, paintSmoke, paintHudSigil }
