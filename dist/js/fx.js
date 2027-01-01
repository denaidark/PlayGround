import * as THREE from 'three';

// ---------------------------------------------------------------------------
// FX: pooled GPU point particles, arcing projectiles, ground pings, camera shake
// ---------------------------------------------------------------------------
const particleVertex = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uPixelScale;
  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelScale / max(0.1, -mv.z), 1.0, 220.0);
  }
`;
const particleFragment = `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float a = smoothstep(0.5, 0.08, d) * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

class ParticlePool {
  constructor(scene, max, additive = false) {
    this.max = max;
    this.items = [];
    this.geo = new THREE.BufferGeometry();
    this.positions = new Float32Array(max * 3);
    this.colors = new Float32Array(max * 3);
    this.sizes = new Float32Array(max);
    this.alphas = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    this.geo.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: { uPixelScale: { value: 700 } },
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
    scene.add(this.points);
  }
  add(p) {
    if (this.items.length >= this.max) this.items.shift();
    this.items.push(p);
  }
  update(dt) {
    const items = this.items;
    let n = 0;
    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      p.age += dt;
      if (p.age >= p.life) continue;
      p.vel.y -= (p.gravity || 0) * dt;
      const drag = Math.pow(p.drag ?? 1, dt * 60);
      p.vel.x *= drag; p.vel.z *= drag; p.vel.y *= drag;
      p.x += p.vel.x * dt; p.y += p.vel.y * dt; p.z += p.vel.z * dt;
      if (p.floor !== undefined && p.y < p.floor) { p.y = p.floor; p.vel.y *= -0.25; p.vel.x *= 0.6; p.vel.z *= 0.6; }
      const t = p.age / p.life;
      const size = p.size0 + (p.size1 - p.size0) * t;
      const alpha = p.alpha * (t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85);
      this.positions[n * 3] = p.x; this.positions[n * 3 + 1] = p.y; this.positions[n * 3 + 2] = p.z;
      this.colors[n * 3] = p.color.r; this.colors[n * 3 + 1] = p.color.g; this.colors[n * 3 + 2] = p.color.b;
      this.sizes[n] = Math.max(0.01, size);
      this.alphas[n] = Math.max(0, alpha);
      items[n] = p;
      n++;
    }
    items.length = n;
    this.geo.setDrawRange(0, n);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
  }
}

