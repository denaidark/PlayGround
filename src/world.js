// Builds the island, sea, sky, lighting and all purely scenic content.
import * as THREE from 'three';
import {
  terrainHeight, islandRadiusAt, shoreDistance, mulberry32, clamp, lerp, smoothstep,
  WATER_LEVEL, CLEARINGS,
} from './terrain.js';
import { M, PAL, addMesh, box, cyl, cone, ico, dodeca, sph, basic, glowTexture } from './models.js';
import { createDock, createCanoe, createAncientRing, tuftGeometry, frondGeometry } from './props.js';

export const SUN_DIR = new THREE.Vector3(0.5, 0.2, -0.84).normalize();
export const HEARTH_POS = { x: -10, z: 22 };
export const ASH_POS = { x: -23, z: -14 };
export const FROST_POS = { x: 24, z: -11 };
export const ANCIENT_POS = { x: 1.5, z: -1.5 };
export const DOCK_ANGLE = 1.86;

function inClearing(x, z, margin = 0) {
  for (const c of CLEARINGS) if (Math.hypot(x - c.x, z - c.z) < c.r + margin) return true;
  return false;
}

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xf2b78c, 0.0036);
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 900);

  // ------------------------------------------------------------- lighting --
  const hemi = new THREE.HemisphereLight(0xb8dcff, 0x8a6446, 1.05);
  scene.add(hemi);
  const sunLight = new THREE.DirectionalLight(0xffd0a0, 2.7);
  sunLight.position.set(-38, 50, 28);
  sunLight.target.position.set(0, 0, 0);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -56; sunLight.shadow.camera.right = 56;
  sunLight.shadow.camera.top = 56; sunLight.shadow.camera.bottom = -56;
  sunLight.shadow.camera.near = 2; sunLight.shadow.camera.far = 160;
  sunLight.shadow.bias = -0.0005; sunLight.shadow.normalBias = 0.06;
  scene.add(sunLight, sunLight.target);
  const rimLight = new THREE.DirectionalLight(0xffb27a, 0.55);
  rimLight.position.set(34, 18, -40);
  scene.add(rimLight);
  scene.add(new THREE.AmbientLight(0xffe3c4, 0.18));

  // ------------------------------------------------------------------ sky --
  const skyUniforms = {
    topColor: { value: new THREE.Color('#1c4d7c') },
    midColor: { value: new THREE.Color('#f09a6d') },
    horizonColor: { value: new THREE.Color('#ffd2a6') },
    lowerColor: { value: new THREE.Color('#f0b88f') },
    sunColor: { value: new THREE.Color('#fff1c9') },
    sunDir: { value: SUN_DIR.clone() },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(420, 32, 20),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 topColor, midColor, horizonColor, lowerColor, sunColor, sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 col = mix(horizonColor, topColor, pow(clamp(h,0.0,1.0), 0.52));
          col = mix(col, midColor, smoothstep(0.0,0.2,h) * (1.0-smoothstep(0.2,0.65,h)) * 0.55);
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          float band = exp(-max(h,0.0)*6.5);
          col = mix(col, midColor, band * (0.22 + 0.5*pow(sd,3.0)));
          col += sunColor * (pow(sd, 90.0)*0.55 + pow(sd, 9.0)*0.18);
          if(h < 0.0) col = mix(horizonColor, lowerColor, clamp(-h*3.5,0.0,1.0));
          gl_FragColor = vec4(col,1.0);
          #include <colorspace_fragment>
        }`,
    })
  );
  sky.renderOrder = -10; scene.add(sky);

  // sun disc + warm halo
  const sunPos = SUN_DIR.clone().multiplyScalar(380);
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(13, 36), new THREE.MeshBasicMaterial({ color: 0xfff4d6, fog: false, toneMapped: false, depthWrite: false }));
  sunDisc.position.copy(sunPos); sunDisc.lookAt(0, 0, 0); sunDisc.renderOrder = -8; scene.add(sunDisc);
  const sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd79e, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false, toneMapped: false }));
  sunHalo.position.copy(sunPos.clone().multiplyScalar(0.96)); sunHalo.scale.setScalar(155); sunHalo.renderOrder = -9; scene.add(sunHalo);

  // clouds: one instanced mesh of fat faceted puffs, slowly drifting
  const cloudGeo = new THREE.IcosahedronGeometry(1, 1);
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false });
  const clouds = new THREE.Group(); scene.add(clouds);
  const cloudParts = [];
  const cr = mulberry32(91);
  for (let c = 0; c < 11; c++) {
    const a = cr() * Math.PI * 2, rad = 95 + cr() * 105, y = 36 + cr() * 46;
    const cx = Math.cos(a) * rad, cz = Math.sin(a) * rad, s = 0.7 + cr() * 0.9;
    const puffs = 4 + Math.floor(cr() * 3);
    for (let p = 0; p < puffs; p++) {
      cloudParts.push({
        x: cx + (p - puffs / 2) * 4.6 * s + (cr() - 0.5) * 2.2 * s, y: y + (cr() - 0.5) * 1.5 * s, z: cz + (cr() - 0.5) * 4 * s,
        sx: (3.2 + cr() * 2.3) * s, sy: (1.25 + cr() * 0.6) * s, sz: (2.2 + cr() * 1.4) * s,
        tone: cr() < 0.3 ? 0xf7b48d : cr() < 0.65 ? 0xffd2b0 : 0xffe6d0,
      });
    }
  }
  const cloudMesh = new THREE.InstancedMesh(cloudGeo, cloudMat, cloudParts.length);
  const dummy = new THREE.Object3D(), col = new THREE.Color();
  cloudParts.forEach((p, i) => {
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(0, p.x * 0.01, 0); dummy.scale.set(p.sx, p.sy, p.sz); dummy.updateMatrix();
    cloudMesh.setMatrixAt(i, dummy.matrix); cloudMesh.setColorAt(i, col.set(p.tone));
  });
  cloudMesh.instanceMatrix.needsUpdate = true; cloudMesh.frustumCulled = false;
  clouds.add(cloudMesh);

  // distant hazy islands on the horizon
  const farMatA = new THREE.MeshBasicMaterial({ color: 0x7c9aa6, fog: false, toneMapped: false });
  const farMatB = new THREE.MeshBasicMaterial({ color: 0x5f8494, fog: false, toneMapped: false });
  [[-150, -230, 26, 46], [170, -175, 34, 58], [265, 20, 20, 40], [-265, 60, 24, 52], [-60, -300, 18, 36]].forEach(([x, z, h, r], i) => {
    const g = new THREE.Group(); g.position.set(x, -3, z); scene.add(g);
    addMesh(g, cone(r, h, 7), i % 2 ? farMatA : farMatB, 0, h / 2, 0, { cast: false, receive: false, sx: 1.5, sz: 0.75 });
    addMesh(g, cone(r * 0.62, h * 0.62, 6), farMatA, r * 0.4, h * 0.28, 4, { cast: false, receive: false, sx: 1.2, sz: 0.8 });
  });

  // -------------------------------------------------------------- terrain --
  const SIZE = 116, SEG = 74;
  const plane = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG).rotateX(-Math.PI / 2).toNonIndexed();
  const pos = plane.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, terrainHeight(x, z));
  }
  plane.computeVertexNormals();
  const colors = new Float32Array(pos.count * 3);
  const cSand = new THREE.Color('#efd192'), cSandWet = new THREE.Color('#cdb37e'), cGrass = new THREE.Color('#6ba44a'),
    cGrassDark = new THREE.Color('#4f873c'), cGrassLight = new THREE.Color('#8db85a'), cDirt = new THREE.Color('#b38b5a'), cSeabed = new THREE.Color('#598b7f');
  for (let f = 0; f < pos.count; f += 3) {
    const cx = (pos.getX(f) + pos.getX(f + 1) + pos.getX(f + 2)) / 3;
    const cz = (pos.getZ(f) + pos.getZ(f + 1) + pos.getZ(f + 2)) / 3;
    const cy = (pos.getY(f) + pos.getY(f + 1) + pos.getY(f + 2)) / 3;
    const n1 = Math.sin(cx * 0.23 + 1.1) * Math.cos(cz * 0.19 - 0.7);
    const n2 = Math.sin((cx - cz) * 0.37 + 2.1);
    const jitter = (Math.sin(cx * 12.9898 + cz * 78.233) * 43758.5453) % 1;
    const c = new THREE.Color();
    if (cy < 0.18) c.copy(cSandWet).lerp(cSeabed, smoothstep(0.18, -0.7, cy));
    else if (cy < 0.82) c.copy(cSand).lerp(cSandWet, smoothstep(0.82, 0.18, cy) * 0.55);
    else if (cy < 1.38) c.copy(cSand).lerp(cGrass, smoothstep(0.82, 1.38, cy));
    else {
      c.copy(cGrass).lerp(n1 > 0.15 ? cGrassLight : cGrassDark, 0.25 + 0.42 * Math.abs(n1));
      c.lerp(cGrassDark, smoothstep(0.1, 0.7, n2) * 0.28);
    }
    // worn earth in village clearings
    for (const cl of CLEARINGS) {
      const d = Math.hypot(cx - cl.x, cz - cl.z);
      const w = (1 - smoothstep(cl.r * 0.45, cl.r * 0.98, d)) * 0.75;
      if (w > 0) c.lerp(cDirt, w);
    }
    c.offsetHSL(0, 0, (jitter - 0.5) * 0.035 + (n2 - 0.5) * 0.02);
    for (let k = 0; k < 3; k++) { colors[(f + k) * 3] = c.r; colors[(f + k) * 3 + 1] = c.g; colors[(f + k) * 3 + 2] = c.b; }
  }
  plane.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const terrain = new THREE.Mesh(plane, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.97, metalness: 0 }));
  terrain.receiveShadow = true; scene.add(terrain);

  // ----------------------------------------------------------------- water --
  const waterUniforms = {
    time: { value: 0 }, sunDir: { value: SUN_DIR.clone() },
    deep: { value: new THREE.Color('#0c6079') }, shallow: { value: new THREE.Color('#33b3a8') },
    sky: { value: new THREE.Color('#ffd3ae') }, foam: { value: new THREE.Color('#fff4e0') }, sunCol: { value: new THREE.Color('#ffe6b5') },
  };
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(560, 560, 110, 110).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: waterUniforms, transparent: true, depthWrite: false,
      vertexShader: `
        uniform float time; varying vec3 vWorld; varying float vWave;
        void main(){
          vec4 wp = modelMatrix * vec4(position,1.0);
          float w = sin(wp.x*0.16 + time*0.85)*0.10 + sin(wp.z*0.21 - time*1.05)*0.085 + sin((wp.x+wp.z)*0.09 + time*0.55)*0.07;
          wp.y += w + ${WATER_LEVEL.toFixed(2)}; vWorld = wp.xyz; vWave = w;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `
        uniform float time; uniform vec3 sunDir, deep, shallow, sky, foam, sunCol;
        varying vec3 vWorld; varying float vWave;
        float islandR(float a){ return 45.6 + 2.8*sin(a*3.0+0.6) + 1.7*sin(a*5.0+2.1) + 0.8*cos(a*2.0-0.5); }
        void main(){
          float r = length(vWorld.xz); float a = atan(vWorld.z, vWorld.x);
          float shoreR = islandR(a) - 4.6;
          float d = r - shoreR;
          float shallowT = 1.0 - smoothstep(0.0, 15.0, d);
          vec3 col = mix(deep, shallow, shallowT);
          vec3 n = normalize(vec3(sin(vWorld.x*0.75 + time*0.9)*0.07 + sin(vWorld.z*1.4 - time*1.2)*0.04, 1.0, cos(vWorld.z*0.8 + time*0.75)*0.07 + sin(vWorld.x*1.25 - time*1.1)*0.035));
          vec3 V = normalize(cameraPosition - vWorld);
          float fres = pow(1.0 - max(dot(V, n), 0.0), 3.0);
          col = mix(col, sky, clamp(fres*0.75 + smoothstep(120.0, 280.0, r)*0.55, 0.0, 0.78));
          vec3 H = normalize(normalize(sunDir) + V);
          float spec = pow(max(dot(n, H), 0.0), 140.0);
          col += sunCol * spec * 1.15;
          float wob = sin(a*19.0 + time*0.7)*0.42 + sin(a*7.0 - time*0.4)*0.6;
          float edge = shoreR + wob + 0.55 + sin(r*2.1 - time*1.5 + a*9.0)*0.18;
          float line = smoothstep(1.25, 0.0, abs(r - edge));
          float pulse = smoothstep(0.55, 0.0, abs(r - (shoreR + 2.4 + sin(a*11.0 + time*0.5)*0.9 + sin(r*1.8 - time*1.25)*0.35)));
          float foamAmt = clamp(line*0.86 + pulse*0.32*shallowT, 0.0, 0.92);
          col = mix(col, foam, foamAmt);
          col += vec3(0.04,0.07,0.06) * (0.5 + 0.5*vWave);
          gl_FragColor = vec4(col, 0.94);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
  );
  water.position.y = 0; water.renderOrder = 1; scene.add(water);

  // ------------------------------------------------------ flora scattering --
  const rng = mulberry32(202701);
  const blockers = [];
  const pushBlocker = (x, z, r) => blockers.push({ x, z, r });

  const naturalOk = (x, z, clearMargin = 0.6) => {
    const depth = shoreDistance(x, z);
    if (depth < 2.4) return false;
    if (terrainHeight(x, z) < 1.05) return false;
    if (inClearing(x, z, clearMargin)) return false;
    return true;
  };
  const nearDock = (x, z, r = 4.5) => {
    const bx = Math.cos(DOCK_ANGLE) * (islandRadiusAt(DOCK_ANGLE) - 4), bz = Math.sin(DOCK_ANGLE) * (islandRadiusAt(DOCK_ANGLE) - 4);
    return Math.hypot(x - bx, z - bz) < r;
  };
  const tooClose = (x, z, min) => blockers.some(b => Math.hypot(x - b.x, z - b.z) < b.r + min);

  // broadleaf trees
  const treeSpots = [];
  let guard = 0;
  while (treeSpots.length < 92 && guard++ < 6000) {
    const a = rng() * Math.PI * 2, rad = Math.sqrt(rng()) * 41.5;
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    if (!naturalOk(x, z, 1.4) || nearDock(x, z, 5)) continue;
    if (Math.hypot(x - HEARTH_POS.x, z - HEARTH_POS.z) < 16) continue;
    if (rad < 25 && rng() > 0.34) continue; // keep the inner plain open for building
    if (rng() > (rad > 31 ? 0.95 : 0.58)) continue;
    if (tooClose(x, z, 2.1)) continue;
    const s = 0.72 + rng() * 0.62;
    treeSpots.push({ x, z, s, rot: rng() * 6.28, tone: rng() });
    pushBlocker(x, z, 0.95 * s + 0.25);
  }
  {
    const trunkGeo = cyl(0.2, 0.34, 2.5, 6); trunkGeo.translate(0, 1.25, 0);
    const canopyGeo = ico(1.42, 0);
    const trunkMesh = new THREE.InstancedMesh(trunkGeo, M(0x6b4a30), treeSpots.length);
    const canopyMesh = new THREE.InstancedMesh(canopyGeo, M(0xffffff, { roughness: 0.95 }), treeSpots.length * 2);
    const greens = [0x4c8d3d, 0x5c9c46, 0x3f7a3a, 0x6ba84b, 0x437f3b];
    treeSpots.forEach((t, i) => {
      const y = terrainHeight(t.x, t.z) - 0.08;
      dummy.position.set(t.x, y, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s, t.s * (0.9 + (t.tone * 0.3)), t.s); dummy.updateMatrix();
      trunkMesh.setMatrixAt(i, dummy.matrix);
      const c1 = new THREE.Color(greens[Math.floor(t.tone * greens.length) % greens.length]);
      const c2 = c1.clone().offsetHSL(0.015, 0.02, 0.06);
      dummy.position.set(t.x + Math.sin(t.rot) * 0.18 * t.s, y + 2.95 * t.s * (0.9 + t.tone * 0.3), t.z + Math.cos(t.rot) * 0.18 * t.s);
      dummy.rotation.set(t.tone * 0.4, t.rot * 1.7, t.tone * 0.3); dummy.scale.set(1.28 * t.s, 1.12 * t.s, 1.28 * t.s); dummy.updateMatrix();
      canopyMesh.setMatrixAt(i * 2, dummy.matrix); canopyMesh.setColorAt(i * 2, c1);
      dummy.position.set(t.x - Math.sin(t.rot) * 0.55 * t.s, y + 4.15 * t.s, t.z - Math.cos(t.rot) * 0.55 * t.s);
      dummy.rotation.set(-t.tone * 0.3, t.rot * 0.7, 0.2); dummy.scale.set(0.86 * t.s, 0.82 * t.s, 0.86 * t.s); dummy.updateMatrix();
      canopyMesh.setMatrixAt(i * 2 + 1, dummy.matrix); canopyMesh.setColorAt(i * 2 + 1, c2);
    });
    trunkMesh.castShadow = true; trunkMesh.receiveShadow = true;
    canopyMesh.castShadow = true; canopyMesh.receiveShadow = true;
    trunkMesh.instanceMatrix.needsUpdate = true; canopyMesh.instanceMatrix.needsUpdate = true; if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
    scene.add(trunkMesh, canopyMesh);
  }

  // palms along the beach
  const palmSpots = [];
  guard = 0;
  while (palmSpots.length < 24 && guard++ < 4000) {
    const a = rng() * Math.PI * 2, R = islandRadiusAt(a);
    const rad = R - 3.2 - rng() * 4.2;
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    const h = terrainHeight(x, z);
    if (h < 0.18 || h > 1.08 || inClearing(x, z, 2.4) || nearDock(x, z, 5.5) || tooClose(x, z, 1.2)) continue;
    palmSpots.push({ x, z, s: 0.85 + rng() * 0.4, lean: (rng() - 0.5) * 0.36, rot: rng() * 6.28, tone: rng() });
    pushBlocker(x, z, 0.8);
  }
  {
    const n = palmSpots.length;
    const trunkGeo = cyl(0.16, 0.31, 3.9, 6); trunkGeo.translate(0, 1.95, 0);
    const trunkMesh = new THREE.InstancedMesh(trunkGeo, M(0xffffff), n);
    const frondMesh = new THREE.InstancedMesh(frondGeometry(3.25, 0.44), M(0xffffff, { side: THREE.DoubleSide, roughness: 0.9 }), n * 7);
    const tCol = new THREE.Color(), fCol = new THREE.Color();
    palmSpots.forEach((p, i) => {
      const y = terrainHeight(p.x, p.z) - 0.12;
      dummy.position.set(p.x, y, p.z); dummy.rotation.set(0, p.rot, p.lean); dummy.scale.setScalar(p.s); dummy.updateMatrix();
      trunkMesh.setMatrixAt(i, dummy.matrix); trunkMesh.setColorAt(i, tCol.set(p.tone < 0.5 ? 0x80603f : 0x6f5136));
      const m = new THREE.Matrix4().copy(dummy.matrix);
      const crown = new THREE.Vector3(0, 3.84, 0).applyMatrix4(m);
      for (let k = 0; k < 7; k++) {
        const a = k * Math.PI * 2 / 7 + p.rot * 0.7;
        dummy.position.copy(crown); dummy.rotation.set(-0.24 + (k % 2) * 0.2, a, (k % 2 ? 0.07 : -0.07));
        dummy.scale.setScalar(p.s * (0.9 + (k % 3) * 0.07)); dummy.updateMatrix();
        frondMesh.setMatrixAt(i * 7 + k, dummy.matrix);
        fCol.set(k % 3 === 0 ? 0x4c9a57 : k % 3 === 1 ? 0x5caa5c : 0x3f894e); frondMesh.setColorAt(i * 7 + k, fCol);
      }
    });
    trunkMesh.castShadow = true; trunkMesh.receiveShadow = true; frondMesh.castShadow = true; frondMesh.receiveShadow = true;
    trunkMesh.instanceMatrix.needsUpdate = true; frondMesh.instanceMatrix.needsUpdate = true;
    if (trunkMesh.instanceColor) trunkMesh.instanceColor.needsUpdate = true; if (frondMesh.instanceColor) frondMesh.instanceColor.needsUpdate = true;
    scene.add(trunkMesh, frondMesh);
  }

  // rocks
  {
    const spots = []; guard = 0;
    while (spots.length < 52 && guard++ < 2500) {
      const a = rng() * Math.PI * 2, rad = 8 + Math.sqrt(rng()) * 34;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (!naturalOk(x, z, 0.4) || nearDock(x, z, 3.0)) continue;
      if (Math.hypot(x - HEARTH_POS.x, z - HEARTH_POS.z) < 7.5) continue;
      if (tooClose(x, z, 0.7)) continue;
      const s = 0.3 + Math.pow(rng(), 1.8) * 1.1;
      spots.push({ x, z, s, rot: rng() * 6.28, tone: rng(), ry: rng() * 0.5 + 0.4 });
      if (s > 0.72) pushBlocker(x, z, s * 0.75);
    }
    const mesh = new THREE.InstancedMesh(dodeca(1), M(0xffffff), spots.length);
    const c = new THREE.Color();
    spots.forEach((r, i) => {
      dummy.position.set(r.x, terrainHeight(r.x, r.z) + r.s * 0.22, r.z); dummy.rotation.set(r.tone * 0.5, r.rot, r.tone * 0.3);
      dummy.scale.set(r.s * 1.1, r.s * r.ry, r.s * 0.95); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, c.set(r.tone < 0.35 ? 0x8a8a83 : r.tone < 0.7 ? 0x9b968b : 0x74787b));
    });
    mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
  }

  // bushes
  {
    const spots = []; guard = 0;
    while (spots.length < 46 && guard++ < 1800) {
      const a = rng() * Math.PI * 2, rad = 11 + Math.sqrt(rng()) * 29;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (!naturalOk(x, z, 0.2) || nearDock(x, z, 2.5)) continue;
      if (Math.hypot(x - HEARTH_POS.x, z - HEARTH_POS.z) < 6.8) continue;
      if (tooClose(x, z, 0.45)) continue;
      spots.push({ x, z, s: 0.55 + rng() * 0.6, tone: rng(), rot: rng() * 6.28 });
    }
    const mesh = new THREE.InstancedMesh(ico(0.72, 0), M(0xffffff, { roughness: 0.95 }), spots.length * 2);
    const c = new THREE.Color();
    spots.forEach((b, i) => {
      for (let k = 0; k < 2; k++) {
        dummy.position.set(b.x + (k ? 0.45 * b.s : 0), terrainHeight(b.x, b.z) + b.s * 0.42, b.z + (k ? 0.2 * b.s : 0));
        dummy.rotation.set(0, b.rot + k, 0); dummy.scale.set(b.s * (k ? 0.68 : 1), b.s * 0.72, b.s * (k ? 0.68 : 1)); dummy.updateMatrix();
        mesh.setMatrixAt(i * 2 + k, dummy.matrix); mesh.setColorAt(i * 2 + k, c.set(b.tone < 0.5 ? 0x4f8a3d : 0x5f9f49));
      }
    });
    mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
  }

  // grass tufts + flowers
  {
    const spots = []; guard = 0;
    while (spots.length < 540 && guard++ < 6000) {
      const a = rng() * Math.PI * 2, rad = Math.sqrt(rng()) * 41;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (shoreDistance(x, z) < 2.0) continue;
      const h = terrainHeight(x, z); if (h < 0.95) continue;
      if (nearDock(x, z, 1.8)) continue;
      // fewer tufts inside the packed-earth camp cores
      const core = CLEARINGS.some(c => Math.hypot(x - c.x, z - c.z) < c.r * 0.5);
      if (core && rng() > 0.15) continue;
      spots.push({ x, z, y: h, s: 0.75 + rng() * 0.9, rot: rng() * 6.28, tone: rng() });
    }
    const mesh = new THREE.InstancedMesh(tuftGeometry(), M(0xffffff, { side: THREE.DoubleSide, roughness: 1 }), spots.length);
    const c = new THREE.Color();
    spots.forEach((g, i) => {
      dummy.position.set(g.x, g.y - 0.03, g.z); dummy.rotation.set(0, g.rot, 0); dummy.scale.setScalar(g.s); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix); mesh.setColorAt(i, c.set(g.tone < 0.25 ? 0xb8b65a : g.tone < 0.6 ? 0x7ca94f : 0x5e933f));
    });
    mesh.receiveShadow = true; scene.add(mesh);
    const fSpots = []; guard = 0;
    while (fSpots.length < 85 && guard++ < 2000) {
      const a = rng() * Math.PI * 2, rad = Math.sqrt(rng()) * 37;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (shoreDistance(x, z) < 3.0) continue;
      if (terrainHeight(x, z) < 1.3) continue;
      if (inClearing(x, z, -2)) continue;
      fSpots.push({ x, z, y: terrainHeight(x, z), s: 0.7 + rng() * 0.7, tone: rng() });
    }
    const fMesh = new THREE.InstancedMesh(dodeca(0.11), M(0xffffff, { emissive: 0x442b0e, emissiveIntensity: 0.15 }), fSpots.length);
    fSpots.forEach((f, i) => {
      dummy.position.set(f.x, f.y + 0.44, f.z); dummy.rotation.set(f.tone, f.tone * 5, 0); dummy.scale.setScalar(f.s); dummy.updateMatrix();
      fMesh.setMatrixAt(i, dummy.matrix); fMesh.setColorAt(i, c.set(f.tone < 0.35 ? 0xffe6a6 : f.tone < 0.7 ? 0xffb5a0 : 0xf7f2ff));
    });
    scene.add(fMesh);
  }

  // ------------------------------------------------------------- landmarks --
  const ancient = createAncientRing();
  ancient.position.set(ANCIENT_POS.x, terrainHeight(ANCIENT_POS.x, ANCIENT_POS.z) - 0.12, ANCIENT_POS.z);
  scene.add(ancient);
  blockers.push({ x: ANCIENT_POS.x, z: ANCIENT_POS.z, r: 6.2 });

  // dock + canoes. Local +Z points out to sea.
  const R0 = islandRadiusAt(DOCK_ANGLE), sr = R0 - 7.9;
  const dockX = Math.cos(DOCK_ANGLE) * sr, dockZ = Math.sin(DOCK_ANGLE) * sr;
  const dock = createDock();
  dock.position.set(dockX, 1.32, dockZ);
  dock.rotation.y = Math.PI / 2 - DOCK_ANGLE;
  scene.add(dock);
  blockers.push({ x: dockX, z: dockZ, r: 2.6 });
  const outX = Math.cos(DOCK_ANGLE), outZ = Math.sin(DOCK_ANGLE);
  const sideX = -outZ, sideZ = outX;
  const canoe1 = createCanoe(0x9c6b41); canoe1.position.set(dockX + outX * 7.8 + sideX * 2.2, 0.02, dockZ + outZ * 7.8 + sideZ * 2.2); canoe1.rotation.y = 0.5; scene.add(canoe1);
  const canoe2 = createCanoe(0x7b5539); canoe2.position.set(dockX + outX * 9.0 - sideX * 2.3, 0.02, dockZ + outZ * 9.0 - sideZ * 2.3); canoe2.rotation.y = -0.35; scene.add(canoe2);

  // birds wheeling over the island
  const birds = [];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const mat = basic(0x2c2a2f, { side: THREE.DoubleSide });
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.7, 0.05, 0.25, 0, 0, 0.35], 3));
    const wl = new THREE.Mesh(wingGeo, mat); const wr = new THREE.Mesh(wingGeo, mat);
    wr.scale.x = -1; g.add(wl, wr);
    g.userData = { wl, wr, radius: 28 + Math.random() * 30, height: 25 + Math.random() * 18, speed: 0.1 + Math.random() * 0.08, phase: Math.random() * 6.28, cx: (Math.random() - 0.5) * 18, cz: (Math.random() - 0.5) * 18, s: 1 + Math.random() * 0.7 };
    g.scale.setScalar(g.userData.s); scene.add(g); birds.push(g);
  }

  const waterAnims = { ancient, dock, canoes: [canoe1, canoe2] };

  function resize(w, h) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  function update(time) {
    waterUniforms.time.value = time;
    clouds.rotation.y = time * 0.0035;
    const cr2 = waterAnims.ancient.userData.anim.crystal;
    cr2.position.y = 2.35 + Math.sin(time * 1.5) * 0.16; cr2.rotation.y = time * 0.55;
    waterAnims.ancient.userData.anim.glow.material.opacity = 0.44 + Math.sin(time * 2.2) * 0.07;
    [canoe1, canoe2].forEach((c, i) => {
      c.position.y = 0.02 + Math.sin(time * 1.1 + i * 2) * 0.06;
      c.rotation.z = Math.sin(time * 0.9 + i) * 0.035; c.rotation.x = Math.sin(time * 1.3 + i * 1.4) * 0.025;
    });
    birds.forEach(b => {
      const u = b.userData, a = u.phase + time * u.speed;
      b.position.set(u.cx + Math.cos(a) * u.radius, u.height + Math.sin(time * 0.5 + u.phase) * 2.2, u.cz + Math.sin(a) * u.radius);
      b.rotation.y = -a; // tangent heading
      const flap = Math.sin(time * 6.5 + u.phase) * 0.55;
      u.wl.rotation.z = flap; u.wr.rotation.z = -flap;
    });
  }

  return {
    renderer, scene, camera, terrain, water, sky, sunLight, hemi, sunDisc, sunHalo,
    blockers, update, resize, worldAnims: waterAnims,
  };
}
