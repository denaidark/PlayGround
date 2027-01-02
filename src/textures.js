import * as THREE from 'three'

/* ------------------------------------------------------------------ */
/*  Procedural texture atelier — every pixel is painted in the browser */
/* ------------------------------------------------------------------ */

function rng (seed) {
  let s = (seed >>> 0) || 1
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

function canvas (w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  // CPU-backed 2D contexts survive WebGL context resets (SwiftShader / GPU
  // driver recovery) that can otherwise wipe accelerated canvas backings.
  c.getContext('2d', { willReadFrequently: true })
  return c
}

function toTexture (c, { repeat = true, nearest = true, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.RepeatWrapping
  }
  t.magFilter = nearest ? THREE.NearestFilter : THREE.LinearFilter
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.anisotropy = aniso
  t.needsUpdate = true
  return t
}

function speckle (ctx, w, h, count, light = 0.5, alpha = 0.06, seed = 7) {
  const rand = rng(seed)
  for (let i = 0; i < count; i++) {
    const x = rand() * w
    const y = rand() * h
    const s = 1 + Math.floor(rand() * 2)
    const v = rand() > light ? 255 : 0
    ctx.fillStyle = `rgba(${v},${v - 10},${v - 10},${alpha * (0.4 + rand())})`
    ctx.fillRect(x, y, s, s)
  }
}

/* ----------------------------- STONE ------------------------------ */
function paintStone () {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(1337)
  ctx.fillStyle = '#0c070a'
  ctx.fillRect(0, 0, S, S)

  const rows = 8
  const bh = S / rows
  const bw = 64
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw / 2)
    for (let i = -1; i < 5; i++) {
      const x = i * bw + off
      const y = r * bh
      const v = rand()
      const base = 34 + Math.floor(v * 26)
      const g = ctx.createLinearGradient(x, y, x + bw, y + bh)
      g.addColorStop(0, `rgb(${base + 22},${base - 2},${base - 1})`)
      g.addColorStop(0.45, `rgb(${base + 4},${base - 8},${base - 6})`)
      g.addColorStop(1, `rgb(${base - 15},${base - 18},${base - 15})`)
      ctx.fillStyle = g
      ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4)
      // bevel highlights and shadows
      ctx.fillStyle = 'rgba(255,170,130,0.11)'
      ctx.fillRect(x + 2, y + 2, bw - 4, 2)
      ctx.fillRect(x + 2, y + 2, 2, bh - 4)
      ctx.fillStyle = 'rgba(0,0,0,0.38)'
      ctx.fillRect(x + 2, y + bh - 4, bw - 4, 2)
      ctx.fillRect(x + bw - 4, y + 2, 2, bh - 4)
      // chipped corners
      if (rand() > 0.55) {
        ctx.fillStyle = 'rgba(8,4,6,0.8)'
        ctx.beginPath()
        ctx.moveTo(x + 2, y + 2)
        ctx.lineTo(x + 10 + rand() * 8, y + 2)
        ctx.lineTo(x + 2, y + 9 + rand() * 6)
        ctx.fill()
      }
      // cracks
      if (rand() > 0.72) {
        ctx.strokeStyle = 'rgba(5,2,4,0.75)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        let px = x + 12 + rand() * 40
        let py = y + 4
        ctx.moveTo(px, py)
        for (let k = 0; k < 4; k++) {
          px += (rand() - 0.5) * 14
          py += 5 + rand() * 4
          ctx.lineTo(px, py)
        }
        ctx.stroke()
      }
      // warm mineral stains
      if (rand() > 0.8) {
        const sg = ctx.createRadialGradient(x + bw * 0.5, y + bh * 0.6, 2, x + bw * 0.5, y + bh * 0.6, 26)
        sg.addColorStop(0, 'rgba(150,48,20,0.22)')
        sg.addColorStop(1, 'rgba(150,48,20,0)')
        ctx.fillStyle = sg
        ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4)
      }
    }
  }
  speckle(ctx, S, S, 5200, 0.45, 0.09, 33)
  // faint soot gradient
  const sg = ctx.createLinearGradient(0, 0, 0, S)
  sg.addColorStop(0, 'rgba(0,0,0,0.0)')
  sg.addColorStop(1, 'rgba(0,0,0,0.25)')
  ctx.fillStyle = sg
  ctx.fillRect(0, 0, S, S)
  return toTexture(c)
}