const _c = new THREE.Color();
function col(hex) { return new THREE.Color(hex); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.add = new ParticlePool(scene, 520, true);
    this.norm = new ParticlePool(scene, 460, false);
    this.projectiles = [];
    this.pings = [];
    this.shakeAmt = 0;
    this.shakeTime = 0;
    this.flashLights = [];
    this.arange = {
      gold: [0xffd56a, 0xffc043, 0xfff0b0],
      fire: [0xff8a24, 0xffc44d, 0xff5a1f, 0xffe08a],
      steel: [0xfff2cc, 0xffd27a, 0xffffff, 0xffb347],
      dust: [0xb8a488, 0x9c8d77, 0xcbbda4, 0x8b7c69],
      darkDust: [0x5b544c, 0x73695d, 0x443f3a, 0x8a7f70],
      bloodAlly: [0x6ea8ff, 0xa9cbff, 0xffffff, 0x3f7edb],
      bloodHorde: [0xff6a4a, 0xffb06a, 0xffe0a0, 0xc23324],
      wood: [0xb98952, 0x8b6238, 0xd6ad74, 0x704b2a],
      leaf: [0x5c8b3c, 0x77a146, 0x3e6b2f],
      smoke: [0x5d5a57, 0x77736e, 0x494744, 0x8f8a83],
      fireSmoke: [0x4b4643, 0x6a625b, 0xff7b2a],
      shadow: [0x3a2f4b, 0x55436b, 0x2a2238],
    };
  }

  setPixelScale(v) {
    this.add.mat.uniforms.uPixelScale.value = v;
    this.norm.mat.uniforms.uPixelScale.value = v;
  }

  // -------------------------------------------------------------- particles
  burst(x, y, z, opts = {}) {
    const {
      count = 8, colors = this.arange.gold, colorHex = null,
      speed = 3, speedMin = 0.3, up = 1.5, spread = 0.25,
      life = 0.5, lifeVar = 0.3, size = 0.3, sizeEnd = null,
      gravity = 4, drag = 0.97, alpha = 1, kind = 'add', radius = 0.15, floor = undefined,
    } = opts;
    const pool = kind === 'add' ? this.add : this.norm;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speedMin + Math.random() * (speed - speedMin);
      const el = Math.random();
      const hex = colorHex !== null ? colorHex : pick(colors);
      pool.add({
        x: x + (Math.random() - 0.5) * radius * 2,
        y: y + (Math.random() - 0.5) * radius * 2,
        z: z + (Math.random() - 0.5) * radius * 2,
        vx: Math.cos(a) * sp * (0.4 + el * 0.6),
        vy: up * (0.35 + Math.random() * 0.9) + sp * el * 0.35,
        vz: Math.sin(a) * sp * (0.4 + el * 0.6),
        color: col(hex),
        age: 0, life: life + Math.random() * lifeVar,
        size0: size * (0.7 + Math.random() * 0.6),
        size1: sizeEnd !== null ? sizeEnd * (0.7 + Math.random() * 0.5) : size * 0.15,
        alpha, gravity, drag, floor,
      });
    }
  }

  dust(x, y, z, count = 5, size = 0.55, dark = false) {
    this.burst(x, y + 0.15, z, {
      count, colors: dark ? this.arange.darkDust : this.arange.dust, kind: 'norm',
      speed: 1.1, speedMin: 0.2, up: 0.7, life: 0.75, lifeVar: 0.5,
      size, sizeEnd: size * 1.9, gravity: -0.15, drag: 0.93, alpha: 0.42, radius: 0.35,
    });
  }

  footDust(x, y, z) {
    this.burst(x, y + 0.1, z, {
      count: 2, colors: this.arange.dust, kind: 'norm', speed: 0.5, speedMin: 0.05,
      up: 0.35, life: 0.5, lifeVar: 0.3, size: 0.32, sizeEnd: 0.8, gravity: -0.1, drag: 0.92, alpha: 0.28, radius: 0.22,
    });
  }

  sparks(x, y, z, opts = {}) {
    this.burst(x, y, z, {
      count: opts.count || 9, colors: opts.colors || this.arange.steel,
      speed: opts.speed || 4.2, speedMin: 0.8, up: opts.up ?? 1.6,
      life: 0.32, lifeVar: 0.25, size: opts.size || 0.2, sizeEnd: 0.04,
      gravity: 9, drag: 0.96, alpha: 1, radius: 0.12,
    });
  }

  heal(x, y, z) {
    this.burst(x, y, z, {
      count: 10, colors: [0xffe28a, 0xfff4c4, 0xffc857], speed: 1.2, speedMin: 0.2, up: 2.2,
      life: 0.9, lifeVar: 0.4, size: 0.22, sizeEnd: 0.05, gravity: -1.5, drag: 0.97, alpha: 0.9, radius: 0.5, floor: y + 0.2,
    });
  }

  deathPuff(x, y, z, team = 'horde', big = false) {
    this.dust(x, y, z, big ? 16 : 8, big ? 1.2 : 0.75, team === 'horde');
    this.burst(x, y + 0.8, z, {
      count: big ? 18 : 10, colors: team === 'alliance' ? this.arange.bloodAlly : this.arange.bloodHorde,
      speed: 3.2, speedMin: 0.5, up: 2.2, life: 0.55, lifeVar: 0.35, size: 0.24, sizeEnd: 0.05,
      gravity: 6, drag: 0.96, alpha: 0.95, radius: 0.35,
    });
  }

  explosion(x, y, z, scale = 1) {
    this.burst(x, y, z, {
      count: Math.round(22 * scale), colors: this.arange.fire, speed: 5 * scale, speedMin: 0.8, up: 3.5 * scale,
      life: 0.6, lifeVar: 0.4, size: 0.55 * scale, sizeEnd: 0.08, gravity: 3, drag: 0.95, alpha: 1, radius: 0.5 * scale,
    });
    this.burst(x, y, z, {
      count: Math.round(12 * scale), colors: this.arange.darkDust, kind: 'norm', speed: 2.2 * scale, speedMin: 0.3,
      up: 2.0 * scale, life: 1.3, lifeVar: 0.8, size: 0.9 * scale, sizeEnd: 2.2 * scale, gravity: -0.3, drag: 0.93, alpha: 0.5, radius: 0.6 * scale,
    });
  }

  // ------------------------------------------------------------- projectiles
  _projectileMesh(style) {
    const g = new THREE.Group();
    if (style === 'arrow' || style === 'firearrow') {
      const shaftMat = new THREE.MeshStandardMaterial({ color: 0x5a3d24, roughness: 0.8 });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 5), shaftMat);
      g.add(shaft);
      const tipMat = style === 'firearrow'
        ? new THREE.MeshBasicMaterial({ color: 0xffa030, fog: false })
        : new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.3, metalness: 0.7 });
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 5), tipMat);
      tip.position.y = 0.56; g.add(tip);
      const flMat = new THREE.MeshStandardMaterial({ color: style === 'firearrow' ? 0xff5b1f : 0xf2efe6, roughness: 0.9, side: THREE.DoubleSide });
      for (let i = 0; i < 2; i++) {
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.25), flMat);
        fl.position.y = -0.4; fl.rotation.y = i * Math.PI / 2; g.add(fl);
      }
      g.scale.setScalar(style === 'firearrow' ? 1.25 : 1.0);
    } else if (style === 'axe') {
      const wood = new THREE.MeshStandardMaterial({ color: 0x5f4126, roughness: 0.9 });
      const iron = new THREE.MeshStandardMaterial({ color: 0x9aa1a8, roughness: 0.4, metalness: 0.6, flatShading: true });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.95, 5), wood); g.add(shaft);
      const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 3), iron);
      blade.rotation.z = Math.PI / 2; blade.position.set(0.2, 0.3, 0); blade.scale.set(1, 1, 1.2); g.add(blade);
      g.scale.setScalar(1.15);
    } else {
      const bl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 0), new THREE.MeshBasicMaterial({ color: 0xffb347, fog: false }));
      g.add(bl);
    }
    return g;
  }

  projectile(opts) {
    // opts: {from:Vector3, target:entity, style, speed?, arc?, onHit, aimHeight?, size?, team?}
    const mesh = this._projectileMesh(opts.style || 'arrow');
    if (opts.size) mesh.scale.multiplyScalar(opts.size);
    mesh.position.copy(opts.from);
    this.scene.add(mesh);
    const target = opts.target;
    const dist0 = Math.hypot(target.x - opts.from.x, target.z - opts.from.z);
    const speed = opts.speed || (opts.style === 'axe' ? 20 : 26);
    const dur = Math.max(0.16, dist0 / speed);
    const p = {
      mesh, style: opts.style || 'arrow', from: opts.from.clone(),
      target, onHit: opts.onHit, aimHeight: opts.aimHeight ?? 1.1,
      t: 0, dur, arc: opts.arc ?? Math.max(0.35, Math.min(4.5, dist0 * 0.15)),
      spin: opts.style === 'axe' ? 15 : opts.style === 'firebrand' ? 4 : 0,
      lastPos: opts.from.clone(),
      trail: 0, done: false,
    };
    this.projectiles.push(p);
    return p;
  }

  targetPoint(target, aimHeight) {
    return new THREE.Vector3(target.x, target.y + aimHeight, target.z);
  }

  updateProjectiles(dt, time) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.t += dt;
      const t = Math.min(1, p.t / p.dur);
      const cur = this.targetPoint(p.target, p.aimHeight);
      const x = p.from.x + (cur.x - p.from.x) * t;
      const z = p.from.z + (cur.z - p.from.z) * t;
      const y = p.from.y + (cur.y - p.from.y) * t + Math.sin(Math.PI * t) * p.arc;
      p.lastPos.copy(p.mesh.position);
      p.mesh.position.set(x, y, z);
      const vx = x - p.lastPos.x, vy = y - p.lastPos.y, vz = z - p.lastPos.z;
      const len = Math.hypot(vx, vy, vz);
      if (len > 1e-5) {
        const dir = new THREE.Vector3(vx / len, vy / len, vz / len);
        if (p.spin) {
          // tumbling weapons keep their motion direction on the shaft and spin around it
          const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
          p.mesh.quaternion.copy(q);
          p.mesh.rotateY(p.t * p.spin);
        } else {
          p.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        }
      }
      // trails
      if (p.style === 'firearrow' || p.style === 'firebrand') {
        p.trail += dt;
        if (p.trail > 0.018) {
          p.trail = 0;
          this.burst(x, y, z, {
            count: 1, colors: this.arange.fire, speed: 0.5, speedMin: 0, up: 0.2,
            life: 0.28, lifeVar: 0.15, size: 0.42, sizeEnd: 0.05, gravity: -1, drag: 0.94, alpha: 0.85, radius: 0.02,
          });
        }
      }
      if (t >= 1) {
        this.scene.remove(p.mesh);
        p.mesh.traverse(o => { if (o.isMesh && o.geometry && o.userData.ownGeo) o.geometry.dispose(); });
        this.projectiles.splice(i, 1);
        if (p.onHit) p.onHit(p);
      }
    }
  }

  // ------------------------------------------------------------------ pings
  ping(x, z, color = 0x7dff9a, y = 0.25, startR = 0.5, endR = 2.2, duration = 0.7) {
    const geo = new THREE.RingGeometry(0.78, 1.0, 40);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(startR);
    mesh.renderOrder = 4;
    this.scene.add(mesh);
    this.pings.push({ mesh, age: 0, duration, startR, endR });
  }

  flashAt(x, y, z, color = 0xffc766, intensity = 20, distance = 14, duration = 0.25) {
    const l = new THREE.PointLight(color, intensity, distance, 2);
    l.position.set(x, y, z);
    this.scene.add(l);
    this.flashLights.push({ light: l, age: 0, duration, intensity });
  }

  shake(amount) {
    this.shakeAmt = Math.min(1.2, Math.max(this.shakeAmt, amount));
  }

  update(dt, time) {
    this.add.update(dt);
    this.norm.update(dt);
    this.updateProjectiles(dt, time);
    for (let i = this.pings.length - 1; i >= 0; i--) {
      const p = this.pings[i];
      p.age += dt;
      const t = p.age / p.duration;
      if (t >= 1) {
        this.scene.remove(p.mesh); p.mesh.geometry.dispose(); p.mesh.material.dispose();
        this.pings.splice(i, 1); continue;
      }
      const ease = 1 - Math.pow(1 - t, 2.2);
      p.mesh.scale.setScalar(p.startR + (p.endR - p.startR) * ease);
      p.mesh.material.opacity = 0.9 * (1 - t) * (1 - t);
    }
    for (let i = this.flashLights.length - 1; i >= 0; i--) {
      const f = this.flashLights[i];
      f.age += dt;
      const t = f.age / f.duration;
      if (t >= 1) { this.scene.remove(f.light); this.flashLights.splice(i, 1); continue; }
      f.light.intensity = f.intensity * (1 - t) * (1 - t);
    }
    // camera shake decay
    this.shakeAmt = Math.max(0, this.shakeAmt - dt * 1.8);
    this.shakeTime = time;
  }

  getShakeOffset() {
    if (this.shakeAmt <= 0.001) return null;
    const k = this.shakeAmt * this.shakeAmt * 0.55;
    const t = this.shakeTime * 42;
    return new THREE.Vector3(Math.sin(t * 1.3) * k, Math.cos(t * 1.7) * k * 0.6, Math.sin(t * 2.1 + 1) * k);
  }
}
