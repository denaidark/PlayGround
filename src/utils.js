import * as THREE from '../vendor/three.module.min.js'

export const TAU = Math.PI * 2

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
export const lerp = (a, b, t) => a + (b - a) * t
export const invLerp = (a, b, value) => clamp((value - a) / (b - a), 0, 1)
export const damp = (current, target, lambda, dt) => lerp(current, target, 1 - Math.exp(-lambda * dt))
export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}
export const easeOutCubic = t => 1 - Math.pow(1 - t, 3)
export const easeInCubic = t => t * t * t
export const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const easeOutQuint = t => 1 - Math.pow(1 - t, 5)
export const randRange = (rng, min, max) => min + rng() * (max - min)
export const randInt = (rng, min, max) => Math.floor(randRange(rng, min, max + 1))

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function formatNumber(value) {
  return Math.round(value).toLocaleString('en-US')
}

export function canvasTexture(canvas, { srgb = true } = {}) {
  const texture = new THREE.CanvasTexture(canvas)
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/** Soft white radial glow. Tint it with material.color. */
export function makeGlowTexture(size = 128, stops) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  const fallback = [
    [0, 'rgba(255,255,255,1)'],
    [0.16, 'rgba(255,255,255,0.92)'],
    [0.36, 'rgba(255,255,255,0.42)'],
    [0.68, 'rgba(255,255,255,0.1)'],
    [1, 'rgba(255,255,255,0)'],
  ]
  for (const [offset, color] of stops || fallback) gradient.addColorStop(offset, color)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return canvasTexture(canvas)
}

export function makeStarTexture(size = 64) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.2, 'rgba(255,255,255,0.85)')
  gradient.addColorStop(0.45, 'rgba(200,225,255,0.25)')
  gradient.addColorStop(1, 'rgba(160,200,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return canvasTexture(canvas)
}

/** Photovoltaic blanket texture: deep blue cells, silver bus bars, warm frame. */
export function makeSolarPanelTexture(damaged = false) {
  const width = 256
  const height = 512
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  const base = ctx.createLinearGradient(0, 0, width, height)
  base.addColorStop(0, damaged ? '#071426' : '#0a1c46')
  base.addColorStop(0.45, damaged ? '#0c213c' : '#12377f')
  base.addColorStop(0.55, damaged ? '#0a1d33' : '#0e2d6a')
  base.addColorStop(1, damaged ? '#050d18' : '#061331')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, width, height)

  const cols = 6
  const rows = 14
  const pad = 12
  const cellW = (width - pad * 2) / cols
  const cellH = (height - pad * 2) / rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * cellW
      const y = pad + r * cellH
      const cellGrad = ctx.createLinearGradient(x, y, x + cellW, y + cellH)
      const glint = (r * 7 + c * 3) % 11 === 0
      cellGrad.addColorStop(0, damaged ? '#123252' : glint ? '#2c66c9' : '#123b8c')
      cellGrad.addColorStop(0.5, damaged ? '#0b2038' : glint ? '#1c4da8' : '#0a2460')
      cellGrad.addColorStop(1, damaged ? '#071627' : '#071b4d')
      ctx.fillStyle = cellGrad
      ctx.fillRect(x + 1.2, y + 1.2, cellW - 2.4, cellH - 2.4)
      ctx.strokeStyle = 'rgba(160,195,255,0.16)'
      ctx.lineWidth = 1
      ctx.strokeRect(x + 1.2, y + 1.2, cellW - 2.4, cellH - 2.4)
      // thin silver fingers
      ctx.strokeStyle = 'rgba(190,215,255,0.2)'
      ctx.lineWidth = 0.6
      for (let k = 1; k < 3; k++) {
        ctx.beginPath()
        ctx.moveTo(x + 2, y + (cellH * k) / 3)
        ctx.lineTo(x + cellW - 2, y + (cellH * k) / 3)
        ctx.stroke()
      }
    }
  }
  // bus bars
  ctx.fillStyle = 'rgba(205,220,240,0.5)'
  for (const c of [0, cols / 2, cols]) {
    const x = pad + c * cellW
    ctx.fillRect(x - 1.5, pad - 4, 3, height - pad * 2 + 8)
  }
  ctx.fillStyle = 'rgba(225,232,242,0.55)'
  for (const r of [0, rows]) {
    const y = pad + r * cellH
    ctx.fillRect(pad - 4, y - 2, width - pad * 2 + 8, 4)
  }
  // metallic frame
  ctx.strokeStyle = '#aeb6bf'
  ctx.lineWidth = 8
  ctx.strokeRect(4, 4, width - 8, height - 8)
  ctx.strokeStyle = 'rgba(255,238,204,0.55)'
  ctx.lineWidth = 2
  ctx.strokeRect(8, 8, width - 16, height - 16)

  if (damaged) {
    ctx.strokeStyle = 'rgba(255,130,60,0.8)'
    ctx.lineWidth = 2
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      let x = 30 + i * 42
      let y = 40 + ((i * 71) % 90)
      ctx.moveTo(x, y)
      for (let k = 0; k < 4; k++) {
        x += ((i + k) % 2 ? 1 : -1) * (16 + k * 5)
        y += 65 + k * 18
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
  }
  return canvasTexture(canvas)
}

