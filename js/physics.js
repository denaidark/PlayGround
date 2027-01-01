/* IMPACT LAB — vehicles, deformable bodies, collision response, particles */
(() => {
  'use strict';
  const CL = window.CL;
  const { clamp, rnd, pick, STEP, TAU } = CL;

  CL.hooks = CL.hooks || {};
  CL.emit = (type, data) => { const fn = CL.hooks[type]; if (fn) fn(data); };

  const world = (CL.world = {
    time: 0,
    cars: [], statics: [], edges: [], circles: [], props: [],
    particles: [], skids: [], floaters: [],
    score: 0, combo: 0, comboT: 0, lastScoreAt: -99,
    chainScoring: true, key: 'frontal',
  });
  CL.resetWorld = (key) => {
    world.time = 0; world.key = key;
    world.cars = []; world.statics = []; world.edges = []; world.circles = []; world.props = [];
    world.particles = []; world.skids = []; world.floaters = [];
    world.score = 0; world.combo = 0; world.comboT = 0; world.lastScoreAt = -99;
    world.chainScoring = true;
  };

  const STYLES = (CL.CAR_STYLES = {
    sedan: { L: 4.55, W: 1.84, mass: 1460, frontX: 0.295, rearX: -0.295, roofFront: 0.14, roofRear: -0.2, wshFront: 0.275, wshRear: -0.315, roofHalf: 0.325, nose: 3.1 },
    hatch: { L: 4.0, W: 1.78, mass: 1260, frontX: 0.3, rearX: -0.275, roofFront: 0.12, roofRear: -0.3, wshFront: 0.255, wshRear: -0.41, roofHalf: 0.33, nose: 3.0 },
    suv: { L: 4.78, W: 1.96, mass: 1840, frontX: 0.3, rearX: -0.3, roofFront: 0.13, roofRear: -0.31, wshFront: 0.265, wshRear: -0.42, roofHalf: 0.34, nose: 3.8 },
    van: { L: 5.12, W: 2.02, mass: 1980, frontX: 0.31, rearX: -0.3, roofFront: 0.15, roofRear: -0.36, wshFront: 0.29, wshRear: -0.46, roofHalf: 0.35, nose: 4.6 },
  });

  /* ------------------------------------------------------------------ */
  /* CAR                                                                 */
  /* ------------------------------------------------------------------ */
  class Car {
    constructor(o) {
      const st = STYLES[o.kind || 'sedan'];
      this.name = o.name || 'TEST CAR';
      this.kind = o.kind || 'sedan';
      this.color = o.color || '#e23b3b';
      this.accent = o.accent || null;
      this.decal = o.decal || 'none';
      this.L = o.L || st.L; this.W = o.W || st.W;
      this.hx = this.L / 2; this.hy = this.W / 2;
      this.bodyHalf = this.W / 2 - 0.065;
      this.x = o.x || 0; this.y = o.y || 0; this.angle = o.angle || 0;
      this.vx = 0; this.vy = 0; this.omega = 0;
      this.mass = o.mass || st.mass;
      this.invMass = 1 / this.mass;
      this.inertia = this.mass * (this.L * this.L + this.W * this.W) / 12;
      this.invInertia = 1 / this.inertia;
      this.isPlayer = !!o.isPlayer;
      this.isTarget = !!o.isTarget;
      this.parked = !!o.parked && !o.isPlayer;
      this.auto = {
        enabled: !!o.auto && !this.parked,
        targetSpeed: o.autoSpeed || 0,
        heading: o.heading !== undefined ? o.heading : this.angle,
        launchAt: o.launchAt !== undefined ? o.launchAt : 0.9,
      };
      this.wheels = [
        { lx: st.frontX * this.L, ly: -(this.W / 2 - 0.07), front: true, attached: true, side: -1 },
        { lx: st.frontX * this.L, ly: (this.W / 2 - 0.07), front: true, attached: true, side: 1 },
        { lx: st.rearX * this.L, ly: -(this.W / 2 - 0.07), front: false, attached: true, side: -1 },
        { lx: st.rearX * this.L, ly: (this.W / 2 - 0.07), front: false, attached: true, side: 1 },
      ];
      this.dents = [];
      this.cracks = [];
      this.airbag = false;
      this.airbagT = 0;
      this.lastDentAt = -99;
      this.damagePct = 0;
      this.engineDamage = 0;
      this.powerFactor = 1;
      this.profile = { front: 0, rear: 0, left: 0, right: 0, cabin: 0 };
      this.stats = {
        collisions: 0, impactSpeed: 0, peakSpeed: 0, peakG: 0, maxDeltaV: 0,
        maxCrushMm: 0, firstImpactTime: -1, lastImpactTime: -1,
      };
      this.events = new Set();
      this.throttle = 0; this.brake = 0; this.steer = 0; this.handbrake = false; this.braking = false;
      this.airbagPuffed = false;
      this.smokeAcc = 0; this.fireAcc = 0; this.smokePuffT = 0;
      this.skidPrev = [null, null, null, null];
      this.lightsOn = o.parked ? false : true;
      this.wheelAngle = 0;
      this.initial = { x: this.x, y: this.y, angle: this.angle };
    }

    toWorld(lx, ly) {
      const c = Math.cos(this.angle), s = Math.sin(this.angle);
      return { x: this.x + lx * c - ly * s, y: this.y + lx * s + ly * c };
    }
    toLocal(wx, wy) {
      const c = Math.cos(this.angle), s = Math.sin(this.angle);
      const dx = wx - this.x, dy = wy - this.y;
      return { x: dx * c + dy * s, y: -dx * s + dy * c };
    }
    dirToLocal(dx, dy) {
      const c = Math.cos(this.angle), s = Math.sin(this.angle);
      return { x: dx * c + dy * s, y: -dx * s + dy * c };
    }
    velAt(px, py) {
      const rx = px - this.x, ry = py - this.y;
      return { x: this.vx - this.omega * ry, y: this.vy + this.omega * rx };
    }
    applyImpulse(px, py, jx, jy) {
      const rx = px - this.x, ry = py - this.y;
      this.vx += jx * this.invMass; this.vy += jy * this.invMass;
      this.omega += (rx * jy - ry * jx) * this.invInertia;
    }
    get speed() { return Math.hypot(this.vx, this.vy); }
    get forwardSpeed() { return this.vx * Math.cos(this.angle) + this.vy * Math.sin(this.angle); }

    recomputeDamage() {
      let raw = 0, front = 0, rear = 0, left = 0, right = 0, cabin = 0, engine = 0;
      for (const d of this.dents) {
        raw += d.k;
        if (d.x > 0.30 * this.L) front += d.k;
        else if (d.x < -0.30 * this.L) rear += d.k;
        if (d.y < -0.05 * this.W && d.x > -0.44 * this.L && d.x < 0.47 * this.L) left += d.k;
        if (d.y > 0.05 * this.W && d.x > -0.44 * this.L && d.x < 0.47 * this.L) right += d.k;
        if (Math.abs(d.x) < 0.33 * this.L && Math.abs(d.y) > 0.13 * this.W) cabin += d.k;
        if (d.x > 0.40 * this.L && Math.abs(d.y) < 0.36 * this.W) engine += d.k;
      }
      this.profile = {
        front: clamp(front * 136, 0, 100),
        rear: clamp(rear * 136, 0, 100),
        left: clamp(left * 132, 0, 100),
        right: clamp(right * 132, 0, 100),
        cabin: clamp(cabin * 112, 0, 100),
      };
      this.damagePct = clamp(raw * 148, 0, 100);
      this.engineDamage = clamp(engine * 178, 0, 100);
      this.powerFactor = clamp(1 - this.damagePct * 0.0045 - this.engineDamage * 0.0035, 0.22, 1);
    }
  }
  CL.Car = Car;

  /* ------------------------------------------------------------------ */
  /* STATIC / PROP HELPERS                                               */
  /* ------------------------------------------------------------------ */
  CL.makeRect = (o) => Object.assign({
    x: 0, y: 0, angle: 0, hx: 0.5, hy: 0.5, kind: 'barrier', label: '',
    static: true, invMass: 0, invInertia: 0, mass: 2600, vx: 0, vy: 0, omega: 0,
  }, o);

  CL.makeCircle = (o) => Object.assign({
    x: 0, y: 0, r: 0.3, kind: 'pole', label: '',
    static: true, invMass: 0, invInertia: 0, mass: 2600, vx: 0, vy: 0, omega: 0,
  }, o);

  CL.makeProp = (o) => Object.assign({
    x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0,
    radius: 0.24, mass: 4, invMass: 0.25, kind: 'cone', drag: 2.2, restitution: 0.28, hitAt: -99,
  }, o);

  CL.addProp = (o) => {
    const p = CL.makeProp(o);
    p.invMass = 1 / p.mass;
    world.props.push(p);
    return p;
  };

  /* ------------------------------------------------------------------ */
  /* PARTICLES                                                           */
  /* ------------------------------------------------------------------ */
  CL.addParticle = (p) => {
    const arr = world.particles;
    if (arr.length > 720) arr.splice(0, 48);
    arr.push(Object.assign({
      kind: 'dust', x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0,
      life: 1, maxLife: 1, size: 0.2, grow: 0.5, color: '#c8d0d8',
      alpha: 0.6, drag: 1.8, grav: 0, drag2: 0,
    }, p));
  };

  CL.spawnGlass = (x, y, baseVx, baseVy, count, power = 1) => {
    for (let i = 0; i < count; i++) {
      const a = rnd(TAU), s = rnd(1.2, 5.5) * power;
      const life = rnd(3.8, 8.5);
      CL.addParticle({
        kind: 'glass', x: x + rnd(-0.35, 0.35), y: y + rnd(-0.35, 0.35),
        vx: baseVx * 0.55 + Math.cos(a) * s, vy: baseVy * 0.55 + Math.sin(a) * s,
        rot: rnd(TAU), vr: rnd(-14, 14), size: rnd(0.055, 0.14),
        life, maxLife: life, drag: 2.4, alpha: rnd(0.65, 0.95), color: pick(['#bfe9f7', '#e8f8ff', '#8bc9de', '#d5f1f9']),
        glass: true,
      });
    }
  };

  CL.burst = (x, y, dirx, diry, color, closing, isStatic) => {
    const power = clamp(closing / 14, 0.3, 1.8);
    const bx = -dirx, by = -diry;
    const tang = Math.atan2(by, bx);
    // dust
    for (let i = 0; i < Math.round(5 + power * 4); i++) {
      const a = tang + rnd(-1.1, 1.1), sp = rnd(0.6, 3.6) * power;
      const life = rnd(0.6, 1.5);
      CL.addParticle({
        kind: 'dust', x: x + rnd(-0.3, 0.3), y: y + rnd(-0.3, 0.3),
        vx: Math.cos(a) * sp + rnd(-0.4, 0.4), vy: Math.sin(a) * sp + rnd(-0.4, 0.4),
        size: rnd(0.22, 0.46) * (0.8 + power * 0.3), grow: 1.5, life, maxLife: life,
        alpha: rnd(0.2, 0.38) * power, color: pick(['#a39c8c', '#8e8c86', '#b5ad9c', '#7d8188']),
      });
    }
    // sparks
    const sparks = Math.round((isStatic ? 9 : 4) * power + rnd(0, 3));
    for (let i = 0; i < sparks; i++) {
      const a = tang + rnd(-1.5, 1.5), sp = rnd(4, 17) * power;
      const life = rnd(0.18, 0.55);
      CL.addParticle({
        kind: 'spark', x: x + rnd(-0.15, 0.15), y: y + rnd(-0.15, 0.15),
        vx: Math.cos(a) * sp + rnd(-1, 1), vy: Math.sin(a) * sp + rnd(-1, 1),
        size: rnd(0.06, 0.14), life, maxLife: life, drag: 2.6, alpha: 1, color: pick(['#ffd36b', '#ffb347', '#fff1b8']),
      });
    }
    // painted debris
    const parts = Math.round(3 + power * 5);
    for (let i = 0; i < parts; i++) {
      const a = tang + rnd(-1.2, 1.2), sp = rnd(2, 9) * power;
      const life = rnd(4.5, 9);
      CL.addParticle({
        kind: 'debris', x: x + rnd(-0.25, 0.25), y: y + rnd(-0.25, 0.25),
        vx: Math.cos(a) * sp + rnd(-1, 1), vy: Math.sin(a) * sp + rnd(-1, 1),
        rot: rnd(TAU), vr: rnd(-12, 12), w: rnd(0.1, 0.3), h: rnd(0.06, 0.16),
        size: 0.2, life, maxLife: life, drag: 2.0, alpha: 1,
        color: pick([color, CL.shade(color, -0.35), '#1b2026', '#2c343d', CL.shade(color, 0.2)]),
      });
    }
  };

  function updateParticles(dt) {
    const arr = world.particles;
    for (let i = arr.length - 1; i >= 0; i--) {
      const p = arr[i];
      p.life -= dt;
      if (p.life <= 0) { arr.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.kind === 'wheel') {
        p.vx *= Math.exp(-0.55 * dt); p.vy *= Math.exp(-0.55 * dt);
        p.vr *= Math.exp(-0.7 * dt);
        if (p.x < -39 + p.size) { p.x = -39 + p.size; p.vx = Math.abs(p.vx) * 0.45; }
        if (p.x > 39 - p.size) { p.x = 39 - p.size; p.vx = -Math.abs(p.vx) * 0.45; }
        if (p.y < -19.4 + p.size) { p.y = -19.4 + p.size; p.vy = Math.abs(p.vy) * 0.45; }
        if (p.y > 19.4 - p.size) { p.y = 19.4 - p.size; p.vy = -Math.abs(p.vy) * 0.45; }
      } else {
        const d = p.drag || 1.5;
        p.vx *= Math.exp(-d * dt); p.vy *= Math.exp(-d * dt);
        if (p.kind === 'smoke') { p.vx += 0.14 * dt; p.vy -= 0.05 * dt; }
        if (p.kind === 'fire') { p.vy -= 0.3 * dt; }
      }
      p.rot += p.vr * dt;
      if (p.grow) p.size = Math.min(p.size + p.grow * dt, 3.2);
    }
    // floater labels
    for (let i = world.floaters.length - 1; i >= 0; i--) {
      const f = world.floaters[i];
      f.life -= dt; f.y -= 0.55 * dt;
      if (f.life <= 0) world.floaters.splice(i, 1);
    }
    // combo timer
    if (world.combo > 0) {
      world.comboT -= dt;
      if (world.comboT <= 0) { world.combo = 0; world.comboT = 0; }
    }
  }

  /* ------------------------------------------------------------------ */
  /* COLLISION DETECTION                                                 */
  /* ------------------------------------------------------------------ */
  function supportPoint(o, dx, dy) {
    const a = CL.obbAxes(o);
    const lx = dx * a.fx + dy * a.fy, ly = dx * a.rx + dy * a.ry;
    const sx = (lx >= 0 ? 1 : -1) * o.hx, sy = (ly >= 0 ? 1 : -1) * o.hy;
    return { x: o.x + sx * a.fx + sy * a.rx, y: o.y + sx * a.fy + sy * a.ry };
  }

  function satOBB(A, B) {
    const a = CL.obbAxes(A), b = CL.obbAxes(B);
    const dx = B.x - A.x, dy = B.y - A.y;
    let best = Infinity, bnx = 0, bny = 0;
    const axes = [[a.fx, a.fy], [a.rx, a.ry], [b.fx, b.fy], [b.rx, b.ry]];
    for (let i = 0; i < 4; i++) {
      const ux = axes[i][0], uy = axes[i][1];
      const ra = A.hx * Math.abs(a.fx * ux + a.fy * uy) + A.hy * Math.abs(a.rx * ux + a.ry * uy);
      const rb = B.hx * Math.abs(b.fx * ux + b.fy * uy) + B.hy * Math.abs(b.rx * ux + b.ry * uy);
      const d = dx * ux + dy * uy;
      const overlap = ra + rb - Math.abs(d);
      if (overlap <= 0) return null;
      if (overlap < best) {
        best = overlap;
        const sgn = d >= 0 ? 1 : -1;
        bnx = ux * sgn; bny = uy * sgn;
      }
    }
    const pts = [];
    for (const p of CL.cornersOf(A)) if (CL.pointInOBB(p[0], p[1], B)) pts.push(p);
    for (const p of CL.cornersOf(B)) if (CL.pointInOBB(p[0], p[1], A)) pts.push(p);
    let px = 0, py = 0;
    if (pts.length) {
      for (const p of pts) { px += p[0]; py += p[1]; }
      px /= pts.length; py /= pts.length;
    } else {
      const sa = supportPoint(A, bnx, bny), sb = supportPoint(B, -bnx, -bny);
      px = (sa.x + sb.x) * 0.5; py = (sa.y + sb.y) * 0.5;
    }
    return { nx: bnx, ny: bny, pen: best, px, py };
  }

  function circleVsOBB(car, c) {
    const a = CL.obbAxes(car);
    const dx = c.x - car.x, dy = c.y - car.y;
    const lx = dx * a.fx + dy * a.fy, ly = dx * a.rx + dy * a.ry;
    const qx = clamp(lx, -car.hx, car.hx), qy = clamp(ly, -car.hy, car.hy);
    let ddx = lx - qx, ddy = ly - qy;
    const dist = Math.hypot(ddx, ddy);
    if (dist > c.r + 1e-5) return null;
    let nlx, nly, pen, cx, cy;
    if (dist > 1e-5) {
      nlx = ddx / dist; nly = ddy / dist; pen = c.r - dist; cx = qx; cy = qy;
    } else {
      const ex = car.hx - Math.abs(lx), ey = car.hy - Math.abs(ly);
      if (ex < ey) { nlx = lx >= 0 ? 1 : -1; nly = 0; pen = c.r + ex; cx = nlx * car.hx; cy = ly; }
      else { nlx = 0; nly = ly >= 0 ? 1 : -1; pen = c.r + ey; cx = lx; cy = nly * car.hy; }
    }
    const nx = nlx * a.fx + nly * a.rx, ny = nlx * a.fy + nly * a.ry;
    const px = car.x + cx * a.fx + cy * a.rx, py = car.y + cx * a.fy + cy * a.ry;
    return { nx, ny, pen, px, py };
  }

  function resolvePair(A, B, m) {
    const invSum = A.invMass + B.invMass;
    if (invSum <= 0) return null;
    const preA = Math.hypot(A.vx, A.vy), preB = Math.hypot(B.vx, B.vy);
    // split positional correction
    const corr = Math.max(m.pen - 0.002, 0) * 0.58 / invSum;
    A.x -= m.nx * corr * A.invMass; A.y -= m.ny * corr * A.invMass;
    B.x += m.nx * corr * B.invMass; B.y += m.ny * corr * B.invMass;

    const rAx = m.px - A.x, rAy = m.py - A.y, rBx = m.px - B.x, rBy = m.py - B.y;
    const vAx = A.vx - A.omega * rAy, vAy = A.vy + A.omega * rAx;
    const vBx = B.vx - B.omega * rBy, vBy = B.vy + B.omega * rBx;
    const rvx = vBx - vAx, rvy = vBy - vAy;
    const vn = rvx * m.nx + rvy * m.ny;
    if (vn >= 0) return null;
    const closing = -vn;
    const e = closing > 2.5 ? 0.04 : 0.2;
    const rnA = rAx * m.ny - rAy * m.nx, rnB = rBx * m.ny - rBy * m.nx;
    const invEff = invSum + rnA * rnA * A.invInertia + rnB * rnB * B.invInertia;
    const j = -(1 + e) * vn / invEff;

    A.vx -= j * m.nx * A.invMass; A.vy -= j * m.ny * A.invMass; A.omega -= rnA * j * A.invInertia;
    B.vx += j * m.nx * B.invMass; B.vy += j * m.ny * B.invMass; B.omega += rnB * j * B.invInertia;

    // Coulomb friction
    const tx = -m.ny, ty = m.nx;
    const vt = rvx * tx + rvy * ty;
    const rtA = rAx * ty - rAy * tx, rtB = rBx * ty - rBy * tx;
    const invEffT = invSum + rtA * rtA * A.invInertia + rtB * rtB * B.invInertia;
    const jt = clamp(-vt / invEffT, -0.44 * j, 0.44 * j);
    A.vx -= jt * tx * A.invMass; A.vy -= jt * ty * A.invMass; A.omega -= rtA * jt * A.invInertia;
    B.vx += jt * tx * B.invMass; B.vy += jt * ty * B.invMass; B.omega += rtB * jt * B.invInertia;

    // safety clamps
    for (const o of [A, B]) {
      if (!o.invMass) continue;
      const sp = Math.hypot(o.vx, o.vy);
      if (sp > 48) { o.vx *= 48 / sp; o.vy *= 48 / sp; }
      if (Math.abs(o.omega) > 14) o.omega = Math.sign(o.omega) * 14;
    }
    return { closing, j, e, preA, preB, kind: 'sat' };
  }

  /* ------------------------------------------------------------------ */
  /* DAMAGE + SCORING                                                    */
  /* ------------------------------------------------------------------ */
  function addFloater(x, y, text, opts = {}) {
    world.floaters.push(Object.assign({
      x, y, text, sub: '', color: '#d6ff3f', size: 15, life: 1.45, maxLife: 1.45, points: false,
    }, opts));
    if (world.floaters.length > 24) world.floaters.shift();
  }
  CL.addFloater = addFloater;

  function creditScore(points, x, y, combo, chain, closing) {
    world.score += points;
    CL.emit('score', { points, x, y, combo, chain, closing, total: world.score });
  }

  function bumpCombo(now) {
    if (now - world.lastScoreAt < 4.2) world.combo = Math.min(9, Math.max(1, world.combo) + 1);
    else world.combo = 1;
    world.lastScoreAt = now;
    world.comboT = 4.2;
    return world.combo;
  }

  function crackZone(car, lx, ly) {
    if (ly < -car.W * 0.28 && lx > -0.4 * car.L && lx < 0.4 * car.L) return 'left';
    if (ly > car.W * 0.28 && lx > -0.4 * car.L && lx < 0.4 * car.L) return 'right';
    if (lx < -0.25 * car.L) return 'rear';
    return 'front';
  }

  function addCrack(car, zone, lx, ly) {
    let x, y;
    if (zone === 'front') { x = clamp(lx, 0.11 * car.L, 0.265 * car.L); y = clamp(ly, -0.24 * car.W, 0.24 * car.W); }
    else if (zone === 'rear') { x = clamp(lx, -0.31 * car.L, -0.21 * car.L); y = clamp(ly, -0.26 * car.W, 0.26 * car.W); }
    else { x = clamp(lx, -0.17 * car.L, 0.09 * car.L); y = (zone === 'left' ? -1 : 1) * 0.375 * car.W; }
    car.cracks.push({ zone, x, y, seed: rnd(1, 99), size: rnd(0.42, 0.95) });
    if (car.cracks.length > 8) car.cracks.shift();
  }

  function registerImpact(car, other, px, py, dirx, diry, res, preSpeed) {
    const now = world.time;
    const closing = res.closing;
    if (closing < 2.5) return;
    if (now - car.lastDentAt < 0.05) return;
    car.lastDentAt = now;

    const otherStatic = !!other.static;
    const otherMass = otherStatic ? 2600 : other.mass;
    const k = clamp((closing - 1.2) * 0.033 * Math.sqrt(otherMass / 1450), 0.03, 0.64);
    const pdir = car.dirToLocal(dirx, diry);
    const lp = car.toLocal(px, py);
    const lx = clamp(lp.x - pdir.x * 0.35, -car.hx * 0.94, car.hx * 0.94);
    const ly = clamp(lp.y - pdir.y * 0.35, -car.hy * 0.88, car.hy * 0.88);
    const radius = otherStatic ? 1.95 : (1.55 + (car.kind === 'van' || car.kind === 'suv' ? 0.12 : 0));

    car.dents.push({ x: lx, y: ly, dx: pdir.x, dy: pdir.y, k, r: radius, seed: car.dents.length * 7.13 + rnd(1, 9) });
    if (car.dents.length > 26) car.dents.shift();
    car.recomputeDamage();

    const share = otherStatic ? 1 : (otherMass / (car.mass + otherMass)) * 1.15;
    const dv = closing * share;
    car.stats.collisions++;
    if (car.stats.firstImpactTime < 0) car.stats.firstImpactTime = now;
    car.stats.lastImpactTime = now;
    car.stats.impactSpeed = Math.max(car.stats.impactSpeed, preSpeed);
    car.stats.maxDeltaV = Math.max(car.stats.maxDeltaV, dv);
    const g = dv / 0.075 / 9.81;
    car.stats.peakG = Math.max(car.stats.peakG, g);
    car.stats.maxCrushMm = Math.max(car.stats.maxCrushMm, k * 1000);

    // Auto drivers hand over control the moment they hit something.
    if (car.auto.enabled) {
      car.auto.enabled = false;
      if (car.isPlayer) CL.emit('autoEnded');
    }

    // Airbag
    if (dv >= 3.1 && !car.airbag) {
      car.airbag = true; car.airbagT = now;
      car.events.add('AIRBAG DEPLOYED');
      const wc = car.toWorld(0.06 * car.L, 0);
      for (let i = 0; i < 8; i++) {
        CL.addParticle({
          kind: 'dust', x: wc.x + rnd(-0.3, 0.3), y: wc.y + rnd(-0.3, 0.3),
          vx: car.vx * 0.4 + rnd(-2.2, 2.2), vy: car.vy * 0.4 + rnd(-2.2, 2.2),
          size: rnd(0.2, 0.4), grow: 1.8, life: rnd(0.5, 1.0), maxLife: 1.0, alpha: 0.4, color: '#e8e6dd', drag: 3,
        });
      }
      CL.emit('airbag', { car });
    }

    // Glass
    if (!car.glassBroken && (closing > 6.2 || k > 0.22)) {
      car.glassBroken = true;
      car.events.add('GLASS SHATTERED');
      const zone = crackZone(car, lx, ly);
      addCrack(car, zone, lx, ly);
      if (closing > 11) addCrack(car, zone === 'front' ? 'rear' : (zone === 'left' ? 'right' : 'front'), lx, ly);
      let gx, gy;
      if (zone === 'front') { gx = 0.2 * car.L; gy = rnd(-0.25, 0.25) * car.W; }
      else if (zone === 'rear') { gx = -0.26 * car.L; gy = rnd(-0.25, 0.25) * car.W; }
      else { gx = rnd(-0.15, 0.08) * car.L; gy = (zone === 'left' ? -1 : 1) * 0.37 * car.W; }
      const gw = car.toWorld(gx, gy);
      CL.spawnGlass(gw.x, gw.y, car.vx, car.vy, Math.round(clamp(closing * 0.9, 7, 20)), clamp(closing / 12, 0.6, 1.7));
      CL.emit('glassSound', { closing, car });
    } else if (k > 0.32 && closing <= 11) {
      addCrack(car, crackZone(car, lx, ly), lx, ly);
    }

    // Wheel detachment
    if (k > 0.29) {
      let nearest = null, best = 1.65;
      for (const w of car.wheels) {
        if (!w.attached) continue;
        const dl = Math.hypot(w.lx - lx, (w.ly - ly) * 1.15);
        if (dl < best) { best = dl; nearest = w; }
      }
      if (nearest && Math.random() < (closing > 10 ? 0.82 : 0.42)) {
        nearest.attached = false;
        car.events.add('WHEEL DETACHED');
        const wp = car.toWorld(nearest.lx, nearest.ly);
        CL.addParticle({
          kind: 'wheel', x: wp.x, y: wp.y, size: 0.34, w: 0.68, h: 0.25,
          vx: car.vx * 0.82 + dirx * rnd(1, 3.5) + rnd(-3, 3),
          vy: car.vy * 0.82 + diry * rnd(1, 3.5) + rnd(-3, 3),
          rot: car.angle, vr: (nearest.side || 1) * rnd(5, 13) + car.omega * 0.6,
          color: '#111417', rim: '#aab2ba', life: 16, maxLife: 16,
        });
        CL.emit('wheelOff', { x: wp.x, y: wp.y });
      }
    }

    if (car.engineDamage > 42) car.events.add('ENGINE DAMAGE');
    if (car.engineDamage > 64) car.events.add('FUEL LEAK');
    if (car.damagePct > 80) car.events.add('VEHICLE TOTALED');

    // Particle burst (painted debris, dust, sparks)
    CL.burst(px, py, dirx, diry, car.color, closing, otherStatic);

    if (car.isPlayer) {
      CL.emit('playerHit', { car, closing });
    }
  }

  function handleCarPair(A, B, m) {
    const res = resolvePair(A, B, m);
    if (!res) return;
    if (res.closing > 2.5) {
      registerImpact(A, B, m.px, m.py, -m.nx, -m.ny, res, res.preA);
      if (!B.static) registerImpact(B, A, m.px, m.py, m.nx, m.ny, res, res.preB);
      if (A.isPlayer || B.isPlayer) {
        const now = world.time;
        const combo = bumpCombo(now);
        const k = clamp((res.closing - 1.2) * 0.033 * Math.sqrt(2400 / 1450), 0.03, 0.64);
        const base = res.closing * res.closing * 8 + k * 700;
        const pts = Math.round(base * (1 + 0.25 * (combo - 1)) * (B.static ? 0.9 : 1.05));
        creditScore(pts, m.px, m.py, combo, false, res.closing);
        if (combo > 1) addFloater(m.px, m.py - 0.9, `CHAIN ×${combo}`, { sub: 'COMBO', color: '#ff9a66', size: 16, points: true });
        else addFloater(m.px, m.py - 0.6, `+${CL.fmt(pts)}`, { sub: '', color: '#d6ff3f', size: 17, points: true });
        CL.emit('slowmo', { amount: res.closing > 9 ? 0.62 : 0.36 });
        CL.emit('shake', { amount: clamp(res.closing / 22, 0.15, 1) });
        CL.emit('crashSound', { closing: res.closing, glass: false, static: !!B.static });
      } else if (!B.static && world.chainScoring && res.closing > 3.2) {
        // Secondary pile-up hits between AI vehicles keep the chain alive.
        const now = world.time;
        const combo = bumpCombo(now);
        const pts = Math.round((res.closing * res.closing * 6.2 + 120) * (1 + 0.25 * (combo - 1)));
        creditScore(pts, m.px, m.py, combo, true, res.closing);
        addFloater(m.px, m.py - 0.5, `+${CL.fmt(pts)}`, { sub: combo > 1 ? `CHAIN ×${combo}` : '', color: '#ff9a66', size: 15, points: true });
        CL.emit('crashSound', { closing: res.closing * 0.65, glass: false, static: false });
        if (res.closing > 6) {
          CL.emit('shake', { amount: clamp(res.closing / 34, 0.08, 0.45) });
          CL.emit('slowmo', { amount: 0.3 });
        }
      }
    }
  }

  function collideStatics(car) {
    for (const s of world.statics) {
      const m = satOBB(car, s);
      if (m) handleCarPair(car, s, m);
    }
    for (const e of world.edges) {
      const m = satOBB(car, e);
      if (m) handleCarPair(car, e, m);
    }
    for (const c of world.circles) {
      if (c.solid === false) continue;
      const m = circleVsOBB(car, c);
      if (m) handleCarPair(car, c, m);
    }
  }

  function circleVsStaticProp(p, o, isCircle) {
    if (isCircle) {
      const dx = p.x - o.x, dy = p.y - o.y;
      const rr = p.radius + o.r, d = Math.hypot(dx, dy);
      if (d >= rr || d < 1e-6) return;
      const nx = dx / d, ny = dy / d, pen = rr - d;
      p.x += nx * pen; p.y += ny * pen;
      const vn = p.vx * nx + p.vy * ny;
      if (vn < 0) {
        p.vx -= (1 + p.restitution) * vn * nx; p.vy -= (1 + p.restitution) * vn * ny;
        p.vr += rnd(-2, 2) * clamp(-vn / 6, 0.2, 1.5);
      }
      return;
    }
    const co = Math.cos(o.angle), si = Math.sin(o.angle);
    const dx = p.x - o.x, dy = p.y - o.y;
    const lx = dx * co + dy * si, ly = -dx * si + dy * co;
    const qx = clamp(lx, -o.hx, o.hx), qy = clamp(ly, -o.hy, o.hy);
    let ddx = lx - qx, ddy = ly - qy;
    let dist = Math.hypot(ddx, ddy);
    if (dist > p.radius) return;
    let nlx, nly, pen;
    if (dist > 1e-5) { nlx = ddx / dist; nly = ddy / dist; pen = p.radius - dist; }
    else {
      const ex = o.hx - Math.abs(lx), ey = o.hy - Math.abs(ly);
      if (ex < ey) { nlx = lx >= 0 ? 1 : -1; nly = 0; pen = p.radius + ex; }
      else { nlx = 0; nly = ly >= 0 ? 1 : -1; pen = p.radius + ey; }
    }
    const nx = nlx * co - nly * si, ny = nlx * si + nly * co;
    p.x += nx * pen; p.y += ny * pen;
    const vn = p.vx * nx + p.vy * ny;
    if (vn < 0) {
      p.vx -= (1 + p.restitution) * vn * nx; p.vy -= (1 + p.restitution) * vn * ny;
      p.vx *= 0.86; p.vy *= 0.86;
      p.vr += rnd(-3, 3) * clamp(-vn / 8, 0.2, 1.4);
    }
  }

  function collideProps() {
    for (const p of world.props) {
      // world edges
      const lim = p.radius;
      if (p.x < -39.5 + lim) { p.x = -39.5 + lim; if (p.vx < 0) p.vx = -p.vx * 0.35; }
      if (p.x > 39.5 - lim) { p.x = 39.5 - lim; if (p.vx > 0) p.vx = -p.vx * 0.35; }
      if (p.y < -19.5 + lim) { p.y = -19.5 + lim; if (p.vy < 0) p.vy = -p.vy * 0.35; }
      if (p.y > 19.5 - lim) { p.y = 19.5 - lim; if (p.vy > 0) p.vy = -p.vy * 0.35; }
      // scenery
      for (const s of world.statics) { if (s.kind !== 'barrier' && s.kind !== 'container' && s.kind !== 'block') continue; circleVsStaticProp(p, s, false); }
      for (const c of world.circles) { if (c.solid !== false) circleVsStaticProp(p, c, true); }

      // cars
      for (const car of world.cars) {
        const m = circleVsOBB(car, { x: p.x, y: p.y, r: p.radius });
        if (!m) continue;
        // push prop out along normal (from car to prop)
        p.x += m.nx * m.pen * 0.92; p.y += m.ny * m.pen * 0.92;
        const vc = car.velAt(m.px, m.py);
        const rvx = p.vx - vc.x, rvy = p.vy - vc.y;
        const vn = rvx * m.nx + rvy * m.ny;
        if (vn < 0) {
          const impact = -vn;
          const j = (1 + p.restitution) * impact;
          const limSpeed = p.kind === 'cone' ? 17 : 13;
          p.vx += m.nx * j; p.vy += m.ny * j;
          const sp = Math.hypot(p.vx, p.vy);
          if (sp > limSpeed) { p.vx *= limSpeed / sp; p.vy *= limSpeed / sp; }
          p.vr += rnd(-6, 6) * clamp(impact / 8, 0.3, 1.5);
          if (impact > 2.5 && world.time - p.hitAt > 0.35) {
            p.hitAt = world.time;
            // tiny reaction on the car
            car.applyImpulse(m.px, m.py, -m.nx * impact * p.mass * 0.35, -m.ny * impact * p.mass * 0.35);
            const gain = p.kind === 'cone' ? 15 : 40;
            if (car.isPlayer) { world.score += gain; CL.emit('propScore', { points: gain, x: p.x, y: p.y, kind: p.kind }); }
            const col = p.kind === 'cone' ? '#ff7a3d' : (p.kind === 'barrel' ? '#3b9ad9' : '#2b3036');
            if (p.kind === 'barrel') CL.burst(p.x, p.y, m.nx, m.ny, col, impact * 0.8, false);
            else {
              for (let i = 0; i < 4; i++) {
                CL.addParticle({ kind: p.kind === 'cone' ? 'debris' : 'dust', x: p.x, y: p.y, vx: rnd(-4, 4), vy: rnd(-4, 4), rot: rnd(TAU), vr: rnd(-9, 9), w: 0.14, h: 0.08, size: 0.18, life: rnd(0.3, 0.8), maxLife: 0.8, drag: 2.5, alpha: 0.8, color: col });
              }
            }
            CL.emit('propSound', { impact, kind: p.kind });
          }
        }
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* VEHICLE STEP                                                        */
  /* ------------------------------------------------------------------ */
  function stepCar(car, dt) {
    const c = Math.cos(car.angle), s = Math.sin(car.angle);
    let vf = car.vx * c + car.vy * s;
    let vl = -car.vx * s + car.vy * c;
    const autoDriving = car.auto.enabled && world.time >= car.auto.launchAt;
    let throttle = 0, brake = 0, steerIn = 0, handbrake = false;

    if (autoDriving) {
      const err = CL.wrapAngle(car.auto.heading - car.angle);
      steerIn = clamp(err * 2.2 - car.omega * 0.38, -1, 1);
      const target = car.auto.targetSpeed;
      if (vf < target) throttle = 1;
      else if (vf > target + 1.2) brake = 0.4;
      if (Math.abs(err) > 0.4 && vf > 5) throttle *= 0.35;
    } else if (car.isPlayer) {
      const inp = CL.readInput ? CL.readInput() : {};
      if (inp.left) steerIn -= 1;
      if (inp.right) steerIn += 1;
      if (inp.up) throttle = 1;
      if (inp.down) { if (vf > 0.6) brake = 1; else throttle = -0.8; }
      if (inp.handbrake) handbrake = true;
    } else {
      brake = 1;
    }

    const prevSteer = car.steer;
    car.steer += (steerIn - car.steer) * Math.min(1, (Math.abs(steerIn) > 0.01 ? 10 : 7) * dt);
    car.throttle = throttle; car.brake = brake; car.handbrake = handbrake;
    car.braking = brake > 0.2 && vf > 0.4;

    // Engine & brakes
    if (throttle > 0) vf += throttle * 12.0 * car.powerFactor * dt;
    else if (throttle < 0) vf += throttle * 5.2 * car.powerFactor * dt;
    if (brake > 0) {
      // A parked car that has been struck rolls with dragging brakes, letting pile-ups chain.
      const parkedDecel = car.damagePct > 8 ? 2.2 : 7.0;
      const decel = (car.parked ? parkedDecel : handbrake ? 5.4 : 10.5) * brake * dt;
      if (vf > 0) vf = Math.max(0, vf - decel); else vf = Math.min(0, vf + decel);
    }
    // Drag: rolling + aero
    if (Math.abs(vf) > 1e-4) {
      const drag = (0.25 + 0.007 * Math.abs(vf)) * Math.abs(vf);
      const dd = Math.min(Math.abs(vf), drag * dt);
      vf -= Math.sign(vf) * dd;
    }
    if (Math.abs(vf) < 0.025 && Math.abs(throttle) < 0.01) vf = 0;

    // Tyre grip (lateral)
    const grip = handbrake ? 1.45 : car.parked ? 10 : 7.8;
    vl *= Math.exp(-grip * dt);
    const maxLat = handbrake ? 11 : 8;
    vl = clamp(vl, -maxLat, maxLat);

    // Yaw response
    const omegaTarget = car.parked ? 0 : clamp(car.steer * clamp(vf / 5.0, -1, 1) * 2.05, -1.9, 1.9) * (handbrake ? 1.22 : 1);
    const yawRate = (Math.abs(car.steer) > 0.08 ? 6.8 : 2.4) * (handbrake ? 0.55 : 1) * (car.parked ? 0.52 : 1);
    car.omega += (omegaTarget - car.omega) * Math.min(1, yawRate * dt);
    car.omega *= Math.exp(-0.16 * dt);
    if (Math.abs(car.omega) < 0.002 && Math.abs(car.steer) < 0.02) car.omega = 0;

    car.vx = c * vf - s * vl;
    car.vy = s * vf + c * vl;

    car.x += car.vx * dt; car.y += car.vy * dt; car.angle += car.omega * dt;
    if (car.angle > Math.PI) car.angle -= TAU; else if (car.angle < -Math.PI) car.angle += TAU;

    const spNow = Math.hypot(car.vx, car.vy);
    if (spNow > 45) { car.vx *= 45 / spNow; car.vy *= 45 / spNow; }
    if (Math.abs(car.omega) > 12) car.omega = Math.sign(car.omega) * 12;

    // steering wheel visual angle
    car.wheelAngle += ((car.parked ? 0 : car.steer * 0.48) - car.wheelAngle) * Math.min(1, 10 * dt);

    // stats
    if (car.stats.peakSpeed < spNow) car.stats.peakSpeed = spNow;

    // skid marks at rear wheels
    const cc = Math.cos(car.angle), ss = Math.sin(car.angle);
    const slipping = spNow > 3 && (Math.abs(vl) > 3.0 || handbrake || (brake > 0.75 && vf > 5));
    for (let i = 2; i < 4; i++) {
      const w = car.wheels[i];
      if (!w.attached || !slipping) { car.skidPrev[i] = null; continue; }
      const wx = car.x + w.lx * cc - w.ly * ss, wy = car.y + w.lx * ss + w.ly * cc;
      const prev = car.skidPrev[i];
      if (prev) {
        const d = Math.hypot(wx - prev.x, wy - prev.y);
        if (d > 0.03) {
          const alpha = clamp(0.16 + Math.abs(vl) / 17 + (handbrake ? 0.16 : 0) + (brake > 0.6 ? 0.08 : 0), 0.12, 0.62);
          world.skids.push({ x1: prev.x, y1: prev.y, x2: wx, y2: wy, a: alpha, w: 0.23 });
          if (world.skids.length > 900) world.skids.splice(0, 120);
          car.skidPrev[i] = { x: wx, y: wy };
        }
      } else car.skidPrev[i] = { x: wx, y: wy };
    }

    // smoke from damaged engine bay
    if (car.engineDamage > 42) {
      const rate = 2 + ((car.engineDamage - 42) / 58) * 19;
      car.smokeAcc += rate * dt;
      while (car.smokeAcc >= 1) {
        car.smokeAcc -= 1;
        const hp = car.toWorld(0.29 * car.L + rnd(-0.22, 0.2), rnd(-0.32, 0.32));
        const life = rnd(1.4, 2.8);
        CL.addParticle({
          kind: 'smoke', x: hp.x, y: hp.y,
          vx: car.vx * 0.22 + rnd(-0.5, 0.9), vy: car.vy * 0.22 + rnd(-0.7, 0.4),
          size: rnd(0.25, 0.42), grow: 0.55, life, maxLife: life,
          alpha: rnd(0.18, 0.36) * clamp(car.engineDamage / 70, 0.55, 1.15),
          color: car.damagePct > 80 ? pick(['#2c3036', '#383b40', '#24282d']) : pick(['#7d858c', '#8e959b', '#6d747b']),
          drag: 0.6,
        });
      }
    }
    // fire on heavily wrecked cars
    if (car.engineDamage > 62 && car.damagePct > 76) {
      car.fireAcc += dt * 11;
      while (car.fireAcc >= 1) {
        car.fireAcc -= 1;
        const hp = car.toWorld(0.27 * car.L + rnd(-0.25, 0.2), rnd(-0.3, 0.3));
        const life = rnd(0.35, 0.7);
        CL.addParticle({
          kind: 'fire', x: hp.x, y: hp.y, vx: car.vx * 0.2 + rnd(-0.5, 0.5), vy: car.vy * 0.2 + rnd(-0.9, 0.1),
          size: rnd(0.16, 0.34), grow: 0.2, life, maxLife: life, alpha: 0.85, drag: 1.0,
          color: pick(['#ffb238', '#ff7a1f', '#ffd766', '#ff5a1f']),
        });
        if (Math.random() < 0.45) {
          CL.addParticle({
            kind: 'smoke', x: hp.x, y: hp.y, vx: rnd(-0.4, 0.6), vy: rnd(-1.3, -0.2),
            size: 0.25, grow: 0.65, life: rnd(1.4, 2.4), maxLife: 2.4, alpha: 0.32, color: '#1c1f23', drag: 0.5,
          });
        }
      }
      car.events.add('ENGINE FIRE');
    }

    // saturate wheel spin state
    if (Math.abs(prevSteer) < 0.001 && Math.abs(car.steer) < 0.001) car.steer = 0;
  }

  CL.physicsStep = function (dt) {
    world.time += dt;
    const cars = world.cars;
    for (const car of cars) stepCar(car, dt);
    // car vs scenery
    for (const car of cars) collideStatics(car);
    // car vs car
    for (let i = 0; i < cars.length; i++) {
      for (let j = i + 1; j < cars.length; j++) {
        const m = satOBB(cars[i], cars[j]);
        if (m) handleCarPair(cars[i], cars[j], m);
      }
    }
    collideProps();

    // prop free motion
    for (const p of world.props) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const f = Math.exp(-(p.drag || 1.5) * dt);
      p.vx *= f; p.vy *= f; p.vr *= Math.exp(-1.8 * dt);
      if (Math.hypot(p.vx, p.vy) < 0.03) { p.vx = 0; p.vy = 0; }
      if (Math.abs(p.vr) < 0.03) p.vr = 0;
    }

    // Numerical safety net: never let an unstable contact poison the whole scene.
    for (const car of cars) {
      if (![car.x, car.y, car.angle, car.vx, car.vy, car.omega].every(Number.isFinite)) {
        car.x = car.initial.x; car.y = car.initial.y; car.angle = car.initial.angle;
        car.vx = 0; car.vy = 0; car.omega = 0;
      }
      if (!Number.isFinite(car.stats.peakG)) car.stats.peakG = 0;
    }

    updateParticles(dt);
  };

  CL.Car = Car;
})();