/* ---------------------------- METAL ------------------------------- */
function paintMetal () {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(4242)
  ctx.fillStyle = '#15171d'
  ctx.fillRect(0, 0, S, S)

  for (let py = 0; py < 2; py++) {
    for (let px = 0; px < 2; px++) {
      const x = px * 128
      const y = py * 128
      const g = ctx.createLinearGradient(x, y, x + 128, y + 128)
      g.addColorStop(0, '#333846')
      g.addColorStop(0.35, '#242833')
      g.addColorStop(0.75, '#1b1e27')
      g.addColorStop(1, '#11131a')
      ctx.fillStyle = g
      ctx.fillRect(x + 3, y + 3, 122, 122)
      // brushed streaks
      for (let i = 0; i < 46; i++) {
        const yy = y + 6 + rand() * 116
        ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.12)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x + 5 + rand() * 20, yy)
        ctx.lineTo(x + 100 + rand() * 24, yy + (rand() - 0.5) * 2)
        ctx.stroke()
      }
      // panel bevel
      ctx.strokeStyle = 'rgba(170,180,205,0.22)'
      ctx.lineWidth = 2
      ctx.strokeRect(x + 4, y + 4, 120, 120)
      ctx.strokeStyle = 'rgba(0,0,0,0.75)'
      ctx.lineWidth = 4
      ctx.strokeRect(x + 1, y + 1, 126, 126)

      // vent slits
      for (let k = 0; k < 4; k++) {
        const vy = y + 28 + k * 9
        ctx.fillStyle = 'rgba(0,0,0,0.8)'
        ctx.fillRect(x + 78, vy, 34, 4)
        if (k === 1 && rand() > 0.3) {
          ctx.fillStyle = 'rgba(255,112,38,0.55)'
          ctx.fillRect(x + 80, vy + 1, 30, 1.5)
        }
        ctx.fillStyle = 'rgba(160,170,195,0.2)'
        ctx.fillRect(x + 78, vy + 4, 34, 1)
      }
      // rivets
      const riv = [[12, 12], [116, 12], [12, 116], [116, 116], [64, 10], [64, 118]]
      for (const [rx, ry] of riv) {
        const cx = x + rx
        const cy = y + ry
        ctx.fillStyle = '#0a0b0f'
        ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, 7); ctx.fill()
        ctx.fillStyle = '#5b6172'
        ctx.beginPath(); ctx.arc(cx - 0.7, cy - 0.8, 2.6, 0, 7); ctx.fill()
        ctx.fillStyle = 'rgba(255,190,150,0.55)'
        ctx.beginPath(); ctx.arc(cx - 1.2, cy - 1.3, 1, 0, 7); ctx.fill()
      }
      // rust streaks
      if (rand() > 0.35) {
        const rx = x + 14 + rand() * 96
        const rg = ctx.createLinearGradient(rx, y + 16, rx + 2, y + 16 + 40 + rand() * 50)
        rg.addColorStop(0, 'rgba(150,62,24,0.42)')
        rg.addColorStop(1, 'rgba(150,62,24,0)')
        ctx.fillStyle = rg
        ctx.fillRect(rx - 4, y + 14, 8 + rand() * 5, 90)
      }
      // hazard corner mark
      ctx.fillStyle = 'rgba(224,142,28,0.7)'
      ctx.beginPath()
      ctx.moveTo(x + 10, y + 104)
      ctx.lineTo(x + 24, y + 104)
      ctx.lineTo(x + 10, y + 118)
      ctx.fill()
    }
  }
  speckle(ctx, S, S, 3800, 0.4, 0.08, 91)
  // dark bottom grime
  const grime = ctx.createLinearGradient(0, 0, 0, S)
  grime.addColorStop(0, 'rgba(0,0,0,0)')
  grime.addColorStop(1, 'rgba(0,0,0,0.38)')
  ctx.fillStyle = grime
  ctx.fillRect(0, 0, S, S)
  return toTexture(c)
}

