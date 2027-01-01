import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ROAD_HALF, CURB_OUTER, WALL_D, mulberry32, mod } from './track.js';

export const OCEAN_Y = -3.1;
export const SUN_VIS = new THREE.Vector3(-0.92, 0.072, 0.13).normalize();
export const SUN_LIGHT = new THREE.Vector3(-0.78, 0.34, 0.20).normalize();

const FONT_DISPLAY = '"Barlow Condensed", Impact, "Arial Narrow", sans-serif';

function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  draw(x, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = opts.wrapS || THREE.ClampToEdgeWrapping;
  tex.wrapT = opts.wrapT || THREE.ClampToEdgeWrapping;
  if (opts.repeat) tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  tex.anisotropy = opts.aniso || 4;
  return tex;
}

// ---------------------------------------------------------------------------
// Sky
// ---------------------------------------------------------------------------
function createSky() {
  const geo = new THREE.SphereGeometry(1, 48, 28);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: {
      uSun: { value: SUN_VIS.clone() },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uSun;
      uniform float uTime;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.55;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(13.1, 7.7); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        float az = max(dot(normalize(vec3(d.x, 0.0001, d.z)), normalize(vec3(uSun.x, 0.0, uSun.z))), 0.0);
        vec3 zenith = vec3(0.035, 0.075, 0.26);
        vec3 upper = vec3(0.17, 0.14, 0.44);
        vec3 mid = vec3(0.55, 0.22, 0.47);
        vec3 low = vec3(1.0, 0.42, 0.36);
        vec3 horizon = vec3(1.0, 0.64, 0.36);
        vec3 col = mix(horizon, low, smoothstep(0.0, 0.12, h));
        col = mix(col, mid, smoothstep(0.09, 0.28, h));
        col = mix(col, upper, smoothstep(0.24, 0.5, h));
        col = mix(col, zenith, smoothstep(0.46, 0.9, h));
        // warm glow hugging the horizon on the sun side
        float glowBand = exp(-h * 11.0);
        col += vec3(1.0, 0.52, 0.22) * pow(az, 3.0) * glowBand * 0.42;
        col += vec3(1.0, 0.35, 0.28) * (1.0 - az) * glowBand * 0.08;
        // sun disc + halo
        float sd = max(dot(d, normalize(uSun)), 0.0);
        float angle = acos(clamp(dot(d, normalize(uSun)), -1.0, 1.0));
        float disc = smoothstep(0.04, 0.034, angle);
        float halo = pow(sd, 26.0) * 0.55 + pow(sd, 160.0) * 1.2 + pow(sd, 900.0) * 3.0;
        col += vec3(1.0, 0.76, 0.46) * halo;
        col = mix(col, vec3(1.0, 0.9, 0.66) * 2.6, disc);
        // stretched sunset clouds
        if (d.y > 0.008) {
          vec2 uv = d.xz / (d.y + 0.16);
          float n = fbm(uv * vec2(0.62, 1.35) + vec2(uTime * 0.006, 0.0));
          float n2 = fbm(uv * vec2(1.3, 3.4) + vec2(8.0, uTime * 0.003));
          float c = smoothstep(0.52, 0.79, n * 0.72 + n2 * 0.28);
          c *= smoothstep(0.012, 0.09, d.y) * (1.0 - smoothstep(0.3, 0.56, d.y));
          vec3 cloudDark = vec3(0.32, 0.19, 0.38);
          vec3 cloudLit = vec3(1.0, 0.55, 0.42);
          float lit = smoothstep(0.22, 0.78, 1.0 - abs(d.y - 0.06) * 3.6) * (0.35 + 0.65 * pow(az, 1.4));
          vec3 cc = mix(cloudDark, cloudLit, clamp(lit, 0.0, 1.0));
          cc += vec3(1.0, 0.62, 0.34) * pow(sd, 8.0) * 0.35;
          col = mix(col, cc, c * 0.86);
        }
        col = mix(col, vec3(0.78, 0.36, 0.33), smoothstep(0.0, -0.12, d.y));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  return mesh;
}

// ---------------------------------------------------------------------------
// Ocean
// ---------------------------------------------------------------------------
function createOcean() {
  const geo = new THREE.PlaneGeometry(4200, 4200, 130, 130);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSun: { value: SUN_VIS.clone() },
    },
    vertexShader: /* glsl */`
      uniform float uTime;
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying float vH;
      void wave(vec2 p, out float h, out vec2 grad) {
        float t = uTime;
        h = sin(p.x * 0.045 + t * 0.72) * 0.42
          + sin(p.y * 0.062 + t * 0.58) * 0.26
          + sin((p.x + p.y) * 0.027 - t * 0.4) * 0.38
          + sin((p.x - p.y * 0.6) * 0.13 + t * 1.15) * 0.09;
        grad = vec2(
          cos(p.x * 0.045 + t * 0.72) * 0.42 * 0.045 + cos((p.x + p.y) * 0.027 - t * 0.4) * 0.38 * 0.027 + cos((p.x - p.y * 0.6) * 0.13 + t * 1.15) * 0.09 * 0.13,
          cos(p.y * 0.062 + t * 0.58) * 0.26 * 0.062 + cos((p.x + p.y) * 0.027 - t * 0.4) * 0.38 * 0.027 - cos((p.x - p.y * 0.6) * 0.13 + t * 1.15) * 0.09 * 0.06
        );
      }
      void main() {
        vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
        float h; vec2 grad;
        wave(p.xz, h, grad);
        p.y += h;
        vWorld = p;
        vNormal = normalize(vec3(-grad.x, 1.0, -grad.y));
        vH = h;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uTime;
      uniform vec3 uSun;
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying float vH;
      void main() {
        vec3 V = normalize(cameraPosition - vWorld);
        vec3 N = normalize(vNormal);
        // add fine ripples to the normal for sparkling reflections
        vec2 q = vWorld.xz;
        float r1 = sin(q.x * 0.55 + q.y * 0.35 + uTime * 1.8) * 0.5 + sin(q.x * 0.31 - q.y * 0.62 - uTime * 1.3) * 0.5;
        float r2 = cos(q.x * 0.43 + q.y * 0.71 + uTime * 2.1) * 0.5 + sin(-q.x * 0.52 + q.y * 0.28 + uTime * 1.6) * 0.5;
        N = normalize(N + vec3(r1, 0.0, r2) * 0.075);

        vec3 deep = vec3(0.008, 0.055, 0.115);
        vec3 shallow = vec3(0.022, 0.235, 0.265);
        vec3 base = mix(deep, shallow, clamp(0.46 + vH * 0.35, 0.0, 1.0));
        // turquoise lift on wave faces turned toward the light
        base += vec3(0.02, 0.12, 0.11) * max(dot(N, normalize(vec3(0.2, 0.8, 0.1))), 0.0) * 0.55;

        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
        vec3 R = reflect(-V, N);
        float sunRef = max(dot(R, normalize(uSun)), 0.0);
        // warm horizon reflection
        vec3 refl = mix(vec3(1.0, 0.45, 0.33), vec3(1.0, 0.66, 0.38), pow(sunRef, 1.5));
        vec3 col = mix(base, refl, clamp(fres * 0.82 + 0.06, 0.0, 1.0));

        // sun glitter path
        col += vec3(1.0, 0.56, 0.30) * pow(sunRef, 12.0) * 0.5;
        col += vec3(1.0, 0.76, 0.48) * pow(sunRef, 90.0) * 1.7;
        col += vec3(1.0, 0.86, 0.64) * pow(max(dot(R, normalize(uSun)), 0.0), 900.0) * 5.0;

        // shallow turquoise edge near shore (world height relative to water)
        float shore = smoothstep(0.35, 0.0, abs(vWorld.y + 3.1 - 0.0)) * 0.0;
        float dist = length(cameraPosition.xz - vWorld.xz);
        float fade = smoothstep(180.0, 950.0, dist);
        col = mix(col, vec3(0.92, 0.48, 0.36), fade * 0.72);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = OCEAN_Y;
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

// ---------------------------------------------------------------------------
// Road textures and meshes
// ---------------------------------------------------------------------------
function roadTexture(aniso) {
  return canvasTexture(512, 512, (x, w, h) => {
    x.fillStyle = '#272a33'; x.fillRect(0, 0, w, h);
    // asphalt grain
    const rnd = mulberry32(4117);
    for (let i = 0; i < 5200; i++) {
      const g = 120 + Math.floor(rnd() * 110);
      x.fillStyle = `rgba(${g},${g},${g + 6},${0.035 + rnd() * 0.075})`;
      const s = 1 + rnd() * 2.4;
      x.fillRect(rnd() * w, rnd() * h, s, s);
    }
    // broad tonal bands + racing groove
    const grad = x.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, 'rgba(0,0,0,0.20)');
    grad.addColorStop(0.10, 'rgba(0,0,0,0.0)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0.10)');
    grad.addColorStop(0.90, 'rgba(0,0,0,0.0)');
    grad.addColorStop(1.0, 'rgba(0,0,0,0.20)');
    x.fillStyle = grad; x.fillRect(0, 0, w, h);
    // darker tyre lines
    for (const fx of [0.29, 0.38, 0.62, 0.71]) {
      const g2 = x.createLinearGradient((fx - 0.045) * w, 0, (fx + 0.045) * w, 0);
      g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.5, 'rgba(0,0,0,0.18)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g2; x.fillRect((fx - 0.05) * w, 0, 0.1 * w, h);
    }
    // worn patches
    const rnd2 = mulberry32(912);
    for (let i = 0; i < 8; i++) {
      x.fillStyle = `rgba(10,12,18,${0.05 + rnd2() * 0.06})`;
      x.beginPath(); x.ellipse(0.2 * w + rnd2() * 0.6 * w, rnd2() * h, 22 + rnd2() * 38, 12 + rnd2() * 25, rnd2() * 3, 0, 7); x.fill();
    }
    // painted edge lines
    x.fillStyle = 'rgba(255,246,228,0.92)';
    x.fillRect(0.038 * w, 0, 0.02 * w, h);
    x.fillRect(0.942 * w, 0, 0.02 * w, h);
    x.fillStyle = 'rgba(0,0,0,0.25)';
    x.fillRect(0.058 * w, 0, 0.006 * w, h);
    x.fillRect(0.936 * w, 0, 0.006 * w, h);
    // centre dash (one 3 m dash per 12 m tile)
    x.fillStyle = 'rgba(255,213,138,0.78)';
    x.fillRect(w * 0.493, 36, w * 0.014, 132);
    x.fillStyle = 'rgba(255,255,255,0.05)';
    x.fillRect(0, 0, w, 8); x.fillRect(0, 254, w, 6);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.RepeatWrapping, aniso });
}

function curbTexture() {
  return canvasTexture(32, 64, (x, w, h) => {
    x.fillStyle = '#f8ead4'; x.fillRect(0, 0, w, h / 2);
    x.fillStyle = '#f1523a'; x.fillRect(0, h / 2, w, h / 2);
    x.fillStyle = 'rgba(0,0,0,0.16)'; x.fillRect(0, h / 2 - 2, w, 4);
    x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(0, 0, w, 5);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.RepeatWrapping, aniso: 8 });
}

function barrierTexture(aniso) {
  return canvasTexture(1024, 128, (x, w, h) => {
    const panels = [
      { bg: '#0f1d38', fg: '#fff1dc', text: 'COSTA SOL' },
      { bg: '#f0523a', fg: '#fff5e6', text: 'GRAND PRIX' },
      { bg: '#0e9e98', fg: '#fff7e8', text: 'AURELIA' },
      { bg: '#f6b83f', fg: '#10203c', text: 'VELOCE' },
    ];
    const pw = w / 4;
    panels.forEach((p, i) => {
      x.fillStyle = p.bg; x.fillRect(i * pw, 0, pw, h);
      x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(i * pw, 0, pw, 10);
      x.fillStyle = 'rgba(0,0,0,0.24)'; x.fillRect(i * pw, h - 14, pw, 14);
      x.fillStyle = 'rgba(255,255,255,0.22)'; x.fillRect(i * pw + pw - 5, 0, 5, h);
      x.font = `italic 900 70px ${FONT_DISPLAY}`;
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = p.fg;
      x.fillText(p.text, i * pw + pw / 2, h / 2 + 4);
      // small chevrons
      x.fillStyle = p.fg; x.globalAlpha = 0.8;
      x.beginPath(); x.moveTo(i * pw + 16, 34); x.lineTo(i * pw + 34, 48); x.lineTo(i * pw + 16, 62); x.closePath(); x.fill();
      x.globalAlpha = 1;
    });
  }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping, aniso });
}

function railTexture() {
  return canvasTexture(64, 16, (x, w, h) => {
    x.fillStyle = '#f7e9d4'; x.fillRect(0, 0, w / 2, h);
    x.fillStyle = '#ef5038'; x.fillRect(w / 2, 0, w / 2, h);
  }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping, aniso: 4 });
}

function checkerTexture(cols, rows) {
  return canvasTexture(cols * 32, rows * 32, (x, w, h) => {
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      x.fillStyle = (r + c) % 2 ? '#f8ecd8' : '#101a2c';
      x.fillRect(c * 32, r * 32, 32, 32);
    }
  }, { aniso: 8 });
}

function bannerTexture() {
  return canvasTexture(2048, 144, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#132548'); g.addColorStop(1, '#0a1428');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    // checker bands at both ends
    const cell = 24;
    for (let r = 0; r < h / cell; r++) for (let c = 0; c < 8; c++) {
      x.fillStyle = (r + c) % 2 ? '#10203c' : '#fff1da';
      x.fillRect(c * cell, r * cell, cell, cell);
      x.fillRect(w - (c + 1) * cell, r * cell, cell, cell);
    }
    // coral accent rules
    x.fillStyle = '#f0523a'; x.fillRect(230, 0, 26, h); x.fillRect(w - 256, 0, 26, h);
    // title
    x.textBaseline = 'middle';
    x.font = `italic 900 104px ${FONT_DISPLAY}`;
    const a = 'COSTA SOL', b = 'GRAND PRIX';
    const wa = x.measureText(a).width, wb = x.measureText(b).width;
    const total = wa + wb + 46;
    let sx = (w - total) / 2;
    x.fillStyle = '#fff1da'; x.textAlign = 'left'; x.fillText(a, sx, h / 2 + 6);
    sx += wa + 30;
    x.fillStyle = '#ff6a45'; x.fillText('·', sx - 6, h / 2 + 4);
    sx += 28;
    x.fillStyle = '#ff6a45'; x.fillText(b, sx, h / 2 + 6);
    // trim
    x.fillStyle = '#ffb44a'; x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5);
  }, { aniso: 8 });
}

function fasciaTexture(text, bg = '#10203c', fg = '#fff1da', accent = '#ffb44a') {
  return canvasTexture(1024, 96, (x, w, h) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.fillStyle = accent; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6);
    x.font = `italic 900 66px ${FONT_DISPLAY}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = fg;
    x.fillText(text, w / 2, h / 2 + 5);
    for (const cx of [80, w - 80]) {
      x.beginPath(); x.moveTo(cx - 22, h / 2); x.lineTo(cx, h / 2 - 20); x.lineTo(cx + 22, h / 2); x.lineTo(cx, h / 2 + 20); x.closePath();
      x.fillStyle = accent; x.fill();
    }
  }, { aniso: 8 });
}

