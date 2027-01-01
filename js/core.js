/* IMPACT LAB — core helpers and shared constants */
(() => {
  'use strict';
  const CL = (window.CL = window.CL || {});

  CL.TAU = Math.PI * 2;
  CL.STEP = 1 / 120;
  CL.G = 9.81;

  CL.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  CL.lerp = (a, b, t) => a + (b - a) * t;
  CL.smooth = (t) => { t = CL.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  CL.wrapAngle = (a) => {
    a = (a + Math.PI) % CL.TAU;
    if (a < 0) a += CL.TAU;
    return a - Math.PI;
  };
  CL.rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
  CL.pick = (arr) => arr[(Math.random() * arr.length) | 0];

  CL.rng = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  CL.hexToRgb = (hex) => {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  };
  CL.rgba = (hex, a) => {
    const c = CL.hexToRgb(hex);
    return `rgba(${c.r},${c.g},${c.b},${a})`;
  };
  CL.shade = (hex, amt) => {
    const c = CL.hexToRgb(hex);
    const t = amt >= 0 ? 255 : 0;
    const p = Math.abs(amt);
    const r = Math.round(CL.lerp(c.r, t, p));
    const g = Math.round(CL.lerp(c.g, t, p));
    const b = Math.round(CL.lerp(c.b, t, p));
    return `rgb(${r},${g},${b})`;
  };
  CL.mixHex = (hexA, hexB, t) => {
    const a = CL.hexToRgb(hexA), b = CL.hexToRgb(hexB);
    const r = Math.round(CL.lerp(a.r, b.r, t));
    const g = Math.round(CL.lerp(a.g, b.g, t));
    const bl = Math.round(CL.lerp(a.b, b.b, t));
    return `rgb(${r},${g},${bl})`;
  };
  CL.hex = (r, g, b) => '#' + [r, g, b].map((v) => CL.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');

  CL.fmt = (n) => Math.round(n).toLocaleString('en-US');

  /* Axis-aligned helpers shared by physics and rendering */
  CL.obbAxes = (o) => {
    const c = Math.cos(o.angle), s = Math.sin(o.angle);
    return { c, s, fx: c, fy: s, rx: -s, ry: c };
  };
  CL.pointInOBB = (px, py, o) => {
    const c = Math.cos(o.angle), s = Math.sin(o.angle);
    const dx = px - o.x, dy = py - o.y;
    return Math.abs(dx * c + dy * s) <= o.hx + 1e-6 && Math.abs(-dx * s + dy * c) <= o.hy + 1e-6;
  };
  CL.cornersOf = (o) => {
    const c = Math.cos(o.angle), s = Math.sin(o.angle);
    const pts = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const lx = sx * o.hx, ly = sy * o.hy;
      pts.push([o.x + lx * c - ly * s, o.y + lx * s + ly * c]);
    }
    return pts;
  };
  CL.pointSegDistSq = (px, py, x1, y1, x2, y2) => {
    const dx = x2 - x1, dy = y2 - y1;
    const l2 = dx * dx + dy * dy || 1e-9;
    const t = CL.clamp(((px - x1) * dx + (py - y1) * dy) / l2, 0, 1);
    const qx = x1 + dx * t, qy = y1 + dy * t;
    return (px - qx) ** 2 + (py - qy) ** 2;
  };

  CL.roundRect = (ctx, x, y, w, h, r) => {
    const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  };

  /* Deterministic hash for deformation buckling, returns -1..1 */
  CL.hash = (x, y, seed) => {
    const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
    return (n - Math.floor(n)) * 2 - 1;
  };
})();
