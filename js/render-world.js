/* IMPACT LAB — car, scenery, particle and overlay rendering */
(() => {
  'use strict';
  const CL = window.CL;
  const { TAU, clamp, shade, rgba, lerp } = CL;
  const DISPLAY = '"Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif';
  const MONO = '"JetBrains Mono", "Roboto Mono", Consolas, monospace';

  /* ------------------------------------------------------------------ */
  /* DEFORMATION                                                         */
  /* ------------------------------------------------------------------ */
  function warp(car, x, y) {
    let ox = 0, oy = 0;
    const dents = car.dents;
    for (let i = 0; i < dents.length; i++) {
      const d = dents[i];
      const dx = x - d.x, dy = y - d.y;
      const dist = Math.sqrt(dx * dx * 0.72 + dy * dy * 1.12);
      if (dist < d.r) {
        const t = 1 - dist / d.r;
        const f = t * t * (3 - 2 * t);
        ox += d.dx * d.k * f;
        oy += d.dy * d.k * f;
        ox += CL.hash(x, y, d.seed) * d.k * f * 0.21;
        oy += CL.hash(y + 4.1, x - 2.3, d.seed + 1.7) * d.k * f * 0.17;
      }
    }
    const m = Math.hypot(ox, oy);
    if (m > 1.02) { ox *= 1.02 / m; oy *= 1.02 / m; }
    return [x + ox, y + oy];
  }
  CL.warp = warp;

  function carGeom(car) {
    if (car._geom) return car._geom;
    const st = CL.CAR_STYLES[car.kind], L = car.L, W = car.W, bh = car.bodyHalf;
    const rw = st.roofHalf * W;
    const ww = Math.min(bh - 0.07, rw + 0.2);
    const xRF = st.roofFront * L, xRR = st.roofRear * L, xWF = st.wshFront * L, xWR = st.wshRear * L;
    const xB = lerp(xRR, xRF, 0.45);
    // superellipse body outline
    const n = car.kind === 'van' ? 4.7 : car.kind === 'suv' ? 4.05 : car.kind === 'hatch' ? 3.05 : 3.3;
    const N = 46, outline = [];
    const a = L / 2, b = bh;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * TAU, c = Math.cos(t), s = Math.sin(t);
      const px = a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      let py = b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      // gentle taper toward nose and tail
      if (c > 0) py *= 1 - 0.055 * c * c * (car.kind === 'van' ? 0.3 : 1);
      else py *= 1 - 0.035 * c * c;
      outline.push([px, py]);
    }
    const roofC = Math.min(0.24, (xRF - xRR) * 0.17);
    const roof = [
      [xRR + roofC, -rw], [xRF - roofC, -rw], [xRF, -rw + roofC * 0.86], [xRF, rw - roofC * 0.86],
      [xRF - roofC, rw], [xRR + roofC, rw], [xRR, rw - roofC * 0.86], [xRR, -rw + roofC * 0.86],
    ];
    const windshield = [[xRF, -rw * 0.96], [xWF, -ww * 0.9], [xWF + 0.08, -ww * 0.55], [xWF + 0.08, ww * 0.55], [xWF, ww * 0.9], [xRF, rw * 0.96]];
    const rearGlass = [[xWR, -ww * 0.86], [xWR + 0.05, -ww * 0.5], [xRR, -rw * 0.94], [xRR, rw * 0.94], [xWR + 0.05, ww * 0.5], [xWR, ww * 0.86]];
    const sidePoly = (side) => {
      const inner = side * (rw + 0.025), outer = side * (ww - 0.01);
      const x0 = xRR + 0.15, x1 = xRF - 0.085;
      const front = [[xB + 0.085, inner], [x1, inner], [x1 - 0.06, outer], [xB + 0.16, outer]];
      const rear = [[x0, inner], [xB - 0.085, inner], [xB - 0.01, outer], [x0 + 0.1, outer]];
      return [front, rear];
    };
    const sideL = sidePoly(-1), sideR = sidePoly(1);
    const headlight = (s) => [[a - 0.12, s * bh * 0.5], [a - 0.34, s * bh * 0.72], [a - 0.5, s * bh * 0.64], [a - 0.34, s * bh * 0.42]];
    const taillight = (s) => [[-a + 0.1, s * bh * 0.5], [-a + 0.3, s * bh * 0.72], [-a + 0.42, s * bh * 0.66], [-a + 0.3, s * bh * 0.44]];
    const g = {
      st, L, W, bh, rw, ww, xRF, xRR, xWF, xWR, xB, outline, roof, windshield, rearGlass,
      sideL, sideR, headlightL: headlight(-1), headlightR: headlight(1), taillightL: taillight(-1), taillightR: taillight(1),
      airbagX: lerp(xRR, xRF, 0.56), airbagR: Math.min(0.275, rw * 0.44), airbagY: rw * 0.5,
    };
    car._geom = g;
    return g;
  }

  function tracePts(ctx, pts, car, close = true) {
    for (let i = 0; i < pts.length; i++) {
      let p = pts[i];
      if (car) p = warp(car, p[0], p[1]);
      if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
    }
    if (close) ctx.closePath();
  }
  function fillPoly(ctx, car, pts, fill, stroke, lw = 0.03) {
    ctx.beginPath(); tracePts(ctx, pts, car);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function strokeLine(ctx, car, pts, color, lw = 0.025) {
    ctx.beginPath(); tracePts(ctx, pts, car, false); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  }

  /* ------------------------------------------------------------------ */
  /* CAR RENDERING                                                       */
  /* ------------------------------------------------------------------ */
  function drawWheel(ctx, x, y, rot, dark = false) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = dark ? '#07090b' : '#0c0e11';
    CL.roundRect(ctx, -0.34, -0.118, 0.68, 0.236, 0.085); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 0.02; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.075)'; ctx.lineWidth = 0.016;
    for (let tx = -0.2; tx <= 0.21; tx += 0.13) { ctx.beginPath(); ctx.moveTo(tx, -0.1); ctx.lineTo(tx, 0.1); ctx.stroke(); }
    ctx.restore();
  }

  function drawBeams(ctx, car, g) {
    if (!car.lightsOn) return;
    ctx.save(); ctx.translate(car.x, car.y); ctx.rotate(car.angle);
    const a = car.hx - 0.06;
    for (const s of [-1, 1]) {
      const y = s * g.bh * 0.58;
      const gr = ctx.createLinearGradient(a, 0, a + 7.5, 0);
      gr.addColorStop(0, 'rgba(255,241,200,0.105)'); gr.addColorStop(0.45, 'rgba(255,241,200,0.04)'); gr.addColorStop(1, 'rgba(255,241,200,0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.moveTo(a, y - 0.17); ctx.lineTo(a + 7.5, y - 1.05); ctx.lineTo(a + 7.5, y + 1.05); ctx.lineTo(a, y + 0.17); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawCracks(ctx, car, geoCracks) {
    if (!car.cracks.length) return;
    const groups = {
      front: [geoCracks.windshield], rear: [geoCracks.rearGlass],
      left: geoCracks.sideL, right: geoCracks.sideR,
    };
    for (const zone of ['front', 'rear', 'left', 'right']) {
      const list = car.cracks.filter((c) => c.zone === zone);
      if (!list.length) continue;
      ctx.save();
      ctx.beginPath();
      for (const poly of groups[zone]) tracePts(ctx, poly, car);
      ctx.clip();
      // faint dusty overlay on broken glass
      ctx.fillStyle = zone === 'front' || zone === 'rear' ? 'rgba(190,198,194,0.10)' : 'rgba(170,180,184,0.08)';
      ctx.fillRect(-3, -2, 6, 4);
      for (const c of list) {
        const p = warp(car, c.x, c.y);
        const cx = p[0], cy = p[1];
        const rr = CL.rng(Math.floor(c.seed * 9973) + 11);
        const L = c.size, arms = 6 + ((rr() * 3) | 0);
        ctx.lineCap = 'round';
        // radiating fractures
        for (let pass = 0; pass < 2; pass++) {
          ctx.strokeStyle = pass === 0 ? 'rgba(4,8,12,0.34)' : 'rgba(225,246,253,0.82)';
          ctx.lineWidth = pass === 0 ? 0.05 : 0.017;
          for (let i = 0; i < arms; i++) {
            let a = (i / arms) * TAU + rr() * 0.5, px = cx, py = cy, len = L * (0.32 + rr() * 0.62);
            ctx.beginPath(); ctx.moveTo(px, py);
            for (let b = 0; b < 3; b++) {
              a += (rr() - 0.5) * 0.55;
              px += Math.cos(a) * len / 3; py += Math.sin(a) * len / 3;
              ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
        }
        // concentric web rings
        for (const ring of [0.3, 0.56]) {
          ctx.strokeStyle = 'rgba(222,244,251,0.58)'; ctx.lineWidth = 0.013;
          ctx.beginPath();
          for (let i = 0; i < 7; i++) {
            const a = (i / 7) * TAU + rr() * 0.4, r = L * ring * (0.78 + rr() * 0.4);
            const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath(); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(242,252,255,0.82)'; ctx.beginPath(); ctx.arc(cx, cy, 0.055, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawAirbags(ctx, car, g) {
    if (!car.airbag) return;
    for (const s of [-1, 1]) {
      const cx = g.airbagX, cy = s * g.airbagY, R = g.airbagR;
      const pts = [];
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * TAU, rr = R * (0.93 + 0.075 * Math.sin(i * 2.7 + car.wheelAngle));
        pts.push([cx + Math.cos(a) * rr * 1.08, cy + Math.sin(a) * rr * 0.95]);
      }
      fillPoly(ctx, car, pts, '#ede9dd', 'rgba(72,68,58,0.75)', 0.026);
      const cw = warp(car, cx, cy);
      ctx.strokeStyle = 'rgba(120,114,99,0.6)'; ctx.lineWidth = 0.024;
      ctx.beginPath(); ctx.moveTo(cw[0] - R * 0.55, cw[1]); ctx.lineTo(cw[0] + R * 0.45, cw[1] + R * 0.1); ctx.stroke();
      ctx.beginPath(); ctx.arc(cw[0], cw[1] + R * 0.08, R * 0.2, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(52,48,42,0.6)'; ctx.beginPath(); ctx.arc(cw[0], cw[1] + R * 0.08, 0.032, 0, TAU); ctx.fill();
    }
  }

  function drawCar(ctx, car) {
    const g = carGeom(car);
    const { L, W, bh, rw, ww } = g;
    const hx = car.hx, color = car.color;
    const frontDim = car.profile.front > 62;
    const cabinDim = car.profile.cabin > 26;

    drawBeams(ctx, car, g);

    // world-space shadow
    ctx.save(); ctx.translate(car.x + 0.27, car.y + 0.34); ctx.rotate(car.angle);
    ctx.beginPath(); tracePts(ctx, g.outline, car); ctx.closePath();
    ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fill();
    ctx.restore();

    ctx.save(); ctx.translate(car.x, car.y); ctx.rotate(car.angle);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';

    // wheels under the body
    for (let i = 0; i < 4; i++) {
      const w = car.wheels[i];
      if (!w.attached) continue;
      const p = warp(car, w.lx, w.ly);
      drawWheel(ctx, p[0], p[1], w.front ? car.wheelAngle : 0);
    }

    // body shell
    ctx.beginPath(); tracePts(ctx, g.outline, car); ctx.closePath();
    const bodyGrad = ctx.createLinearGradient(-hx, 0, hx, 0);
    bodyGrad.addColorStop(0, shade(color, -0.38));
    bodyGrad.addColorStop(0.22, shade(color, -0.1));
    bodyGrad.addColorStop(0.55, color);
    bodyGrad.addColorStop(0.84, shade(color, 0.2));
    bodyGrad.addColorStop(1, shade(color, 0.02));
    ctx.fillStyle = bodyGrad; ctx.fill();
    const lightGrad = ctx.createLinearGradient(0, -bh, 0, bh);
    lightGrad.addColorStop(0, 'rgba(255,255,255,0.20)'); lightGrad.addColorStop(0.3, 'rgba(255,255,255,0.03)');
    lightGrad.addColorStop(0.62, 'rgba(0,0,0,0.02)'); lightGrad.addColorStop(1, 'rgba(0,0,0,0.30)');
    ctx.fillStyle = lightGrad; ctx.fill();
    ctx.strokeStyle = 'rgba(5,8,11,0.68)'; ctx.lineWidth = 0.05; ctx.stroke();

    // inner paint highlight along upper flank
    ctx.save(); ctx.beginPath(); tracePts(ctx, g.outline, car); ctx.clip();
    const hlGrad = ctx.createLinearGradient(0, -bh, 0, bh);
    hlGrad.addColorStop(0, 'rgba(255,255,255,0.22)'); hlGrad.addColorStop(0.13, 'rgba(255,255,255,0.03)'); hlGrad.addColorStop(0.2, 'rgba(255,255,255,0)');
    ctx.fillStyle = hlGrad; ctx.fillRect(-hx - 0.2, -bh - 0.2, L + 0.4, bh + 0.2);

    // racing stripes
    if (car.decal === 'stripe') {
      ctx.fillStyle = car.accent || 'rgba(246,247,242,0.82)';
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(-hx - 0.3, s * 0.075); ctx.lineTo(hx + 0.3, s * 0.075);
        ctx.lineTo(hx + 0.3, s * 0.205); ctx.lineTo(-hx - 0.3, s * 0.205); ctx.closePath(); ctx.fill();
      }
    }

    // panel seams and creases
    const seam = 'rgba(0,0,0,0.27)', crease = 'rgba(0,0,0,0.18)';
    strokeLine(ctx, car, [[g.xWF, -ww * 0.9], [g.xWF, ww * 0.9]], seam, 0.028);
    strokeLine(ctx, car, [[g.xWR, -ww * 0.84], [g.xWR, ww * 0.84]], seam, 0.026);
    strokeLine(ctx, car, [[g.xB, -(rw + 0.01)], [g.xB, -bh * 0.93]], seam, 0.022);
    strokeLine(ctx, car, [[g.xB, rw + 0.01], [g.xB, bh * 0.93]], seam, 0.022);
    for (const s of [-1, 1]) {
      strokeLine(ctx, car, [[g.xWF - 0.02, s * rw * 0.56], [hx - 0.62, s * bh * 0.44]], crease, 0.022);
      strokeLine(ctx, car, [[g.xWF + 0.02, s * rw * 0.2], [hx - 0.56, s * bh * 0.16]], crease, 0.018);
      strokeLine(ctx, car, [[g.xWR + 0.02, s * rw * 0.56], [-hx + 0.7, s * bh * 0.5]], crease, 0.018);
    }
    strokeLine(ctx, car, [[hx - 0.42, -bh * 0.72], [hx - 0.56, -bh * 0.3], [hx - 0.56, bh * 0.3], [hx - 0.42, bh * 0.72]], seam, 0.024);
    strokeLine(ctx, car, [[-hx + 0.46, -bh * 0.72], [-hx + 0.58, -bh * 0.3], [-hx + 0.58, bh * 0.3], [-hx + 0.46, bh * 0.72]], seam, 0.024);
    ctx.restore();

    // roof panel
    ctx.beginPath(); tracePts(ctx, g.roof, car);
    const roofGrad = ctx.createLinearGradient(g.xRR, -rw, g.xRF, rw);
    roofGrad.addColorStop(0, shade(color, -0.08)); roofGrad.addColorStop(0.5, shade(color, 0.11)); roofGrad.addColorStop(1, shade(color, -0.16));
    ctx.fillStyle = roofGrad; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.36)'; ctx.lineWidth = 0.034; ctx.stroke();
    // roof highlight
    ctx.save(); ctx.beginPath(); tracePts(ctx, g.roof, car); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.11)';
    ctx.beginPath(); tracePts(ctx, [[g.xRR + 0.15, -rw * 0.82], [g.xRF - 0.2, -rw * 0.82], [g.xRF - 0.45, -rw * 0.5], [g.xRR + 0.05, -rw * 0.48]], car); ctx.closePath(); ctx.fill();
    ctx.restore();

    // glass
    const glassGrad = (y0, y1) => {
      const gr = ctx.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, '#c3e0ea'); gr.addColorStop(0.2, '#7da2b5'); gr.addColorStop(0.5, '#3b596c');
      gr.addColorStop(0.78, '#1f3141'); gr.addColorStop(1, '#121e29');
      return gr;
    };
    const drawGlass = (poly, y0, y1, shadeTop) => {
      ctx.beginPath(); tracePts(ctx, poly, car); ctx.closePath();
      ctx.fillStyle = glassGrad(y0, y1); ctx.fill();
      ctx.save(); ctx.clip();
      // reflection band
      ctx.fillStyle = `rgba(255,255,255,${shadeTop})`;
      const xa = g.xWW !== undefined ? g.xWW : 0;
      ctx.beginPath();
      ctx.moveTo(g.xRR - 0.2, -y0); ctx.lineTo(g.xRR + 0.45, -y0); ctx.lineTo(g.xRR + 0.95, y1); ctx.lineTo(g.xRR + 0.3, y1); ctx.closePath(); ctx.fill();
      if (cabinDim) { ctx.fillStyle = 'rgba(126,118,102,0.18)'; ctx.fillRect(-3, -2, 6, 4); }
      ctx.restore();
      ctx.strokeStyle = 'rgba(4,8,12,0.6)'; ctx.lineWidth = 0.034; ctx.stroke();
    };
    const fw = g.windshield, rg = g.rearGlass;
    drawGlass(fw, -ww, ww, 0.18);
    drawGlass(rg, -ww, ww, 0.11);
    for (const s of [-1, 1]) {
      const panes = s < 0 ? g.sideL : g.sideR;
      for (const poly of panes) {
        ctx.beginPath(); tracePts(ctx, poly, car); ctx.closePath();
        const gr = ctx.createLinearGradient(0, s * rw, 0, s * ww);
        gr.addColorStop(0, '#1c2d3c'); gr.addColorStop(0.45, '#4d6e83'); gr.addColorStop(0.8, '#9fc4d5'); gr.addColorStop(1, '#6c93a8');
        ctx.fillStyle = gr; ctx.fill();
        ctx.strokeStyle = 'rgba(4,8,12,0.55)'; ctx.lineWidth = 0.028; ctx.stroke();
      }
    }
    // glass sheen line across windshield
    ctx.save(); ctx.beginPath(); tracePts(ctx, fw, car); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,0.30)'; ctx.lineWidth = 0.075;
    ctx.beginPath(); ctx.moveTo(g.xRF + 0.06, -ww * 0.7); ctx.lineTo(g.xWF - 0.04, ww * 0.35); ctx.stroke();
    ctx.restore();

    drawCracks(ctx, car, g);
    drawAirbags(ctx, car, g);

    // mirrors
    for (const s of [-1, 1]) {
      const mx = g.xRF - 0.045, my = s * (ww + 0.015);
      fillPoly(ctx, car, [[mx, my], [mx + 0.17, my + s * 0.015], [mx + 0.1, my + s * 0.175], [mx - 0.03, my + s * 0.14]], shade(color, -0.12), 'rgba(0,0,0,0.45)', 0.024);
    }

    // headlights
    for (const [s, pts] of [[-1, g.headlightL], [1, g.headlightR]]) {
      const broken = frontDim && (s > 0 ? car.profile.front > 74 : car.profile.front > 88);
      const on = car.lightsOn && !broken;
      fillPoly(ctx, car, pts, on ? '#fff8dd' : (car.lightsOn ? '#65635c' : '#8d8a7d'), 'rgba(8,10,12,0.55)', 0.028);
      if (on) strokeLine(ctx, car, [[pts[0][0] - 0.05, pts[0][1] + s * 0.035], [pts[1][0] + 0.06, pts[1][1] - s * 0.035]], 'rgba(255,255,255,0.9)', 0.032);
    }
    // taillights
    for (const [s, pts] of [[-1, g.taillightL], [1, g.taillightR]]) {
      const lit = car.lightsOn || car.braking;
      fillPoly(ctx, car, pts, lit ? (car.braking ? '#ff4258' : '#e02c42') : '#8f2733', 'rgba(8,10,12,0.5)', 0.026);
      if (car.braking) {
        const c0 = warp(car, -hx + 0.25, s * bh * 0.56);
        ctx.fillStyle = 'rgba(255,55,78,0.22)'; ctx.beginPath(); ctx.arc(c0[0], c0[1], 0.42, 0, TAU); ctx.fill();
      }
      strokeLine(ctx, car, [[pts[0][0] + 0.06, pts[0][1] + s * 0.02], [pts[1][0] - 0.06, pts[1][1] - s * 0.02]], lit ? 'rgba(255,190,196,0.7)' : 'rgba(255,160,170,0.25)', 0.026);
    }
    // exhaust tip
    fillPoly(ctx, car, [[-hx + 0.02, 0.38], [-hx + 0.16, 0.4], [-hx + 0.16, 0.5], [-hx + 0.02, 0.5]], '#20252b', 'rgba(0,0,0,0.5)', 0.02);

    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* SCENERY                                                             */
  /* ------------------------------------------------------------------ */
  function drawBarrierLike(ctx, o, edge = false) {
    const hx = o.hx, hy = o.hy, w = hx * 2, h = hy * 2;
    ctx.save(); ctx.translate(o.x + 0.2, o.y + 0.26); ctx.rotate(o.angle);
    CL.roundRect(ctx, -hx, -hy, w, h, Math.min(0.16, Math.min(hx, hy) * 0.7)); ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fill();
    ctx.restore();

    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.angle);
    const rr = Math.min(0.16, Math.min(hx, hy) * 0.7);
    CL.roundRect(ctx, -hx, -hy, w, h, rr);
    const base = ctx.createLinearGradient(-hx, 0, hx, 0);
    if (edge) { base.addColorStop(0, '#3a424b'); base.addColorStop(0.5, '#4d5761'); base.addColorStop(1, '#2c333b'); }
    else { base.addColorStop(0, '#b5bcc2'); base.addColorStop(0.45, '#8d959d'); base.addColorStop(1, '#5f6770'); }
    ctx.fillStyle = base; ctx.fill();

    if (o.kind === 'guardrail') {
      ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 0.05; ctx.stroke();
      const gr = ctx.createLinearGradient(-hx, 0, hx, 0);
      gr.addColorStop(0, '#454e57'); gr.addColorStop(0.45, '#c6ced5'); gr.addColorStop(0.6, '#8f98a1'); gr.addColorStop(1, '#343c44');
      CL.roundRect(ctx, -hx * 0.8, -hy, hx * 1.6, h, 0.05); ctx.fillStyle = gr; ctx.fill();
      ctx.fillStyle = '#1b2026';
      for (let y = -hy + 1; y < hy; y += 2.4) { CL.roundRect(ctx, -hx * 0.95, y - 0.2, hx * 1.9, 0.4, 0.08); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      for (let y = -hy + 1; y < hy; y += 2.4) { ctx.beginPath(); ctx.arc(-hx * 0.25, y, 0.08, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 0.04; CL.roundRect(ctx, -hx, -hy, w, h, rr); ctx.stroke();
      ctx.restore(); return;
    }

    // hazard chevrons wrapping the barrier top
    ctx.save(); CL.roundRect(ctx, -hx, -hy, w, h, rr); ctx.clip();
    const period = edge ? 1.5 : 1.1;
    let idx = 0;
    for (let y = -hy - period; y < hy + period; y += period, idx++) {
      ctx.fillStyle = idx % 2 ? (edge ? 'rgba(214,175,52,0.72)' : '#e6b72f') : (edge ? 'rgba(22,27,33,0.86)' : '#171c22');
      ctx.beginPath(); ctx.moveTo(-hx, y); ctx.lineTo(-hx, y + period * 0.52); ctx.lineTo(hx, y + period * 0.52 + hx * 0.6); ctx.lineTo(hx, y + hx * 0.6); ctx.closePath(); ctx.fill();
    }
    // thickness shading
    const shadeG = ctx.createLinearGradient(-hx, 0, hx, 0);
    shadeG.addColorStop(0, 'rgba(255,255,255,0.22)'); shadeG.addColorStop(0.3, 'rgba(255,255,255,0.05)');
    shadeG.addColorStop(0.62, 'rgba(0,0,0,0.08)'); shadeG.addColorStop(1, 'rgba(0,0,0,0.48)');
    ctx.fillStyle = shadeG; ctx.fillRect(-hx, -hy, w, h);
    // concrete end caps
    if (hy > 2.5 && !edge) {
      ctx.fillStyle = '#89929a'; ctx.fillRect(-hx, -hy, w, 0.42); ctx.fillRect(-hx, hy - 0.42, w, 0.42);
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-hx, -hy, w, 0.12);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-hx, -hy + 0.4, w, 0.06); ctx.fillRect(-hx, hy - 0.46, w, 0.06);
    }
    ctx.restore();

    // top edge highlight & outline
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 0.045;
    ctx.beginPath(); ctx.moveTo(-hx + 0.13, -hy + 0.35); ctx.lineTo(-hx + 0.13, hy - 0.35); ctx.stroke();
    ctx.strokeStyle = 'rgba(3,6,9,0.75)'; ctx.lineWidth = 0.055;
    CL.roundRect(ctx, -hx, -hy, w, h, rr); ctx.stroke();

    if (!edge && hy > 2.5) {
      // anchor bolts
      ctx.fillStyle = '#2a3037';
      for (const y of [-hy + 0.85, hy - 0.85]) {
        ctx.beginPath(); ctx.arc(0, y, 0.11, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(-0.03, y - 0.03, 0.035, 0, TAU); ctx.fill();
        ctx.fillStyle = '#2a3037';
      }
    }
    ctx.restore();
  }

  function drawContainer(ctx, o) {
    const hx = o.hx, hy = o.hy;
    ctx.save(); ctx.translate(o.x + 0.24, o.y + 0.3); ctx.rotate(o.angle); CL.roundRect(ctx, -hx, -hy, hx * 2, hy * 2, 0.12); ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.angle);
    const col = o.color || '#2c6e8f';
    const gr = ctx.createLinearGradient(0, -hy, 0, hy);
    gr.addColorStop(0, shade(col, 0.22)); gr.addColorStop(0.45, col); gr.addColorStop(1, shade(col, -0.32));
    CL.roundRect(ctx, -hx, -hy, hx * 2, hy * 2, 0.1); ctx.fillStyle = gr; ctx.fill();
    ctx.save(); CL.roundRect(ctx, -hx, -hy, hx * 2, hy * 2, 0.1); ctx.clip();
    ctx.strokeStyle = 'rgba(0,0,0,0.24)'; ctx.lineWidth = 0.05;
    for (let x = -hx + 0.35; x < hx; x += 0.34) { ctx.beginPath(); ctx.moveTo(x, -hy + 0.1); ctx.lineTo(x, hy - 0.1); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 0.035;
    for (let x = -hx + 0.43; x < hx; x += 0.34) { ctx.beginPath(); ctx.moveTo(x, -hy + 0.16); ctx.lineTo(x, hy - 0.16); ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(hx - 0.9, -hy, 0.1, hy * 2);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 0.08; ctx.strokeRect(-hx + 0.08, -hy + 0.08, hx * 2 - 0.16, hy * 2 - 0.16);
    ctx.strokeStyle = 'rgba(3,6,9,0.7)'; ctx.lineWidth = 0.055; CL.roundRect(ctx, -hx, -hy, hx * 2, hy * 2, 0.1); ctx.stroke();
    ctx.restore();
  }

  function drawPole(ctx, o) {
    const r = o.r;
    ctx.save(); ctx.translate(o.x + 0.28, o.y + 0.34); ctx.rotate(o.angle || 0);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; CL.roundRect(ctx, -r * 2.1, -r * 2.1, r * 4.2, r * 4.2, 0.1); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.angle || 0);
    // anchor plate
    const plate = r * 2.15;
    CL.roundRect(ctx, -plate, -plate, plate * 2, plate * 2, 0.12);
    const pg = ctx.createLinearGradient(-plate, -plate, plate, plate);
    pg.addColorStop(0, '#4d5660'); pg.addColorStop(1, '#22282f');
    ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 0.05; ctx.stroke();
    ctx.fillStyle = '#e6b72f'; ctx.beginPath(); ctx.arc(0, 0, r * 1.52, 0, TAU); ctx.fill();
    ctx.fillStyle = '#171b20'; ctx.beginPath(); ctx.arc(0, 0, r * 1.38, 0, TAU); ctx.fill();
    // steel shaft
    const gr = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.05, 0, 0, r);
    gr.addColorStop(0, '#f2f5f7'); gr.addColorStop(0.35, '#aeb7bf'); gr.addColorStop(0.72, '#5b6570'); gr.addColorStop(1, '#222931');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(3,6,9,0.85)'; ctx.lineWidth = 0.055; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.arc(0, 0, r * 0.66, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
    // base bolts
    ctx.fillStyle = '#a9b2ba';
    for (const [bx, by] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.arc(bx * r * 1.86, by * r * 1.86, r * 0.13, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  function drawProp(ctx, p) {
    ctx.save(); ctx.translate(p.x + 0.13, p.y + 0.16); ctx.rotate(p.rot);
    ctx.fillStyle = 'rgba(0,0,0,0.34)'; ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, TAU); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.kind === 'cone') {
      ctx.fillStyle = '#1a1e23'; CL.roundRect(ctx, -0.22, -0.22, 0.44, 0.44, 0.05); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 0.025; ctx.stroke();
      ctx.fillStyle = '#f26a2e'; ctx.beginPath(); ctx.arc(0, 0, 0.18, 0, TAU); ctx.fill();
      ctx.fillStyle = '#f5f1e8'; ctx.beginPath(); ctx.arc(0, 0, 0.105, 0, TAU); ctx.fill();
      ctx.fillStyle = '#f26a2e'; ctx.beginPath(); ctx.arc(0, 0, 0.06, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(-0.045, -0.05, 0.03, 0, TAU); ctx.fill();
    } else if (p.kind === 'barrel') {
      const gr = ctx.createLinearGradient(-0.32, -0.2, 0.32, 0.2);
      const base = p.color || '#2f86bd';
      gr.addColorStop(0, shade(base, 0.28)); gr.addColorStop(0.45, base); gr.addColorStop(1, shade(base, -0.38));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, 0.33, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(3,6,9,0.72)'; ctx.lineWidth = 0.045; ctx.stroke();
      ctx.strokeStyle = 'rgba(240,244,240,0.78)'; ctx.lineWidth = 0.055; ctx.beginPath(); ctx.arc(0, 0, 0.235, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 0.025; ctx.beginPath(); ctx.arc(0, 0, 0.16, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(7,10,14,0.7)'; ctx.beginPath(); ctx.arc(0, 0, 0.065, 0, TAU); ctx.fill();
    } else {
      // tyre stack
      ctx.fillStyle = '#0e1114'; ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.arc(0, 0, p.radius * 0.82, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 0.03; ctx.beginPath(); ctx.arc(0, 0, p.radius * 0.62, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#07090b'; ctx.beginPath(); ctx.arc(0, 0, p.radius * 0.36, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* PARTICLES                                                           */
  /* ------------------------------------------------------------------ */
  function drawParticles(ctx) {
    const arr = CL.world.particles;
    // ground debris first
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      const fade = clamp(p.life / Math.min(0.8, p.maxLife * 0.3), 0, 1);
      if (p.kind === 'glass') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.alpha * fade;
        ctx.fillStyle = p.color; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 0.014;
        ctx.beginPath(); ctx.moveTo(-p.size, -p.size * 0.35); ctx.lineTo(p.size, -p.size * 0.1); ctx.lineTo(-p.size * 0.25, p.size * 0.72); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      } else if (p.kind === 'debris') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, fade + 0.15);
        ctx.fillStyle = p.color; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 0.018;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      } else if (p.kind === 'wheel') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, fade + 0.2);
        const R = p.size;
        ctx.fillStyle = '#090b0e'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.arc(0, 0, R * 0.82, 0, TAU); ctx.stroke();
        ctx.fillStyle = '#5f6a75'; ctx.beginPath(); ctx.arc(0, 0, R * 0.48, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#b9c2ca'; ctx.lineWidth = 0.035;
        for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.14, Math.sin(a) * R * 0.14); ctx.lineTo(Math.cos(a) * R * 0.43, Math.sin(a) * R * 0.43); ctx.stroke(); }
        ctx.fillStyle = '#1c2228'; ctx.beginPath(); ctx.arc(0, 0, R * 0.16, 0, TAU); ctx.fill();
        ctx.restore();
      }
    }
    // smoke & dust
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (p.kind !== 'smoke' && p.kind !== 'dust') continue;
      const fade = clamp(p.life / (p.maxLife * 0.5), 0, 1);
      ctx.globalAlpha = p.alpha * fade;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
      // soft core
      ctx.globalAlpha = p.alpha * fade * 0.55;
      ctx.beginPath(); ctx.arc(p.x - p.size * 0.16, p.y - p.size * 0.18, p.size * 0.55, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // additive sparks / fire
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (p.kind === 'spark') {
        const a = clamp(p.life / p.maxLife, 0, 1);
        ctx.globalAlpha = a; ctx.strokeStyle = p.color; ctx.lineWidth = p.size; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.032, p.y - p.vy * 0.032); ctx.stroke();
      } else if (p.kind === 'fire') {
        const a = clamp(p.life / p.maxLife, 0, 1);
        ctx.globalAlpha = 0.3 * a; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 1.5, 0, TAU); ctx.fill();
        ctx.globalAlpha = 0.85 * a; ctx.fillStyle = '#fff1b0'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.52, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------------------ */
  /* OVERLAY LABELS                                                      */
  /* ------------------------------------------------------------------ */
  function drawOverlay(ctx, cam, w, h) {
    ctx.setTransform(CL.view.dpr, 0, 0, CL.view.dpr, 0, 0);
    const sx = (wx) => (wx - cam.x) * cam.zoom + w / 2 + cam.shakeX;
    const sy = (wy) => (wy - cam.y) * cam.zoom + h / 2 + cam.shakeY;
    const mobile = w < 760;

    // vehicle tags
    for (const car of CL.world.cars) {
      if (!car.tag) continue;
      const p = car.toWorld(0.3, -(car.W / 2 + 0.72));
      const x = sx(p.x), y = sy(p.y) - 8;
      if (x < -80 || x > w + 80 || y < 0 || y > h) continue;
      const label = car.tag, accent = car.tagColor || '#ff9a66';
      const fs = mobile ? 8.5 : 10;
      ctx.font = `700 ${fs}px ${DISPLAY}`;
      const tw = ctx.measureText(label).width + 16;
      const bob = Math.sin(CL.world.time * 3 + car.x) * 2.5;
      const bx = x - tw / 2, by = y - 21 + bob;
      ctx.fillStyle = 'rgba(8,12,17,0.82)'; ctx.strokeStyle = rgba(accent, 0.55); ctx.lineWidth = 1;
      CL.roundRect(ctx, bx, by, tw, 18, 4); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y + bob); ctx.lineTo(x - 4, by + 18); ctx.lineTo(x + 4, by + 18); ctx.closePath();
      ctx.fillStyle = rgba(accent, 0.55); ctx.fill();
      ctx.fillStyle = accent; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, x, by + 9.6);
    }

    // floating score labels
    for (const f of CL.world.floaters) {
      const x = sx(f.x), y = sy(f.y);
      const t = f.life / f.maxLife;
      const a = clamp(t / 0.55, 0, 1) * clamp((1 - f.life / f.maxLife) / 0.1 + 0.2, 0, 1);
      ctx.globalAlpha = a;
      const size = Math.round(f.size * (mobile ? 0.88 : 1) * (0.9 + 0.15 * clamp(t * 2, 0, 1)));
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `800 ${size}px ${DISPLAY}`;
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(5,8,11,0.82)'; ctx.lineJoin = 'round';
      ctx.strokeText(f.text, x, y);
      ctx.fillStyle = f.color; ctx.fillText(f.text, x, y);
      if (f.sub) {
        ctx.font = `700 ${Math.round(size * 0.58)}px ${DISPLAY}`;
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(5,8,11,0.82)'; ctx.strokeText(f.sub, x, y + size * 0.92);
        ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillText(f.sub, x, y + size * 0.92);
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------------------ */
  /* MAIN RENDER                                                         */
  /* ------------------------------------------------------------------ */
  CL.render = function () {
    const canvas = CL.canvas, ctx = CL.ctx, view = CL.view, cam = CL.camera, world = CL.world;
    if (!ctx || !cam) return;
    const w = view.w, h = view.h, dpr = view.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#0b1016'; ctx.fillRect(0, 0, w, h);

    const z = cam.zoom;
    ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * (w / 2 - cam.x * z + cam.shakeX), dpr * (h / 2 - cam.y * z + cam.shakeY));
    ctx.imageSmoothingEnabled = true;

    // ground
    const ground = CL.buildGround(world.key);
    ctx.drawImage(ground, -40, -20, 80, 40);

    // skid marks
    ctx.lineCap = 'round';
    for (const s of world.skids) {
      ctx.strokeStyle = `rgba(5,7,10,${s.a})`; ctx.lineWidth = s.w;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
    }

    // boundary walls
    for (const e of world.edges) drawBarrierLike(ctx, e, true);
    // static scenery
    for (const s of world.statics) {
      if (s.kind === 'guardrail') drawBarrierLike(ctx, s, false);
      else if (s.kind === 'container') drawContainer(ctx, s);
      else drawBarrierLike(ctx, s, false);
    }
    for (const c of world.circles) drawPole(ctx, c);
    for (const p of world.props) drawProp(ctx, p);

    // vehicles
    for (const car of world.cars) drawCar(ctx, car);

    drawParticles(ctx);

    // soft tyre smoke at launch for auto cars
    drawOverlay(ctx, cam, w, h);
  };
})();
