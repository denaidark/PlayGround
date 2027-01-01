import * as THREE from 'three';
import { animateCloth } from './world.js';
import { buildPeasant, buildFootman, buildArcher, buildCavalry } from './models/units-human.js';
import { buildGrunt, buildAxethrower } from './models/units-orc.js';
import { buildTownHall, buildBarracks, buildFarm, buildTower } from './models/buildings-alliance.js';
import { buildGoldMine, buildStronghold, buildWatchtower } from './models/buildings-horde.js';

const FACTORIES = {
  peasant: () => buildPeasant(),
  footman: () => buildFootman(),
  archer: () => buildArcher(),
  knight: () => buildCavalry(false),
  hero: () => buildCavalry(true),
  grunt: () => buildGrunt(false),
  axethrower: () => buildAxethrower(),
  chieftain: () => buildGrunt(true),
  townhall: () => buildTownHall(),
  barracks: () => buildBarracks(),
  farm: () => buildFarm(),
  tower: () => buildTower(),
  goldmine: () => buildGoldMine(),
  stronghold: () => buildStronghold(),
  watchtower: () => buildWatchtower(),
};

export function createModel(type) {
  const f = FACTORIES[type];
  if (!f) throw new Error('No model for ' + type);
  const m = f();
  if (!m.flags) m.flags = [];
  if (!m.braziers) m.braziers = [];
  if (!m.emitters) m.emitters = { smoke: [], fire: [] };
  return m;
}

export function animateFlags(flags, time) {
  if (!flags) return;
  for (const f of flags) animateCloth(f, time, 0.17, 4.2);
}

export function animateBraziers(braziers, time, seed = 0) {
  if (!braziers) return;
  for (let i = 0; i < braziers.length; i++) {
    const f = braziers[i];
    const t = time * 8 + i * 1.7 + seed;
    const s = 0.86 + Math.sin(t) * 0.11 + Math.sin(t * 1.7 + 1) * 0.06;
    f.scale.set(1 + Math.sin(t * 0.8) * 0.07, s, 1 + Math.cos(t * 0.9) * 0.07);
    f.rotation.y = time * 0.9 + i;
  }
}

// ===========================================================================
// Portrait renderer: a tiny offscreen WebGL view that once renders each unit
// and building model against a painted backdrop, producing 3D HUD portraits.
// ===========================================================================
export class PortraitRenderer {
  constructor() {
    this.cache = {};
    this.ok = false;
    try {
      const r = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
      r.setPixelRatio(1);
      r.setSize(160, 192, false);
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.18;
      r.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer = r;
      this.scene = new THREE.Scene();
      // painted gradient backdrop
      const c = document.createElement('canvas'); c.width = 160; c.height = 192;
      const g = c.getContext('2d');
      const grad = g.createLinearGradient(0, 0, 160, 192);
      grad.addColorStop(0, '#3b5877');
      grad.addColorStop(0.45, '#22344b');
      grad.addColorStop(1, '#0c131d');
      g.fillStyle = grad; g.fillRect(0, 0, 160, 192);
      const rad = g.createRadialGradient(80, 78, 5, 80, 78, 105);
      rad.addColorStop(0, 'rgba(255,214,150,0.35)');
      rad.addColorStop(0.5, 'rgba(255,190,120,0.10)');
      rad.addColorStop(1, 'rgba(0,0,0,0.42)');
      g.fillStyle = rad; g.fillRect(0, 0, 160, 192);
      const bg = new THREE.CanvasTexture(c);
      bg.colorSpace = THREE.SRGBColorSpace;
      this.scene.background = bg;

      this.scene.add(new THREE.HemisphereLight(0xdbe9ff, 0x3a3c34, 1.5));
      const key = new THREE.DirectionalLight(0xfff0d2, 3.2); key.position.set(4, 5, 6); this.scene.add(key);
      const rim = new THREE.DirectionalLight(0x7fb4ff, 2.8); rim.position.set(-5, 3.5, -4); this.scene.add(rim);
      const fill = new THREE.DirectionalLight(0xffd8a8, 1.0); fill.position.set(-2, 1, 6); this.scene.add(fill);

      this.camera = new THREE.PerspectiveCamera(26, 160 / 192, 0.1, 200);
      this.ok = true;
    } catch (e) {
      this.ok = false;
    }
  }

  render(type) {
    if (this.cache[type]) return this.cache[type];
    if (!this.ok) return null;
    let model;
    try {
      model = createModel(type);
      const root = new THREE.Group();
      root.add(model.group);
      if (model.scaffold) model.scaffold.visible = false;
      const isBuilding = ['townhall', 'barracks', 'farm', 'tower', 'goldmine', 'stronghold', 'watchtower'].includes(type);
      root.rotation.y = isBuilding ? -0.5 : -0.42;
      this.scene.add(root);
      root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const vHalf = THREE.MathUtils.degToRad(this.camera.fov / 2);
      const hHalf = Math.atan(Math.tan(vHalf) * this.camera.aspect);
      // Account for rotation when framing: use the larger footprint dimension.
      const halfW = Math.max(size.x, size.z) * 0.55;
      const halfH = size.y * 0.5;
      const distV = halfH / Math.tan(vHalf);
      const distH = halfW / Math.tan(hHalf);
      const dist = Math.max(distV, distH) * 1.16 + Math.max(size.x, size.z) * 0.22;
      const dir = isBuilding ? new THREE.Vector3(0.58, 0.34, 1).normalize() : new THREE.Vector3(0.5, 0.18, 1).normalize();
      this.camera.position.copy(center).addScaledVector(dir, dist);
      // aim slightly below the vertical centre for units so the face sits in the upper half
      const look = center.clone();
      if (!isBuilding) look.y = Math.min(center.y, box.min.y + size.y * 0.56);
      this.camera.lookAt(look);
      this.camera.updateProjectionMatrix();
      this.renderer.render(this.scene, this.camera);
      const url = this.renderer.domElement.toDataURL('image/jpeg', 0.86);
      this.scene.remove(root);
      root.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
      this.cache[type] = url;
      return url;
    } catch (e) {
      console.warn('Portrait render failed', type, e);
      if (model) { try { this.scene.remove(model.group); } catch (_) {} }
      return null;
    }
  }

  get(type) {
    const url = this.render(type);
    return url || fallbackPortrait(type);
  }
}

const FALLBACK_COLORS = {
  peasant: '#9a7a45', footman: '#3a6ba8', archer: '#4b703b', knight: '#3766a4', hero: '#c79a36',
  grunt: '#5b7d40', axethrower: '#7c2c22', chieftain: '#3d5d2f', townhall: '#3565a2', barracks: '#3a6ba8',
  farm: '#b08c42', tower: '#4f77a8', goldmine: '#c79b33', stronghold: '#7c241f', watchtower: '#5a2b24',
};
export function fallbackPortrait(type) {
  const c = FALLBACK_COLORS[type] || '#3b5877';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="192"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b5877"/><stop offset="1" stop-color="#0c131d"/></linearGradient></defs><rect width="160" height="192" fill="url(#g)"/><circle cx="80" cy="86" r="48" fill="${c}" opacity=".85"/><path d="M30 170 Q80 112 130 170 Z" fill="${c}" opacity=".65"/></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
