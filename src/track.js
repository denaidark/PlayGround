import * as THREE from 'three';

export const ROAD_HALF = 7.6;
export const CURB_OUTER = 8.55;
export const WALL_D = 11.55;
export const CAR_WALL = 10.55;
export const LAPS = 3;
export const SEGMENTS = 720;

// A flowing coastal circuit. [x, y, z] with the start/finish line at the first point.
const CONTROL = [
  [-82, 1.0, 106], [-45, 1.0, 103], [0, 1.1, 102], [45, 1.3, 103], [82, 1.7, 101],
  [116, 2.6, 88], [138, 3.4, 64], [148, 4.0, 34], [142, 3.4, 2], [128, 2.6, -28], [104, 1.2, -52],
  [68, 1.4, -48], [34, 2.2, -68], [8, 3.2, -100],
  [-28, 4.0, -112], [-68, 3.6, -102], [-100, 2.4, -86], [-122, 1.8, -64], [-136, 1.4, -34],
  [-150, 1.2, -4], [-156, 1.4, 26], [-148, 1.6, 54], [-126, 1.4, 78], [-104, 1.1, 95],
];

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function mod(n, m) { return ((n % m) + m) % m; }

function terrainBase(a) {
  const keys = [[0, -0.08], [ROAD_HALF, 0.02], [12.5, 0.08], [28, 0.30], [44, -0.9], [62, -5.2], [80, -11.5]];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a0, y0] = keys[i]; const [a1, y1] = keys[i + 1];
    if (a <= a1) return y0 + (y1 - y0) * ((a - a0) / (a1 - a0));
  }
  return -11.5;
}

export class Track {
  constructor() {
    const pts = CONTROL.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    this.curve.arcLengthDivisions = 2400;
    this.length = this.curve.getLength();
    this.n = SEGMENTS;
    this.ds = this.length / this.n;
    this.pos = [];
    this.theta = new Float32Array(this.n);
    this.kappa = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) this.pos.push(this.curve.getPointAt(i / this.n));
    const kRaw = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) {
      const p0 = this.pos[i], p1 = this.pos[(i + 1) % this.n];
      this.theta[i] = Math.atan2(p1.x - p0.x, p1.z - p0.z);
    }
    // smooth the heading a little so the AI reads corner radius like a human would
    const thetaS = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) {
      let sx = 0, sz = 0;
      for (let j = -2; j <= 2; j++) {
        const th = this.theta[mod(i + j, this.n)];
        sx += Math.sin(th); sz += Math.cos(th);
      }
      thetaS[i] = Math.atan2(sx, sz);
    }
    for (let i = 0; i < this.n; i++) {
      kRaw[i] = wrapAngle(thetaS[(i + 1) % this.n] - thetaS[(i - 1 + this.n) % this.n]) / (2 * this.ds);
    }
    const win = 7;
    for (let i = 0; i < this.n; i++) {
      let sum = 0;
      for (let j = -win; j <= win; j++) sum += kRaw[mod(i + j, this.n)];
      this.kappa[i] = sum / (win * 2 + 1);
    }
    this.theta = thetaS;
  }

  sample(s) {
    const u = mod(s, this.length) / this.length * this.n;
    const i0 = Math.floor(u) % this.n;
    const i1 = (i0 + 1) % this.n;
    const f = u - Math.floor(u);
    const a = this.pos[i0], b = this.pos[i1];
    const t0 = this.theta[i0], t1 = this.theta[i1];
    const theta = t0 + wrapAngle(t1 - t0) * f;
    const k = this.kappa[i0] + (this.kappa[i1] - this.kappa[i0]) * f;
    return {
      x: a.x + (b.x - a.x) * f,
      y: a.y + (b.y - a.y) * f,
      z: a.z + (b.z - a.z) * f,
      theta, k,
      sin: Math.sin(theta), cos: Math.cos(theta),
    };
  }

  // world position at distance s, lateral offset d (+d is to the right of travel)
  point(s, d, lift = 0) {
    const c = this.sample(s);
    return {
      x: c.x + c.cos * d,
      y: c.y + lift,
      z: c.z - c.sin * d,
      theta: c.theta,
      k: c.k,
    };
  }

  terrainHeight(s, d) {
    const c = this.sample(s);
    const a = Math.abs(d);
    const t = smoothstep(9, 38, a);
    const n = Math.sin(s * 0.082 + d * 0.13 + 1.3) * 0.35
      + Math.sin(s * 0.031 - a * 0.21 + 0.7) * 0.75
      + Math.sin(s * 0.017 + d * 0.052) * 0.6;
    return c.y + terrainBase(a) + n * t;
  }

  // steering hint line: negative curvature = left-hander, so apex sits on the inside
  racingLineTarget(s, speed) {
    const ahead = Math.min(75, 12 + speed * 0.38);
    const kNow = this.sample(s + speed * 0.15).k;
    const kFar = this.sample(s + ahead).k;
    return { kNow, kFar, target: Math.max(-4.8, Math.min(4.8, kNow * 115 + kFar * 55)) };
  }
}
