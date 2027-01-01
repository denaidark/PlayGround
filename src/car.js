import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

let shared = null;
function getShared() {
  if (shared) return shared;
  shared = {
    tire: new THREE.MeshStandardMaterial({ color: 0x111218, roughness: 0.94, metalness: 0.0 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.25, metalness: 0.9 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x121a2b, roughness: 0.5, metalness: 0.35 }),
    carbon: new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.34, metalness: 0.55 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x10233c, roughness: 0.06, metalness: 0.75, clearcoat: 1, clearcoatRoughness: 0.05 }),
    cream: new THREE.MeshStandardMaterial({ color: 0xfff0d8, roughness: 0.45, metalness: 0.1 }),
    head: new THREE.MeshStandardMaterial({ color: 0xfff7e4, emissive: 0xffe6b0, emissiveIntensity: 3.2, roughness: 0.3 }),
    tail: new THREE.MeshStandardMaterial({ color: 0xff3344, emissive: 0xff1e35, emissiveIntensity: 3.6, roughness: 0.3 }),
    pipe: new THREE.MeshStandardMaterial({ color: 0x6d6a66, roughness: 0.35, metalness: 0.85 }),
  };
  return shared;
}

let wheelGeoCache = null;
function getWheelGeometries() {
  if (wheelGeoCache) return wheelGeoCache;
  const tire = new THREE.CylinderGeometry(0.385, 0.385, 0.34, 26, 1);
  tire.rotateZ(Math.PI / 2);
  const parts = [];
  const rim = new THREE.CylinderGeometry(0.245, 0.245, 0.355, 20, 1);
  rim.rotateZ(Math.PI / 2);
  parts.push(rim);
  for (const side of [-1, 1]) {
    for (let k = 0; k < 5; k++) {
      const spoke = new THREE.BoxGeometry(0.022, 0.43, 0.06);
      spoke.rotateX(k * Math.PI * 2 / 5);
      spoke.translate(side * 0.182, 0, 0);
      parts.push(spoke);
    }
    const ring = new THREE.TorusGeometry(0.245, 0.022, 6, 22);
    ring.rotateY(Math.PI / 2);
    ring.translate(side * 0.176, 0, 0);
    parts.push(ring);
  }
  const rimGeo = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  const hub = new THREE.CylinderGeometry(0.07, 0.07, 0.40, 12);
  hub.rotateZ(Math.PI / 2);
  wheelGeoCache = { tire, rim: rimGeo, hub };
  return wheelGeoCache;
}

function numberTexture(number) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 256, 256);
  x.beginPath(); x.arc(128, 128, 110, 0, Math.PI * 2); x.fillStyle = '#fff3df'; x.fill();
  x.lineWidth = 10; x.strokeStyle = '#0d162a'; x.stroke();
  x.fillStyle = '#0d162a'; x.font = 'italic 900 140px "Barlow Condensed", Impact, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(String(number), 128, 140);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeRBox(w, h, d, r = 0.08, seg = 3) {
  return new RoundedBoxGeometry(w, h, d, seg, r);
}