export function makeRadiatorTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const grad = ctx.createLinearGradient(0, 0, 128, 0)
  grad.addColorStop(0, '#b9bdc2')
  grad.addColorStop(0.5, '#f4f2ea')
  grad.addColorStop(1, '#c7cace')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 256)
  ctx.strokeStyle = 'rgba(52,62,74,0.42)'
  ctx.lineWidth = 4
  for (let y = 28; y < 256; y += 28) {
    ctx.beginPath()
    ctx.moveTo(6, y)
    ctx.lineTo(122, y)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(70,80,92,0.6)'
  ctx.lineWidth = 8
  ctx.strokeRect(4, 4, 120, 248)
  return canvasTexture(canvas)
}

/**
 * Holographic gate face drawn with white strokes so material.color can tint it.
 * Radial values map to a 2.6 unit visual radius. The scoring ring sits at r = 0.68.
 */
export function makeGateFaceTexture({ target = false } = {}) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const c = size / 2
  const scale = size / (2 * 2.6)
  ctx.translate(c, c)
  ctx.strokeStyle = '#ffffff'
  ctx.fillStyle = '#ffffff'
  ctx.lineCap = 'round'

  // outer faint range ring
  ctx.globalAlpha = 0.35
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(0, 0, 2.46 * scale, 0, TAU)
  ctx.stroke()

  // tick marks around the ring
  ctx.globalAlpha = 0.55
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * TAU
    const major = i % 6 === 0
    const r0 = 2.18 * scale
    const r1 = (major ? 2.38 : 2.28) * scale
    ctx.lineWidth = major ? 3 : 1.5
    ctx.beginPath()
    ctx.moveTo(Math.cos(angle) * r0, Math.sin(angle) * r0)
    ctx.lineTo(Math.cos(angle) * r1, Math.sin(angle) * r1)
    ctx.stroke()
  }

  // dashed scoring rings
  ctx.setLineDash([7, 9])
  ctx.globalAlpha = target ? 0.85 : 0.6
  ctx.lineWidth = target ? 4 : 3
  ctx.beginPath()
  ctx.arc(0, 0, 1.3 * scale, 0, TAU)
  ctx.stroke()
  ctx.setLineDash([4, 7])
  ctx.globalAlpha = 0.9
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(0, 0, 0.68 * scale, 0, TAU)
  ctx.stroke()
  ctx.setLineDash([])

  // center reticle
  ctx.globalAlpha = 0.9
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(-0.32 * scale, 0)
  ctx.lineTo(0.32 * scale, 0)
  ctx.moveTo(0, -0.32 * scale)
  ctx.lineTo(0, 0.32 * scale)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(0, 0, 10, 0, TAU)
  ctx.stroke()

  // crosshair arms reaching to the outer edge
  ctx.globalAlpha = 0.3
  ctx.lineWidth = 2
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * TAU + Math.PI / 4
    ctx.beginPath()
    ctx.moveTo(Math.cos(angle) * 1.42 * scale, Math.sin(angle) * 1.42 * scale)
    ctx.lineTo(Math.cos(angle) * 2.12 * scale, Math.sin(angle) * 2.12 * scale)
    ctx.stroke()
  }

  // corner chevrons
  ctx.globalAlpha = 0.75
  ctx.lineWidth = 4
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    ctx.beginPath()
    ctx.moveTo(sx * 1.98 * scale, sy * 1.62 * scale)
    ctx.lineTo(sx * 2.36 * scale, sy * 1.62 * scale)
    ctx.lineTo(sx * 2.36 * scale, sy * 1.24 * scale)
    ctx.stroke()
  }

  if (target) {
    // bold inward chevrons and a hazard-striped orbital ring
    ctx.globalAlpha = 0.95
    ctx.lineWidth = 8
    for (let i = 0; i < 4; i++) {
      ctx.save()
      ctx.rotate((i / 4) * TAU)
      ctx.beginPath()
      ctx.moveTo(0.95 * scale, -0.34 * scale)
      ctx.lineTo(1.55 * scale, 0)
      ctx.lineTo(0.95 * scale, 0.34 * scale)
      ctx.stroke()
      ctx.restore()
    }
  }

  return canvasTexture(canvas)
}

export function makeLabelTexture(text, { color = '#ffffff', font = '700 84px Rajdhani, sans-serif', letterSpacing = '10px' } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.font = font
  if ('letterSpacing' in ctx) ctx.letterSpacing = letterSpacing
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = color
  ctx.shadowBlur = 18
  ctx.fillStyle = color
  ctx.fillText(text, 256, 68)
  ctx.shadowBlur = 0
  ctx.fillStyle = 'rgba(255,255,255,0.92)'
  ctx.fillText(text, 256, 68)
  return canvasTexture(canvas)
}

