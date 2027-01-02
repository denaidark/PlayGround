import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

/* Geometry primitives & merge helpers used to sculpt every demon out of a
   handful of draw calls while keeping animated limbs on separate pivots. */

export const ico = (r, d = 0) => new THREE.IcosahedronGeometry(r, d)
export const dode = (r) => new THREE.DodecahedronGeometry(r, 0)
export const octa = (r) => new THREE.OctahedronGeometry(r, 0)
export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
export const cyl = (rt, rb, h, seg = 7) => new THREE.CylinderGeometry(rt, rb, h, seg)
export const cone = (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg)
export const sph = (r, ws = 8, hs = 6) => new THREE.SphereGeometry(r, ws, hs)
export const torus = (r, t, rs = 6, ts = 12) => new THREE.TorusGeometry(r, t, rs, ts)

const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

function place (geo, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone()
  _e.set(rot[0], rot[1], rot[2])
  _q.setFromEuler(_e)
  _m.compose(_p.set(pos[0], pos[1], pos[2]), _q, _s.set(scl[0], scl[1], scl[2]))
  g.applyMatrix4(_m)
  return g
}

/* parts: [ BufferGeometry, Material, [x,y,z]?, [rx,ry,rz]?, [sx,sy,sz]? ] */
export function mergeGroup (parts) {
  const buckets = new Map()
  const originals = []
  for (const [geo, mat, pos, rot, scl] of parts) {
    originals.push(geo)
    const g = place(geo, pos, rot, scl)
    // keep only the attributes every primitive shares
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name)
    }
    if (!buckets.has(mat)) buckets.set(mat, [])
    buckets.get(mat).push(g)
  }
  const group = new THREE.Group()
  for (const [mat, geos] of buckets) {
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false)
    if (geos.length > 1) geos.forEach((g) => g.dispose())
    group.add(new THREE.Mesh(merged, mat))
  }
  originals.forEach((g) => g.dispose())
  return group
}

export function lmat (color, emissive = 0x000000, intensity = 1, extra = {}) {
  return new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: intensity, ...extra })
}

export function bmat (color) {
  return new THREE.MeshBasicMaterial({ color })
}

export function createMatSet (defs) {
  const mats = {}
  const flash = []
  for (const [key, def] of Object.entries(defs)) {
    const m = def.basic ? bmat(def.color) : lmat(def.color, def.emissive ?? 0, def.intensity ?? 1, def.extra || {})
    mats[key] = m
    if (!def.basic) flash.push({ mat: m, emissive: m.emissive.getHex(), intensity: m.emissiveIntensity })
  }
  return { mats, flash }
}

export function addGlowSprite (parent, tex, color, pos, scale, opacity = 0.55) {
  const m = new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  const s = new THREE.Sprite(m)
  s.position.set(pos[0], pos[1], pos[2])
  s.scale.set(scale, scale, 1)
  parent.add(s)
  return s
}

export function disposeObject (obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
    if (o.material) {
      if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose())
      else o.material.dispose()
    }
  })
}
