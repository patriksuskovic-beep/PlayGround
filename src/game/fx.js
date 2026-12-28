// Lightweight visual effects: roar rings, explosions, tracers, sparks.
import * as THREE from 'three'
import { glowTexture } from '../geo.js'

const RING_GEO = new THREE.RingGeometry(0.86, 1, 48).rotateX(-Math.PI / 2)
let _glowOrange = null
let _glowGreen = null
let _glowRed = null

function glow(hex) {
  if (hex === 0xffa040) return (_glowOrange ||= glowTexture(0xff9430, 0.95, 0.6))
  if (hex === 0x8dff5a) return (_glowGreen ||= glowTexture(0x8dff5a, 0.95, 0.55))
  return (_glowRed ||= glowTexture(0xff4a30, 0.95, 0.6))
}

export class FX {
  constructor(scene) {
    this.scene = scene
    this.items = []
    this._v = new THREE.Vector3()
  }

  ring(pos, color = 0xffd166, { maxR = 12, dur = 0.55, y = 0.3, opacity = 0.85, delay = 0 } = {}) {
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, toneMapped: false,
    })
    const mesh = new THREE.Mesh(RING_GEO, mat)
    mesh.position.set(pos.x, (pos.y ?? 0) + y, pos.z)
    mesh.scale.setScalar(0.5)
    mesh.visible = delay <= 0
    mesh.renderOrder = 5
    this.scene.add(mesh)
    this.items.push({ kind: 'ring', mesh, mat, t: -delay, dur, maxR, opacity })
  }

  burst(pos, color = 0xffa040, { scale = 1, dur = 0.65, y = 1.5 } = {}) {
    const mat = new THREE.SpriteMaterial({
      map: glow(0xffa040), color, transparent: true, opacity: 0.95, depthWrite: false,
      blending: THREE.AdditiveBlending, toneMapped: false,
    })
    const spr = new THREE.Sprite(mat)
    spr.position.set(pos.x, (pos.y ?? 0) + y, pos.z)
    spr.scale.setScalar(1.5 * scale)
    spr.renderOrder = 6
    this.scene.add(spr)
    this.items.push({ kind: 'sprite', mesh: spr, mat, t: 0, dur, maxScale: 13 * scale, opacity: 0.95 })
  }

  explosion(pos, scale = 1) {
    this.burst(pos, 0xffa040, { scale, dur: 0.7, y: 2 })
    this.burst(pos, 0xffe6b0, { scale: scale * 0.55, dur: 0.4, y: 2.4 })
    this.ring(pos, 0xffb347, { maxR: 13 * scale, dur: 0.5, y: 0.25 })
    // Dark smoke puffs
    for (let i = 0; i < 4; i++) {
      const sMat = new THREE.SpriteMaterial({ map: glow(0xff9430), color: 0x2c2630, transparent: true, opacity: 0.5, depthWrite: false })
      const s = new THREE.Sprite(sMat)
      const a = Math.random() * Math.PI * 2
      s.position.set(pos.x + Math.cos(a) * 1.3 * scale, (pos.y ?? 0) + 2.2, pos.z + Math.sin(a) * 1.3 * scale)
      s.scale.setScalar(3 * scale)
      this.scene.add(s)
      this.items.push({ kind: 'smoke', mesh: s, mat: sMat, t: 0, dur: 1.3 + Math.random() * 0.4, opacity: 0.5, drift: [(Math.random() - 0.5) * 2, 2.6 + Math.random() * 2, (Math.random() - 0.5) * 2] })
    }
  }

  tracer(from, to, color = 0xffe08a) {
    const geo = new THREE.BufferGeometry().setFromPoints([this._v.set(from.x, from.y, from.z).clone(), new THREE.Vector3(to.x, to.y, to.z)])
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9, toneMapped: false })
    const line = new THREE.Line(geo, mat)
    this.scene.add(line)
    this.items.push({ kind: 'tracer', mesh: line, mat, t: 0, dur: 0.13, opacity: 0.9 })
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]
      it.t += dt
      if (it.t < 0) continue
      it.mesh.visible = true
      const k = Math.min(1, it.t / it.dur)
      if (it.kind === 'ring') {
        const e = 1 - Math.pow(1 - k, 3)
        it.mesh.scale.setScalar(0.5 + e * it.maxR)
        it.mat.opacity = it.opacity * (1 - k)
      } else if (it.kind === 'sprite') {
        it.mesh.scale.setScalar(1.5 + (it.maxScale - 1.5) * (1 - Math.pow(1 - k, 2)))
        it.mat.opacity = it.opacity * (1 - k * k)
      } else if (it.kind === 'smoke') {
        it.mesh.position.x += it.drift[0] * dt
        it.mesh.position.y += it.drift[1] * dt
        it.mesh.position.z += it.drift[2] * dt
        it.mesh.scale.setScalar(3 + k * 5)
        it.mat.opacity = it.opacity * (1 - k)
      } else if (it.kind === 'tracer') {
        it.mat.opacity = it.opacity * (1 - k)
      }
      if (it.t >= it.dur) {
        this.scene.remove(it.mesh)
        if (it.kind === 'tracer') it.mesh.geometry.dispose()
        if (it.kind !== 'smoke') it.mat.dispose()
        else it.mat.dispose()
        this.items.splice(i, 1)
      }
    }
  }

  clear() {
    for (const it of this.items) {
      this.scene.remove(it.mesh)
      if (it.kind === 'tracer') it.mesh.geometry.dispose()
      it.mat.dispose()
    }
    this.items.length = 0
  }
}