function buildRoad(track, scene, quality) {
  const SEG = track.n;
  // --- asphalt ribbon ---
  {
    const pos = new Float32Array((SEG + 1) * 2 * 3);
    const uv = new Float32Array((SEG + 1) * 2 * 2);
    const idx = [];
    for (let i = 0; i <= SEG; i++) {
      const s = i === SEG ? 0 : i * track.ds;
      const si = i === SEG ? track.length : i * track.ds;
      const c = track.sample(s);
      const y = c.y + 0.045;
      const rx = c.cos, rz = -c.sin;
      const o = i * 6;
      pos[o] = c.x - rx * ROAD_HALF; pos[o + 1] = y; pos[o + 2] = c.z - rz * ROAD_HALF;
      pos[o + 3] = c.x + rx * ROAD_HALF; pos[o + 4] = y; pos[o + 5] = c.z + rz * ROAD_HALF;
      const uo = i * 4;
      uv[uo] = 0; uv[uo + 1] = si / 12; uv[uo + 2] = 1; uv[uo + 3] = si / 12;
      if (i < SEG) {
        const a = i * 2, b = a + 1, d = a + 2, e = a + 3;
        idx.push(a, d, b, b, d, e);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ map: roadTexture(quality.aniso), roughness: 0.78, metalness: 0.06 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // --- curbs ---
  {
    const tex = curbTexture();
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0.02 });
    for (const side of [-1, 1]) {
      const pos = new Float32Array((SEG + 1) * 2 * 3);
      const uv = new Float32Array((SEG + 1) * 2 * 2);
      const idx = [];
      for (let i = 0; i <= SEG; i++) {
        const si = i === SEG ? track.length : i * track.ds;
        const c = track.sample(i === SEG ? 0 : si);
        const rx = c.cos, rz = -c.sin;
        const d0 = side * ROAD_HALF, d1 = side * CURB_OUTER;
        const o = i * 6;
        pos[o] = c.x + rx * d0; pos[o + 1] = c.y + 0.05; pos[o + 2] = c.z + rz * d0;
        pos[o + 3] = c.x + rx * d1; pos[o + 4] = c.y + 0.075; pos[o + 5] = c.z + rz * d1;
        const uo = i * 4;
        uv[uo] = 0; uv[uo + 1] = si / 2.6; uv[uo + 2] = 1; uv[uo + 3] = si / 2.6;
        if (i < SEG) {
          const a = i * 2, b = a + 1, d = a + 2, e = a + 3;
          if (side > 0) idx.push(a, d, b, b, d, e); else idx.push(a, b, d, b, e, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      scene.add(mesh);
    }
  }

  // --- advertising barriers + coloured top rail ---
  {
    const tex = barrierTexture(quality.aniso);
    const mat = new THREE.MeshStandardMaterial({
      map: tex, roughness: 0.72, metalness: 0.05, side: THREE.DoubleSide,
      emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.28,
    });
    const railMat = new THREE.MeshStandardMaterial({ map: railTexture(), roughness: 0.5, metalness: 0.08, side: THREE.DoubleSide });
    for (const side of [-1, 1]) {
      const pos = new Float32Array((SEG + 1) * 2 * 3);
      const uv = new Float32Array((SEG + 1) * 2 * 2);
      const idx = [];
      const rpos = new Float32Array((SEG + 1) * 2 * 3);
      const ruv = new Float32Array((SEG + 1) * 2 * 2);
      const ridx = [];
      for (let i = 0; i <= SEG; i++) {
        const si = i === SEG ? track.length : i * track.ds;
        const c = track.sample(i === SEG ? 0 : si);
        const rx = c.cos, rz = -c.sin;
        const d = side * WALL_D;
        const o = i * 6;
        pos[o] = c.x + rx * d; pos[o + 1] = c.y + 0.035; pos[o + 2] = c.z + rz * d;
        pos[o + 3] = c.x + rx * d; pos[o + 4] = c.y + 1.0; pos[o + 5] = c.z + rz * d;
        const uo = i * 4;
        // The left-hand barrier is viewed from its "back" face, so mirror its
        // texture in u to keep the trackside advertising readable.
        const uDir = side > 0 ? 1 : -1;
        uv[uo] = (uDir * si) / 14; uv[uo + 1] = 0; uv[uo + 2] = (uDir * si) / 14; uv[uo + 3] = 1;
        // rail: top surface from just inside the wall to just outside
        const dIn = side * (WALL_D - 0.06), dOut = side * (WALL_D + 0.34);
        rpos[o] = c.x + rx * dIn; rpos[o + 1] = c.y + 1.055; rpos[o + 2] = c.z + rz * dIn;
        rpos[o + 3] = c.x + rx * dOut; rpos[o + 4] = c.y + 1.055; rpos[o + 5] = c.z + rz * dOut;
        ruv[uo] = si / 3.4; ruv[uo + 1] = 0; ruv[uo + 2] = si / 3.4; ruv[uo + 3] = 1;
        if (i < SEG) {
          const a = i * 2, b = a + 1, e = a + 2, f = a + 3;
          idx.push(a, b, e, b, f, e);
          ridx.push(a, b, e, b, f, e);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(idx); geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = false; scene.add(mesh);
      const rgeo = new THREE.BufferGeometry();
      rgeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3));
      rgeo.setAttribute('uv', new THREE.BufferAttribute(ruv, 2));
      rgeo.setIndex(ridx); rgeo.computeVertexNormals();
      const rail = new THREE.Mesh(rgeo, railMat); scene.add(rail);
    }
  }

  // --- start / finish chequered strip ---
  {
    const cols = 12, rows = 3;
    const pos = [], uv = [], idx = [];
    for (let r = 0; r <= rows; r++) {
      const s = -1.5 + (r / rows) * 3.0;
      for (let c = 0; c <= cols; c++) {
        const d = -ROAD_HALF + (c / cols) * ROAD_HALF * 2;
        const p = track.point(s, d, 0.07);
        pos.push(p.x, p.y, p.z);
        uv.push(c / cols, r / rows);
      }
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, e = d + 1;
      idx.push(a, d, b, b, d, e);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      map: checkerTexture(16, 3), roughness: 0.55, metalness: 0.05,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const strip = new THREE.Mesh(geo, mat);
    strip.receiveShadow = true;
    scene.add(strip);
  }

  // --- painted grid boxes ---
  {
    const mat = new THREE.MeshBasicMaterial({ color: 0xfff2dd, transparent: true, opacity: 0.82, polygonOffset: true, polygonOffsetFactor: -2 });
    const slots = [];
    for (let row = 0; row < 3; row++) for (let col = 0; col < 2; col++) {
      slots.push({ off: 8 + row * 8.5, d: col === 0 ? 2.75 : -2.75 });
    }
    for (const slot of slots) {
      const s = -slot.off;
      const front = track.point(s + 2.55, slot.d, 0.064);
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.14), mat);
      bar.rotation.x = -Math.PI / 2; bar.rotation.z = front.theta;
      bar.position.set(front.x, front.y, front.z);
      scene.add(bar);
      for (const sd of [-1.24, 1.24]) {
        const side = track.point(s + 2.15, slot.d + sd, 0.064);
        const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.8), mat);
        tick.rotation.x = -Math.PI / 2; tick.rotation.z = side.theta;
        tick.position.set(side.x, side.y, side.z);
        scene.add(tick);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Terrain
// ---------------------------------------------------------------------------
function buildTerrain(track, scene) {
  const N = 300;
  const offs = [-84, -64, -46, -29, -12.5, -ROAD_HALF, 0, ROAD_HALF, 12.5, 29, 46, 64, 84];
  const C = offs.length;
  const pos = new Float32Array((N + 1) * C * 3);
  const col = new Float32Array((N + 1) * C * 3);
  const idx = [];
  const rnd = mulberry32(2027);
  const palette = {
    under: ['#6f5c3f', '#7d6948'],
    gravel: ['#c8a36e', '#b9915d', '#d2b07c'],
    grass: ['#8d8a46', '#9d944b', '#7d8442', '#aa9a52', '#96833f'],
    dry: ['#b18a4e', '#a07845', '#8d7a3f', '#bb9659'],
    rock: ['#a3774f', '#8e6949', '#b08960'],
    sand: ['#e7c58d', '#dab37a', '#f0d19a'],
    wet: ['#b59a72', '#a08763'],
  };
  const tmp = new THREE.Color();
  const char = (h) => h.length + Math.floor(h.charCodeAt(0) * 0.37);
  const cpos = (s) => track.sample(s);
  for (let i = 0; i <= N; i++) {
    const s = (i === N ? 0 : (i / N) * track.length);
    const si = (i / N) * track.length;
    const c = cpos(s);
    for (let j = 0; j < C; j++) {
      const d = offs[j];
      const a = Math.abs(d);
      let y;
      if (a <= ROAD_HALF) y = c.y - 0.085;
      else y = track.terrainHeight(si, d);
      const rx = c.cos, rz = -c.sin;
      const k = (i * C + j) * 3;
      pos[k] = c.x + rx * d; pos[k + 1] = y; pos[k + 2] = c.z + rz * d;
      let pal;
      if (a <= ROAD_HALF + 0.1) pal = palette.under;
      else if (a < 10.5) pal = palette.gravel;
      else if (a < 21) pal = (rnd() < 0.72) ? palette.grass : palette.gravel;
      else if (a < 35) pal = (rnd() < 0.62) ? palette.grass : palette.dry;
      else if (a < 50) pal = (rnd() < 0.5) ? palette.dry : palette.rock;
      else if (a < 68) pal = palette.sand;
      else pal = palette.wet;
      const hex = pal[Math.floor(rnd() * pal.length)];
      tmp.set(hex);
      // subtle warm/cool jitter per vertex
      const jit = 0.92 + rnd() * 0.16;
      col[k] = tmp.r * jit; col[k + 1] = tmp.g * jit; col[k + 2] = tmp.b * jit;
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < C - 1; j++) {
    const a = i * C + j, b = a + 1, d = a + C, e = d + 1;
    idx.push(a, d, b, b, d, e);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1.0, metalness: 0.0, flatShading: true });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Start gantry
// ---------------------------------------------------------------------------
function buildGantry(track, scene) {
  const p = track.point(0, 0, 0);
  const g = new THREE.Group();
  g.position.set(p.x, p.y, p.z);
  g.rotation.y = p.theta;
  const navy = new THREE.MeshStandardMaterial({ color: 0x101c36, roughness: 0.5, metalness: 0.35 });
  const coral = new THREE.MeshStandardMaterial({ color: 0xf0523a, roughness: 0.45, metalness: 0.2 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xf5e7d0, roughness: 0.6, metalness: 0.05 });
  const add = (geo, mat, x, y, z, cast = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; g.add(m); return m;
  };
  const X = WALL_D + 1.35;
  for (const sx of [-1, 1]) {
    add(new THREE.BoxGeometry(1.15, 0.55, 1.15), cream, sx * X, 0.27, 0);
    add(new THREE.BoxGeometry(0.8, 7.4, 0.8), navy, sx * X, 3.95, 0);
    for (const by of [1.45, 3.7, 5.95]) add(new THREE.BoxGeometry(0.87, 0.5, 0.87), coral, sx * X, by, 0);
    // flag pole + chequered flag
    add(new THREE.CylinderGeometry(0.045, 0.055, 3.0, 8), cream, sx * X, 9.15, 0);
    const flag = add(new THREE.PlaneGeometry(1.9, 1.15), new THREE.MeshStandardMaterial({ map: checkerTexture(8, 4), side: THREE.DoubleSide, roughness: 0.7 }), sx * (X + 0.98), 10.05, 0, false);
    flag.rotation.y = 0.12 * sx;
  }
  // main beam
  add(new THREE.BoxGeometry(X * 2 + 0.9, 2.1, 0.9), navy, 0, 7.5, 0);
  add(new THREE.BoxGeometry(X * 2 + 1.3, 0.22, 1.05), coral, 0, 8.62, 0);
  add(new THREE.BoxGeometry(X * 2 + 1.15, 0.16, 1.0), cream, 0, 6.42, 0);
  // banners on both faces
  const bt = bannerTexture();
  const bannerMat = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.55, emissive: 0xffffff, emissiveMap: bt, emissiveIntensity: 0.38 });
  for (const [z, ry] of [[-0.46, Math.PI], [0.46, 0]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(25.4, 1.72), bannerMat);
    m.position.set(0, 7.5, z); m.rotation.y = ry; g.add(m);
  }
  // start lights pod, hung under the beam and facing the grid (local -Z)
  add(new THREE.BoxGeometry(4.7, 0.72, 0.42), new THREE.MeshStandardMaterial({ color: 0x0a1222, roughness: 0.45, metalness: 0.45 }), 0, 5.95, -0.5);
  for (const rx of [-1.6, 1.6]) add(new THREE.BoxGeometry(0.08, 0.36, 0.08), navy, rx, 6.42, -0.5, false);
  const lightMats = [];
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshStandardMaterial({ color: 0x240a0d, emissive: 0xff1f2d, emissiveIntensity: 0.04, roughness: 0.3 });
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.195, 16, 12), mat);
    m.position.set((i - 2) * 0.86, 5.95, -0.725); m.scale.z = 0.5; g.add(m);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.035, 6, 20), navy);
    ring.position.set((i - 2) * 0.86, 5.95, -0.71); g.add(ring);
    lightMats.push(mat);
  }
  // small diagonal bracing
  for (const sx of [-1, 1]) {
    const brace = add(new THREE.BoxGeometry(0.16, 2.6, 0.16), navy, sx * (X - 1.2), 8.1, 0, false);
    brace.rotation.z = sx * 0.75;
  }
  scene.add(g);
  return {
    group: g,
    lights: lightMats,
    setLights(count) {
      lightMats.forEach((m, i) => {
        const on = i < count;
        m.emissiveIntensity = on ? 7.5 : 0.04;
        m.color.setHex(on ? 0xff3a32 : 0x240a0d);
      });
    },
  };
}

