import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

/** Paint a geometry with a flat vertex colour (linear working space). */
export function paint(geo, color) {
  const c = new THREE.Color(color)
  const count = geo.attributes.position.count
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r
    arr[i * 3 + 1] = c.g
    arr[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3))
  return geo
}

/** Clone, transform, colour and collect a geometry for a later merge. */
export function addPart(parts, geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const g = geo.clone()
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2]))
  m.compose(new THREE.Vector3(pos[0], pos[1], pos[2]), q, new THREE.Vector3(scale[0], scale[1], scale[2]))
  g.applyMatrix4(m)
  paint(g, color)
  parts.push(g)
  return g
}

export function finishParts(parts) {
  const merged = mergeGeometries(parts, false)
  for (const p of parts) p.dispose()
  return merged
}

export const G = {
  box: (w, h, d) => new THREE.BoxGeometry(w, h, d),
  cyl: (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open),
  cone: (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg),
  sphere: (r = 1, ws = 8, hs = 6) => new THREE.SphereGeometry(r, ws, hs),
  ico: (r = 1, d = 0) => new THREE.IcosahedronGeometry(r, d),
  torus: (r, tube, rs = 6, ts = 16, arc = Math.PI * 2) => new THREE.TorusGeometry(r, tube, rs, ts, arc),
  octa: (r = 1) => new THREE.OctahedronGeometry(r, 0),
  ring: (r1, r2, seg = 32) => new THREE.RingGeometry(r1, r2, seg),
}

// ── Shared canvas helpers ────────────────────────────────────────────────────
export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  draw(ctx, w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

let _shadowTex = null
export function shadowTexture() {
  if (_shadowTex) return _shadowTex
  _shadowTex = canvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(0,0,0,0.72)')
    g.addColorStop(0.45, 'rgba(0,0,0,0.42)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
  return _shadowTex
}

let _shadowMat = null
export function shadowMaterial() {
  if (_shadowMat) return _shadowMat
  _shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.55,
    color: 0x05030a, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2,
  })
  return _shadowMat
}

const _shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
export function makeShadow(sx, sz) {
  const m = new THREE.Mesh(_shadowGeo, shadowMaterial())
  m.scale.set(sx, 1, sz)
  m.renderOrder = 2
  return m
}

export function glowTexture(hex = 0xffb347, core = 1, mid = 0.45) {
  const c = new THREE.Color(hex)
  const r = Math.round(c.r * 255), g = Math.round(c.g * 255), b = Math.round(c.b * 255)
  return canvasTexture(128, 128, (ctx, w, h) => {
    const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    grad.addColorStop(0, `rgba(255,255,255,${core})`)
    grad.addColorStop(0.18, `rgba(${r},${g},${b},${mid + 0.3})`)
    grad.addColorStop(0.5, `rgba(${r},${g},${b},${mid * 0.55})`)
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
  })
}
