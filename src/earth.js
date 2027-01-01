import * as THREE from '../vendor/three.module.min.js'
import { TAU, makeFallbackEarthTextures, makeStarTexture, makeSunTexture, canvasTexture } from './utils.js'

export const EARTH_RADIUS = 32
export const SUN_DIRECTION = new THREE.Vector3(0.78, 0.3, 0.36).normalize()

const EARTH_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosW = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const EARTH_FRAGMENT = /* glsl */ `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform vec3 sunDir;
  uniform vec3 atmosphereColor;
  uniform float warmth;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vPosW);
    float ndl = dot(N, sunDir);
    float day = smoothstep(-0.16, 0.22, ndl);
    float lit = pow(clamp(ndl * 0.86 + 0.14, 0.0, 1.0), 0.82);

    vec3 dayCol = texture2D(dayMap, vUv).rgb;
    dayCol = pow(dayCol, vec3(1.06));
    dayCol *= mix(vec3(0.66, 0.78, 0.96), vec3(1.12, 1.04, 0.95), lit);

    vec3 nightCol = texture2D(nightMap, vUv).rgb;
    nightCol = pow(nightCol, vec3(1.35)) * vec3(1.65, 1.18, 0.64) * 2.1;
    float cityMask = 1.0 - smoothstep(-0.1, 0.14, ndl);

    vec3 col = dayCol * day * (0.22 + lit * 1.36) + nightCol * cityMask + dayCol * 0.01;
    col += vec3(1.0, 0.3, 0.1) * 0.012 * warmth;

    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
    col += atmosphereColor * fres * (0.14 + 0.9 * day);

    // thin sunset band along the day/night terminator
    float term = exp(-pow((ndl + 0.02) / 0.105, 2.0));
    col += vec3(1.0, 0.36, 0.1) * term * 0.2 * day;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`

const CLOUD_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosW = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const CLOUD_FRAGMENT = /* glsl */ `
  uniform sampler2D cloudMap;
  uniform float cloudShift;
  uniform vec3 sunDir;
  uniform float cloudOpacity;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vPosW);
    vec2 uv = vec2(fract(vUv.x + cloudShift), vUv.y);
    vec3 tex = texture2D(cloudMap, uv).rgb;
    float lum = max(tex.r, max(tex.g, tex.b));
    float density = smoothstep(0.06, 0.78, lum);
    if (density < 0.005) discard;

    float ndl = dot(N, sunDir);
    float day = smoothstep(-0.2, 0.28, ndl);
    float lit = clamp(ndl * 0.7 + 0.3, 0.0, 1.0);
    vec3 col = mix(vec3(0.1, 0.16, 0.32), vec3(1.02, 0.97, 0.9), day * (0.3 + 0.7 * lit));
    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.5);
    col += vec3(0.18, 0.42, 0.8) * fres * day * 0.55;
    float alpha = density * cloudOpacity * (0.2 + 0.8 * day);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`