// ---------------------------------------------------------------------------
// Grandstand
// ---------------------------------------------------------------------------
function buildGrandstand(track, scene) {
  const S = 46;
  const base = track.point(S, WALL_D + 0.4, 0.0);
  const g = new THREE.Group();
  g.position.set(base.x, base.y - 0.3, base.z);
  g.rotation.y = base.theta;
  const concrete = new THREE.MeshStandardMaterial({ color: 0xe9d8be, roughness: 0.82, metalness: 0.0 });
  const concrete2 = new THREE.MeshStandardMaterial({ color: 0xd6c2a5, roughness: 0.85, metalness: 0.0 });
  const navy = new THREE.MeshStandardMaterial({ color: 0x101c36, roughness: 0.55, metalness: 0.3 });
  const coral = new THREE.MeshStandardMaterial({ color: 0xf0523a, roughness: 0.55, metalness: 0.15 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x11a7a0, roughness: 0.55, metalness: 0.15 });
  const add = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  const LEN = 46;
  // front wall
  add(new THREE.BoxGeometry(0.32, 1.15, LEN), coral, 0.05, 0.575, 0);
  // stepped terrace
  const tiers = 6;
  for (let i = 0; i < tiers; i++) {
    const h = 0.95 + i * 0.82;
    const x = 1.03 + i * 1.55;
    add(new THREE.BoxGeometry(1.58, h, LEN), i % 2 ? concrete : concrete2, x, h / 2, 0);
    // coloured seat lip
    add(new THREE.BoxGeometry(0.24, 0.12, LEN), i % 2 ? coral : navy, x - 0.67, h + 0.02, 0, false);
  }
  // back wall
  add(new THREE.BoxGeometry(0.5, 6.6, LEN + 1.2), concrete2, 10.55, 3.3, 0);
  // crowd
  const crowdGeo = new THREE.BoxGeometry(0.46, 0.64, 0.5);
  const crowdMat = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0.0 });
  const count = tiers * 34;
  const crowd = new THREE.InstancedMesh(crowdGeo, crowdMat, count);
  const colors = ['#ff5a3c', '#ffcf5c', '#fff1dc', '#18b9b1', '#3b6bff', '#ff4f8a', '#e7d2b1', '#7c4dff', '#f58b3a'];
  const dummy = new THREE.Object3D();
  const rnd = mulberry32(77);
  const tint = new THREE.Color();
  let ci = 0;
  for (let i = 0; i < tiers; i++) {
    const top = 0.95 + i * 0.82;
    const x = 1.03 + i * 1.55 - 0.08;
    for (let k = 0; k < 34; k++) {
      if (rnd() < 0.08) { // empty seat
        dummy.position.set(x, top - 5, 0); dummy.scale.set(0.001, 0.001, 0.001); dummy.updateMatrix(); crowd.setMatrixAt(ci, dummy.matrix); crowd.setColorAt(ci, tint.set('#ffffff')); ci++; continue;
      }
      dummy.position.set(x + (rnd() - 0.5) * 0.22, top + 0.34, -LEN / 2 + 0.9 + k * 1.33 + (rnd() - 0.5) * 0.25);
      dummy.scale.set(1, 0.9 + rnd() * 0.28, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      crowd.setMatrixAt(ci, dummy.matrix);
      crowd.setColorAt(ci, tint.set(colors[Math.floor(rnd() * colors.length)]));
      ci++;
    }
  }
  crowd.instanceMatrix.needsUpdate = true;
  if (crowd.instanceColor) crowd.instanceColor.needsUpdate = true;
  g.add(crowd);
  // roof + supports
  const roof = add(new THREE.BoxGeometry(11.6, 0.26, LEN + 3.4), coral, 5.15, 8.95, 0);
  roof.rotation.z = -0.07;
  for (const z of [-LEN / 2 - 0.6, 0, LEN / 2 + 0.6]) {
    add(new THREE.BoxGeometry(0.24, 9.25, 0.24), navy, -0.18, 4.625, z);
    add(new THREE.BoxGeometry(0.24, 8.8, 0.24), navy, 10.7, 4.4, z);
  }
  const fasMat = new THREE.MeshStandardMaterial({ map: fasciaTexture('COSTA SOL  ·  GRAND PRIX'), roughness: 0.55, emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0 });
  const fasTex = fasciaTexture('COSTA SOL  ·  GRAND PRIX');
  fasMat.map = fasTex; fasMat.emissiveMap = fasTex; fasMat.emissiveIntensity = 0.3; fasMat.needsUpdate = true;
  add(new THREE.BoxGeometry(0.26, 1.02, LEN + 0.4), navy, -0.2, 8.3, 0);
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(31, 0.82), fasMat);
  banner.position.set(-0.36, 8.3, 0.6); banner.rotation.y = -Math.PI / 2; g.add(banner);
  // side stair towers
  for (const z of [-LEN / 2 - 0.9, LEN / 2 + 0.9]) {
    add(new THREE.BoxGeometry(2.6, 5.4, 1.7), concrete2, 9.0, 2.7, z);
    add(new THREE.BoxGeometry(2.75, 0.28, 1.85), teal, 9.0, 5.5, z);
  }
  scene.add(g);
  return g;
}

