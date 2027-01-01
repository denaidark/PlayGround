/* IMPACT LAB — procedural proving-ground ground cache */
(() => {
  'use strict';
  const CL = window.CL;
  const { TAU, rnd } = CL;
  const S = 40;              // ground pixels per metre
  const GW = 80, GH = 40;    // world size in metres
  const cache = new Map();

  function buildGround(key) {
    if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas');
    c.width = GW * S; c.height = GH * S;
    const g = c.getContext('2d');
    const X = (x) => (x + 40) * S;
    const Y = (y) => (y + 20) * S;
    const worldT = () => g.setTransform(S, 0, 0, S, 40 * S, 20 * S);
    const font = '"Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif';
    const mono = '"JetBrains Mono", "Roboto Mono", Consolas, monospace';
    const txt = (str, x, y, px, color, o = {}) => {
      g.save();
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.translate(X(x), Y(y));
      if (o.angle) g.rotate(o.angle);
      g.font = `${o.weight || 700} ${px}px ${o.mono ? mono : font}`;
      g.fillStyle = color;
      g.textAlign = o.align || 'left';
      g.textBaseline = o.baseline || 'alphabetic';
      if (o.spacing !== undefined && 'letterSpacing' in g) g.letterSpacing = `${o.spacing}px`;
      g.fillText(str, 0, 0);
      g.restore();
    };
    const line = (x1, y1, x2, y2, w, color, cap = 'butt') => {
      g.strokeStyle = color; g.lineWidth = w; g.lineCap = cap;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    };
    const dashed = (x1, y1, x2, y2, w, color, dash, gap) => {
      g.save(); g.strokeStyle = color; g.lineWidth = w; g.setLineDash([dash, gap]);
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
    };
    const arrow = (x, y, angle, len, color) => {
      g.save(); g.translate(x, y); g.rotate(angle); g.fillStyle = color;
      g.beginPath();
      g.moveTo(len * 0.5, 0); g.lineTo(len * 0.02, -len * 0.24); g.lineTo(len * 0.02, -len * 0.1);
      g.lineTo(-len * 0.5, -len * 0.1); g.lineTo(-len * 0.5, len * 0.1); g.lineTo(len * 0.02, len * 0.1);
      g.lineTo(len * 0.02, len * 0.24); g.closePath(); g.fill(); g.restore();
    };
    const hatch = (x, y, w, h, colors, step = 0.8, skew = 0.6) => {
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      g.fillStyle = colors[1]; g.fillRect(x, y, w, h);
      g.fillStyle = colors[0];
      for (let sx = x - h; sx < x + w + h; sx += step * 2) {
        g.beginPath(); g.moveTo(sx, y + h); g.lineTo(sx + step, y + h); g.lineTo(sx + step + h * skew, y); g.lineTo(sx + h * skew, y); g.closePath(); g.fill();
      }
      g.restore();
    };
    const rng = CL.rng(key.split('').reduce((a, ch) => a + ch.charCodeAt(0) * 17, 91));

    g.setTransform(1, 0, 0, 1, 0, 0);

    /* ---------- base asphalt ---------- */
    worldT();
    const base = g.createLinearGradient(-40, -20, 40, 20);
    base.addColorStop(0, '#2b3139'); base.addColorStop(0.45, '#232930'); base.addColorStop(1, '#1b2027');
    g.fillStyle = base; g.fillRect(-40, -20, 80, 40);

    // large-scale tonal variation
    for (let i = 0; i < 22; i++) {
      const x = rng() * 76 - 38, y = rng() * 36 - 18, r = 3 + rng() * 9;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const light = rng() > 0.5;
      gr.addColorStop(0, light ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.09)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    // weathered patches and oil
    for (let i = 0; i < 14; i++) {
      const x = rng() * 74 - 37, y = rng() * 34 - 17;
      g.fillStyle = i % 3 === 0 ? 'rgba(8,11,14,0.20)' : 'rgba(190,200,210,0.025)';
      g.beginPath(); g.ellipse(x, y, 1.4 + rng() * 3, 0.7 + rng() * 1.6, rng() * TAU, 0, TAU); g.fill();
    }

    // aggregate speckle
    for (let i = 0; i < 9000; i++) {
      const x = rng() * 79 - 39.5, y = rng() * 39 - 19.5, s = 0.025 + rng() * 0.07;
      const light = rng() > 0.52;
      g.fillStyle = light ? `rgba(255,255,255,${0.025 + rng() * 0.055})` : `rgba(0,0,0,${0.06 + rng() * 0.1})`;
      g.fillRect(x, y, s, s * (0.6 + rng() * 0.8));
    }

    // expansion joints
    for (let x = -32; x <= 32; x += 8) line(x, -19.5, x, 19.5, 0.035, 'rgba(5,8,11,0.34)');
    for (let y = -16; y <= 16; y += 8) line(-39.5, y, 39.5, y, 0.035, 'rgba(5,8,11,0.34)');
    for (let x = -32; x <= 32; x += 8) line(x + 0.06, -19.5, x + 0.06, 19.5, 0.02, 'rgba(255,255,255,0.035)');

    // hairline cracks
    for (let i = 0; i < 16; i++) {
      let cx = rng() * 74 - 37, cy = rng() * 34 - 17;
      g.strokeStyle = 'rgba(4,7,10,0.4)'; g.lineWidth = 0.025; g.beginPath(); g.moveTo(cx, cy);
      let a = rng() * TAU;
      for (let j = 0; j < 5; j++) {
        a += (rng() - 0.5) * 1.5; const dl = 0.4 + rng() * 0.9;
        cx += Math.cos(a) * dl; cy += Math.sin(a) * dl; g.lineTo(cx, cy);
      }
      g.stroke();
    }

    // survey grid
    g.strokeStyle = 'rgba(255,255,255,0.032)'; g.lineWidth = 0.022;
    for (let x = -36; x <= 36; x += 4) { g.beginPath(); g.moveTo(x, -19.2); g.lineTo(x, 19.2); g.stroke(); }
    for (let y = -16; y <= 16; y += 4) { g.beginPath(); g.moveTo(-39.2, y); g.lineTo(39.2, y); g.stroke(); }
    // crosshair survey marks
    g.strokeStyle = 'rgba(255,255,255,0.13)'; g.lineWidth = 0.05;
    for (let x = -32; x <= 32; x += 8) for (let y = -16; y <= 16; y += 8) {
      g.beginPath(); g.moveTo(x - 0.28, y); g.lineTo(x + 0.28, y); g.moveTo(x, y - 0.28); g.lineTo(x, y + 0.28); g.stroke();
    }

    /* ---------- border curb & hazard corners ---------- */
    g.fillStyle = '#0d1218'; g.fillRect(-40, -20, 80, 0.85); g.fillRect(-40, 19.15, 80, 0.85);
    g.fillRect(-40, -20, 0.85, 40); g.fillRect(39.15, -20, 0.85, 40);
    g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 0.06;
    g.strokeRect(-39.05, -19.05, 78.1, 38.1);
    for (const [cx, cy] of [[-38.5, -18.5], [38.5, -18.5], [-38.5, 18.5], [38.5, 18.5]]) {
      hatch(cx - 1.5, cy - 0.5, 3, 1, ['#d7ae2d', '#15191e'], 0.42, 0.55);
      hatch(cx - 0.5, cy - 1.5, 1, 3, ['#d7ae2d', '#15191e'], 0.42, 0.55);
    }

    // facility stencil
    txt('IMPACT LAB', -34.8, -16.2, 42, 'rgba(255,255,255,0.16)', { spacing: 6 });
    txt('PROVING GROUND 04', -34.7, -15.15, 18, 'rgba(255,255,255,0.12)', { spacing: 5, weight: 600 });
    txt('PROVING GROUND 04', 20, 16.9, 42, 'rgba(255,255,255,0.05)', { spacing: 7, align: 'center' });

    /* ---------- scenario-specific markings ---------- */
    const paintW = 'rgba(238,241,232,0.56)';
    const paintD = 'rgba(238,241,232,0.34)';
    const paintY = 'rgba(235,190,58,0.62)';

    if (key === 'frontal') {
      // braking lane
      g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(-26, -2.35, 36.3, 4.7);
      line(-26, -2.3, 10.3, -2.3, 0.10, paintW);
      line(-26, 2.3, 10.3, 2.3, 0.10, paintW);
      for (let x = -25; x <= 8; x += 2) {
        line(x, -2.3, x, -2.55, 0.045, paintD);
        line(x, 2.3, x, 2.55, 0.045, paintD);
      }
      dashed(-25, 0, 5.5, 0, 0.045, 'rgba(238,241,232,0.22)', 0.7, 1.5);
      // start box
      line(-19.6, -2.3, -19.6, 2.3, 0.13, paintY);
      line(-19.62, -2.3, -19.62, -1.4, 0.13, paintY);
      line(-19.62, 1.4, -19.62, 2.3, 0.13, paintY);
      txt('START', -22.2, 3.45, 38, 'rgba(238,241,232,0.33)', { spacing: 5 });
      // distance ticks
      for (let i = 0; i < 4; i++) {
        const x = 6.4 - i * 5;
        line(x, 2.85, x, 3.3, 0.055, paintD);
        txt(`${(i + 1) * 5}M`, x, 3.85, 22, paintD, { align: 'center', mono: true, weight: 600 });
      }
      // arrows
      for (const x of [-12, -2, 6]) arrow(x, 0, 0, 3.3, 'rgba(238,241,232,0.14)');
      // big speed stencil
      txt('64', -13.3, 7.3, 200, 'rgba(255,255,255,0.065)', { weight: 800, spacing: 2 });
      txt('KM/H · RIGID BARRIER', -9.8, 6.15, 17, 'rgba(255,255,255,0.15)', { spacing: 3, weight: 700 });
      // barrier warning hatching under the wall
      hatch(10.15, -6.25, 0.62, 12.5, ['rgba(235,190,58,0.62)', 'rgba(20,24,29,0.66)'], 0.55, 0.4);
      txt('RIGID BARRIER', 10.95, 6.9, 22, 'rgba(235,190,58,0.5)', { angle: Math.PI / 2, spacing: 4, weight: 700 });
      // cone lanes
      for (const y of [-3.1, 3.1]) {
        dashed(-16, y, 8, y, 0.035, 'rgba(235,190,58,0.34)', 0.35, 0.7);
      }
      txt('TEST CELL 01 · FRONTAL', -33, 8.2, 22, 'rgba(255,255,255,0.12)', { spacing: 4 });
    } else if (key === 'pole') {
      g.fillStyle = 'rgba(0,0,0,0.09)'; g.fillRect(-24, -2.3, 32.5, 4.6);
      line(-24, -2.3, 8.5, -2.3, 0.10, paintW);
      line(-24, 2.3, 8.5, 2.3, 0.10, paintW);
      dashed(-23, 0, 8, 0, 0.04, 'rgba(238,241,232,0.20)', 0.6, 1.7);
      // offset guide
      line(-24, -0.55, 8.5, -0.55, 0.035, 'rgba(235,190,58,0.35)');
      txt('OFFSET AXIS', -20.5, -0.95, 17, 'rgba(235,190,58,0.45)', { spacing: 3, weight: 700 });
      // target rings around pole
      for (const r of [1.35, 2.5, 3.65]) {
        g.save(); g.strokeStyle = r === 1.35 ? 'rgba(238,241,232,0.34)' : 'rgba(235,190,58,0.30)';
        g.lineWidth = r === 1.35 ? 0.07 : 0.045; g.setLineDash(r === 2.5 ? [0.5, 0.35] : []);
        g.beginPath(); g.arc(9, -0.55, r, 0, TAU); g.stroke(); g.restore();
      }
      line(9, -5.2, 9, 4.1, 0.035, 'rgba(235,190,58,0.25)');
      line(4.2, -0.55, 13.8, -0.55, 0.035, 'rgba(235,190,58,0.25)');
      for (const x of [-10, 0, 9.9]) line(x, 2.8, x, 3.25, 0.05, paintD);
      txt('40% OVERLAP', -13.8, 5.1, 84, 'rgba(255,255,255,0.075)', { weight: 800, spacing: 2 });
      txt('POLE TEST · Ø 600 MM', -8, 7.1, 17, 'rgba(255,255,255,0.15)', { spacing: 3 });
      for (const x of [-9, 1]) arrow(x, 0, 0, 2.8, 'rgba(238,241,232,0.12)');
      for (const y of [-3.0, 3.0]) dashed(-15, y, 7, y, 0.035, 'rgba(235,190,58,0.3)', 0.35, 0.7);
      txt('TEST CELL 02 · OFFSET POLE', -33, -9.4, 22, 'rgba(255,255,255,0.12)', { spacing: 4 });
    } else if (key === 'tbone') {
      // vertical cross street
      g.fillStyle = 'rgba(0,0,0,0.11)'; g.fillRect(-1.2, -20, 10.4, 40);
      // intersection core tint
      g.fillStyle = 'rgba(255,255,255,0.022)'; g.fillRect(-1.2, -3.6, 10.4, 7.2);
      // avenue edges
      line(-1.2, -19, -1.2, -3.6, 0.085, paintD);
      line(9.2, -19, 9.2, -3.6, 0.085, paintD);
      line(-1.2, 3.6, -1.2, 19, 0.085, paintD);
      line(9.2, 3.6, 9.2, 19, 0.085, paintD);
      // cross street edge lines
      line(-39, -3.6, -1.2, -3.6, 0.095, paintW);
      line(-39, 3.6, -1.2, 3.6, 0.095, paintW);
      line(9.2, -3.6, 39, -3.6, 0.095, paintW);
      line(9.2, 3.6, 39, 3.6, 0.095, paintW);
      // cross street lane divider
      dashed(-39, 0, -3.2, 0, 0.06, 'rgba(238,241,232,0.3)', 1.2, 2.2);
      dashed(12.2, 0, 39, 0, 0.06, 'rgba(238,241,232,0.3)', 1.2, 2.2);
      // avenue center lines
      for (const x of [3.92, 4.08]) {
        dashed(x, -19, x, -4.6, 0.045, paintY, 1.2, 1.2);
        dashed(x, 4.6, x, 19, 0.045, paintY, 1.2, 1.2);
      }
      // crosswalks (west and east sides of intersection)
      for (const x0 of [-3.0, 9.45]) {
        for (let y = -3.2; y <= 3.2; y += 0.8) {
          g.fillStyle = 'rgba(238,241,232,0.46)'; g.fillRect(x0, y - 0.2, 1.5, 0.4);
        }
      }
      // stop lines
      line(-3.35, 0.15, -3.35, 3.4, 0.16, paintW);
      line(10.3, -3.4, 10.3, -0.15, 0.16, paintW);
      // turn arrow and lane arrows
      arrow(-9, 0, 0, 3.2, 'rgba(238,241,232,0.16)');
      arrow(-16, 0, 0, 3.2, 'rgba(238,241,232,0.13)');
      arrow(4, -11, -Math.PI / 2, 3.0, 'rgba(238,241,232,0.15)');
      txt('4-WAY', 4, 7.15, 24, 'rgba(238,241,232,0.28)', { align: 'center', spacing: 5 });
      txt('T-BONE JUNCTION', -34.5, -8.8, 22, 'rgba(255,255,255,0.12)', { spacing: 4 });
      txt('SIDE IMPACT', 14.3, -7.2, 58, 'rgba(255,255,255,0.06)', { weight: 800, spacing: 2 });
      // corner hatch boxes
      hatch(-8.5, 4.4, 4.2, 1.3, ['rgba(235,190,58,0.5)', 'rgba(20,24,29,0.55)'], 0.5, 0.5);
      hatch(11.5, -5.7, 4.2, 1.3, ['rgba(235,190,58,0.5)', 'rgba(20,24,29,0.55)'], 0.5, 0.5);
    } else if (key === 'pileup') {
      // highway strip
      g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(-40, -5.5, 80, 8.6);
      line(-40, -5.5, 40, -5.5, 0.10, paintW);
      line(-40, 3.1, 40, 3.1, 0.10, paintW);
      dashed(-40, -2.75, 40, -2.75, 0.075, paintD, 2.6, 4.2);
      dashed(-40, 0.2, 40, 0.2, 0.075, paintD, 2.6, 4.2);
      // shoulder rumble strip
      for (let x = -38; x < 38; x += 0.9) {
        line(x, -5.28, x + 0.42, -5.28, 0.085, 'rgba(238,241,232,0.3)');
        line(x, 2.88, x + 0.42, 2.88, 0.085, 'rgba(238,241,232,0.3)');
      }
      // lane arrows
      for (const [x, y] of [[-11, -4.1], [-11, -1.3], [-11, 1.65], [13, -4.1], [13, -1.3], [13, 1.65]]) arrow(x, y, 0, 3.0, 'rgba(238,241,232,0.15)');
      txt('72', -34, 1.2, 150, 'rgba(255,255,255,0.07)', { weight: 800 });
      txt('KM/H · 3-LANE SECTION', -29.2, -0.2, 17, 'rgba(255,255,255,0.16)', { spacing: 3 });
      txt('CHAIN REACTION ZONE', 6.5, -9.3, 24, 'rgba(255,255,255,0.12)', { spacing: 4 });
      txt('STOPPED TRAFFIC', 19.5, 5.6, 19, 'rgba(235,190,58,0.35)', { spacing: 3 });
      // hatched shoulders outside guardrails
      hatch(-40, -7.2, 80, 1.15, ['rgba(235,190,58,0.22)', 'rgba(16,20,25,0.35)'], 0.7, 0.5);
      hatch(-40, 3.8, 80, 1.15, ['rgba(235,190,58,0.22)', 'rgba(16,20,25,0.35)'], 0.7, 0.5);
      // skid traces on lanes
      for (const y of [-4.0, -1.9, -0.9, 1.4]) {
        g.save(); g.strokeStyle = 'rgba(5,7,10,0.14)'; g.lineWidth = 0.22; g.setLineDash([3, 4]);
        g.beginPath(); g.moveTo(-36, y); g.quadraticCurveTo(0, y + 0.2, 36, y - 0.1); g.stroke(); g.restore();
      }
    } else if (key === 'sandbox') {
      // skid pad
      g.save(); g.strokeStyle = 'rgba(235,190,58,0.45)'; g.lineWidth = 0.11; g.setLineDash([1.2, 0.55]);
      g.beginPath(); g.arc(2.5, 0.5, 7.4, 0, TAU); g.stroke();
      g.setLineDash([]); g.strokeStyle = 'rgba(238,241,232,0.26)'; g.lineWidth = 0.055;
      g.beginPath(); g.arc(2.5, 0.5, 2.3, 0, TAU); g.stroke();
      g.strokeStyle = 'rgba(238,241,232,0.16)'; g.lineWidth = 0.045;
      g.beginPath(); g.moveTo(-6, 0.5); g.lineTo(11, 0.5); g.moveTo(2.5, -8); g.lineTo(2.5, 9); g.stroke();
      g.restore();
      txt('SKID PAD 01', 2.5, 0.2, 34, 'rgba(238,241,232,0.26)', { align: 'center', spacing: 5 });
      txt('Ø 14.8 M', 2.5, 0.85, 16, 'rgba(238,241,232,0.2)', { align: 'center', mono: true, spacing: 3 });
      // parking bays (right side)
      for (let i = 0; i < 4; i++) {
        const x = -3 + i * 4.4;
        g.strokeStyle = 'rgba(238,241,232,0.25)'; g.lineWidth = 0.065;
        g.beginPath(); g.moveTo(x, -15.5); g.lineTo(x, -9.2); g.stroke();
      }
      line(-3, -15.5, 14.2, -15.5, 0.065, 'rgba(238,241,232,0.25)');
      txt('BAY A', 6, -15.9, 18, 'rgba(238,241,232,0.3)', { align: 'center', spacing: 4 });
      // big labels
      txt('SANDBOX', -29.2, 12.2, 170, 'rgba(255,255,255,0.055)', { weight: 800, spacing: 4 });
      txt('OPEN TEST PAD · NO RULES', -28.6, 13.6, 19, 'rgba(255,255,255,0.17)', { spacing: 4 });
      arrow(-13, 3, 0, 3.0, 'rgba(238,241,232,0.16)');
      // hazard ring segments
      for (let i = 0; i < 16; i++) {
        const a0 = (i / 16) * TAU, a1 = a0 + TAU / 32;
        g.strokeStyle = i % 2 ? 'rgba(235,190,58,0.42)' : 'rgba(20,24,29,0.55)'; g.lineWidth = 0.38;
        g.beginPath(); g.arc(2.5, 0.5, 10.8, a0, a1); g.stroke();
      }
      for (const [x, y] of [[15.2, -11.8], [-20, 8], [19.5, 8.5]]) {
        g.save(); g.strokeStyle = 'rgba(238,241,232,0.22)'; g.lineWidth = 0.06;
        g.beginPath(); g.arc(x, y, 1.2, 0, TAU); g.stroke(); g.beginPath(); g.arc(x, y, 0.45, 0, TAU); g.stroke(); g.restore();
      }
    }

    // subtle large reflection / wear over markings
    const sheen = g.createLinearGradient(-40, -20, 25, 20);
    sheen.addColorStop(0, 'rgba(255,255,255,0.045)'); sheen.addColorStop(0.35, 'rgba(255,255,255,0)'); sheen.addColorStop(1, 'rgba(0,0,0,0.14)');
    g.fillStyle = sheen; g.fillRect(-40, -20, 80, 40);

    // vignette baked on ground edges
    const edge = g.createRadialGradient(0, 0, 16, 0, 0, 48);
    edge.addColorStop(0, 'rgba(0,0,0,0)'); edge.addColorStop(1, 'rgba(0,0,0,0.42)');
    g.fillStyle = edge; g.fillRect(-40, -20, 80, 40);

    cache.set(key, c);
    if (cache.size > 3) cache.delete(cache.keys().next().value);
    return c;
  }

  CL.buildGround = buildGround;
})();