const ATMO_VERTEX = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vNormalW;
  void main() {
    vNormalV = normalize(normalMatrix * normal);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const ATMO_FRAGMENT = /* glsl */ `
  uniform vec3 glowColor;
  uniform vec3 sunDir;
  uniform float intensity;
  varying vec3 vNormalV;
  varying vec3 vNormalW;
  void main() {
    float rim = pow(clamp(0.74 - dot(vNormalV, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.8);
    float sunSide = 0.35 + 0.65 * smoothstep(-0.35, 0.45, dot(normalize(vNormalW), sunDir));
    vec3 color = mix(glowColor * vec3(0.5, 0.72, 1.0), glowColor, sunSide);
    gl_FragColor = vec4(color * rim * intensity * sunSide, rim * intensity * sunSide);
    #include <colorspace_fragment>
  }
`

/**
 * Seamless procedural cloud deck (value-noise fBm with domain warping).
 * Far softer and more natural than the thresholded mask that shipped with the
 * texture pack, and it costs only a few milliseconds at boot.
 */
function makeProceduralCloudTexture() {
  const w = 768
  const h = 384
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const img = ctx.createImageData(w, h)
  const data = img.data

  let seed = 0x9e3779b9
  const rng = () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  const makeGrid = (gw, gh) => {
    const arr = new Float32Array(gw * gh)
    for (let i = 0; i < arr.length; i++) arr[i] = rng()
    return { gw, gh, arr }
  }
  const octaves = []
  for (let o = 0; o < 6; o++) {
    const gw = 6 << o
    octaves.push(makeGrid(gw, Math.max(3, gw >> 1)))
  }
  const warpA = makeGrid(8, 4)
  const warpB = makeGrid(8, 4)
  const sample = (g, u, v) => {
    const fx = u * g.gw
    const fy = Math.min(g.gh - 0.0001, Math.max(0, v * g.gh))
    const x0 = Math.floor(fx)
    const y0 = Math.floor(fy)
    const tx = fx - x0
    const ty = fy - y0
    const sx = tx * tx * (3 - 2 * tx)
    const sy = ty * ty * (3 - 2 * ty)
    const ix0 = ((x0 % g.gw) + g.gw) % g.gw
    const ix1 = (ix0 + 1) % g.gw
    const iy0 = Math.min(g.gh - 1, y0)
    const iy1 = Math.min(g.gh - 1, y0 + 1)
    const a = g.arr[iy0 * g.gw + ix0]
    const b = g.arr[iy0 * g.gw + ix1]
    const c = g.arr[iy1 * g.gw + ix0]
    const d = g.arr[iy1 * g.gw + ix1]
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy
  }

  const weights = [0.5, 0.26, 0.13, 0.065, 0.032, 0.016]
  const total = weights.reduce((sum, x) => sum + x, 0)
  for (let y = 0; y < h; y++) {
    const v = (y + 0.5) / h
    const lat = (v - 0.5) * Math.PI
    // soft equatorial / mid-latitude storm bands
    const band = 0.045 * Math.sin(lat * 5.2) + 0.03 * Math.sin(lat * 11.0 + 1.3) - 0.03 * Math.cos(lat * 2.0)
    for (let x = 0; x < w; x++) {
      const u = (x + 0.5) / w
      // gentle low-frequency warp curls the cloud banks into cyclonic swirls
      const wx = (sample(warpA, u, v) - 0.5) * 0.085 + (sample(octaves[2], u + 0.11, v + 0.31) - 0.5) * 0.03
      const wy = (sample(warpB, u + 0.41, v + 0.13) - 0.5) * 0.06 + (sample(octaves[2], u + 0.63, v + 0.07) - 0.5) * 0.02
      let value = 0
      for (let o = 0; o < octaves.length; o++) {
        const gust = 0.55 + o * 0.16
        value += sample(octaves[o], u + wx * gust + o * 0.173, v + wy * gust + o * 0.097) * weights[o]
      }
      value = value / total + band
      // shape into wispy banks: mostly clear ocean with dense storm systems
      let density = (value - 0.505) / 0.185
      density = Math.min(1, Math.max(0, density))
      density = density * density * (3 - 2 * density)
      density *= 0.92
      const shade = Math.round(Math.min(1, density) * 255)
      const i = (y * w + x) * 4
      data[i] = shade
      data[i + 1] = shade
      data[i + 2] = shade
      data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  const texture = canvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  return texture
}

export function createEarth(loader) {
  const group = new THREE.Group()
  group.name = 'earth-system'

  const uniforms = {
    dayMap: { value: null },
    nightMap: { value: null },
    sunDir: { value: SUN_DIRECTION.clone() },
    atmosphereColor: { value: new THREE.Color(0x3f8cff) },
    warmth: { value: 0 },
  }

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS, 96, 64),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: EARTH_VERTEX,
      fragmentShader: EARTH_FRAGMENT,
      depthWrite: true,
    }),
  )
  earth.name = 'earth'
  earth.renderOrder = -10
  group.add(earth)

  const cloudUniforms = {
    cloudMap: { value: null },
    cloudShift: { value: 0 },
    sunDir: { value: SUN_DIRECTION.clone() },
    cloudOpacity: { value: 0.76 },
  }
  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS * 1.012, 72, 48),
    new THREE.ShaderMaterial({
      uniforms: cloudUniforms,
      vertexShader: CLOUD_VERTEX,
      fragmentShader: CLOUD_FRAGMENT,
      transparent: true,
      depthWrite: false,
    }),
  )
  clouds.name = 'clouds'
  clouds.renderOrder = -9
  group.add(clouds)

  const atmoUniforms = {
    glowColor: { value: new THREE.Color(0x58a6ff) },
    sunDir: { value: SUN_DIRECTION.clone() },
    intensity: { value: 1.25 },
  }
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS * 1.075, 72, 48),
    new THREE.ShaderMaterial({
      uniforms: atmoUniforms,
      vertexShader: ATMO_VERTEX,
      fragmentShader: ATMO_FRAGMENT,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  )
  atmosphere.name = 'atmosphere'
  atmosphere.renderOrder = -8
  group.add(atmosphere)

  // Immediate procedural fallbacks keep the first frames alive while the photographs load.
  const fallback = makeFallbackEarthTextures()
  uniforms.dayMap.value = fallback.day
  uniforms.nightMap.value = fallback.night
  cloudUniforms.cloudMap.value = makeProceduralCloudTexture()

  const assets = {}
  const ready = { day: false, night: false, clouds: true }
  const applyFallback = which => {
    // The procedural fallbacks are already bound; keep them if a texture request fails.
    if (which === 'day' || which === 'night') {
      const fb = makeFallbackEarthTextures()
      if (!ready.day && !uniforms.dayMap.value) uniforms.dayMap.value = fb.day
      if (!ready.night && !uniforms.nightMap.value) uniforms.nightMap.value = fb.night
    } else if (which === 'clouds' && !cloudUniforms.cloudMap.value) {
      cloudUniforms.cloudMap.value = makeProceduralCloudTexture()
    }
    earth.material.needsUpdate = true
    clouds.material.needsUpdate = true
  }

  const load = (name, url, onLoad) => {
    assets[name] = loader.load(
      url,
      texture => {
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = 4
        onLoad(texture)
        ready[name] = true
      },
      undefined,
      () => {
        console.warn(`[earth] ${name} texture failed, using fallback`)
        applyFallback(name)
        ready[name] = true
      },
    )
  }

  load('day', './assets/planets/earth_atmos_2048.jpg', texture => {
    uniforms.dayMap.value = texture
    earth.material.needsUpdate = true
  })
  load('night', './assets/planets/earth_lights_2048.png', texture => {
    uniforms.nightMap.value = texture
    earth.material.needsUpdate = true
  })

  // Immediate fallbacks keep the first frames alive while the photographs stream in.
  earth.material.needsUpdate = true
  clouds.material.needsUpdate = true

  return { group, earth, clouds, atmosphere, uniforms, cloudUniforms, atmoUniforms, assets, ready, applyFallback }
}