function buildParasols(track, scene) {
  const solids = [
    new THREE.MeshStandardMaterial({ color: 0xf0523a, roughness: 0.75, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xfff1da, roughness: 0.75, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x12a9a1, roughness: 0.75, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xffc24a, roughness: 0.75, side: THREE.DoubleSide }),
  ];
  const wood = new THREE.MeshStandardMaterial({ color: 0x7d5b3c, roughness: 0.8 });
  for (let i = 0; i < 5; i++) {
    const s = 18 + i * 11.5;
    const p = track.point(s, -(WALL_D + 3.4 + (i % 2) * 1.6), 0);
    const y = track.terrainHeight(s, -(WALL_D + 3.4 + (i % 2) * 1.6));
    const g = new THREE.Group(); g.position.set(p.x, y, p.z); g.rotation.y = p.theta + i * 0.7;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 8), wood); pole.position.y = 1.6; g.add(pole);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.15, 10, 1, true), solids[i % 2 ? 0 : 2]); canopy.position.y = 3.35; canopy.castShadow = true; g.add(canopy);
    const band = new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.45, 10, 1, true), solids[1]); band.position.y = 3.78; g.add(band);
    // sun loungers
    for (const lx of [-0.8, 0.8]) {
      const bed = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.12, 1.8, 2, 0.05), solids[i % 2 ? 3 : 1]); bed.position.set(lx, 0.36, 0.3); bed.rotation.y = 0.2 * lx; bed.castShadow = true; g.add(bed);
      const back = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.1, 0.85, 2, 0.04), solids[i % 2 ? 3 : 1]); back.position.set(lx + 0.1 * lx, 0.64, -0.65); back.rotation.x = -0.65; g.add(back);
    }
    scene.add(g);
  }
}

