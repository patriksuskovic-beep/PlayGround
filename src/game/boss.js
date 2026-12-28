// PROJECT APEX — the Kronos Bio mecha-tyrant boss fight at Pangaea Plaza.
import { createMechaRex } from '../models.js'
import { LOC } from '../world.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export class ApexBoss {
  constructor(scene, fx, audio, hooks) {
    this.scene = scene
    this.fx = fx
    this.audio = audio
    this.hooks = hooks
    this.api = createMechaRex()
    this.root = this.api.root
    this.cx = LOC.plaza.x
    this.cz = LOC.plaza.z
    this.x = this.cx
    this.z = this.cz - 5
    this.angle = Math.PI // face south toward the player entrance
    this.hp = 360
    this.maxHp = 360
    this.state = 'intro'
    this.timer = 1.1
    this.attackCd = 1.6
    this.chargeCd = 5.5
    this.chargeDir = { x: 0, z: 1 }
    this.chargeHit = false
    this.bite = 0
    this.phase = 0
    this.speed = 0
    this.dead = false
    this.removed = false
    this.deadTimer = 0
    this.boomTimer = 0
    this.defeatedNotified = false
    this.root.position.set(this.x, 0.25, this.z)
    this.root.rotation.y = this.angle
    scene.add(this.root)
    this.hooks.onHpChange(this.hp, this.maxHp)
  }

  get position() { return { x: this.x, z: this.z } }

  setState(state) {
    this.state = state
    if (state === 'stunned') this.chargeHit = true
  }

  takeBite() {
    if (this.dead) return null
    const weak = this.state === 'stunned'
    const damage = weak ? 44 : 22
    this.hp = Math.max(0, this.hp - damage)
    this.api.flash(1)
    this.hooks.onHpChange(this.hp, this.maxHp)
    if (this.hp <= 0) this._die()
    return { damage, weak }
  }

  roarStun() {
    if (this.dead) return 'none'
    let result = 'stunned'
    if (this.state === 'charge' || this.state === 'telegraph') result = 'interrupted'
    this.state = 'stunned'
    this.timer = result === 'interrupted' ? 2.8 : Math.max(this.timer, 1.4)
    this.api.flash(0.35)
    return result
  }

  _die() {
    this.dead = true
    this.state = 'dead'
    this.deadTimer = 0
    this.boomTimer = 0
    this.hooks.onHpChange(0, this.maxHp)
    this.audio.sfx('explosion')
    this.fx.explosion({ x: this.x, y: 0.2, z: this.z }, 1.6)
    this.hooks.shake(0.8)
    this.hooks.floater('REACTOR BREACH', { x: this.x, y: 8, z: this.z }, 'danger')
  }

  destroy() {
    if (!this.removed) {
      this.scene.remove(this.root)
      this.removed = true
    }
  }

  update(dt, t) {
    if (this.removed) return
    if (this.dead) {
      this.deadTimer += dt
      this.boomTimer -= dt
      if (this.boomTimer <= 0 && this.deadTimer < 1.6) {
        this.boomTimer = 0.17
        const a = Math.random() * Math.PI * 2
        const r = 1 + Math.random() * 3.2
        this.fx.explosion({ x: this.x + Math.cos(a) * r, y: 0.3, z: this.z + Math.sin(a) * r }, 0.9 + Math.random() * 0.6)
        this.audio.sfx('explosion')
        this.hooks.shake(0.4)
      }
      this.root.position.y = 0.25 - Math.min(0.9, this.deadTimer * 0.5)
      this.root.rotation.z = Math.sin(this.deadTimer * 26) * 0.05 * (1 - Math.min(1, this.deadTimer / 1.6))
      this.api.update(dt, { time: t, speed: 0, moving: false, phase: this.phase, stun: true, charge: false, roar: 0, bite: 0 })
      if (this.deadTimer >= 1.9) {
        this.scene.remove(this.root)
        this.removed = true
        if (!this.defeatedNotified) {
          this.defeatedNotified = true
          this.hooks.onDefeated()
        }
      }
      return
    }

    const p = this.hooks.getPlayer()
    const dx = p.x - this.x
    const dz = p.z - this.z
    const dist = Math.hypot(dx, dz) || 1
    const dirX = dx / dist, dirZ = dz / dist
    const desired = Math.atan2(-dx, -dz)
    let da = desired - this.angle
    while (da > Math.PI) da -= Math.PI * 2
    while (da < -Math.PI) da += Math.PI * 2

    this.speed = 0
    this.bite = Math.max(0, this.bite - dt)
    this.timer -= dt

    if (this.state === 'intro') {
      this.angle += clamp(da, -1.2 * dt, 1.2 * dt)
      if (this.timer <= 0) {
        this.setState('chase')
        this.timer = 0
        this.audio.sfx('roarBoss')
        this.hooks.shake(0.5)
        this.fx.ring(this.position, 0xff5a4f, { maxR: 16, dur: 0.7 })
      }
    } else if (this.state === 'stunned') {
      if (this.timer <= 0) {
        this.setState('chase')
        this.timer = 0
        this.chargeCd = Math.max(this.chargeCd, 1.8)
        this.attackCd = Math.max(this.attackCd, 0.8)
      }
    } else if (this.state === 'telegraph') {
      if (this.timer <= 0) {
        this.state = 'charge'
        this.timer = 0.95
        this.chargeHit = false
        this.hooks.floater('APEX CHARGE!', { x: this.x, y: 9, z: this.z }, 'danger')
      }
    } else if (this.state === 'charge') {
      this.angle = Math.atan2(-this.chargeDir.x, -this.chargeDir.z)
      const step = 25 * dt
      this.x += this.chargeDir.x * step
      this.z += this.chargeDir.z * step
      this.speed = 25
      this.phase += dt * 9
      if (!this.chargeHit && Math.hypot(p.x - this.x, p.z - this.z) < 5.1) {
        this.chargeHit = true
        this.hooks.damagePlayer(20, this.chargeDir.x, this.chargeDir.z)
        this.hooks.shake(0.7)
      }
      const rx = this.x - this.cx, rz = this.z - this.cz
      const rr = Math.hypot(rx, rz)
      if (this.timer <= 0 || rr > 27) {
        this.x = this.cx + (rx / (rr || 1)) * Math.min(rr, 27)
        this.z = this.cz + (rz / (rr || 1)) * Math.min(rr, 27)
        this.state = 'stunned'
        this.timer = 2.3
        this.chargeCd = 5.5 + Math.random() * 1.5
        this.hooks.shake(0.35)
        this.fx.ring(this.position, 0xffd166, { maxR: 10, dur: 0.5 })
        this.hooks.floater('STUNNED — CHOMP NOW!', { x: this.x, y: 9.5, z: this.z }, 'good')
      }
    } else if (this.state === 'chase') {
      this.angle += clamp(da, -3.2 * dt, 3.2 * dt)
      if (dist > 7.4) {
        const sp = dist > 15 ? 5.2 : 3.9
        const nx = this.x + dirX * sp * dt
        const nz = this.z + dirZ * sp * dt
        const rr = Math.hypot(nx - this.cx, nz - this.cz)
        if (rr < 27.5) { this.x = nx; this.z = nz; this.speed = sp }
      }
      this.attackCd -= dt
      this.chargeCd -= dt
      if (dist < 9.6 && this.attackCd <= 0) {
        this.attackCd = 1.9
        this.bite = 0.42
        this.hooks.damagePlayer(13, dirX, dirZ)
        this.hooks.shake(0.45)
        this.audio.sfx('hit')
        this.fx.ring(this.position, 0xff6a4f, { maxR: 8, dur: 0.4, y: 0.2 })
      }
      if (this.chargeCd <= 0 && dist > 12) {
        this.state = 'telegraph'
        this.timer = 0.85
        this.chargeDir = { x: dirX, z: dirZ }
        this.audio.sfx('roarBoss')
        this.fx.ring(this.position, 0xffd166, { maxR: 13, dur: 0.8, y: 0.25, opacity: 0.5 })
      }
    }

    this.root.position.set(this.x, 0.25, this.z)
    this.root.rotation.y = this.angle
    this.api.update(dt, {
      time: t, speed: this.speed, moving: this.speed > 0.4, phase: this.phase,
      charge: this.state === 'charge',
      stun: this.state === 'stunned' || this.state === 'dead',
      roar: this.state === 'telegraph' ? 0.85 : 0,
      bite: this.bite > 0 ? Math.sin((1 - this.bite / 0.42) * Math.PI) : 0,
    })
  }
}
