// Pure race physics + AI driving logic. No rendering dependencies so it can be
// simulated headlessly (see tools/simulate.mjs) as well as in the browser.
//
// Cars live in "track space": s = arc-length along the circuit (unwrapped, so
// it keeps growing lap after lap) and d = lateral offset (+ = right of travel).
// Heading angles use the same convention as the track: yaw = atan2(dx, dz),
// so a positive change in yaw is a right-hand turn.

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const wrapAngle = (a) => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};
export const mod = (n, m) => ((n % m) + m) % m;

export const ROAD_HALF = 7.6;
export const CURB_OUTER = 8.55;
export const CAR_WALL = 10.55;
export const LAPS = 3;

export const PHYS = {
  topSpeed: 72,          // m/s ~ 259 km/h
  boostTop: 95,          // m/s ceiling of the nitro power curve
  boostMax: 320 / 3.6,   // hard nitro cap = 320 km/h, the top of the dial
  boostCurve: 3,         // nitro thrust falls off as 1 - (v / boostTop)^boostCurve
  accel: 27,
  boostAccel: 48,
  brake: 34,
  reverseAccel: 9,
  reverseTop: 13,
  wheelbase: 2.72,
  maxSteer: 0.62,
  minSteer: 0.115,
  steerFade: 0.72,
  aLat: 27,
  aLatDrift: 33,
  grip: 9.5,
  gripDrift: 2.35,
  driftDrag: 4.2,
  driftYaw: 1.14,
  offroadDrag: 10,
  offroadTop: 34,
  nitroMax: 100,
  nitroDrain: 23,
  nitroRegen: 2.2,
  nitroDriftRegen: 17,
  // aerodynamic drag coefficient (m^-1): a_drag = drag * v^2. Kept small so the
  // naturally-aspirated car pulls close to topSpeed and nitro can reach the
  // 320 km/h mark shown on the dial along the start/finish straight.
  drag: 0.0001,
};

export function maxYawRate(speedAbs, aLat) {
  const v = Math.abs(speedAbs);
  if (v < 0.05) return 0;
  const sn = clamp(v / PHYS.topSpeed, 0, 1.15);
  const steerMax = PHYS.maxSteer - (PHYS.maxSteer - PHYS.minSteer) * Math.pow(Math.min(1, sn), PHYS.steerFade);
  const mech = (v * Math.tan(steerMax)) / PHYS.wheelbase;
  const grip = aLat / Math.max(v, 5);
  return Math.min(mech, grip);
}

let NEXT_ID = 1;

export function createCar(o) {
  const speed = o.speed || 0;
  return {
    id: NEXT_ID++,
    isPlayer: !!o.isPlayer,
    name: o.name || 'DRIVER',
    team: o.team || 'PRIVATEER',
    number: o.number || 7,
    primary: o.primary || '#ff5a1e',
    accent: o.accent || '#fff0d8',
    // track space
    s: o.s, d: o.d, yaw: o.theta, velYaw: o.theta,
    cx: o.x || 0, cy: o.y || 0, cz: o.z || 0,
    speed,
    steer: 0,
    throttle: 0, braking: 0,
    drifting: false, boosting: false, offroad: false,
    nitro: PHYS.nitroMax,
    // tuning
    topSpeed: o.topSpeed ?? PHYS.topSpeed,
    accel: o.accel ?? PHYS.accel,
    brake: o.brake ?? PHYS.brake,
    aLat: o.aLat ?? PHYS.aLat,
    pace: o.pace ?? 1,
    // race bookkeeping
    lap: 0, lapsDone: 0, lapStartTime: 0, lastLapTime: 0, bestLapTime: 0, lapTimes: [],
    finished: false, finishTime: 0, position: 1,
    progress: o.s,
    events: [],
    wallCooldown: 0, touchCd: 0,
    // AI state
    vSafe: null,
    lineBias: o.lineBias ?? 1,
    rubber: 1,
    mistakeTimer: 0, mistakeKind: 0, mistakeCd: o.mistakeCd ?? 8, mistakeDur: 0,
    aiSeed: o.aiSeed ?? Math.random() * 1000,
    aiTime: 0,
    // misc
    nitroUsed: 0, boostTime: 0, driftTime: 0, topSpeedSeen: speed,
    finishedAt: 0, resultsFinal: false,
  };
}