// ---------------------------------------------------------------------------
// Lighthouse
// ---------------------------------------------------------------------------
function buildLighthouse(track, scene) {
  const s = 318, d = -30.5;
  const p = track.point(s, d, 0);
  const y = track.terrainHeight(s, d);
  const g = new THREE.Group();
  g.position.set(p.x, y - 0.15, p.z);
  const cream = new THREE.MeshStandardMaterial({ color: 0xfff1dd, roughness: 0.7 });
  const coral = new THREE.MeshStandardMaterial({ color: 0xf0523a, roughness: 0.65 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x10203a, roughness: 0.5, metalness: 0.3 });
  const glow = new THREE.MeshStandardMaterial({ color: 0xffe3a0, emissive: 0xffc14f, emissiveIntensity: 4.2, roughness: 0.3 });
  const add = (geo, mat, x, yy, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, yy, z); m.castShadow = cast; g.add(m); return m; };
  add(new THREE.CylinderGeometry(3.6, 4.1, 1.5, 12), dark, 0, 0.75, 0);
  add(new THREE.CylinderGeometry(3.2, 3.5, 0.5, 12), cream, 0, 1.7, 0);
  const bandCols = [cream, cream, coral, cream, cream, coral, cream];
  let cy = 1.95;
  for (let i = 0; i < 7; i++) {
    const h = 1.85;
    const rb = 2.65 - i * 0.13, rt = 2.65 - (i + 1) * 0.13;
    add(new THREE.CylinderGeometry(rt, rb, h, 14), bandCols[i], 0, cy + h / 2, 0);
    cy += h;
  }
  add(new THREE.CylinderGeometry(2.15, 1.8, 0.34, 14), dark, 0, cy + 0.17, 0);
  add(new THREE.CylinderGeometry(1.25, 1.25, 1.75, 12), glow, 0, cy + 0.34 + 0.875, 0, false);
  for (let k = 0; k < 8; k++) {
    const a = k / 8 * Math.PI * 2;
    add(new THREE.BoxGeometry(0.11, 1.8, 0.11), dark, Math.cos(a) * 1.27, cy + 1.22, Math.sin(a) * 1.27, false);
  }
  add(new THREE.CylinderGeometry(2.05, 2.05, 0.18, 14), dark, 0, cy + 2.16, 0);
  add(new THREE.ConeGeometry(1.75, 1.7, 14), coral, 0, cy + 3.08, 0);
  add(new THREE.SphereGeometry(0.28, 10, 8), glow, 0, cy + 4.05, 0, false);
  // door facing roughly toward the circuit
  add(new THREE.BoxGeometry(0.9, 1.5, 0.25), dark, 0, 3.2, 2.48, false).rotation.x = -0.08;
  const light = new THREE.PointLight(0xffc566, 45, 70, 2);
  light.position.set(0, cy + 1.25, 0);
  g.add(light);
  g.rotation.y = 0.6;
  scene.add(g);
  // scatter boulders around the headland
  return g;
}