/* ---------------------------- PILLAR ------------------------------ */
function paintPillar () {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(9191)
  ctx.fillStyle = '#0d090c'
  ctx.fillRect(0, 0, S, S)
  // stacked huge blocks
  for (let r = 0; r < 4; r++) {
    const y = r * 64
    const g = ctx.createLinearGradient(0, y, 0, y + 64)
    g.addColorStop(0, '#34282c')
    g.addColorStop(0.5, '#261c20')
    g.addColorStop(1, '#1a1216')
    ctx.fillStyle = g
    ctx.fillRect(2, y + 2, S - 4, 60)
    ctx.fillStyle = 'rgba(0,0,0,0.55)'
    ctx.fillRect(0, y + 60, S, 4)
    ctx.fillStyle = 'rgba(255,170,130,0.08)'
    ctx.fillRect(0, y + 2, S, 2)
  }
  // vertical flutes
  for (let i = 0; i < 8; i++) {
    const x = 10 + i * 31
    ctx.fillStyle = 'rgba(0,0,0,0.26)'
    ctx.fillRect(x, 4, 7, S - 8)
    ctx.fillStyle = 'rgba(255,180,140,0.06)'
    ctx.fillRect(x + 7, 4, 2, S - 8)
  }
  // carved glowing sigils column
  const drawSigil = (cy) => {
    ctx.save()
    ctx.shadowColor = '#ff5a1c'
    ctx.shadowBlur = 14
    ctx.strokeStyle = '#ff7a2b'
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(118, cy - 22); ctx.lineTo(138, cy - 22); ctx.lineTo(128, cy + 4); ctx.closePath(); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(128, cy + 4); ctx.lineTo(128, cy + 24); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(112, cy + 12); ctx.lineTo(144, cy + 12); ctx.stroke()
    ctx.beginPath(); ctx.arc(128, cy - 30, 5, 0, 7); ctx.stroke()
    ctx.restore()
    ctx.save()
    ctx.strokeStyle = '#ffd08a'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(118, cy - 22); ctx.lineTo(138, cy - 22); ctx.lineTo(128, cy + 4); ctx.closePath(); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(128, cy + 4); ctx.lineTo(128, cy + 24); ctx.stroke()
    ctx.restore()
  }
  drawSigil(70)
  drawSigil(188)
  speckle(ctx, S, S, 4200, 0.42, 0.08, 17)
  return toTexture(c)
}

/* ----------------------------- FLOOR ------------------------------ */
function paintFloor () {
  const S = 512
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(8080)
  ctx.fillStyle = '#09070a'
  ctx.fillRect(0, 0, S, S)
  const T = 128
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const x = tx * T
      const y = ty * T
      const v = rand()
      const g = ctx.createLinearGradient(x, y, x + T, y + T)
      const b = 29 + Math.floor(v * 17)
      g.addColorStop(0, `rgb(${b + 18},${b + 2},${b + 6})`)
      g.addColorStop(0.5, `rgb(${b + 3},${b - 7},${b - 3})`)
      g.addColorStop(1, `rgb(${b - 10},${b - 15},${b - 10})`)
      ctx.fillStyle = g
      // irregular rounded slab
      const pad = 4 + rand() * 3
      ctx.beginPath()
      ctx.moveTo(x + pad + rand() * 6, y + pad)
      ctx.lineTo(x + T - pad - rand() * 6, y + pad + rand() * 3)
      ctx.lineTo(x + T - pad, y + T - pad - rand() * 5)
      ctx.lineTo(x + pad + rand() * 4, y + T - pad)
      ctx.closePath()
      ctx.fill()
      // slab edge light
      ctx.strokeStyle = 'rgba(255,170,135,0.10)'
      ctx.lineWidth = 2
      ctx.stroke()
      // fissures
      if (rand() > 0.35) {
        ctx.strokeStyle = 'rgba(4,2,3,0.8)'
        ctx.lineWidth = 1.5 + rand() * 1.5
        ctx.beginPath()
        let px = x + 20 + rand() * 80
        let py = y + 10 + rand() * 20
        ctx.moveTo(px, py)
        for (let k = 0; k < 5; k++) {
          px += (rand() - 0.5) * 34
          py += 12 + rand() * 12
          ctx.lineTo(px, py)
        }
        ctx.stroke()
      }
      // raised studs
      if (rand() > 0.55) {
        const sx = x + 32 + rand() * 64
        const sy = y + 32 + rand() * 64
        ctx.fillStyle = 'rgba(0,0,0,0.5)'
        ctx.beginPath(); ctx.arc(sx, sy, 4, 0, 7); ctx.fill()
        ctx.fillStyle = 'rgba(120,95,95,0.45)'
        ctx.beginPath(); ctx.arc(sx - 1, sy - 1, 2.2, 0, 7); ctx.fill()
      }
    }
  }
  // old blood and ember glow stains
  for (let i = 0; i < 10; i++) {
    const x = rand() * S
    const y = rand() * S
    const r = 16 + rand() * 42
    const g = ctx.createRadialGradient(x, y, 1, x, y, r)
    if (rand() > 0.45) {
      g.addColorStop(0, 'rgba(92,14,12,0.42)')
      g.addColorStop(1, 'rgba(92,14,12,0)')
    } else {
      g.addColorStop(0, 'rgba(140,48,16,0.22)')
      g.addColorStop(1, 'rgba(140,48,16,0)')
    }
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  speckle(ctx, S, S, 13000, 0.44, 0.07, 55)
  return toTexture(c)
}