export function createStarfield(scene, starTexture) {
  const count = 1500
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const phases = new Float32Array(count)
  let seed = 90210
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const palette = [
    [0.78, 0.87, 1.0],
    [1.0, 0.96, 0.9],
    [0.66, 0.8, 1.0],
    [1.0, 0.82, 0.62],
    [0.88, 0.92, 1.0],
  ]
  const radius = 150
  for (let i = 0; i < count; i++) {
    // concentrate a loose band of stars diagonally across the sky
    const band = rng() < 0.32
    let x, y, z
    if (band) {
      const angle = rng() * TAU
      const spread = (rng() + rng() - 1) * 0.26
      const bx = Math.cos(angle)
      const by = Math.sin(angle) * 0.55 + Math.cos(angle) * 0.45
      const bz = Math.sin(angle) * 0.8 - Math.cos(angle) * 0.25 + spread
      const len = Math.hypot(bx, by, bz) || 1
      x = (bx / len + (rng() - 0.5) * 0.1)
      y = (by / len + (rng() - 0.5) * 0.1)
      z = (bz / len)
      const l = Math.hypot(x, y, z) || 1
      x /= l
      y /= l
      z /= l
    } else {
      const theta = rng() * TAU
      const u = rng() * 2 - 1
      const s = Math.sqrt(1 - u * u)
      x = Math.cos(theta) * s
      y = u
      z = Math.sin(theta) * s
    }
    // keep the camera-facing hemisphere populated, leave scatter everywhere
    positions[i * 3] = x * radius
    positions[i * 3 + 1] = y * radius + 18
    positions[i * 3 + 2] = -Math.abs(z) * radius - 20 + (rng() < 0.15 ? 120 : 0)
    const tint = palette[Math.floor(rng() * palette.length)]
    const brightness = 0.5 + Math.pow(rng(), 2.2) * 0.9
    colors[i * 3] = tint[0] * brightness
    colors[i * 3 + 1] = tint[1] * brightness
    colors[i * 3 + 2] = tint[2] * brightness
    sizes[i] = 0.45 + Math.pow(rng(), 3) * 2.1 + (band ? 0.1 : 0)
    phases[i] = rng() * TAU
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1))

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: starTexture },
      uPixelRatio: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute float phase;
      attribute vec3 color;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vColor = color;
        vTwinkle = 0.7 + 0.3 * sin(uTime * 1.8 + phase * 7.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPixelRatio * (1.0 + 0.25 * sin(uTime * 2.1 + phase));
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float a = tex.a * vTwinkle;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vColor * a, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const stars = new THREE.Points(geometry, material)
  stars.frustumCulled = false
  stars.renderOrder = -20
  scene.add(stars)

  return {
    points: stars,
    material,
    update(time, pixelRatio = 1) {
      material.uniforms.uTime.value = time
      material.uniforms.uPixelRatio.value = pixelRatio
      stars.rotation.z = Math.sin(time * 0.05) * 0.015
    },
  }
}

export function createSun(scene) {
  const texture = makeSunTexture()
  const group = new THREE.Group()
  group.position.set(22, 12, -90)

  const makeSprite = (scale, color, opacity) => {
    const material = new THREE.SpriteMaterial({
      map: texture,
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    })
    const sprite = new THREE.Sprite(material)
    sprite.scale.setScalar(scale)
    return sprite
  }
  const halo = makeSprite(40, 0xff9a58, 0.5)
  const core = makeSprite(12, 0xfff6e6, 0.95)
  group.add(halo, core)
  group.renderOrder = -15
  halo.renderOrder = -15
  core.renderOrder = -14
  scene.add(group)
  return { group, halo, core, update(time) { halo.material.opacity = 0.46 + 0.05 * Math.sin(time * 0.7) } }
}