// Advance one car by dt. `input` = { throttle, brake, steer, drift, boost }.
// `raceTime` = seconds since the green light, or null when not racing.
export function stepCar(car, input, track, dt, raceTime) {
  if (car.wallCooldown > 0) car.wallCooldown = Math.max(0, car.wallCooldown - dt);
  if (car.touchCd > 0) car.touchCd = Math.max(0, car.touchCd - dt);

  const thr = clamp(input.throttle || 0, 0, 1);
  const brk = clamp(input.brake || 0, 0, 1);
  const steerIn = clamp(input.steer || 0, -1, 1);

  // ---- steering ------------------------------------------------------------
  const rate = (Math.abs(steerIn) < Math.abs(car.steer) ? 10 : 6.4) * dt;
  car.steer += clamp(steerIn - car.steer, -rate, rate);

  const c = track.sample(car.s);
  const th = c.theta;
  const offroad = Math.abs(car.d) > ROAD_HALF + 0.42;
  car.offroad = offroad;

  let absSp = Math.abs(car.speed);

  // ---- nitro ---------------------------------------------------------------
  const wantBoost = !!input.boost && car.nitro > 0.5 && car.speed > 2 && !offroad;
  car.boosting = wantBoost;
  if (wantBoost) {
    car.nitro = Math.max(0, car.nitro - PHYS.nitroDrain * dt);
    car.boostTime += dt;
    car.nitroUsed += PHYS.nitroDrain * dt;
  }

  // ---- drift ---------------------------------------------------------------
  const drifting = !!input.drift && car.speed > 9;
  const slip = Math.abs(wrapAngle(car.yaw - car.velYaw));
  const sliding = drifting && (Math.abs(car.steer) > 0.18 || slip > 0.07);
  car.drifting = sliding;
  if (sliding) car.driftTime += dt;

  // ---- longitudinal --------------------------------------------------------
  let vmax = car.topSpeed;
  let power = car.accel;
  if (offroad) vmax = Math.min(vmax, PHYS.offroadTop);

  const spNow = car.speed;
  if (spNow >= -0.15) {
    if (thr > 0) {
      let a;
      if (wantBoost) {
        // nitro thrust: strong kick low down, tapering smoothly toward boostTop
        const ratio = Math.min(1, Math.max(0, spNow) / PHYS.boostTop);
        a = PHYS.boostAccel * thr * Math.max(0, 1 - Math.pow(ratio, PHYS.boostCurve));
      } else {
        a = power * thr * Math.max(0, 1 - spNow / vmax);
      }
      car.speed += a * dt;
    }
    if (brk > 0) {
      if (spNow > 0.35) car.speed = Math.max(0, spNow - car.brake * brk * dt);
      else car.speed = Math.max(-PHYS.reverseTop, Math.min(0, spNow) - PHYS.reverseAccel * brk * dt);
    }
  } else {
    // rolling backwards
    if (brk > 0) car.speed = Math.max(-PHYS.reverseTop, spNow - PHYS.reverseAccel * brk * dt);
    if (thr > 0) car.speed = Math.min(0, car.speed + car.brake * thr * dt);
  }

  absSp = Math.abs(car.speed);
  if (wantBoost) car.speed = Math.min(car.speed, PHYS.boostMax);
  const coasting = thr === 0 && brk === 0;
  let drag = 0;
  if (coasting) drag += 2.1 + 0.055 * absSp;
  if (sliding) drag += PHYS.driftDrag;
  if (offroad) drag += 8 + Math.max(0, absSp - PHYS.offroadTop) * 1.6;
  // aerodynamic drag (small constant bleed at speed; keeps top speed honest)
  drag += PHYS.drag * absSp * absSp;
  if (car.speed > 0) car.speed = Math.max(0, car.speed - drag * dt);
  else if (car.speed < 0) car.speed = Math.min(0, car.speed + drag * dt);

  // nitro trickle / drift charging
  if (!wantBoost) {
    car.nitro = Math.min(PHYS.nitroMax, car.nitro + (sliding ? PHYS.nitroDriftRegen : PHYS.nitroRegen) * dt);
  }

  car.throttle = thr;
  car.braking = brk > 0 && car.speed > 0.4 ? brk : (brk > 0 && car.speed <= 0.4 ? 0 : 0);
  car.reversing = car.speed < -0.3;

  // ---- yaw / grip ----------------------------------------------------------
  absSp = Math.abs(car.speed);
  const aLat = drifting ? (car.isPlayer ? PHYS.aLatDrift : car.aLat * 1.08) : car.aLat;
  const myr = maxYawRate(absSp, aLat);
  const dirSign = car.speed >= 0 ? 1 : -1;
  const yawRate = car.steer * myr * (sliding ? PHYS.driftYaw : 1) * dirSign;
  car.yaw = wrapAngle(car.yaw + yawRate * dt);

  const grip = drifting ? PHYS.gripDrift : PHYS.grip;
  if (absSp < 2.2) car.velYaw = car.yaw;
  else car.velYaw = wrapAngle(car.velYaw + wrapAngle(car.yaw - car.velYaw) * (1 - Math.exp(-grip * dt)));

  // ---- integrate in track space --------------------------------------------
  const prevS = car.s;
  const relV = wrapAngle(car.velYaw - th);
  const denom = Math.max(0.42, 1 - c.k * car.d);
  car.s += (car.speed * Math.cos(relV) * dt) / denom;
  car.d += car.speed * Math.sin(relV) * dt;

  // ---- walls ---------------------------------------------------------------
  if (Math.abs(car.d) > CAR_WALL) {
    const side = Math.sign(car.d);
    car.d = side * CAR_WALL;
    const lateral = car.speed * Math.sin(wrapAngle(car.velYaw - th));
    if (lateral * side > 0.35) {
      const strength = clamp(Math.abs(lateral) / 15, 0.08, 1);
      if (car.wallCooldown <= 0) {
        car.wallCooldown = 0.32;
        car.speed *= 1 - 0.2 * strength;
        car.events.push({ type: 'wall', strength });
      }
      // slide along the barrier, pointing back down the road
      car.velYaw = wrapAngle(th - side * 0.04);
      car.yaw += wrapAngle(th - car.yaw) * 0.42;
    }
  }

  // ---- world position (for camera / rendering / AI look-ahead) -------------
  const cw = track.point(car.s, car.d);
  car.cx = cw.x; car.cz = cw.z;
  car.cy = cw.y + 0.045;
  if (offroad) {
    const a = Math.abs(car.d);
    car.cy += Math.min(0.1, Math.max(0, (a - (ROAD_HALF + 0.42)) * 0.03)) + Math.sin(car.s * 0.9 + car.d) * 0.012;
  }
  if (absSp > car.topSpeedSeen) car.topSpeedSeen = absSp;

  // ---- lap / finish bookkeeping --------------------------------------------
  if (raceTime != null && car.s > prevS) {
    const newLap = Math.floor(Math.max(0, car.s) / track.length);
    const prevLap = Math.floor(Math.max(0, prevS) / track.length);
    if (newLap > prevLap && newLap >= 1) {
      const overshoot = car.s - newLap * track.length;
      const crossT = raceTime - overshoot / Math.max(absSp, 6);
      car.events.push({ type: 'lap', lap: newLap, time: crossT });
      if (!car.finished && newLap >= LAPS) {
        car.finished = true;
        car.finishTime = crossT;
        car.events.push({ type: 'finish', time: crossT });
      }
    }
  }
}