// ---------------------------------------------------------------------------
// Palms, rocks and bushes (instanced)
// ---------------------------------------------------------------------------
function createPalmGeometry() {
  const parts = [];
  const c1 = new THREE.Color('#8d6845'), c2 = new THREE.Color('#b78d5d');
  const cA = new THREE.Color('#2f6b3b'), cB = new THREE.Color('#5c9a44'), cC = new THREE.Color('#a7c255');
  const bend = 0.62;
  // trunk segments
  for (let j = 0; j < 6; j++) {
    const rb = 0.31 - j * 0.025, rt = 0.28 - j * 0.025;
    const geo = new THREE.CylinderGeometry(rt, rb, 1.32, 7, 1);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const t = j / 5;
    for (let i = 0; i < pos.count; i++) {
      // subtle flare at the joints
      const yy = pos.getY(i);
      const s = 1 + 0.07 * Math.abs(yy) / 0.66;
      pos.setX(i, pos.getX(i) * s); pos.setZ(i, pos.getZ(i) * s);
      const c = c1.clone().lerp(c2, (t + yy * 0.2 + 1) / 2);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.rotateZ(-bend * (0.045 * j + 0.015));
    geo.translate(bend * (0.045 * j * j + 0.02), 0.62 + j * 1.24, 0);
    parts.push(geo);
  }
  const topX = bend * (0.045 * 30 + 0.07) + 0.1, topY = 0.62 + 5 * 1.24 + 0.55;
  // fronds
  const fronds = 9;
  for (let f = 0; f < fronds; f++) {
    const az = (f / fronds) * Math.PI * 2 + (f % 2) * 0.22;
    const len = 3.8 + (f % 3) * 0.35;
    const segs = 6;
    const positions = [], colors = [], indices = [];
    const dirX = Math.cos(az), dirZ = Math.sin(az);
    const perpX = -dirZ, perpZ = dirX;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const rd = len * t;
      const yy = Math.sin(t * Math.PI * 0.62) * 1.05 - t * t * 2.35;
      const w = 0.52 * Math.pow(1 - t * 0.9, 0.9) * (0.7 + 0.3 * Math.sin(t * Math.PI));
      const cx = topX + dirX * rd, cz = dirZ * rd, cy = topY + yy;
      // left, ridge, right
      positions.push(cx - perpX * w, cy - 0.12 * w * 4 - 0.08, cz - perpZ * w);
      positions.push(cx, cy + 0.05, cz);
      positions.push(cx + perpX * w, cy - 0.12 * w * 4 - 0.08, cz + perpZ * w);
      const c = cA.clone().lerp(cB, Math.min(1, t * 1.6)).lerp(cC, Math.max(0, t - 0.55) * 1.5 * (f % 2 ? 0.8 : 0.5));
      for (let k = 0; k < 3; k++) colors.push(c.r, c.g, c.b);
      if (i < segs) {
        const a = i * 3;
        indices.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a + 1, a + 2, a + 4, a + 2, a + 5, a + 4);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    // uv required for merge consistency
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((positions.length / 3) * 2), 2));
    parts.push(geo);
  }
  // coconuts
  const nutC = new THREE.Color('#5a3d28');
  for (let i = 0; i < 3; i++) {
    const ng = new THREE.SphereGeometry(0.2, 6, 5);
    const np = ng.attributes.position;
    const nc = new Float32Array(np.count * 3);
    for (let k = 0; k < np.count; k++) { nc[k * 3] = nutC.r; nc[k * 3 + 1] = nutC.g; nc[k * 3 + 2] = nutC.b; }
    ng.setAttribute('color', new THREE.BufferAttribute(nc, 3));
    const a = i / 3 * Math.PI * 2;
    ng.translate(topX + Math.cos(a) * 0.36, topY - 0.34, Math.sin(a) * 0.36);
    parts.push(ng);
  }
  // use non-indexed merge to avoid index-type mismatch
  const nonIdx = parts.map((g) => g.index ? g.toNonIndexed() : g);
  parts.forEach((g) => g.dispose());
  const merged = mergeGeometries(nonIdx, false);
  nonIdx.forEach((g) => g.dispose());
  return merged;
}

