/* IMPACT LAB — scenario definitions and test-cell assembly */
(() => {
  'use strict';
  const CL = window.CL;
  const W = CL.world;

  function addCar(o) {
    const car = new CL.Car(o);
    W.cars.push(car);
    return car;
  }
  function addEdgeRects() {
    W.edges.push(
      CL.makeRect({ x: 0, y: -20.25, hx: 41, hy: 0.75, kind: 'edge' }),
      CL.makeRect({ x: 0, y: 20.25, hx: 41, hy: 0.75, kind: 'edge' }),
      CL.makeRect({ x: -40.25, y: 0, hx: 0.75, hy: 21, kind: 'edge' }),
      CL.makeRect({ x: 40.25, y: 0, hx: 0.75, hy: 21, kind: 'edge' }),
    );
  }
  const barrier = (o) => W.statics.push(CL.makeRect(Object.assign({ kind: 'barrier' }, o)));
  const pole = (o) => W.circles.push(CL.makeCircle(Object.assign({ kind: 'pole', r: 0.34 }, o)));
  const cone = (x, y, kind = 'cone', extra = {}) => {
    if (kind === 'cone') CL.addProp(Object.assign({ x, y, kind: 'cone', radius: 0.24, mass: 3.6, drag: 2.6, restitution: 0.26 }, extra));
    else if (kind === 'barrel') CL.addProp(Object.assign({ x, y, kind: 'barrel', radius: 0.34, mass: 24, drag: 1.5, restitution: 0.3 }, extra));
    else if (kind === 'tire') CL.addProp(Object.assign({ x, y, kind: 'tire', radius: 0.37, mass: 18, drag: 2.0, restitution: 0.22 }, extra));
  };

  function playerCar(opts, manual, extras = {}) {
    return addCar(Object.assign({
      name: 'VANTA R', kind: 'sedan', color: '#e0353f', decal: 'stripe', accent: 'rgba(246,247,242,0.86)',
      mass: 1460, isPlayer: true, auto: !manual && !!opts.mode, autoSpeed: (opts.target || 0) / 3.6,
      heading: 0, launchAt: opts.launch || 0.9,
    }, extras));
  }

  const SCENARIOS = (CL.SCENARIOS = {
    frontal: {
      id: 'frontal', num: '01', mode: 'auto', target: 64, launch: 0.9, mobileZoom: 16.2,
      title: 'FULL-WIDTH FRONTAL', reportLabel: 'TEST 01 · FRONTAL',
      desc: 'Deliver a square 64 km/h hit into the rigid barrier and watch the front structure fold.',
      camera: { mode: 'fit', bounds: { x1: -19.8, x2: 12.9, y1: -6.7, y2: 6.7 } },
      build(manual) {
        const car = playerCar(this, manual, { x: -16.5, y: 0, angle: 0 });
        car.tag = 'TEST VEHICLE'; car.tagColor = '#d6ff3f';
        barrier({ x: 11.5, y: 0, hx: 0.65, hy: 5.7, angle: 0, label: 'RIGID BARRIER 64' });
        barrier({ x: 11.2, y: -7.15, hx: 0.48, hy: 1.55, angle: -0.32, kind: 'block' });
        barrier({ x: 11.2, y: 7.15, hx: 0.48, hy: 1.55, angle: 0.32, kind: 'block' });
        W.circles.push(CL.makeCircle({ x: 12.75, y: -5.3, r: 0.2, solid: false, kind: 'post' }));
        W.circles.push(CL.makeCircle({ x: 12.75, y: 5.3, r: 0.2, solid: false, kind: 'post' }));
        for (const [x, y] of [[-16.2, -3.15], [-16.2, 3.15], [-11.2, -3.15], [-11.2, 3.15], [-6.2, -3.15], [-6.2, 3.15], [-1.2, -3.15], [-1.2, 3.15], [3.8, -3.15], [3.8, 3.15]]) cone(x, y);
      },
    },

    pole: {
      id: 'pole', num: '02', mode: 'auto', target: 56, launch: 0.9, mobileZoom: 16.4,
      title: 'OFFSET POLE', reportLabel: 'TEST 02 · OFFSET POLE',
      desc: 'Clip the rigid 600 mm pole with 40% driver-side overlap and spin the chassis around it.',
      camera: { mode: 'fit', bounds: { x1: -18.9, x2: 11.4, y1: -5.7, y2: 5.7 } },
      build(manual) {
        const car = playerCar(this, manual, { x: -16.0, y: 0, angle: 0 });
        car.tag = 'TEST VEHICLE'; car.tagColor = '#d6ff3f';
        pole({ x: 9.0, y: -0.55, r: 0.34, angle: 0.3 });
        for (const [x, y] of [[-15.2, -3.15], [-15.2, 3.15], [-10.4, -3.15], [-10.4, 3.15], [-5.6, -3.15], [-5.6, 3.15], [-0.8, -3.15], [-0.8, 3.15], [4.0, -3.15], [4.0, 3.15], [7.1, -3.15], [7.1, 3.15]]) cone(x, y);
        barrier({ x: 2.5, y: -5.0, hx: 0.4, hy: 1.3, angle: 0.12, kind: 'block' });
        barrier({ x: 2.5, y: 5.0, hx: 0.4, hy: 1.3, angle: -0.12, kind: 'block' });
      },
    },

    tbone: {
      id: 'tbone', num: '03', mode: 'auto', target: 50, launch: 0.9, mobileZoom: 15.8,
      title: 'T-BONE JUNCTION', reportLabel: 'TEST 03 · T-BONE',
      desc: 'T-bone the stationary blue sedan at 50 km/h and measure the side intrusion through its cabin.',
      camera: { mode: 'fit', bounds: { x1: -20.5, x2: 14.8, y1: -7.9, y2: 7.9 } },
      build(manual) {
        const car = playerCar(this, manual, { x: -17.5, y: 0, angle: 0 });
        car.tag = 'TEST VEHICLE'; car.tagColor = '#d6ff3f';
        const target = addCar({
          name: 'AVENIR S', kind: 'sedan', color: '#2f7fe0', x: 4, y: 0, angle: -Math.PI / 2,
          mass: 1520, parked: true, auto: false,
        });
        target.tag = 'TARGET · SIDE IMPACT'; target.tagColor = '#66dcff';
        barrier({ x: -2.4, y: -5.45, hx: 1.55, hy: 0.34, angle: 0, kind: 'block' });
        barrier({ x: -2.4, y: 5.45, hx: 1.55, hy: 0.34, angle: 0, kind: 'block' });
        barrier({ x: 10.5, y: -5.45, hx: 1.55, hy: 0.34, angle: 0, kind: 'block' });
        barrier({ x: 10.5, y: 5.45, hx: 1.55, hy: 0.34, angle: 0, kind: 'block' });
        for (const [x, y] of [[-4.05, -4.4], [-4.05, 4.4], [11.75, -4.4], [11.75, 4.4], [-3.9, -4.95], [-3.9, 4.95], [11.6, -4.95], [11.6, 4.95]]) cone(x, y);
        // roadside bollards along cross street
        W.circles.push(CL.makeCircle({ x: -1.85, y: -6.5, r: 0.2, solid: true, kind: 'post' }));
        W.circles.push(CL.makeCircle({ x: 9.85, y: 6.5, r: 0.2, solid: true, kind: 'post' }));
      },
    },

    pileup: {
      id: 'pileup', num: '04', mode: 'auto', target: 72, launch: 0.85, mobileZoom: 16.4,
      title: 'HIGHWAY PILEUP', reportLabel: 'TEST 04 · PILEUP',
      desc: 'Hit stopped traffic at 72 km/h. Keep the chain alive as four parked vehicles get shunted down the lane.',
      camera: { mode: 'follow', ahead: 4.2 },
      build(manual) {
        const car = playerCar(this, manual, { x: -31.0, y: -1.55, angle: 0 });
        car.tag = 'TEST VEHICLE'; car.tagColor = '#d6ff3f';
        const parked = [
          { name: 'CAB HATCH', kind: 'hatch', color: '#efb42f', x: 2.3, y: -1.7, angle: 0.03, mass: 1260 },
          { name: 'ALPINE SUV', kind: 'suv', color: '#dfe4e8', x: 7.6, y: -1.25, angle: 0.11, mass: 1840 },
          { name: 'CIVIC SEDAN', kind: 'sedan', color: '#1fa99a', x: 13.2, y: -2.15, angle: -0.06, mass: 1420 },
          { name: 'CARGO VAN', kind: 'van', color: '#3e4854', x: 19.1, y: -1.65, angle: 0.05, mass: 1980 },
        ];
        parked.forEach((o, i) => {
          const c = addCar(Object.assign({ parked: true, auto: false }, o));
          c.tag = `PARKED 0${i + 1}`; c.tagColor = '#a9b4c0';
        });
        // continuous highway guardrails
        W.statics.push(CL.makeRect({ x: 0, y: -6.05, hx: 40, hy: 0.22, kind: 'guardrail' }));
        W.statics.push(CL.makeRect({ x: 0, y: 3.65, hx: 40, hy: 0.22, kind: 'guardrail' }));
        // cones and drums on the shoulder behind the rails
        for (const [x, y] of [[-16, -6.85], [-12.5, -6.85], [-9, -6.85], [1, -6.85], [4.5, -6.85], [14, -6.85], [22, -6.85]]) cone(x, y);
        for (const [x, y] of [[-14, 4.45], [-10, 4.45], [5, 4.45], [17, 4.45], [25, 4.45]]) cone(x, y, 'barrel', { color: '#ef7a32' });
      },
    },

    sandbox: {
      id: 'sandbox', num: '05', mode: 'manual', target: null, mobileZoom: 16.3,
      title: 'FREE SANDBOX', reportLabel: 'TEST 05 · SANDBOX',
      desc: 'No script. Take the wheel on the open pad and stack damage for a high carnage score.',
      camera: { mode: 'follow', ahead: 2.4 },
      build() {
        const car = playerCar(this, true, { x: -10, y: 2.4, angle: 0.12 });
        car.tag = 'YOU'; car.tagColor = '#d6ff3f';
        const parked = [
          { name: 'BLUE SEDAN', kind: 'sedan', color: '#2f7fe0', x: 6.3, y: -5.5, angle: 0.32, mass: 1480 },
          { name: 'CAB HATCH', kind: 'hatch', color: '#efb42f', x: 10.7, y: 2.3, angle: 1.18, mass: 1260 },
          { name: 'TEAL SUV', kind: 'suv', color: '#1fa99a', x: 2.7, y: 6.9, angle: 2.55, mass: 1840 },
          { name: 'CARGO VAN', kind: 'van', color: '#dfe4e8', x: -2.4, y: -5.7, angle: 0.08, mass: 1980 },
        ];
        parked.forEach((o, i) => {
          const c = addCar(Object.assign({ parked: true, auto: false }, o));
          c.tag = `PARKED 0${i + 1}`; c.tagColor = '#a9b4c0';
        });
        barrier({ x: 15.4, y: -4.4, hx: 0.62, hy: 3.3, angle: 0.06 });
        barrier({ x: 14.0, y: 8.6, hx: 2.7, hy: 0.45, angle: -0.5, kind: 'block' });
        barrier({ x: -15.0, y: -8.6, hx: 0.6, hy: 3.1, angle: -0.05 });
        barrier({ x: -18.5, y: 8.2, hx: 2.2, hy: 0.5, angle: 0.32, kind: 'block' });
        barrier({ x: -1.2, y: 11.2, hx: 2.2, hy: 0.5, angle: 0.05, kind: 'block' });
        W.statics.push(CL.makeRect({ x: 17.4, y: 5.2, hx: 2.7, hy: 1.25, angle: 1.15, kind: 'container', color: '#b65a37' }));
        pole({ x: -1.6, y: -1.7, r: 0.34 });
        pole({ x: 9.9, y: 6.0, r: 0.34 });
        pole({ x: -14.7, y: 5.8, r: 0.34 });
        // slalom cones
        for (let i = 0; i < 6; i++) cone(-5.0 + i * 2.45, -1.4 + (i % 2 ? 0.3 : -0.2));
        // barrel cluster + tyre stack wall
        const bc = ['#2f86bd', '#ef7a32', '#2f86bd', '#e6b72f'];
        for (let i = 0; i < 4; i++) cone(11.25 + (i % 2) * 0.76, 3.95 + ((i / 2) | 0) * 0.76, 'barrel', { color: bc[i] });
        for (let i = 0; i < 3; i++) cone(12.9, -2.2 + i * 0.86, 'tire');
        for (const [x, y] of [[-7.6, -3.0], [-7.6, -4.6], [-12.0, 7.2], [-12.0, 8.8], [8.0, 10.3], [9.6, 10.3]]) cone(x, y);
      },
    },
  });

  CL.SCENARIO_ORDER = ['frontal', 'pole', 'tbone', 'pileup', 'sandbox'];

  CL.buildScenario = function (key, opts = {}) {
    const scn = SCENARIOS[key] || SCENARIOS.frontal;
    CL.resetWorld(scn.id);
    addEdgeRects();
    scn.build(!!opts.manual);
    W.chainScoring = true;
    return scn;
  };
})();