// Keep cars from driving through each other. Runs after all cars stepped.
export function collideCars(cars) {
  for (let i = 0; i < cars.length; i++) {
    for (let j = i + 1; j < cars.length; j++) {
      const a = cars[i], b = cars[j];
      const ds = a.s - b.s;
      if (Math.abs(ds) > 4.35) continue;
      const dd = a.d - b.d;
      if (Math.abs(dd) > 1.82) continue;
      const overlap = 1.82 - Math.abs(dd);
      const dir = dd === 0 ? (i % 2 ? 1 : -1) : Math.sign(dd);
      a.d = clamp(a.d + dir * overlap * 0.5, -CAR_WALL, CAR_WALL);
      b.d = clamp(b.d - dir * overlap * 0.5, -CAR_WALL, CAR_WALL);
      const rear = ds < 0 ? a : b;
      const front = ds < 0 ? b : a;
      const rel = rear.speed - front.speed;
      if (rel > 0.4 && Math.abs(ds) < 4.1) {
        const k = Math.min(1, rel / 8);
        rear.speed -= Math.min(2.6, rel * 0.2);
        front.speed += Math.min(1.1, rel * 0.05);
        rear.yaw = wrapAngle(rear.yaw + dir * 0.03 * k);
        if (rear.touchCd <= 0) {
          rear.touchCd = 0.45;
          rear.events.push({ type: 'bump', strength: clamp(rel / 9, 0.15, 1), other: front });
          if (front.touchCd <= 0) {
            front.touchCd = 0.45;
            front.events.push({ type: 'bump', strength: clamp(rel / 14, 0.1, 0.6), other: rear });
          }
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// AI
// ---------------------------------------------------------------------------

// Pre-compute the maximum speed an AI driver can carry at every track node,
// including braking zones for corners further down the road.
export function buildSpeedProfile(car, track) {
  const n = track.n;
  const vSafe = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = 1 / Math.max(Math.abs(track.kappa[i]), 1e-4);
    vSafe[i] = Math.min(car.topSpeed, Math.sqrt(car.aLat * r));
  }
  const ds = track.ds;
  const bDec = car.brake * 0.78;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = n - 1; i >= 0; i--) {
      const j = (i + 1) % n;
      const lim = Math.sqrt(vSafe[j] * vSafe[j] + 2 * bDec * ds);
      if (lim < vSafe[i]) vSafe[i] = lim;
    }
  }
  car.vSafe = vSafe;
  return vSafe;
}

// Simple deterministic hash-based RNG so each AI has its own repeatable quirks.
function aiRand(car, k) {
  const x = Math.sin(car.aiSeed * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function aiInput(car, cars, track, dt, raceTime, options = {}) {
  const L = track.length;
  const n = track.n;
  if (!car.vSafe) buildSpeedProfile(car, track);
  car.aiTime += dt;

  const sp = Math.max(car.speed, 0);
  const here = track.point(car.s, car.d);

  // ---- 1. where on the road do we want to be? ------------------------------
  const line = track.racingLineTarget(car.s + sp * 0.22, sp);
  let targetD = line.target * car.lineBias;

  let brakeAssist = 0;
  for (const o of cars) {
    if (o === car) continue;
    const gap = o.s - car.s;
    if (gap > -2.5 && gap < 9 + sp * 0.42) {
      const dd = o.d - car.d;
      if (gap <= 0.5) {
        // side by side: leave a cars width, don't turn into them
        if (Math.abs(dd) < 1.9) {
          targetD = clamp(car.d + (dd >= 0 ? -1.0 : 1.0) * 1.9, -ROAD_HALF + 0.8, ROAD_HALF - 0.8);
        }
      } else if (Math.abs(dd) < 2.5) {
        // someone directly ahead: choose the side with more room
        const roomLeft = o.d - (-ROAD_HALF + 1.1);
        const roomRight = ROAD_HALF - 1.1 - o.d;
        const dir = roomRight > roomLeft ? 1 : -1;
        targetD = clamp(o.d + dir * 2.6, -ROAD_HALF + 0.9, ROAD_HALF - 0.9);
        if (gap < 5.2 + sp * 0.08 && car.speed > o.speed - 0.3) brakeAssist = 0.35 + 0.5 * (1 - gap / 8);
      }
    }
  }
  targetD = clamp(targetD, -ROAD_HALF + 0.65, ROAD_HALF - 0.65);

  // ---- 2. pure-pursuit steering toward the look-ahead point ----------------
  let ahead = 6.4 + sp * 0.4;
  if (car.mistakeTimer > 0) ahead *= 0.82; // slightly myopic while distracted
  const tp = track.point(car.s + ahead, targetD);
  const desired = Math.atan2(tp.x - here.x, tp.z - here.z);
  const alpha = wrapAngle(desired - car.yaw);
  const curv = (2 * Math.sin(alpha)) / ahead;
  const myr = maxYawRate(sp, car.aLat);
  let steer = myr > 1e-4 ? clamp((curv * sp) / myr, -1, 1) : 0;

  // ---- 3. speed from the pre-computed profile ------------------------------
  const sAhead = car.s + 1.2 + sp * 0.1;
  const idx = Math.floor(mod(sAhead, L) / track.ds) % n;
  let vTarget = car.vSafe[idx] * car.rubber;
  if (car.topSpeed > 0) vTarget = Math.min(vTarget, car.topSpeed * 1.045 * Math.max(car.rubber, 1));

  // ---- 4. occasional human moments (more likely on lower difficulty) --------
  if (backendMistakesEnabled(options)) {
    if (car.mistakeTimer > 0) {
      car.mistakeTimer -= dt;
      if (car.mistakeKind === 1) vTarget *= 0.8;
      else if (car.mistakeKind === 2) steer += Math.sin(car.aiTime * 9.5) * 0.3;
      if (car.mistakeTimer <= 0) car.mistakeCd = 5 + aiRand(car, Math.floor(car.aiTime * 7)) * 9;
    } else {
      car.mistakeCd -= dt;
      if (car.mistakeCd <= 0 && raceTime != null) {
        const r = aiRand(car, Math.floor(car.aiTime * 13 + 5));
        car.mistakeKind = r < 0.45 ? 1 : 2;
        car.mistakeTimer = 0.45 + r * 0.6;
        car.mistakeCd = 999;
      }
    }
  }

  // ---- 5. throttle / brake -------------------------------------------------
  let throttle = 0, brake = 0;
  const err = vTarget - car.speed;
  if (err > 0.15) throttle = 1;
  else if (err > -0.9) throttle = 0.45;
  if (err < -0.7) {
    throttle = 0;
    brake = clamp(-err / 7.5, 0.12, 1);
  }
  if (brakeAssist > 0) {
    brake = Math.max(brake, brakeAssist);
    throttle = Math.min(throttle, 0.3);
  }
  if (car.finished) {
    // cool-down lap: cruise
    vTarget = Math.min(vTarget, 26);
    if (car.speed > vTarget) { throttle = 0; brake = clamp((car.speed - vTarget) / 10, 0, 0.6); }
    else throttle = 0.35;
  }

  return { throttle, brake, steer, drift: false, boost: false };
}

function backendMistakesEnabled(options) {
  return options.mistakes !== false;
}

// Rank cars: finishers first (by finish time), then everyone else by distance.
export function rankCars(cars) {
  const order = cars.slice().sort((a, b) => {
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    if (a.finished) return -1;
    if (b.finished) return 1;
    return b.s - a.s;
  });
  order.forEach((c, i) => { c.position = i + 1; });
  return order;
}

// Project a finish time for cars still on track when the results are shown.
export function projectFinishTime(car, raceTime, track) {
  if (car.finished) return car.finishTime;
  const remaining = Math.max(0, LAPS * track.length - car.s);
  const pace = Math.max(16, Math.min(Math.max(car.speed, 0), car.topSpeed * 0.86), car.topSpeed * 0.78);
  return raceTime + remaining / Math.max(pace, 8) + 0.4;
}

// Find the nearest track progress for an arbitrary world x/z (used on reset).
export function nearestS(track, x, z, hintS) {
  const L = track.length;
  let bestS = hintS ?? 0, bestD = Infinity;
  if (hintS != null) {
    for (let k = -12; k <= 12; k++) {
      const s = hintS + k * (L / track.n) * 2;
      const p = track.sample(s);
      const dx = x - p.x, dz = z - p.z;
      const dist = dx * dx + dz * dz;
      if (dist < bestD) { bestD = dist; bestS = s; }
    }
    const p = track.sample(bestS);
    const dx = x - p.x, dz = z - p.z;
    const d = dx * Math.cos(p.theta) - dz * Math.sin(p.theta);
    return { s: bestS, d };
  }
  for (let i = 0; i < track.n; i++) {
    const p = track.sample(i * track.ds);
    const dx = x - p.x, dz = z - p.z;
    const dist = dx * dx + dz * dz;
    if (dist < bestD) { bestD = dist; bestS = i * track.ds; }
  }
  const p = track.sample(bestS);
  return { s: bestS, d: (x - p.x) * Math.cos(p.theta) - (z - p.z) * Math.sin(p.theta) };
}

// Put a car back on the road pointing down the circuit.
export function resetOnTrack(car, track) {
  const c = track.sample(car.s);
  car.d = clamp(car.d, -ROAD_HALF + 2, ROAD_HALF - 2) * 0.35;
  car.yaw = c.theta;
  car.velYaw = c.theta;
  car.speed = 0;
  car.steer = 0;
  car.boosting = false;
  car.drifting = false;
  car.velYaw = c.theta;
  return c;
}