function buildVegetation(track, scene) {
  const rnd = mulberry32(8831);
  const palmGeo = createPalmGeometry();
  const palmMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.0, side: THREE.DoubleSide, flatShading: true });
  const palms = [];
  const tryPalm = (s, d, scale) => {
    if (Math.abs(d) < 13.5 || Math.abs(d) > 37) return;
    const p = track.point(s, d, 0);
    const y = track.terrainHeight(s, d) - 0.12;
    if (y < -1.2) return;
    for (const q of palms) { if ((q.x - p.x) ** 2 + (q.z - p.z) ** 2 < 22) return; }
    palms.push({ x: p.x, y, z: p.z, scale, rot: rnd() * Math.PI * 2, lean: (rnd() - 0.5) * 0.12 });
  };
  for (let s = 6; s < track.length; s += 12.5) {
    for (const side of [-1, 1]) {
      if (rnd() < 0.22) continue;
      let d = side * (15 + rnd() * 15);
      // keep the grandstand and parasols clear
      if (side > 0 && s > 14 && s < 80) d = side * (25 + rnd() * 8);
      if (side < 0 && s > 8 && s < 80) d = side * (19 + rnd() * 8);
      tryPalm(s + (rnd() - 0.5) * 7, d, 0.82 + rnd() * 0.6);
    }
  }
  // a few hero palms framing the start grid and hero camera view
  tryPalm(-34, 15.5, 1.22); tryPalm(-30, -16, 1.15); tryPalm(-12, -17, 1.3); tryPalm(6, -15.5, 1.1);
  const palmMesh = new THREE.InstancedMesh(palmGeo, palmMat, palms.length);
  palmMesh.castShadow = true; palmMesh.receiveShadow = false;
  const dummy = new THREE.Object3D();
  palms.forEach((p, i) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.rot, p.lean);
    dummy.scale.setScalar(p.scale);
    dummy.updateMatrix();
    palmMesh.setMatrixAt(i, dummy.matrix);
  });
  palmMesh.instanceMatrix.needsUpdate = true;
  palmMesh.frustumCulled = false;
  scene.add(palmMesh);

  // rocks
  const rockGeo = new THREE.IcosahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0.0, flatShading: true });
  const rocks = [];
  for (let i = 0; i < 96; i++) {
    const s = rnd() * track.length;
    const side = rnd() < 0.5 ? -1 : 1;
    let d = side * (29 + rnd() * 30);
    if (side > 0 && s > 14 && s < 82) d = side * (34 + rnd() * 25);
    const p = track.point(s, d, 0);
    let y = track.terrainHeight(s, d);
    const sc = 0.9 + rnd() * 2.8;
    if (y < -1.4) y = -1.4;
    rocks.push({ x: p.x, y: y + sc * 0.18, z: p.z, sx: sc * (0.8 + rnd() * 0.7), sy: sc * (0.6 + rnd() * 0.55), sz: sc * (0.8 + rnd() * 0.6), rot: rnd() * 6.28, color: ['#a7785b', '#8f674e', '#b98b66', '#7d6252', '#c19870'][Math.floor(rnd() * 5)] });
  }
  const rockMesh = new THREE.InstancedMesh(rockGeo, rockMat, rocks.length);
  rockMesh.castShadow = true; rockMesh.receiveShadow = true;
  const tc = new THREE.Color();
  rocks.forEach((r, i) => {
    dummy.position.set(r.x, r.y, r.z); dummy.rotation.set(r.rot * 0.3, r.rot, r.rot * 0.2); dummy.scale.set(r.sx, r.sy, r.sz); dummy.updateMatrix();
    rockMesh.setMatrixAt(i, dummy.matrix); rockMesh.setColorAt(i, tc.set(r.color));
  });
  rockMesh.instanceMatrix.needsUpdate = true; if (rockMesh.instanceColor) rockMesh.instanceColor.needsUpdate = true;
  scene.add(rockMesh);

  // bushes
  const bushGeo = new THREE.IcosahedronGeometry(1, 1);
  const bushMat = new THREE.MeshStandardMaterial({ roughness: 0.95, flatShading: true });
  const bushes = [];
  for (let i = 0; i < 110; i++) {
    const s = rnd() * track.length;
    const side = rnd() < 0.5 ? -1 : 1;
    let d = side * (12.6 + rnd() * 19);
    if (side > 0 && s > 14 && s < 82) d = side * (24 + rnd() * 14);
    if (side < 0 && s > 8 && s < 80) d = side * (18 + rnd() * 12);
    const p = track.point(s, d, 0);
    const y = track.terrainHeight(s, d);
    const sc = 0.45 + rnd() * 1.15;
    bushes.push({ x: p.x, y: y + sc * 0.35, z: p.z, sc, color: ['#6f7f3d', '#8b9146', '#5e7a3c', '#a3964d', '#7e8740'][Math.floor(rnd() * 5)] });
  }
  const bushMesh = new THREE.InstancedMesh(bushGeo, bushMat, bushes.length);
  bushMesh.receiveShadow = true;
  bushes.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(0, rnd() * 6, 0); dummy.scale.set(b.sc * 1.25, b.sc * 0.78, b.sc * 1.15); dummy.updateMatrix();
    bushMesh.setMatrixAt(i, dummy.matrix); bushMesh.setColorAt(i, tc.set(b.color));
  });
  bushMesh.instanceMatrix.needsUpdate = true; if (bushMesh.instanceColor) bushMesh.instanceColor.needsUpdate = true;
  scene.add(bushMesh);
  return palmMesh;
}

// ---------------------------------------------------------------------------
// Sky furniture: balloons, boats, islands, gulls
// ---------------------------------------------------------------------------
function buildBalloon(colA, colB) {
  const pts = [[0.0, -4.2], [1.0, -4.05], [1.95, -3.35], [2.72, -2.0], [3.12, -0.65], [3.12, 0.6], [2.72, 1.95], [1.92, 3.15], [0.95, 3.95], [0.0, 4.22]].map((p) => new THREE.Vector2(p[0], p[1]));
  const geo = new THREE.LatheGeometry(pts, 18);
  geo.computeVertexNormals();
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const cA = new THREE.Color(colA), cB = new THREE.Color(colB), cDark = new THREE.Color('#221c3a');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const band = Math.floor((y + 5.2) / 1.35) % 2;
    const c = (band === 0 ? cA : cB).clone().lerp(cDark, Math.max(0, 1 - (y + 4.2) * 0.35) * 0.45);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const g = new THREE.Group();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide, flatShading: true }));
  g.add(mesh);
  const basket = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.95), new THREE.MeshStandardMaterial({ color: 0x7b5334, roughness: 0.9 }));
  basket.position.y = -5.15; g.add(basket);
  for (const [rx, rz] of [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]]) {
    const rope = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.3, 0.035), new THREE.MeshStandardMaterial({ color: 0x2a2238, roughness: 0.9 }));
    rope.position.set(rx, -4.65, rz); g.add(rope);
  }
  return g;
}

function buildBoat(sailColor = 0xfff1da, hullColor = 0x10203c, scale = 1) {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.ConeGeometry(1.05, 5.0, 4), new THREE.MeshStandardMaterial({ color: hullColor, roughness: 0.55, metalness: 0.15, flatShading: true }));
  hull.rotation.x = Math.PI / 2; hull.rotation.y = Math.PI / 4; hull.scale.y = 1.0; hull.scale.x = 0.55; hull.scale.z = 0.45;
  hull.position.y = 0.35; g.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 2.1), new THREE.MeshStandardMaterial({ color: 0xe7d5b8, roughness: 0.7 }));
  deck.position.y = 0.56; g.add(deck);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 6.6, 6), new THREE.MeshStandardMaterial({ color: 0x3f2f27, roughness: 0.8 }));
  mast.position.set(0, 3.6, 0.3); g.add(mast);
  const tri = new THREE.BufferGeometry();
  tri.setAttribute('position', new THREE.Float32BufferAttribute([0.04, 1.0, 0.42, 0.04, 6.75, 0.42, 0.04, 1.15, -1.85], 3));
  tri.computeVertexNormals();
  const sail = new THREE.Mesh(tri, new THREE.MeshStandardMaterial({ color: sailColor, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x331a12, emissiveIntensity: 0.25 }));
  g.add(sail);
  const tri2 = new THREE.BufferGeometry();
  tri2.setAttribute('position', new THREE.Float32BufferAttribute([-0.04, 1.2, 0.45, -0.04, 5.3, 0.45, -0.04, 1.0, 2.35], 3));
  tri2.computeVertexNormals();
  g.add(new THREE.Mesh(tri2, new THREE.MeshStandardMaterial({ color: 0xf0523a, roughness: 0.7, side: THREE.DoubleSide })));
  g.scale.setScalar(scale);
  return g;
}