export function createCar({ primary = 0xff5a1e, accent = 0xfff0d8, number = 7, flame = false }) {
  const S = getShared();
  const W = getWheelGeometries();
  const root = new THREE.Group();
  const tilt = new THREE.Group();
  root.add(tilt);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: primary, roughness: 0.28, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1,
  });
  const accentMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.38, metalness: 0.25 });

  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, shadow = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    m.castShadow = shadow; m.receiveShadow = false;
    tilt.add(m);
    return m;
  };

  // --- body shell -----------------------------------------------------------
  add(makeRBox(1.84, 0.42, 4.02, 0.16, 4), primaryMat, 0, 0.62, 0.02);
  add(makeRBox(1.70, 0.30, 1.64, 0.13, 4), primaryMat, 0, 0.55, 1.27);
  add(makeRBox(1.92, 0.50, 1.74, 0.17, 4), primaryMat, 0, 0.72, -1.15);
  add(makeRBox(1.95, 0.14, 0.40, 0.06, 3), primaryMat, 0, 0.42, 2.03);

  // canopy
  add(makeRBox(1.40, 0.52, 1.88, 0.23, 5), S.glass, 0, 1.07, -0.28);
  add(makeRBox(1.20, 0.10, 1.14, 0.05, 3), primaryMat, 0, 1.33, -0.33);
  add(makeRBox(0.36, 0.12, 0.56, 0.05, 2), S.carbon, 0, 1.395, -0.16);

  // racing stripes
  for (const sx of [-1, 1]) {
    add(new THREE.BoxGeometry(0.13, 0.025, 1.28), S.cream, sx * 0.19, 0.845, 1.08, 0, 0, 0, false);
    add(new THREE.BoxGeometry(0.13, 0.025, 0.86), S.cream, sx * 0.19, 0.978, -1.58, 0, 0, 0, false);
    add(new THREE.BoxGeometry(0.115, 0.025, 1.0), S.cream, sx * 0.19, 1.387, -0.33, 0, 0, 0, false);
  }

  // aero and trim
  add(makeRBox(2.0, 0.085, 0.56, 0.04, 2), S.carbon, 0, 0.285, 2.04);
  for (const sx of [-1, 1]) {
    add(makeRBox(0.11, 0.16, 2.72, 0.04, 2), S.carbon, sx * 0.945, 0.35, -0.02);
    add(makeRBox(0.26, 0.045, 0.34, 0.02, 2), S.carbon, sx * 0.89, 0.46, 1.97);
    add(makeRBox(0.17, 0.085, 0.12, 0.035, 2), accentMat, sx * 0.99, 1.0, 0.54, 0, 0, 0, false);
    add(new THREE.BoxGeometry(0.09, 0.06, 0.16), S.carbon, sx * 0.9, 0.95, 0.565, 0, 0, 0, false);
  }
  add(makeRBox(1.05, 0.15, 0.08, 0.04, 2), S.carbon, 0, 0.43, 2.115, 0, 0, 0, false);

  // lights
  for (const sx of [-1, 1]) {
    add(makeRBox(0.46, 0.075, 0.07, 0.028, 2), S.head, sx * 0.58, 0.675, 2.075, 0, 0, 0, false);
    add(makeRBox(0.24, 0.04, 0.06, 0.02, 2), S.head, sx * 0.76, 0.53, 2.1, 0, 0, sx * 0.35, false);
    add(makeRBox(0.075, 0.2, 0.06, 0.025, 2), S.tail, sx * 0.78, 0.82, -2.035, 0, 0, 0, false);
  }
  add(makeRBox(1.5, 0.085, 0.07, 0.03, 2), S.tail, 0, 0.82, -2.035, 0, 0, 0, false);

  // rear diffuser + exhausts
  add(makeRBox(1.76, 0.22, 0.48, 0.06, 2), S.carbon, 0, 0.39, -1.97);
  for (const fx of [-0.62, -0.21, 0.21, 0.62]) {
    add(new THREE.BoxGeometry(0.045, 0.24, 0.44), S.dark, fx, 0.33, -2.03, 0, 0, 0, false);
  }
  const pipes = [];
  for (const sx of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.085, 0.095, 0.28, 12), S.pipe, sx * 0.43, 0.415, -2.08, Math.PI / 2, 0, 0);
    pipes.push(new THREE.Vector3(sx * 0.43, 0.415, -2.26));
  }

  // rear wing
  for (const sx of [-1, 1]) {
    add(new THREE.BoxGeometry(0.075, 0.42, 0.16), S.carbon, sx * 0.62, 1.11, -1.83, 0.12, 0, 0);
    add(new THREE.BoxGeometry(0.055, 0.3, 0.56), accentMat, sx * 0.97, 1.33, -1.98, 0, 0, 0, false);
  }
  add(makeRBox(1.94, 0.085, 0.5, 0.035, 2), S.carbon, 0, 1.34, -1.98, -0.06, 0, 0);

  // door roundels
  const numTex = numberTexture(number);
  const roundelMat = new THREE.MeshBasicMaterial({ map: numTex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), roundelMat);
    m.position.set(sx * 0.936, 0.66, 0.16);
    m.rotation.y = sx * Math.PI / 2;
    tilt.add(m);
  }

  // --- wheels ---------------------------------------------------------------
  const wheels = [];
  const wheelDefs = [
    [-0.955, 1.34, true], [0.955, 1.34, true],
    [-0.975, -1.36, false], [0.975, -1.36, false],
  ];
  for (const [x, z, isFront] of wheelDefs) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.385, z);
    const spin = new THREE.Group();
    pivot.add(spin);
    const tire = new THREE.Mesh(W.tire, S.tire); tire.castShadow = true; spin.add(tire);
    const rim = new THREE.Mesh(W.rim, S.rim); spin.add(rim);
    const hub = new THREE.Mesh(W.hub, accentMat); spin.add(hub);
    root.add(pivot);
    wheels.push({ pivot, spin, isFront, side: Math.sign(x) });
  }

  // --- nitro flames (player) -------------------------------------------------
  const flames = [];
  if (flame) {
    const outerMat = new THREE.MeshBasicMaterial({ color: 0x45dcff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const innerMat = new THREE.MeshBasicMaterial({ color: 0xfff2c4, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    for (const p of pipes) {
      const g = new THREE.Group();
      const outer = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.25, 10, 1, true), outerMat);
      outer.rotation.x = -Math.PI / 2; outer.position.z = -0.5;
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.72, 8, 1, true), innerMat);
      inner.rotation.x = -Math.PI / 2; inner.position.z = -0.33;
      g.add(outer, inner);
      g.position.copy(p);
      g.visible = false;
      root.add(g);
      flames.push(g);
    }
  }

  // exhaust glow sprite source (simple extra: tiny warm light when accelerating is handled visually by flames)

  return { root, tilt, wheels, flames, primaryMat, accentMat, setLivery(primary, accent) { primaryMat.color.set(primary); accentMat.color.set(accent); } };
}