/** Fiery puff texture for explosion / plasma sprites. */
export function makeFireTexture(seed = 1) {
  const rng = mulberry32(seed * 9973 + 17)
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, size, size)
  const blobs = 16
  for (let i = 0; i < blobs; i++) {
    const angle = rng() * TAU
    const radius = Math.pow(rng(), 0.7) * 74
    const x = size / 2 + Math.cos(angle) * radius
    const y = size / 2 + Math.sin(angle) * radius
    const r = 26 + rng() * 46
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
    const heat = rng()
    const inner = heat > 0.72 ? 'rgba(255,248,210,0.95)' : heat > 0.38 ? 'rgba(255,190,82,0.9)' : 'rgba(255,106,38,0.8)'
    const mid = heat > 0.72 ? 'rgba(255,190,72,0.75)' : 'rgba(240,84,20,0.55)'
    grad.addColorStop(0, inner)
    grad.addColorStop(0.48, mid)
    grad.addColorStop(1, 'rgba(120,22,4,0)')
    ctx.fillStyle = grad
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  // darken outer edge softly so the sprite reads as a cloud
  const edge = ctx.createRadialGradient(size / 2, size / 2, 54, size / 2, size / 2, 124)
  edge.addColorStop(0, 'rgba(8,5,4,0)')
  edge.addColorStop(0.7, 'rgba(8,5,4,0.14)')
  edge.addColorStop(1, 'rgba(8,5,4,0)')
  ctx.fillStyle = edge
  ctx.fillRect(0, 0, size, size)
  return canvasTexture(canvas)
}

export function makeSmokeTexture(seed = 1) {
  const rng = mulberry32(seed * 7919 + 5)
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, size, size)
  for (let i = 0; i < 12; i++) {
    const x = size / 2 + (rng() - 0.5) * 56
    const y = size / 2 + (rng() - 0.5) * 56
    const r = 20 + rng() * 30
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(255,255,255,0.42)')
    g.addColorStop(0.55, 'rgba(255,255,255,0.16)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  return canvasTexture(canvas)
}

/** Fallback procedural Earth so the scene still renders if a texture fails. */
export function makeFallbackEarthTextures() {
  const day = document.createElement('canvas')
  day.width = 1024
  day.height = 512
  const dctx = day.getContext('2d')
  const ocean = dctx.createLinearGradient(0, 0, 0, 512)
  ocean.addColorStop(0, '#0d3563')
  ocean.addColorStop(0.5, '#0b4f8a')
  ocean.addColorStop(1, '#0b2e55')
  dctx.fillStyle = ocean
  dctx.fillRect(0, 0, 1024, 512)
  const rng = mulberry32(42)
  for (let i = 0; i < 26; i++) {
    const x = rng() * 1024
    const y = 70 + rng() * 370
    dctx.fillStyle = `rgba(${40 + rng() * 40}, ${90 + rng() * 50}, ${35 + rng() * 30}, ${0.5 + rng() * 0.4})`
    dctx.beginPath()
    dctx.ellipse(x, y, 35 + rng() * 95, 18 + rng() * 55, rng() * Math.PI, 0, TAU)
    dctx.fill()
  }
  const ice = dctx.createLinearGradient(0, 0, 0, 512)
  ice.addColorStop(0, 'rgba(235,245,255,0.95)')
  ice.addColorStop(0.1, 'rgba(235,245,255,0)')
  ice.addColorStop(0.9, 'rgba(235,245,255,0)')
  ice.addColorStop(1, 'rgba(235,245,255,0.95)')
  dctx.fillStyle = ice
  dctx.fillRect(0, 0, 1024, 512)

  const night = document.createElement('canvas')
  night.width = 1024
  night.height = 512
  const nctx = night.getContext('2d')
  nctx.fillStyle = '#000'
  nctx.fillRect(0, 0, 1024, 512)
  for (let i = 0; i < 900; i++) {
    const x = rng() * 1024
    const y = 70 + rng() * 370
    nctx.fillStyle = `rgba(255, ${180 + rng() * 60}, ${90 + rng() * 60}, ${0.25 + rng() * 0.6})`
    nctx.fillRect(x, y, 1 + rng() * 2, 1 + rng() * 2)
  }
  return { day: canvasTexture(day), night: canvasTexture(night) }
}

/** Vertical/horizontal scan gradient for the global overlay is CSS; this is an in-world sun flare texture. */
export function makeSunTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, size, size)
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.07, 'rgba(255,244,214,0.98)')
  grad.addColorStop(0.16, 'rgba(255,194,120,0.6)')
  grad.addColorStop(0.38, 'rgba(255,134,64,0.16)')
  grad.addColorStop(1, 'rgba(255,110,40,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  // diffraction spikes
  ctx.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 4; i++) {
    ctx.save()
    ctx.translate(size / 2, size / 2)
    ctx.rotate((i / 4) * Math.PI)
    const g = ctx.createLinearGradient(-size / 2, 0, size / 2, 0)
    g.addColorStop(0, 'rgba(255,220,180,0)')
    g.addColorStop(0.5, 'rgba(255,240,220,0.55)')
    g.addColorStop(1, 'rgba(255,220,180,0)')
    ctx.fillStyle = g
    ctx.fillRect(-size / 2, -1.2, size, 2.4)
    ctx.restore()
  }
  return canvasTexture(canvas)
}