function buildIslands(scene) {
  const mats = [
    new THREE.MeshStandardMaterial({ color: 0x6f5f8f, roughness: 1, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x806888, roughness: 1, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x5f5584, roughness: 1, flatShading: true }),
  ];
  const defs = [
    [-590, -160, 170, 52, 0], [-720, 210, 190, 40, 1], [-420, -430, 120, 38, 2],
    [560, -250, 175, 58, 1], [330, 560, 150, 40, 0], [760, 150, 170, 66, 2],
    [-250, 640, 130, 34, 1], [40, -700, 160, 44, 2],
  ];
  defs.forEach(([x, z, r, h, mi], idx) => {
    const geo = new THREE.ConeGeometry(r, h, 7, 2);
    // rough up the silhouette slightly
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const yy = pos.getY(i);
      if (yy < h / 2 - 1) {
        pos.setX(i, pos.getX(i) * (1 + Math.sin(i * 12.9 + idx) * 0.13));
        pos.setZ(i, pos.getZ(i) * (1 + Math.cos(i * 7.3 + idx) * 0.13));
      }
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mats[mi]);
    m.position.set(x, OCEAN_Y + h / 2 - 3, z);
    m.scale.z = 0.55 + (idx % 3) * 0.15;
    m.rotation.y = idx * 0.9;
    scene.add(m);
    if (idx % 2 === 0) {
      const g2 = new THREE.Mesh(new THREE.ConeGeometry(r * 0.62, h * 0.78, 6, 1), mats[(mi + 1) % 3]);
      g2.position.set(x + r * 0.42, OCEAN_Y + h * 0.39 - 3, z + 30);
      scene.add(g2);
    }
  });
}

function buildGulls(scene) {
  const gulls = [];
  const wingMat = new THREE.MeshBasicMaterial({ color: 0x1a2038, side: THREE.DoubleSide, fog: false });
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.95, 0.12, 0.15, 0.2, 0, 0.35], 3));
  wingGeo.computeVertexNormals();
  const rnd = mulberry32(33);
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group();
    const wl = new THREE.Mesh(wingGeo, wingMat); wl.scale.x = -1; g.add(wl);
    const wr = new THREE.Mesh(wingGeo, wingMat); g.add(wr);
    g.userData = { r: 24 + rnd() * 28, h: 22 + rnd() * 18, phase: rnd() * 6.28, speed: 0.14 + rnd() * 0.1, cx: -20 + rnd() * 80, cz: 10 + rnd() * 50, wl, wr };
    g.scale.setScalar(1.5 + rnd() * 0.5);
    scene.add(g); gulls.push(g);
  }
  return gulls;
}

// ---------------------------------------------------------------------------
// World assembly
// ---------------------------------------------------------------------------
export function buildWorld(scene, renderer, track) {
  const quality = { aniso: Math.min(8, renderer.capabilities.getMaxAnisotropy()) };
  scene.fog = new THREE.FogExp2(0xd98a6e, 0.00125);

  const sky = createSky();
  scene.add(sky);
  const ocean = createOcean();
  scene.add(ocean);

  buildTerrain(track, scene);
  buildRoad(track, scene, quality);
  const gantry = buildGantry(track, scene);
  const grandstand = buildGrandstand(track, scene);
  buildParasols(track, scene);
  const lighthouse = buildLighthouse(track, scene);
  const palms = buildVegetation(track, scene);
  buildIslands(scene);

  // balloons
  const balloons = [];
  const bDefs = [
    [-225, 40, 46, '#ff5c3d', '#fff0d8', 1.75, 'a'], [-268, 55, -88, '#18c2c0', '#ffe9a8', 1.6, 'b'],
    [120, 62, -195, '#ffcf4a', '#ff557f', 2.0, 'c'], [-90, 48, 195, '#ff477e', '#fff2dc', 1.45, 'd'],
  ];
  for (const [x, y, z, ca, cb, sc, key] of bDefs) {
    const b = buildBalloon(ca, cb); b.position.set(x, y, z); b.scale.setScalar(sc); scene.add(b);
    balloons.push({ obj: b, base: new THREE.Vector3(x, y, z), key, phase: x * 0.01 + z * 0.013 });
  }
  // sailboats
  const boats = [];
  const boatDefs = [
    [-262, 12, 0.4, 0xfff1da, 0x10203c, 1.35], [-292, 105, 2.2, 0xf0523a, 0xfff1da, 1.15],
    [215, 150, -0.8, 0xfff1da, 0xcf3f33, 1.25],
  ];
  for (const [x, z, rot, sc, hc, scale] of boatDefs) {
    const b = buildBoat(sc, hc, scale); b.position.set(x, OCEAN_Y + 0.15, z); b.rotation.y = rot; scene.add(b);
    boats.push({ obj: b, baseY: OCEAN_Y + 0.15, phase: x * 0.03 + z });
  }
  const gulls = buildGulls(scene);

  // lighting
  const hemi = new THREE.HemisphereLight(0xffc09a, 0x3a3266, 1.25);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd0a2, 3.35);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -52; sun.shadow.camera.right = 52;
  sun.shadow.camera.top = 52; sun.shadow.camera.bottom = -52;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 320;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.045;
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0x7f9dff, 0.55);
  fill.position.set(60, 45, 80);
  scene.add(fill);

  return {
    sky, ocean, gantry, grandstand, lighthouse, palms, balloons, boats, gulls, sun, sunTarget: sun.target, hemi, fill,
    update(time, camera, focus) {
      sky.material.uniforms.uTime.value = time;
      sky.position.copy(camera.position);
      ocean.material.uniforms.uTime.value = time;
      // move the shadow rig with the action
      sun.target.position.copy(focus);
      sun.position.copy(focus).addScaledVector(SUN_LIGHT, 140);
      sun.target.updateMatrixWorld();
      fill.position.copy(focus).add(new THREE.Vector3(65, 45, 75));
      fill.target.position.copy(focus); fill.target.updateMatrixWorld();
      for (const b of balloons) {
        b.obj.position.y = b.base.y + Math.sin(time * 0.22 + b.phase) * 1.8;
        b.obj.position.x = b.base.x + Math.sin(time * 0.05 + b.phase) * 6;
        b.obj.rotation.y = time * 0.03 + b.phase;
      }
      for (const b of boats) {
        b.obj.position.y = b.baseY + Math.sin(time * 0.9 + b.phase) * 0.16;
        b.obj.rotation.z = Math.sin(time * 0.7 + b.phase) * 0.05;
      }
      for (const g of gulls) {
        const u = g.userData;
        const a = time * u.speed + u.phase;
        g.position.set(u.cx + Math.cos(a) * u.r, u.h + Math.sin(a * 2.1) * 2.2, u.cz + Math.sin(a) * u.r * 0.8);
        g.rotation.y = -a + Math.PI / 2;
        const flap = Math.sin(time * 5.5 + u.phase) * 0.55;
        u.wl.rotation.z = -flap; u.wr.rotation.z = flap;
      }
    },
  };
}