/* ----------------------------- CRATE ------------------------------ */
function paintCrate () {
  const S = 256
  const c = canvas(S, S)
  const ctx = c.getContext('2d')
  const rand = rng(606)
  ctx.fillStyle = '#14161c'
  ctx.fillRect(0, 0, S, S)
  // inset panel
  const g = ctx.createLinearGradient(0, 0, 0, S)
  g.addColorStop(0, '#30343f')
  g.addColorStop(0.5, '#20232c')
  g.addColorStop(1, '#12141a')
  ctx.fillStyle = g
  ctx.fillRect(16, 16, S - 32, S - 32)
  // riveted frame
  ctx.strokeStyle = '#4a4f5c'
  ctx.lineWidth = 18
  ctx.strokeRect(9, 9, S - 18, S - 18)
  ctx.strokeStyle = 'rgba(0,0,0,0.6)'
  ctx.lineWidth = 4
  ctx.strokeRect(18, 18, S - 36, S - 36)
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'
  ctx.lineWidth = 2
  ctx.strokeRect(2, 2, S - 4, S - 4)
  const riv = []
  for (let i = 0; i < 6; i++) { riv.push([12 + i * 46, 10], [12 + i * 46, S - 11]) }
  for (let i = 1; i < 5; i++) { riv.push([10, 12 + i * 47], [S - 11, 12 + i * 47]) }
  for (const [rx, ry] of riv) {
    ctx.fillStyle = '#0a0b0f'
    ctx.beginPath(); ctx.arc(rx, ry, 4.5, 0, 7); ctx.fill()
    ctx.fillStyle = '#737a8c'
    ctx.beginPath(); ctx.arc(rx - 0.8, ry - 0.9, 2.4, 0, 7); ctx.fill()
  }
  // hazard chevrons
  ctx.save()
  ctx.beginPath(); ctx.rect(24, 92, S - 48, 62); ctx.clip()
  ctx.fillStyle = '#d99a1d'
  ctx.fillRect(24, 92, S - 48, 62)
  ctx.fillStyle = '#121216'
  for (let x = -80; x < S + 80; x += 44) {
    ctx.beginPath()
    ctx.moveTo(x, 154); ctx.lineTo(x + 46, 92); ctx.lineTo(x + 68, 92); ctx.lineTo(x + 22, 154)
    ctx.closePath(); ctx.fill()
  }
  // wear on the hazard band
  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = `rgba(20,18,20,${0.15 + rand() * 0.35})`
    ctx.fillRect(24 + rand() * (S - 48), 92 + rand() * 62, 2 + rand() * 8, 1 + rand() * 3)
  }
  ctx.restore()
  ctx.strokeStyle = 'rgba(0,0,0,0.75)'
  ctx.lineWidth = 4
  ctx.strokeRect(24, 92, S - 48, 62)
  // stencil
  ctx.save()
  ctx.font = '900 26px "Arial Black", Impact, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(210,205,190,0.7)'
  ctx.fillText('HELL-09', S / 2, 70)
  ctx.font = '700 15px monospace'
  ctx.fillStyle = 'rgba(210,205,190,0.5)'
  ctx.fillText('ОПАСНЫЙ ГРУЗ', S / 2, 190)
  ctx.restore()
  // scratches
  for (let i = 0; i < 44; i++) {
    const x = 24 + rand() * 208
    const y = 24 + rand() * 208
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.25)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 26, y + (rand() - 0.5) * 26); ctx.stroke()
  }
  speckle(ctx, S, S, 2600, 0.45, 0.08, 606)
  return toTexture(c)
}

export { rng, canvas, toTexture, paintStone, paintMetal, paintPillar, paintFloor, paintCrate }
