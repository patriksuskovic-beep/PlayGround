// Real-time tactical battles: command dinosaur regiments on a living battlefield.
import { UNITS, factionOf, FACTIONS, THEMES, REGION_MAP, PALETTES } from './data.js'
import { drawDino, drawDinoShadow, dinoPortrait } from './art.js'
import { bakeBattlefield, drawAmbientMotes, BAKE_BLEED } from './battlefield.js'

const TAU = Math.PI * 2
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const rand = (a = 0, b = 1) => a + Math.random() * (b - a)
const pick = arr => arr[Math.floor(Math.random() * arr.length)]
const MODEL_SCALE = 0.74
const BAD = new Set(['dead', 'escaped', 'routing'])

const ABILITY_RANGE = {
  gore: 190, rampage: 255, dive: 255, acid_volley: 240, sky_barrage: 320, stomp: 300, quake: 300,
  thagomize: 108, roar: 200, warhorn: 210, frenzy: 0, brace: 0,
}
const DAMAGE_THRESHOLDS = [0.72, 0.5, 0.3, 0.15]

function validTarget(t) {
  return t && !BAD.has(t.state) && t.hp > 0
}

function deepCopyResult(result) { return { ...result, survivors: { ...result.survivors } } }

export class Battle {
  constructor(config, hooks = {}) {
    this.cfg = config
    this.hooks = hooks
    this.root = document.getElementById('battle-screen')
    this.canvas = document.getElementById('battle-canvas')
    this.ctx = this.canvas.getContext('2d')
    this.playerFaction = config.playerFaction
    this.playerIsAttacker = !!config.isPlayerAttacker
    this.isPortrait = window.innerWidth / window.innerHeight < 0.82
    this.W = this.isPortrait ? 640 : 1000
    this.H = this.isPortrait ? 940 : 640
    this.phase = 'briefing' // briefing -> fighting -> ended
    this.paused = false
    this.speed = 1
    this.t = 0
    this.units = []
    this.projectiles = []
    this.particles = []
    this.floatTexts = []
    this.shocks = []
    this.markers = []
    this.selected = []
    this.hoverUnit = null
    this.drag = null
    this.abilityHintTimer = 0
    this.retreatArmed = 0
    this.bannerTimer = null
    this.raf = null
    this.lastFrame = performance.now()
    this.endedAt = 0
    this.result = null
    this.trayBuilt = false

    const rosterFor = side => (side === 'player'
      ? (this.playerIsAttacker ? config.attackerRoster : config.defenderRoster)
      : (this.playerIsAttacker ? config.defenderRoster : config.attackerRoster))
    this.playerRoster = rosterFor('player')
    this.enemyRoster = rosterFor('enemy')
    this.enemyFaction = this.playerIsAttacker ? config.defenderFaction : config.attackerFaction
    this.playerIsDefender = !this.playerIsAttacker
    this.enemyIsDefender = this.playerIsAttacker

    this.buildUnits()
    this.resize()
    this.bake()
    this.ac = new AbortController()
    this.bindDom()
    this.bindCanvas()
    this.bindKeys()
    this.renderBriefing()
    this.buildHudShell()
    // Reset overlays so consecutive battles start on a fresh briefing.
    const briefEl = document.getElementById('battle-briefing')
    if (briefEl) briefEl.classList.remove('hidden')
    const endEl = document.getElementById('battle-end')
    if (endEl) endEl.classList.add('hidden')
    this.root.classList.remove('hidden')
    this.root.dataset.phase = 'briefing'
    document.body.classList.add('in-battle')
    if (this.hooks.sfx) this.hooks.sfx('battleStart')
    this.lastFrame = performance.now()
    this.loop = this.loop.bind(this)
    this.raf = requestAnimationFrame(this.loop)
  }

  // ── Setup ─────────────────────────────────────────────────
  buildUnits() {
    const playerFac = factionOf(this.playerFaction)
    const enemyFac = factionOf(this.enemyFaction)
    let idx = 0
    const make = (entry, side, factionId, faction, defBonus, i, n) => {
      const U = UNITS[entry.type]
      if (!U) return null
      const pal = PALETTES[factionId] || PALETTES.wild
      const defMult = 1 + defBonus
      const maxHp = U.models * U.modelHp * (faction.hpMult || 1) * defMult
      const rows = U.models >= 4 ? 2 : 1
      const cols = Math.ceil(U.models / rows)
      const slots = []
      for (let m = 0; m < U.models; m++) {
        const row = Math.floor(m / cols)
        const col = m % cols
        const x = (col - (cols - 1) / 2) * U.spacing * 1.02 + (row ? U.spacing * 0.32 : -U.spacing * 0.16)
        const y = (row - (rows - 1) / 2) * U.spacing * 1.1 * (rows > 1 ? 0.78 : 1)
        slots.push({ x, y })
      }
      const halfW = (cols - 1) / 2 * U.spacing * 1.02 + U.spacing * 0.6
      const halfH = (rows - 1) / 2 * U.spacing * 1.1 * 0.78 + U.spacing * 0.35
      const x = side === 'player' ? this.W * 0.16 + (i % 2) * 34 : this.W - this.W * 0.16 - (i % 2) * 34
      const y = this.H * (0.15 + (i + 0.5) * (0.70 / n))
      const unit = {
        uid: 'u' + (++idx), key: entry.key, side, factionId, type: entry.type, def: U,
        x, y, homeX: x, homeY: y, dir: side === 'player' ? 1 : -1,
        hp: maxHp * clamp(entry.hp, 1, 100) / 100, maxHp,
        startPct: entry.hp, morale: 100 * (faction.moraleMult || 1), maxMorale: 100 * (faction.moraleMult || 1),
        armor: U.armor, reflect: U.reflect || 0, radius: (Math.hypot(halfW, halfH) * 0.62 + 20),
        halfW, halfH, visW: halfW + 26, visH: halfH + 34, slots, pal,
        kind: U.kind, range: U.range || 0, charge: U.charge || 1,
        state: 'idle', target: null, moveTarget: null,
        effects: [], shaken: {}, chargeTimer: 0, hitFlash: 0, fxTimer: 0, hitFxTimer: 0, lastHitT: -10,
        attackTimer: rand(0.15, 0.9), abilityCd: side === 'player' ? 0 : rand(2.5, 5.5),
        attackAnim: 0, alive: true, stat: { dealt: 0, kills: 0, routed: 0 },
      }
      return unit
    }
    const pRoster = this.playerRoster.filter(e => e.hp > 0)
    pRoster.forEach((e, i) => {
      const u = make(e, 'player', this.playerFaction, playerFac, this.playerIsDefender ? (this.cfg.defBonus || 0) : 0, i, pRoster.length)
      if (u) this.units.push(u)
    })
    const eRoster = this.enemyRoster.filter(e => e.hp > 0)
    eRoster.forEach((e, i) => {
      const u = make(e, 'enemy', this.enemyFaction, enemyFac, this.enemyIsDefender ? (this.cfg.defBonus || 0) : 0, i, eRoster.length)
      if (u) this.units.push(u)
    })
    this.initial = {
      player: pRoster.length, enemy: eRoster.length,
      playerHp: this.playerRoster.reduce((s, e) => s + UNITS[e.type].power * e.hp / 100, 0) * (1 + (this.playerIsDefender ? (this.cfg.defBonus || 0) : 0)),
      enemyHp: this.enemyRoster.reduce((s, e) => s + UNITS[e.type].power * e.hp / 100, 0) * (1 + (this.enemyIsDefender ? (this.cfg.defBonus || 0) : 0)),
    }
  }

  resize() {
    this.dpr = Math.min(2, window.devicePixelRatio || 1)
    this.vw = window.innerWidth
    this.vh = window.innerHeight
    this.canvas.width = Math.round(this.vw * this.dpr)
    this.canvas.height = Math.round(this.vh * this.dpr)
    const top = this.isPortrait ? 76 : 70
    const bottom = this.isPortrait ? 196 : 128
    const availW = Math.max(200, this.vw - 8)
    const availH = Math.max(200, this.vh - top - bottom)
    this.scale = Math.min(availW / this.W, availH / this.H) * 0.992
    this.ox = (this.vw - this.W * this.scale) / 2
    this.oy = top + (availH - this.H * this.scale) / 2
  }
  s2w(sx, sy) { return [(sx - this.ox) / this.scale, (sy - this.oy) / this.scale] }
  w2s(wx, wy) { return [this.ox + wx * this.scale, this.oy + wy * this.scale] }

  bake() {
    this.background = bakeBattlefield(this.W, this.H, this.cfg.biome, this.cfg.regionId || 'battle')
    this.forceEffect = this.background
  }

  // ── DOM wiring ────────────────────────────────────────────
  bindDom() {
    const sig = this.ac.signal
    const on = (id, ev, fn) => {
      const el = document.getElementById(id)
      if (el) el.addEventListener(ev, e => { fn(e); if (ev === 'click') el.blur() }, { signal: sig })
    }
    on('b-begin-btn', 'click', () => this.beginBattle())
    on('b-continue-btn', 'click', () => this.finish())
    on('b-pause-btn', 'click', () => this.togglePause())
    on('b-speed-btn', 'click', () => this.toggleSpeed())
    on('b-retreat-btn', 'click', () => this.tryRetreat())
    on('b-select-all', 'click', () => this.selectAll())
    on('b-ability-btn', 'click', () => this.triggerAbility())
    on('unit-tray', 'click', e => {
      const card = e.target.closest('.u-card')
      if (!card) return
      const u = this.units.find(x => x.uid === card.dataset.uid)
      if (u && !BAD.has(u.state) && u.side === 'player') {
        this.setSelection([u])
        if (this.hooks.sfx) this.hooks.sfx('select')
      }
    })
  }

  buildHudShell() {
    const cf = factionOf(this.playerFaction)
    const ef = factionOf(this.enemyFaction)
    const pCrest = document.getElementById('b-player-crest')
    const eCrest = document.getElementById('b-enemy-crest')
    if (pCrest) { pCrest.textContent = cf.short[0]; pCrest.style.setProperty('--fcol', cf.bright || cf.color) }
    if (eCrest) { eCrest.textContent = ef.short[0]; eCrest.style.setProperty('--fcol', ef.bright || ef.color) }
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val }
    set('b-player-name', cf.short)
    set('b-enemy-name', ef.short)
    set('b-player-sub', this.playerIsAttacker ? this.cfg.attackerName : this.cfg.defenderName)
    set('b-enemy-sub', this.playerIsAttacker ? this.cfg.defenderName : this.cfg.attackerName)
    set('battle-title', `BATTLE FOR ${(this.cfg.regionName || 'PANGEA').toUpperCase()}`)
    const hint = document.getElementById('b-hint')
    if (hint) hint.textContent = this.isPortrait
      ? 'Tap a regiment, then tap the field to march or tap an enemy to attack.'
      : 'Click a regiment, then click the field to march or an enemy to attack. Right-click also orders. Drag to box-select.'
  }

  renderBriefing() {
    const el = document.getElementById('battle-briefing')
    if (!el) return
    const cf = factionOf(this.playerFaction)
    const ef = factionOf(this.enemyFaction)
    const defPct = Math.round((this.cfg.defBonus || 0) * 100)
    const theme = THEMES[this.cfg.biome] || THEMES.forest
    const rosterHtml = (roster, facId) => roster.filter(e => e.hp > 0).map(e => {
      const U = UNITS[e.type]
      return `<div class="bp-unit" title="${U.role}">
        <img src="${dinoPortrait(e.type, facId)}" alt="">
        <div><b>${U.name}</b><span>${Math.round(e.hp)}% strength</span></div>
      </div>`
    }).join('')
    const pRoster = this.playerIsAttacker ? this.cfg.attackerRoster : this.cfg.defenderRoster
    const eRoster = this.playerIsAttacker ? this.cfg.defenderRoster : this.cfg.attackerRoster
    const pPower = Math.round(this.initial.playerHp)
    const ePower = Math.round(this.initial.enemyHp)
    el.innerHTML = `
      <div class="battle-card briefing-card">
        <div class="bc-eyebrow">${theme.name} · ${this.cfg.terrain || ''}</div>
        <h2 class="bc-title">Battle for ${this.cfg.regionName}</h2>
        <p class="bc-lede">${this.playerIsAttacker
          ? `Your host has crossed into ${this.cfg.regionName}. Break the defenders and claim the province for the ${cf.name}.`
          : `${ef.name} marches on ${this.cfg.regionName}. Hold the line — if the province falls, its garrison is scattered and the invaders dig in.`}</p>
        <div class="bp-armies">
          <div class="bp-army bp-player">
            <div class="bp-army-head"><span class="bp-dot" style="background:${cf.bright}"></span><b>${cf.name}</b><em>${pPower} strength</em></div>
            <div class="bp-roster">${rosterHtml(pRoster, this.playerFaction)}</div>
          </div>
          <div class="bp-vs">VS</div>
          <div class="bp-army bp-enemy">
            <div class="bp-army-head"><span class="bp-dot" style="background:${ef.bright}"></span><b>${ef.name}</b><em>${ePower} strength</em></div>
            <div class="bp-roster">${rosterHtml(eRoster, this.enemyFaction)}</div>
          </div>
        </div>
        ${defPct > 0 ? `<div class="bp-terrain">${this.playerIsDefender ? 'You fight from prepared ground' : 'Defenders hold prepared ground'} · <b>+${defPct}% defense</b></div>` : ''}
        <div class="bp-controls">
          <div><kbd>Click</kbd><span>Select a regiment · click ground to march · click an enemy to charge</span></div>
          <div><kbd>Drag</kbd><span>Box-select several regiments</span></div>
          <div><kbd>Q</kbd><span>Unleash the selected regiment's special ability</span></div>
          <div><kbd>Space</kbd><span>Pause or resume · <kbd>E</kbd> selects every regiment</span></div>
        </div>
        <button class="btn btn-primary btn-lg" id="b-begin-btn">Sound the Horns</button>
        <div class="bc-foot">${this.isPortrait ? 'Tap a regiment, then tap where it should march.' : 'Regiments fight on their own once engaged — position them well.'}</div>
      </div>`
    const btn = document.getElementById('b-begin-btn')
    if (btn) btn.addEventListener('click', () => this.beginBattle(), { signal: this.ac.signal })
  }

  bindCanvas() {
    const c = this.canvas, sig = this.ac.signal
    c.addEventListener('pointerdown', e => {
      if (e.button !== 0 || this.phase !== 'fighting') return
      const r = c.getBoundingClientRect()
      const sx = e.clientX - r.left, sy = e.clientY - r.top
      this.drag = { x0: sx, y0: sy, x1: sx, y1: sy, active: false, shift: e.shiftKey, id: e.pointerId }
      try { c.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    }, { signal: sig })
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect()
      const sx = e.clientX - r.left, sy = e.clientY - r.top
      if (this.drag && this.drag.id === e.pointerId) {
        this.drag.x1 = sx; this.drag.y1 = sy
        if (Math.hypot(sx - this.drag.x0, sy - this.drag.y0) > 8) this.drag.active = true
        return
      }
      const [wx, wy] = this.s2w(sx, sy)
      this.hoverUnit = this.unitAt(wx, wy)
      c.style.cursor = this.hoverUnit ? 'pointer' : 'crosshair'
    }, { signal: sig })
    const finishPointer = e => {
      if (!this.drag || this.drag.id !== e.pointerId) return
      const d = this.drag
      this.drag = null
      if (this.phase !== 'fighting') return
      const r = c.getBoundingClientRect()
      const sx = e.clientX - r.left, sy = e.clientY - r.top
      if (d.active) { this.boxSelect(d, sx, sy); return }
      this.handleClick(sx, sy, d.shift)
    }
    c.addEventListener('pointerup', finishPointer, { signal: sig })
    c.addEventListener('pointercancel', () => { this.drag = null }, { signal: sig })
    c.addEventListener('contextmenu', e => {
      e.preventDefault()
      if (this.phase !== 'fighting') return
      const r = c.getBoundingClientRect()
      const [wx, wy] = this.s2w(e.clientX - r.left, e.clientY - r.top)
      this.rightClick(wx, wy)
    }, { signal: sig })
  }

  bindKeys() {
    window.addEventListener('keydown', e => {
      if (this.root.classList.contains('hidden')) return
      if (this.phase === 'briefing') {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.beginBattle() }
        return
      }
      if (this.phase !== 'fighting') return
      if (e.key === ' ') { e.preventDefault(); this.togglePause() }
      else if (e.key === 'Escape') { this.setSelection([]) }
      else if (e.key === 'q' || e.key === 'Q') { e.preventDefault(); this.triggerAbility() }
      else if (e.key === 'e' || e.key === 'E') { this.selectAll() }
      else if (e.key === 'Tab') {
        e.preventDefault()
        const list = this.units.filter(u => u.side === 'player' && !BAD.has(u.state))
        if (!list.length) return
        const cur = this.selected[this.selected.length - 1]
        const next = list[(list.indexOf(cur) + (e.shiftKey ? -1 : 1) + list.length) % list.length]
        this.setSelection([next])
      } else if (e.key >= '1' && e.key <= '9') {
        const list = this.units.filter(u => u.side === 'player')
        const u = list[+e.key - 1]
        if (u && !BAD.has(u.state)) this.setSelection([u])
      }
    }, { signal: this.ac.signal })
  }

  // ── Selection & orders ────────────────────────────────────
  unitAt(wx, wy) {
    let best = null, bestD = Infinity
    for (const u of this.units) {
      if (BAD.has(u.state)) continue
      const dx = (wx - u.x) / (u.visW + 10)
      const dy = (wy - (u.y - 10)) / (u.visH + 22)
      const d = dx * dx + dy * dy
      if (d <= 1 && d < bestD) { bestD = d; best = u }
    }
    return best
  }

  handleClick(sx, sy, shift) {
    const [wx, wy] = this.s2w(sx, sy)
    const u = this.unitAt(wx, wy)
    if (u && u.side === 'player') {
      if (shift) {
        if (this.selected.includes(u)) this.setSelection(this.selected.filter(x => x !== u))
        else this.setSelection([...this.selected.filter(x => x.side === 'player'), u])
      } else this.setSelection([u])
      if (this.hooks.sfx) this.hooks.sfx('select')
      return
    }
    if (u && u.side === 'enemy') {
      if (this.selected.length) this.orderAttack(u)
      else this.setHint('Select one of your regiments first, then click an enemy to attack.')
      return
    }
    if (this.selected.length) this.orderMove(wx, wy)
    else this.setSelection([])
  }

  rightClick(wx, wy) {
    if (!this.selected.length) return
    const u = this.unitAt(wx, wy)
    if (u && u.side === 'enemy') this.orderAttack(u)
    else this.orderMove(wx, wy)
  }

  boxSelect(d, sx, sy) {
    const x0 = Math.min(d.x0, sx), x1 = Math.max(d.x0, sx), y0 = Math.min(d.y0, sy), y1 = Math.max(d.y0, sy)
    const picked = this.units.filter(u => {
      if (u.side !== 'player' || BAD.has(u.state)) return false
      const [ux, uy] = this.w2s(u.x, u.y)
      return ux >= x0 && ux <= x1 && uy >= y0 && uy <= y1
    })
    if (d.shift) this.setSelection([...new Set([...this.selected, ...picked])])
    else this.setSelection(picked)
    if (picked.length && this.hooks.sfx) this.hooks.sfx('select')
  }

  setSelection(list) {
    this.selected = list.filter(u => u && u.side === 'player' && !BAD.has(u.state))
    // Preserve a tidy order (used for move offsets)
    this.selected.sort((a, b) => this.units.indexOf(a) - this.units.indexOf(b))
    this.renderSelectedPanel()
    this.updateTraySelection()
  }

  selectAll() {
    const list = this.units.filter(u => u.side === 'player' && !BAD.has(u.state))
    if (list.length) {
      this.setSelection(list)
      if (this.hooks.sfx) this.hooks.sfx('select')
    }
  }

  orderMove(wx, wy) {
    const units = this.selected.filter(u => !BAD.has(u.state))
    if (!units.length) return
    const n = units.length
    const cols = Math.ceil(Math.sqrt(n))
    const rows = Math.ceil(n / cols)
    const gapX = this.isPortrait ? 84 : 86
    const gapY = this.isPortrait ? 86 : 80
    units.forEach((u, i) => {
      const col = i % cols, row = Math.floor(i / cols)
      const tx = clamp(wx + (col - (cols - 1) / 2) * gapX, 36 + u.halfW * 0.4, this.W - 36 - u.halfW * 0.4)
      const ty = clamp(wy + (row - (rows - 1) / 2) * gapY, 46, this.H - 46)
      u.target = null
      u.moveTarget = { x: tx, y: ty }
      u.chargeTimer = 0
      if (u.state === 'firing' || u.state === 'idle') u.state = 'moving'
    })
    this.markers.push({ x: wx, y: wy, type: 'move', ttl: 0.9, max: 0.9, color: '150,230,170' })
    this.markers = this.markers.slice(-26)
    if (this.hooks.sfx) this.hooks.sfx('order')
  }

  orderAttack(enemy) {
    if (!validTarget(enemy)) return
    const units = this.selected.filter(u => !BAD.has(u.state))
    if (!units.length) return
    for (const u of units) {
      u.target = enemy
      u.moveTarget = null
      if (u.state === 'idle' || u.state === 'moving') u.state = 'approaching'
    }
    this.markers.push({ x: enemy.x, y: enemy.y, type: 'attack', ttl: 1.0, max: 1.0, color: '255,120,96', follow: enemy })
    this.markers = this.markers.slice(-26)
    if (this.hooks.sfx) this.hooks.sfx('orderAttack')
  }

  togglePause() {
    if (this.phase !== 'fighting') return
    this.paused = !this.paused
    const root = this.root
    root.classList.toggle('paused', this.paused)
    const flag = document.getElementById('battle-pause-flag')
    if (flag) flag.classList.toggle('hidden', !this.paused)
    const btn = document.getElementById('b-pause-btn')
    if (btn) btn.innerHTML = this.paused ? '▶ Resume' : '❚❚ Pause'
  }

  toggleSpeed() {
    if (this.phase !== 'fighting') return
    this.speed = this.speed === 1 ? 2 : 1
    const btn = document.getElementById('b-speed-btn')
    if (btn) btn.textContent = this.speed + '×'
  }

  tryRetreat() {
    if (this.phase !== 'fighting') return
    const btn = document.getElementById('b-retreat-btn')
    if (this.retreatArmed > 0) {
      this.retreatArmed = 0
      if (btn) btn.textContent = 'Retreat'
      this.retreat()
      return
    }
    this.retreatArmed = 2.6
    if (btn) btn.textContent = 'Confirm retreat?'
    this.setHint('Press Retreat again to withdraw. Survivors escape with part of their strength.')
  }

  retreat() {
    if (this.phase !== 'fighting') return
    for (const u of this.units) {
      if (u.side === 'player' && !BAD.has(u.state)) {
        u.hp = Math.max(u.maxHp * 0.08, u.hp * 0.55)
        u.target = null
      }
    }
    this.endBattle('enemy', 'retreat')
  }

  beginBattle() {
    if (this.phase !== 'briefing') return
    this.phase = 'fighting'
    this.root.dataset.phase = 'fighting'
    const brief = document.getElementById('battle-briefing')
    if (brief) brief.classList.add('hidden')
    this.paused = false
    this.lastFrame = performance.now()
    const cf = factionOf(this.playerFaction)
    this.showBanner(this.playerIsAttacker ? `THE ${cf.name.toUpperCase()} ATTACKS` : `DEFEND ${this.cfg.regionName.toUpperCase()}`, 'SOUND THE HORNS', 1900)
    if (this.hooks.sfx) this.hooks.sfx('horn')
    this.setHint(this.isPortrait ? 'Tap a regiment, then tap the field to march or an enemy to attack.' : 'Select a regiment and click the field to march, or click an enemy to charge. Press Q for its ability.')
  }

  // ── Frame loop & simulation ───────────────────────────────
  loop(now) {
    if (this.disposed) return
    const dtReal = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000))
    this.lastFrame = now
    this.animT = (this.animT || 0) + dtReal
    if (this.phase === 'fighting' && !this.paused) this.update(dtReal * this.speed)
    if (this.retreatArmed > 0) {
      this.retreatArmed -= dtReal
      if (this.retreatArmed <= 0) {
        const btn = document.getElementById('b-retreat-btn')
        if (btn) btn.textContent = 'Retreat'
      }
    }
    if (this.abilityHintTimer > 0) {
      this.abilityHintTimer -= dtReal
      if (this.abilityHintTimer <= 0) this.restoreHint()
    }
    this.draw()
    this.updateHud()
    this.raf = requestAnimationFrame(this.loop)
  }

  update(dt) {
    this.t += dt
    this.updateProjectiles(dt)
    this.updateEffects(dt)

    for (const u of this.units) {
      if (u.state === 'dead' || u.state === 'escaped') continue
      u.effects = u.effects.filter(e => e.until > this.t)
      u.chargeTimer = Math.max(0, u.chargeTimer - dt)
      u.hitFlash = Math.max(0, u.hitFlash - dt)
      u.fxTimer -= dt
      u.hitFxTimer -= dt
      u.attackTimer -= dt
      u.abilityCd = Math.max(0, u.abilityCd - dt)
      u.attackAnim = Math.max(0, u.attackAnim - dt)
    }

    // Enemy AI: keep a target and consider abilities
    for (const u of this.units) {
      if (u.side !== 'enemy' || BAD.has(u.state)) continue
      if (!validTarget(u.target)) u.target = this.nearestEnemy(u, 4000)
      if (u.abilityCd <= 0) this.tryAiAbility(u)
    }

    // Per-regiment behaviour
    for (const u of this.units) {
      if (u.state === 'dead' || u.state === 'escaped') continue
      if (u.state === 'routing') { this.updateRout(u, dt); continue }
      if (u.target && !validTarget(u.target)) {
        u.target = null
        if (u.state === 'fighting' || u.state === 'approaching') u.state = 'idle'
      }
      if (!u.target && !u.moveTarget) {
        const range = u.side === 'enemy' ? 4000 : (u.kind === 'ranged' ? u.range * 0.92 : 122)
        const tgt = this.nearestEnemy(u, range)
        if (tgt && (u.side === 'enemy' || u.kind !== 'ranged' || this.dist(u, tgt) <= u.range * 0.92 || true)) {
          if (u.side === 'enemy' || this.dist(u, tgt) <= range) u.target = tgt
        }
      }
      const wasApproaching = u.state === 'approaching'
      if (u.target) {
        const tgt = u.target
        const dx = tgt.x - u.x, dy = tgt.y - u.y
        const dist = Math.hypot(dx, dy)
        const contact = (u.radius + tgt.radius) * 0.8
        if (dist <= contact) {
          if (u.state !== 'fighting') {
            if (wasApproaching && u.charge > 1) u.chargeTimer = 1.6
            u.state = 'fighting'
          }
          if (Math.abs(dx) > 4) u.dir = dx > 0 ? 1 : -1
          u.moveTarget = null
          this.meleeStrike(u, tgt, dt)
        } else if (u.kind === 'ranged' && dist <= u.range * 0.97) {
          u.state = 'firing'
          if (Math.abs(dx) > 4) u.dir = dx > 0 ? 1 : -1
          u.moveTarget = null
          if (u.attackTimer <= 0) this.fireRanged(u, tgt)
        } else {
          const stop = u.kind === 'ranged' ? Math.min(u.range * 0.84, dist - 1) : contact * 0.9
          this.approachTo(u, tgt.x, tgt.y, dt, stop)
        }
      } else if (u.moveTarget) {
        const dx = u.moveTarget.x - u.x, dy = u.moveTarget.y - u.y
        const dist = Math.hypot(dx, dy)
        const speed = u.def.speed * this.activeMult(u, 'speed')
        if (dist <= Math.max(7, speed * dt * 1.15)) {
          u.x = u.moveTarget.x; u.y = u.moveTarget.y
          u.moveTarget = null
          if (u.state === 'approaching' || u.state === 'moving') u.state = 'idle'
        } else {
          this.approachTo(u, u.moveTarget.x, u.moveTarget.y, dt, 0)
        }
      } else {
        if (u.state !== 'idle' && u.state !== 'firing') u.state = 'idle'
        if (u.state === 'firing') u.state = 'idle'
      }
    }

    // Soft separation for allies so formations never stack completely
    for (let i = 0; i < this.units.length; i++) {
      const a = this.units[i]
      if (a.side !== 'player' || a.state === 'dead' || a.state === 'routing' || a.state === 'escaped') continue
      for (let j = i + 1; j < this.units.length; j++) {
        const b = this.units[j]
        if (b.side !== 'player' || b.state === 'dead' || b.state === 'routing' || b.state === 'escaped') continue
        const dx = b.x - a.x, dy = b.y - a.y
        const d = Math.hypot(dx, dy) || 0.01
        const minD = (a.radius + b.radius) * 0.72
        if (d < minD) {
          const push = Math.min(3.5, (minD - d) * 0.5)
          const nx = dx / d, ny = dy / d
          a.x -= nx * push; a.y -= ny * push
          b.x += nx * push; b.y += ny * push
          a.x = clamp(a.x, 34, this.W - 34); a.y = clamp(a.y, 44, this.H - 38)
          b.x = clamp(b.x, 34, this.W - 34); b.y = clamp(b.y, 44, this.H - 38)
        }
      }
    }

    // Morale recovers for regiments out of the fight
    for (const u of this.units) {
      if (BAD.has(u.state) || u.state === 'fighting') continue
      if (this.t - u.lastHitT > 1.2) u.morale = Math.min(u.maxMorale, u.morale + 2.6 * dt)
    }

    this.checkBattleEnd()
  }

  updateRout(u, dt) {
    const edge = u.side === 'player' ? -75 : this.W + 75
    const dx = edge - u.x
    const dy = (u.homeY - u.y) * 0.12
    const d = Math.hypot(dx, dy) || 1
    const speed = u.def.speed * 1.45
    u.dir = dx > 0 ? 1 : -1
    u.x += dx / d * speed * dt
    u.y = clamp(u.y + dy * dt + Math.sin(this.t * 3 + u.x * 0.01) * 6 * dt, 48, this.H - 42)
    if (u.x < -58 || u.x > this.W + 58) {
      u.state = 'escaped'
      u.target = null; u.moveTarget = null
      if (this.selected.includes(u)) this.setSelection(this.selected.filter(x => x !== u))
      this.updateTrayCard(u)
      this.trayDirty = true
      this.rebuildTray()
    }
  }

  approachTo(u, tx, ty, dt, stopDist) {
    if (u.state === 'fighting') return
    const dx = tx - u.x, dy = ty - u.y
    const d = Math.hypot(dx, dy)
    if (d <= stopDist + 0.5 || d < 0.001) return
    const speed = u.def.speed * this.activeMult(u, 'speed')
    const step = Math.min(d - stopDist, speed * dt)
    u.x += dx / d * step
    u.y += dy / d * step
    if (Math.abs(dx) > 2) u.dir = dx > 0 ? 1 : -1
    u.state = 'approaching'
    u.x = clamp(u.x, 34, this.W - 34)
    u.y = clamp(u.y, 44, this.H - 38)
  }

  dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) }

  nearestEnemy(u, maxDist) {
    let best = null, bestD = maxDist
    for (const o of this.units) {
      if (o.side === u.side || BAD.has(o.state)) continue
      const d = Math.hypot(o.x - u.x, o.y - u.y)
      if (d < bestD) { bestD = d; best = o }
    }
    return best
  }

  activeMult(u, stat) {
    let m = 1
    for (const e of u.effects) if (e.stat === stat && e.until > this.t) m *= e.mult
    return m
  }

  auraFactor(u) {
    let m = 1
    for (const o of this.units) {
      if (o === u || BAD.has(o.state)) continue
      const aura = o.def.aura
      if (!aura) continue
      if (Math.hypot(o.x - u.x, o.y - u.y) > aura.radius) continue
      if (aura.type === 'damage' && o.side === u.side) m *= 1 + aura.value
      else if (aura.type === 'fear' && o.side !== u.side) m *= 1 - aura.value
    }
    return m
  }

  addEffect(u, stat, mult, dur) {
    if (mult === 1) return
    // Refresh an existing identical effect rather than stacking indefinitely
    const existing = u.effects.find(e => e.stat === stat && Math.abs(e.mult - mult) < 0.001)
    if (existing) existing.until = Math.max(existing.until, this.t + dur)
    else u.effects.push({ stat, mult, until: this.t + dur })
  }

  // ── Combat ────────────────────────────────────────────────
  meleeStrike(u, tgt, dt) {
    if (!validTarget(tgt)) return
    const D = u.def
    const base = u.kind === 'ranged' ? (D.meleeDmg ?? D.dmg * 0.45) : D.dmg
    let mult = this.activeMult(u, 'dmg') * this.auraFactor(u) * (factionOf(u.factionId).meleeMult || 1)
    mult *= 0.62 + 0.38 * clamp(u.morale / u.maxMorale, 0, 1)
    if (u.chargeTimer > 0) mult *= 1 + ((D.charge || 1) - 1) * 0.65
    if (tgt.target && tgt.target !== u && !BAD.has(tgt.target.state)) mult *= 1.22
    const raw = base * mult * dt
    u.attackAnim = 0.2
    this.dealDamage(tgt, raw, u, 'melee', dt)
  }

  fireRanged(u, tgt) {
    const D = u.def
    const mult = this.activeMult(u, 'dmg') * this.auraFactor(u) * (factionOf(u.factionId).rangedMult || 1) * (0.72 + 0.28 * clamp(u.morale / u.maxMorale, 0, 1))
    const dmg = D.dmg * mult
    const type = D.projectile || 'dart'
    const artType = D.art || u.type
    const interval = artType === 'quetzal' ? 2.6 : artType === 'ptera' ? 1.7 : 2.1
    u.attackTimer = interval * (0.92 + Math.random() * 0.16)
    u.attackAnim = 0.35
    const d = Math.hypot(tgt.x - u.x, tgt.y - u.y)
    const sx = u.x + u.dir * 16, sy = u.y - 18 * u.dir * 0 + -18
    this.projectiles.push({
      side: u.side, factionId: u.factionId, type, sx, sy, x: sx, y: sy,
      tx: tgt.x, ty: tgt.y, target: tgt, dur: clamp(d / 560, 0.24, 0.75) + (type === 'bolt' ? 0.25 : 0), t: 0,
      dmg, splash: type === 'bolt' ? 64 : 0, source: u, arc: type === 'bolt' ? 96 : type === 'acid' ? 44 : 26,
    })
    u.morale = Math.min(u.maxMorale, u.morale + 0.4)
    if (this.hooks.sfx) this.hooks.sfx(type === 'acid' ? 'spit' : type === 'bolt' ? 'bolt' : 'dart', 0.35)
  }

  updateProjectiles(dt) {
    for (const p of this.projectiles) {
      p.t += dt
      if (p.target && !BAD.has(p.target.state)) { p.tx = p.target.x; p.ty = p.target.y }
      const k = clamp(p.t / p.dur, 0, 1)
      p.x = lerp(p.sx, p.tx, k)
      p.y = lerp(p.sy, p.ty, k) - Math.sin(k * Math.PI) * p.arc
      if (k >= 1) {
        p.done = true
        this.resolveProjectile(p)
      } else if (Math.random() < dt * 38) {
        this.spawnTrail(p)
      }
    }
    this.projectiles = this.projectiles.filter(p => !p.done)
  }

  resolveProjectile(p) {
    const col = p.type === 'acid' ? '#b8f05a' : p.type === 'bolt' ? '#ffd27a' : '#e8f6ff'
    this.shocks.push({ x: p.tx, y: p.ty, r0: 6, r1: p.splash ? p.splash : 30, ttl: 0.38, max: 0.38, color: rgbaCol(col, 0.8), width: 2.2, flat: 0.62, fill: p.splash ? rgbaCol(col, 0.18) : null })
    this.spawnImpact(p.tx, p.ty, col, p.splash ? 14 : 7)
    if (this.hooks.sfx) this.hooks.sfx(p.type === 'bolt' ? 'impactHeavy' : 'impact', 0.32)
    if (p.splash) {
      for (const u of this.units) {
        if (u.side === p.side || BAD.has(u.state)) continue
        const d = Math.hypot(u.x - p.tx, u.y - p.ty)
        if (d <= p.splash + u.halfH * 0.3) {
          const falloff = d <= p.splash * 0.45 ? 1 : 0.55
          this.dealDamage(u, p.dmg * (u === p.target ? 1 : falloff), p.source, 'ranged')
        }
      }
    } else if (p.target && validTarget(p.target)) {
      this.dealDamage(p.target, p.dmg, p.source, 'ranged')
    } else if (p.type === 'acid') {
      // Acid still splashes a little where the target stood
      for (const u of this.units) {
        if (u.side === p.side || BAD.has(u.state)) continue
        if (Math.hypot(u.x - p.tx, u.y - p.ty) <= 48) this.dealDamage(u, p.dmg * 0.5, p.source, 'ranged')
      }
    }
  }

  dealDamage(target, raw, source, kind = 'melee', dt = 0) {
    if (!target || target.state === 'dead' || target.state === 'escaped') return 0
    if (raw <= 0) return 0
    const armor = clamp(target.armor, 0, 0.72)
    let dmg = raw * (1 - armor) * this.activeMult(target, 'taken')
    target.hp -= dmg
    target.hitFlash = 0.12
    target.lastHitT = this.t
    if (source) { source.stat.dealt += dmg; source.attackAnim = Math.max(source.attackAnim, 0.18) }

    // Spiked hides punish melee attackers
    if (kind === 'melee' && target.reflect > 0 && source && !BAD.has(source.state)) {
      const back = raw * target.reflect * 0.6 * (1 - clamp(source.armor, 0, 0.72))
      source.hp -= back
      source.lastHitT = this.t
      source.morale -= (back / source.maxHp) * 22
      if (source.hp <= 0) this.killUnit(source, target)
      else if (source.morale <= 0) this.routUnit(source)
    }

    // Morale pressure from casualties
    target.morale -= (dmg / target.maxHp) * 52 * (kind === 'melee' ? 1 : 0.9)
    const frac = target.hp / target.maxHp
    for (const th of DAMAGE_THRESHOLDS) {
      if (!target.shaken[th] && frac <= th && frac > 0) {
        target.shaken[th] = true
        target.morale -= 6 + (1 - th) * 11
        if (th <= 0.5) this.addFloat(target.x, target.y - 58, th <= 0.3 ? 'BREAKING!' : 'SHAKEN', th <= 0.3 ? '#ffb27a' : '#ffe2a6', 0.8, 15)
      }
    }

    if (target.hitFxTimer <= 0 && kind === 'melee') {
      target.hitFxTimer = 0.11
      this.spawnHit(target, source)
    }

    if (target.hp <= 0) { target.hp = 0; this.killUnit(target, source); return dmg }
    if (target.morale <= 0) this.routUnit(target)
    return dmg
  }

  routUnit(u) {
    if (BAD.has(u.state) || u.state === 'dead' || u.state === 'escaped') return
    u.state = 'routing'
    u.target = null; u.moveTarget = null; u.effects = []; u.morale = 0
    u.dir = u.side === 'player' ? -1 : 1
    this.addFloat(u.x, u.y - 56, 'ROUT!', '#ffd27a', 1.35, 23)
    this.shocks.push({ x: u.x, y: u.y, r0: 18, r1: 96, ttl: 0.55, max: 0.55, color: 'rgba(255,206,140,.75)', width: 2.6, flat: 0.6 })
    for (let i = 0; i < 12; i++) this.spawnParticle(u.x + rand(-30, 30), u.y + rand(-14, 14), rand(-45, 45), rand(-60, -10), rand(0.4, 0.9), rand(2, 4), 'rgba(230,214,186,.55)', 60)
    if (u.side === 'player') {
      if (this.hooks.sfx) this.hooks.sfx('rout')
      this.setHint(`${u.def.name} has broken and flees the field!`, 2.6)
    } else if (this.hooks.sfx) this.hooks.sfx('routEnemy', 0.5)
    if (this.selected.includes(u)) this.renderSelectedPanel()
    this.trayDirty = true
    this.rebuildTray()
    // Nearby allies lose heart
    for (const ally of this.units) {
      if (ally === u || ally.side !== u.side || BAD.has(ally.state)) continue
      if (Math.hypot(ally.x - u.x, ally.y - u.y) < 155) {
        ally.morale -= 10
        if (ally.morale <= 0) this.routUnit(ally)
      }
    }
  }

  killUnit(u, killer = null) {
    if (u.state === 'dead') return
    u.hp = 0; u.state = 'dead'; u.target = null; u.moveTarget = null; u.effects = []
    if (killer) killer.stat.kills += 1
    this.spawnImpact(u.x, u.y, 'rgba(235,220,190,.8)', 12)
    if (this.hooks.sfx) this.hooks.sfx('unitDown', 0.5)
    if (this.selected.includes(u)) {
      this.selected = this.selected.filter(x => x !== u)
      this.renderSelectedPanel()
    }
    if (u.side === 'player') this.setHint(`${u.def.name} has been wiped out.`, 2)
    this.trayDirty = true
    this.rebuildTray()
  }

  spawnHit(t, source) {
    const col = t.type === 'ankylo' || t.type === 'stego' ? 'rgba(255,228,160,.9)' : t.factionId === 'ashfang' ? 'rgba(255,154,110,.85)' : 'rgba(255,238,200,.8)'
    for (let i = 0; i < 3; i++) this.spawnParticle(t.x + rand(-22, 22), t.y + rand(-14, 10), rand(-70, 70), rand(-80, -10), rand(0.2, 0.42), rand(1.4, 2.8), col, 180)
    if (t.reflect > 0) this.shocks.push({ x: t.x, y: t.y, r0: 10, r1: 42, ttl: 0.25, max: 0.25, color: 'rgba(255,226,150,.8)', width: 1.8, flat: 0.62 })
  }

  // ── Effects & feedback ────────────────────────────────────
  spawnParticle(x, y, vx, vy, life, size, color, gravity = 0) {
    if (this.particles.length > 420) this.particles.shift()
    this.particles.push({ x, y, vx, vy, life, max: life, size, color, gravity })
  }

  addFloat(x, y, text, color = '#fff', life = 1.1, size = 17) {
    if (this.floatTexts.length > 40) this.floatTexts.shift()
    this.floatTexts.push({ x, y, text, color, life, max: life, size })
  }

  spawnTrail(p) {
    if (p.type === 'acid') this.spawnParticle(p.x + rand(-3, 3), p.y + rand(-3, 3), rand(-14, 14), rand(8, 36), rand(0.22, 0.42), rand(1.6, 3), 'rgba(170,238,86,.75)', 80)
    else if (p.type === 'bolt') this.spawnParticle(p.x + rand(-3, 3), p.y + rand(-3, 3), rand(-10, 10), rand(-18, 2), rand(0.18, 0.34), rand(1.4, 2.8), 'rgba(255,214,122,.8)', -20)
    else this.spawnParticle(p.x, p.y, rand(-8, 8), rand(-6, 6), rand(0.14, 0.26), rand(1, 2), 'rgba(232,246,255,.7)', 0)
  }

  spawnImpact(x, y, color, n = 8) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), sp = rand(26, 130)
      this.spawnParticle(x + rand(-5, 5), y + rand(-5, 5), Math.cos(a) * sp, Math.sin(a) * sp - 24, rand(0.28, 0.62), rand(1.4, 3.4), color, 180)
    }
  }

  updateEffects(dt) {
    for (const p of this.particles) {
      p.life -= dt
      p.x += p.vx * dt; p.y += p.vy * dt
      p.vy += (p.gravity || 0) * dt
      p.vx *= 1 - 1.4 * dt
    }
    this.particles = this.particles.filter(p => p.life > 0)
    for (const f of this.floatTexts) { f.life -= dt; f.y -= 30 * dt }
    this.floatTexts = this.floatTexts.filter(f => f.life > 0)
    for (const s of this.shocks) s.ttl -= dt
    this.shocks = this.shocks.filter(s => s.ttl > 0)
    for (const m of this.markers) {
      m.ttl -= dt
      if (m.follow) { m.x = m.follow.x; m.y = m.follow.y }
    }
    this.markers = this.markers.filter(m => m.ttl > 0)
    if (this.root.classList.contains('paused')) return
  }

  // ── Special abilities ─────────────────────────────────────
  triggerAbility() {
    if (this.phase !== 'fighting') return
    const list = this.selected.filter(u => !BAD.has(u.state))
    if (!list.length) { this.setHint('Select one of your regiments first, then unleash its ability.'); return }
    let used = 0
    for (const u of list) if (this.tryAbility(u, true)) used++
    if (used && list.length > 1) this.setHint(`${used} war-cries answered!`, 2)
  }

  tryAiAbility(u) {
    if (!u.def.ability || u.abilityCd > 0) return
    const ok = this.tryAbility(u, false)
    if (!ok) u.abilityCd = 0.7
  }

  abilityMult(u) {
    return this.activeMult(u, 'dmg') * this.auraFactor(u) * (u.kind === 'ranged'
      ? (factionOf(u.factionId).rangedMult || 1)
      : (factionOf(u.factionId).meleeMult || 1))
  }

  knockback(target, source, dist) {
    if (!validTarget(target)) return
    let dx = target.x - source.x, dy = target.y - source.y
    const d = Math.hypot(dx, dy) || 1
    dx /= d; dy /= d
    target.x = clamp(target.x + dx * dist, 40, this.W - 40)
    target.y = clamp(target.y + dy * dist, 54, this.H - 42)
    target.moveTarget = null
  }

  launchVolley(u, target, type, count, dmg, splash, spread) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2), r = rand(0, spread)
      const tx = clamp(target.x + Math.cos(a) * r, 30, this.W - 30)
      const ty = clamp(target.y + Math.sin(a) * r, 36, this.H - 30)
      const sx = u.x + u.dir * 14, sy = u.y - 18
      this.projectiles.push({
        side: u.side, factionId: u.factionId, type, sx, sy, x: sx, y: sy, tx, ty, target: null,
        dur: clamp(Math.hypot(tx - sx, ty - sy) / 560, 0.32, 0.8) + (type === 'bolt' ? 0.22 : 0.08) + i * 0.07,
        t: -i * 0.08, dmg, splash, source: u, arc: type === 'bolt' ? 92 : 46,
      })
    }
  }

  tryAbility(u, isPlayer) {
    if (!u || BAD.has(u.state)) return false
    const ab = u.def.ability
    if (!ab) return false
    if (u.abilityCd > 0) {
      if (isPlayer) this.setHint(`${ab.name} is not ready yet — ${Math.ceil(u.abilityCd)}s.`, 1.6)
      return false
    }
    const range = Math.max(ABILITY_RANGE[ab.key] ?? 180, 110)
    const target = this.nearestEnemy(u, range)
    if (!target) {
      if (isPlayer) this.setHint(`No enemy within range for ${ab.name}.`, 1.7)
      return false
    }
    const mult = this.abilityMult(u)
    const fx = this.hooks.sfx
    u.attackAnim = 0.45
    switch (ab.key) {
      case 'frenzy': {
        this.addEffect(u, 'dmg', 1.6, 6)
        this.addEffect(u, 'speed', 1.6, 6)
        this.addFloat(u.x, u.y - 62, 'FEEDING FRENZY!', '#ffd27a', 1.25, 20)
        this.shocks.push({ x: u.x, y: u.y, r0: 14, r1: 82, ttl: 0.5, max: 0.5, color: 'rgba(255,150,84,.8)', width: 2.4, flat: 0.62 })
        for (let i = 0; i < 10; i++) this.spawnParticle(u.x + rand(-20, 20), u.y + rand(-10, 8), rand(-70, 70), rand(-90, -20), rand(0.3, 0.6), rand(1.5, 3), 'rgba(255,170,96,.8)', 140)
        if (fx) fx('frenzy', isPlayer ? 0.85 : 0.4)
        break
      }
      case 'brace': {
        this.addEffect(u, 'taken', 0.35, 6)
        this.addFloat(u.x, u.y - 58, 'IRON HIDE!', '#cfe8ff', 1.25, 20)
        this.shocks.push({ x: u.x, y: u.y, r0: 18, r1: 96, ttl: 0.6, max: 0.6, color: 'rgba(170,224,255,.8)', width: 2.8, flat: 0.62 })
        if (fx) fx('brace', isPlayer ? 0.85 : 0.4)
        break
      }
      case 'warhorn': {
        let n = 0
        for (const a of this.units) {
          if (a.side !== u.side || BAD.has(a.state)) continue
          if (Math.hypot(a.x - u.x, a.y - u.y) > 210) continue
          a.morale = Math.min(a.maxMorale, a.morale + 30)
          this.addEffect(a, 'dmg', 1.25, 7)
          n++
          if (a !== u) this.addFloat(a.x, a.y - 52, '+30', '#ffe09a', 0.95, 15)
        }
        this.addFloat(u.x, u.y - 62, `${(ab.name || 'War Horn').toUpperCase()}!`, '#ffe09a', 1.35, 21)
        this.shocks.push({ x: u.x, y: u.y, r0: 18, r1: 210, ttl: 0.72, max: 0.72, color: 'rgba(255,214,130,.55)', width: 3, flat: 0.62 })
        if (fx) fx('warhorn', isPlayer ? 0.9 : 0.45)
        break
      }
      case 'gore': {
        this.dealDamage(target, 92 * mult, u, 'ability')
        this.knockback(target, u, 78)
        this.shocks.push({ x: target.x, y: target.y, r0: 12, r1: 70, ttl: 0.4, max: 0.4, color: 'rgba(255,210,140,.85)', width: 2.6, flat: 0.62 })
        this.addFloat(target.x, target.y - 54, 'GORED!', '#ffd28a', 1.1, 19)
        this.spawnImpact(target.x, target.y, 'rgba(255,224,170,.85)', 10)
        if (fx) fx('gore', isPlayer ? 0.9 : 0.45)
        break
      }
      case 'rampage': {
        const dir = target.x >= u.x ? 1 : -1
        u.x = clamp(target.x - dir * (u.radius + target.radius) * 0.72, 36, this.W - 36)
        u.y = target.y
        u.dir = dir
        this.dealDamage(target, 108 * mult, u, 'ability')
        this.knockback(target, u, 92)
        this.shocks.push({ x: target.x, y: target.y, r0: 14, r1: 86, ttl: 0.45, max: 0.45, color: 'rgba(255,150,96,.85)', width: 2.8, flat: 0.62 })
        this.addFloat(target.x, target.y - 56, `${(ab.name || 'Bull Rush').toUpperCase()}!`, '#ffb27a', 1.15, 20)
        this.spawnImpact(target.x, target.y, 'rgba(255,190,140,.85)', 12)
        if (fx) fx('rampage', isPlayer ? 0.9 : 0.45)
        break
      }
      case 'dive': {
        const dir = target.x >= u.x ? 1 : -1
        u.x = clamp(target.x - dir * 46, 36, this.W - 36)
        u.y = target.y - 26
        u.dir = dir
        this.dealDamage(target, 58 * mult, u, 'ability')
        this.knockback(target, u, 44)
        this.shocks.push({ x: target.x, y: target.y, r0: 10, r1: 64, ttl: 0.4, max: 0.4, color: 'rgba(190,228,255,.85)', width: 2.4, flat: 0.62 })
        this.addFloat(target.x, target.y - 54, `${(ab.name || 'Dive Bomb').toUpperCase()}!`, '#cfeaff', 1.1, 18)
        this.spawnImpact(target.x, target.y, 'rgba(214,240,255,.85)', 9)
        if (fx) fx('dive', isPlayer ? 0.9 : 0.45)
        break
      }
      case 'thagomize': {
        const R = 112
        for (const e of this.units) {
          if (e.side === u.side || BAD.has(e.state)) continue
          const d = Math.hypot(e.x - u.x, e.y - u.y)
          if (d <= R + e.halfH * 0.25) {
            this.dealDamage(e, 48 * mult, u, 'ability')
            this.knockback(e, u, 52)
            this.addFloat(e.x, e.y - 50, 'WHACK!', '#ffe0a6', 0.9, 16)
          }
        }
        this.shocks.push({ x: u.x, y: u.y, r0: 16, r1: R, ttl: 0.5, max: 0.5, color: 'rgba(255,224,150,.8)', width: 3, flat: 0.62, fill: 'rgba(255,224,150,.10)' })
        this.addFloat(u.x, u.y - 60, 'THAGOMIZER!', '#ffe0a6', 1.2, 20)
        if (fx) fx('thagomize', isPlayer ? 0.9 : 0.45)
        break
      }
      case 'quake': {
        const R = 150
        const tx = target.x, ty = target.y
        for (const e of this.units) {
          if (e.side === u.side || BAD.has(e.state)) continue
          const d = Math.hypot(e.x - tx, e.y - ty)
          if (d <= R + e.halfH * 0.2) {
            this.dealDamage(e, 68 * mult, u, 'ability')
            this.knockback(e, { x: tx, y: ty }, 58)
          }
        }
        this.shocks.push({ x: tx, y: ty, r0: 16, r1: R, ttl: 0.65, max: 0.65, color: 'rgba(244,208,140,.85)', width: 3.4, flat: 0.58, fill: 'rgba(244,208,140,.12)' })
        this.shocks.push({ x: tx, y: ty, r0: 8, r1: R * 0.6, ttl: 0.45, max: 0.45, color: 'rgba(255,240,205,.65)', width: 2, flat: 0.58 })
        this.spawnImpact(tx, ty, 'rgba(214,190,150,.85)', 16)
        this.addFloat(u.x, u.y - 64, `${(ab.name || 'Titan Stomp').toUpperCase()}!`, '#f4d49a', 1.3, 21)
        if (fx) fx('quake', isPlayer ? 0.95 : 0.5)
        break
      }
      case 'roar': {
        const R = 200
        for (const e of this.units) {
          if (e.side === u.side || BAD.has(e.state)) continue
          if (Math.hypot(e.x - u.x, e.y - u.y) > R) continue
          e.morale -= 32
          this.addEffect(e, 'dmg', 0.75, 6)
          this.addFloat(e.x, e.y - 52, '-32 MORALE', '#ff9e8a', 1.05, 16)
          if (e.morale <= 0) this.routUnit(e)
        }
        this.shocks.push({ x: u.x, y: u.y, r0: 24, r1: R, ttl: 0.75, max: 0.75, color: 'rgba(255,130,96,.75)', width: 3.6, flat: 0.62 })
        this.shocks.push({ x: u.x, y: u.y, r0: 10, r1: R * 0.72, ttl: 0.55, max: 0.55, color: 'rgba(255,196,150,.55)', width: 2, flat: 0.62 })
        this.addFloat(u.x, u.y - 70, `${(ab.name || 'Terrifying Roar').toUpperCase()}!`, '#ffb48e', 1.4, 23)
        if (fx) fx('roar', isPlayer ? 0.95 : 0.5)
        break
      }
      case 'acid_volley': {
        this.launchVolley(u, target, 'acid', 3, 29 * mult, 48, 36)
        this.addFloat(u.x, u.y - 58, 'ACID VOLLEY!', '#c8f27a', 1.2, 19)
        if (fx) fx('spit', isPlayer ? 0.9 : 0.45)
        break
      }
      case 'sky_barrage': {
        this.launchVolley(u, target, 'bolt', 5, 42 * mult, 56, 54)
        this.addFloat(u.x, u.y - 64, `${(ab.name || 'Sky Barrage').toUpperCase()}!`, '#ffe2a0', 1.3, 20)
        if (fx) fx('bolt', isPlayer ? 0.9 : 0.45)
        break
      }
      default:
        return false
    }
    u.abilityCd = ab.cd
    if (isPlayer) this.setHint(`${ab.name}!`, 2)
    return true
  }

  // ── End of battle ─────────────────────────────────────────
  sidePower(side) {
    let s = 0
    for (const u of this.units) {
      if (u.side !== side || u.state === 'dead' || u.state === 'escaped') continue
      s += u.def.power * Math.max(0, u.hp / u.maxHp)
    }
    return s
  }

  countActive(side) {
    return this.units.filter(u => u.side === side && !BAD.has(u.state)).length
  }

  sideMorale(side) {
    let sum = 0, max = 0
    for (const u of this.units) {
      if (u.side !== side || BAD.has(u.state) || u.state === 'dead') continue
      sum += Math.max(0, u.morale); max += u.maxMorale
    }
    return max > 0 ? clamp(sum / max, 0, 1) : 0
  }

  checkBattleEnd() {
    if (this.phase !== 'fighting') return
    const pActive = this.countActive('player')
    const eActive = this.countActive('enemy')
    const timeUp = this.t > 165
    if (pActive > 0 && eActive > 0 && !timeUp) return
    let winner
    if (pActive === 0 && eActive === 0) winner = this.sidePower('player') >= this.sidePower('enemy') ? 'player' : 'enemy'
    else if (pActive === 0) winner = 'enemy'
    else if (eActive === 0) winner = 'player'
    else {
      const pr = this.sidePower('player') / Math.max(1, this.initial.playerHp)
      const er = this.sidePower('enemy') / Math.max(1, this.initial.enemyHp)
      winner = pr >= er ? 'player' : 'enemy'
    }
    this.endBattle(winner, timeUp && pActive > 0 && eActive > 0 ? 'time' : 'field')
  }

  endBattle(winner, reason = 'field') {
    if (this.phase === 'ended') return
    this.phase = 'ended'
    this.endedAt = performance.now()
    this.paused = false
    this.root.classList.remove('paused')
    this.root.dataset.phase = 'ended'
    const banner = document.getElementById('battle-banner')
    if (banner) banner.classList.add('hidden')
    const playerWon = winner === 'player'
    const survivors = {}
    for (const u of this.units) {
      const pct = clamp(u.hp / Math.max(1, u.maxHp), 0, 1)
      let hp = 0
      if (u.state === 'dead' || u.hp <= 0) hp = 0
      else if (u.state === 'escaped') hp = clamp(Math.round(pct * 100 * 0.5), 10, 100)
      else if (u.state === 'routing') hp = playerWon === (u.side === 'player') ? clamp(Math.round(pct * 100 * 0.4), 10, 100) : 0
      else hp = clamp(Math.round(pct * 100), 0, 100)
      survivors[u.key] = hp >= 10 ? hp : 0
    }
    const attackerWon = playerWon ? this.playerIsAttacker : !this.playerIsAttacker
    const stats = {
      duration: this.t,
      playerDealt: Math.round(this.units.filter(u => u.side === 'player').reduce((s, u) => s + u.stat.dealt, 0)),
      playerKills: this.units.filter(u => u.side === 'player').reduce((s, u) => s + u.stat.kills, 0),
      playerRouted: this.units.filter(u => u.side === 'player').reduce((s, u) => s + u.stat.routed, 0),
      enemyDealt: Math.round(this.units.filter(u => u.side === 'enemy').reduce((s, u) => s + u.stat.dealt, 0)),
      enemyKills: this.units.filter(u => u.side === 'enemy').reduce((s, u) => s + u.stat.kills, 0),
    }
    this.result = {
      winner: attackerWon ? 'attacker' : 'defender',
      survivors, reason, playerWon, auto: false, stats,
    }
    this.selected = []
    this.populateEndScreen(playerWon, reason, stats)
    if (this.hooks.sfx) this.hooks.sfx(playerWon ? 'victory' : 'defeat')
    this.updateTraySelection()
    this.renderSelectedPanel()
    this.updateHud()
  }

  populateEndScreen(playerWon, reason, stats) {
    const box = document.getElementById('b-end-content')
    const overlay = document.getElementById('battle-end')
    const btn = document.getElementById('b-continue-btn')
    if (!box || !overlay) return
    const cf = factionOf(this.playerFaction), ef = factionOf(this.enemyFaction)
    const pRemain = Math.max(0, Math.round(this.sidePower('player')))
    const eRemain = Math.max(0, Math.round(this.sidePower('enemy')))
    const pTotal = Math.max(1, Math.round(this.initial.playerHp))
    const eTotal = Math.max(1, Math.round(this.initial.enemyHp))
    const pPct = clamp(Math.round(pRemain / pTotal * 100), 0, 100)
    const ePct = clamp(Math.round(eRemain / eTotal * 100), 0, 100)
    const title = playerWon ? (reason === 'retreat' ? 'WITHDRAWAL' : reason === 'time' ? 'HELD THE FIELD' : 'VICTORY') : (reason === 'retreat' ? 'RETREAT' : reason === 'time' ? 'DRIVEN OFF' : 'DEFEAT')
    const cls = playerWon ? 'win' : 'loss'
    const winLabel = playerWon ? cf.name : ef.name
    const mins = Math.floor(stats.duration / 60), secs = Math.floor(stats.duration % 60)
    const sub = playerWon
      ? (this.playerIsAttacker
        ? `The defenders of ${this.cfg.regionName} are broken. ${this.cfg.regionName} will be claimed for the ${cf.name}.`
        : `The ${ef.name} warband breaks against your lines. ${this.cfg.regionName} holds.`)
      : (this.playerIsAttacker
        ? `Your host is thrown back from ${this.cfg.regionName}. The survivors fall back to ${REGION_MAP[this.cfg.fromRegionId]?.name || 'the border'}.`
        : `The ${this.cfg.regionName} garrison is scattered and the province falls to the ${ef.name}.`)
    const playerUnits = this.playerRoster.filter(e => e.hp > 0).map(e => {
      const u = this.units.find(x => x.key === e.key && x.side === 'player')
      const hp = u ? clamp(Math.round(u.hp / Math.max(1, u.maxHp) * 100), 0, 100) : 0
      const alive = u && u.state !== 'dead'
      const U = UNITS[e.type]
      return `<div class="be-unit ${alive ? '' : 'is-lost'}">
        <img src="${dinoPortrait(e.type, this.playerFaction, { w: 104, h: 68, size: 'tray' })}" alt="">
        <div><b>${U.name}</b><span>${alive ? hp + '% strength' : (u?.state === 'routing' ? 'Routed' : 'Slain')}</span><span class="be-mini"><i style="width:${alive ? hp : 0}%"></i></span></div>
      </div>`
    }).join('')
    box.innerHTML = `
      <div class="be-eyebrow ${cls}">${themeName(this.cfg.biome)} · Battle for ${this.cfg.regionName}</div>
      <h2 class="be-title ${cls}">${title}</h2>
      <p class="be-sub">${sub}</p>
      <div class="be-bars">
        <div class="be-bar-row"><span>${cf.short}</span><div class="be-bar"><i class="${cls}" style="width:${pPct}%"></i></div><em>${pPct}%</em></div>
        <div class="be-bar-row"><span>${ef.short}</span><div class="be-bar enemy"><i style="width:${ePct}%"></i></div><em>${ePct}%</em></div>
      </div>
      <div class="be-stats">
        <div><b>${stats.playerKills}</b><span>Regiments broken</span></div>
        <div><b>${stats.playerDealt.toLocaleString()}</b><span>Damage dealt</span></div>
        <div><b>${mins}:${String(secs).padStart(2, '0')}</b><span>Battle length</span></div>
        <div><b>${playerUnits.split('class="be-unit').length - 1}</b><span>Regiments on field</span></div>
      </div>
      <div class="be-roster">${playerUnits}</div>
      <div class="be-foot">${winLabel} ${playerWon ? 'carries the day.' : 'holds the field.'}</div>`
    if (btn) {
      btn.textContent = playerWon
        ? (this.playerIsAttacker ? 'Claim the Province' : 'Hold the Line')
        : (this.playerIsAttacker ? 'Return to Campaign' : 'Survey the Ruins')
      btn.classList.toggle('btn-primary', playerWon)
      btn.classList.toggle('btn-ghost', !playerWon)
    }
    overlay.classList.remove('hidden')
  }

  finish() {
    if (this.finished) return
    if (this.phase !== 'ended' || !this.result) return
    this.finished = true
    const result = this.result
    this.dispose()
    if (this.hooks.onFinish) this.hooks.onFinish(result)
  }

  dispose() {
    this.disposed = true
    if (this.raf) cancelAnimationFrame(this.raf)
    if (this._bannerTimeout) clearTimeout(this._bannerTimeout)
    try { this.ac.abort() } catch { /* ignore */ }
    const briefEl = document.getElementById('battle-briefing')
    if (briefEl) briefEl.classList.add('hidden')
    const endEl = document.getElementById('battle-end')
    if (endEl) endEl.classList.add('hidden')
    const bannerEl = document.getElementById('battle-banner')
    if (bannerEl) bannerEl.classList.add('hidden')
    this.root.classList.add('hidden')
    this.root.classList.remove('paused')
    if (this.root.dataset) delete this.root.dataset.phase
    document.body.classList.remove('in-battle')
  }

  // ── Hints, banner & HUD ──────────────────────────────────
  defaultHintText() {
    return this.isPortrait
      ? 'Tap a regiment, then tap the field to march or tap an enemy to attack.'
      : 'Click a regiment, then click the field to march or an enemy to attack. Right-click also orders. Drag to box-select.'
  }

  setHint(text, seconds = 2.8) {
    const el = document.getElementById('b-hint')
    if (el) el.textContent = text
    this.abilityHintTimer = seconds
  }

  restoreHint() {
    this.abilityHintTimer = 0
    const el = document.getElementById('b-hint')
    if (el) el.textContent = this.defaultHintText()
  }

  showBanner(sub, title, ms = 1900) {
    const el = document.getElementById('battle-banner')
    const subEl = document.getElementById('b-banner-sub')
    const titleEl = document.getElementById('b-banner-title')
    if (!el) return
    if (subEl) subEl.textContent = sub || ''
    if (titleEl) titleEl.textContent = title || ''
    el.classList.remove('hidden', 'show')
    // Force a reflow so the animation replays for consecutive banners.
    void el.offsetWidth
    el.classList.add('show')
    if (this._bannerTimeout) clearTimeout(this._bannerTimeout)
    this._bannerTimeout = setTimeout(() => {
      el.classList.remove('show')
      el.classList.add('hidden')
    }, ms)
  }

  stateLabel(u) {
    switch (u.state) {
      case 'moving': return 'Marching'
      case 'approaching': return 'Advancing'
      case 'fighting': return 'In Melee'
      case 'firing': return 'Firing'
      case 'routing': return 'Routing!'
      case 'dead': return 'Slain'
      case 'escaped': return 'Fled'
      default: return 'Ready'
    }
  }

  rebuildTray() {
    const tray = document.getElementById('unit-tray')
    if (!tray) return
    this.trayEl = tray
    this.trayBuilt = true
    this.trayDirty = false
    const list = this.units.filter(u => u.side === 'player')
    tray.innerHTML = list.map(u => {
      const f = factionOf(u.factionId)
      const hp = clamp(u.hp / Math.max(1, u.maxHp), 0, 1)
      const mo = clamp(u.morale / Math.max(1, u.maxMorale), 0, 1)
      const cls = [this.selected.includes(u) ? 'selected' : '', u.def.general ? 'is-general' : '', u.state === 'dead' || u.state === 'escaped' ? 'is-dead' : '', u.state === 'routing' ? 'is-routing' : ''].filter(Boolean).join(' ')
      return `<button class="u-card ${cls}" data-uid="${u.uid}" type="button" style="--fcol:${f.bright || f.color}" aria-label="${u.def.name}">
        <span class="u-card-art"><img src="${dinoPortrait(u.type, u.factionId, { w: 104, h: 68, size: 'tray' })}" alt="" draggable="false"><span class="u-tier">${u.def.general ? 'GEN' : `T${u.def.tier}`}</span></span>
        <span class="u-card-info">
          <b class="u-name">${u.def.name}</b>
          <span class="u-role">${u.def.role}</span>
          <span class="u-bars"><span class="u-hp"><i style="width:${(hp * 100).toFixed(1)}%"></i></span><span class="u-mo"><i style="width:${(mo * 100).toFixed(1)}%"></i></span></span>
        </span>
        <span class="u-state">${this.stateLabel(u)}</span>
      </button>`
    }).join('')
  }

  updateTrayCard(u) {
    if (!this.trayEl) return
    const card = this.trayEl.querySelector(`.u-card[data-uid="${u.uid}"]`)
    if (!card) return
    const hp = clamp(u.hp / Math.max(1, u.maxHp), 0, 1)
    const mo = clamp(u.morale / Math.max(1, u.maxMorale), 0, 1)
    const hpBar = card.querySelector('.u-hp > i')
    const moBar = card.querySelector('.u-mo > i')
    if (hpBar) hpBar.style.width = (hp * 100).toFixed(1) + '%'
    if (moBar) moBar.style.width = (mo * 100).toFixed(1) + '%'
    const stateEl = card.querySelector('.u-state')
    const label = this.stateLabel(u)
    if (stateEl && stateEl.textContent !== label) stateEl.textContent = label
    card.classList.toggle('is-dead', u.state === 'dead' || u.state === 'escaped')
    card.classList.toggle('is-routing', u.state === 'routing')
    card.classList.toggle('is-low', hp > 0 && hp < 0.34)
  }

  updateTraySelection() {
    if (!this.trayEl) return
    for (const card of this.trayEl.querySelectorAll('.u-card')) {
      const u = this.units.find(x => x.uid === card.dataset.uid)
      card.classList.toggle('selected', !!u && this.selected.includes(u))
    }
  }

  renderSelectedPanel() {
    const el = document.getElementById('selected-panel')
    if (!el) return
    const active = this.selected.filter(u => !BAD.has(u.state))
    const u = active[active.length - 1] || this.selected[this.selected.length - 1]
    if (!u) {
      el.innerHTML = `<div class="sp-empty"><span>No regiment selected</span><em>Tap or click a regiment, drag a box around several, or press <kbd>E</kbd> to select all.</em></div>`
      return
    }
    const f = factionOf(u.factionId)
    const ab = u.def.ability || { name: 'No ability', desc: '—' }
    const auraNote = u.def.aura?.label ? ` · ${u.def.aura.label}.` : ''
    el.innerHTML = `<div class="sp-card ${u.def.general ? 'is-general' : ''}" style="--fcol:${f.bright || f.color}">
      <div class="sp-portrait"><img src="${dinoPortrait(u.type, u.factionId)}" alt="" draggable="false"></div>
      <div class="sp-main">
        <div class="sp-eyebrow">${active.length > 1 ? `${active.length} REGIMENTS SELECTED` : `${u.def.role} · TIER ${u.def.tier}`}</div>
        <div class="sp-name">${active.length > 1 ? u.def.name + ' + ' + (active.length - 1) + ' more' : u.def.name}</div>
        <div class="sp-bar"><span>Strength</span><span class="sp-track hp"><i id="sp-hp-fill"></i></span><em id="sp-hp-text"></em></div>
        <div class="sp-bar"><span>Morale</span><span class="sp-track mo"><i id="sp-morale-fill"></i></span><em id="sp-morale-text"></em></div>
      </div>
      <div class="sp-ability" id="sp-ability">
        <div class="sp-ab-head"><span class="sp-ab-key">Q</span><b>${ab.name}</b><span class="sp-ab-cd" id="sp-ab-cd">Ready</span></div>
        <p>${ab.desc || ''}${auraNote}</p>
        <div class="sp-ab-state" id="sp-ab-state"></div>
      </div>
    </div>`
  }

  updateHud() {
    if (!this.trayBuilt) this.rebuildTray()
    const pp = this.sidePower('player'), ep = this.sidePower('enemy')
    const pf = document.getElementById('b-player-bar')
    const ef = document.getElementById('b-enemy-bar')
    if (pf) pf.style.width = (clamp(pp / Math.max(1, this.initial.playerHp), 0, 1) * 100).toFixed(1) + '%'
    if (ef) ef.style.width = (clamp(ep / Math.max(1, this.initial.enemyHp), 0, 1) * 100).toFixed(1) + '%'
    const pa = this.countActive('player'), ea = this.countActive('enemy')
    const pTotal = this.units.filter(u => u.side === 'player').length
    const eTotal = this.units.filter(u => u.side === 'enemy').length
    const pc = document.getElementById('b-player-count'); if (pc) pc.textContent = `${pa}/${pTotal} fighting`
    const ec = document.getElementById('b-enemy-count'); if (ec) ec.textContent = `${ea}/${eTotal} fighting`
    const pm = document.getElementById('b-player-morale'); if (pm) pm.style.width = (this.sideMorale('player') * 100).toFixed(0) + '%'
    const em = document.getElementById('b-enemy-morale'); if (em) em.style.width = (this.sideMorale('enemy') * 100).toFixed(0) + '%'

    for (const u of this.units) if (u.side === 'player') this.updateTrayCard(u)

    const active = this.selected.filter(u => !BAD.has(u.state))
    const u = active[active.length - 1] || this.selected[this.selected.length - 1]
    const btn = document.getElementById('b-ability-btn')
    const abBtn = document.getElementById('b-ability-btn-top')
    if (u) {
      const hp = clamp(u.hp / Math.max(1, u.maxHp), 0, 1)
      const mo = clamp(u.morale / Math.max(1, u.maxMorale), 0, 1)
      const hpF = document.getElementById('sp-hp-fill'); if (hpF) hpF.style.width = (hp * 100).toFixed(1) + '%'
      const moF = document.getElementById('sp-morale-fill'); if (moF) moF.style.width = (mo * 100).toFixed(1) + '%'
      const hpT = document.getElementById('sp-hp-text'); if (hpT) hpT.textContent = Math.round(hp * 100) + '%'
      const moT = document.getElementById('sp-morale-text'); if (moT) moT.textContent = Math.round(mo * 100) + '%'
      const ready = u.abilityCd <= 0
      const cdT = document.getElementById('sp-ab-cd'); if (cdT) { cdT.textContent = ready ? 'Ready' : Math.ceil(u.abilityCd) + 's'; cdT.classList.toggle('ready', ready) }
      const el = document.getElementById('sp-ability'); if (el) el.classList.toggle('cooling', !ready)
      const st = document.getElementById('sp-ab-state'); if (st) st.textContent = active.length > 1 ? `Ready on ${active.filter(x => x.abilityCd <= 0).length} of ${active.length} selected` : this.stateLabel(u)
      const label = u.def.ability ? `Q · ${u.def.ability.name}` : 'Q · No Ability'
      const suffix = ready ? '' : ` (${Math.ceil(u.abilityCd)}s)`
      if (btn) {
        const text = label + suffix
        if (btn.textContent !== text) btn.textContent = text
        btn.classList.toggle('is-cooling', !ready)
      }
    } else if (btn) {
      const text = 'Q · Special Ability'
      if (btn.textContent !== text) btn.textContent = text
      btn.classList.add('is-cooling')
    }
    if (abBtn) abBtn.disabled = !u
  }

  // ── Rendering ─────────────────────────────────────────────
  drawMarkers(ctx) {
    for (const m of this.markers) {
      const k = clamp(m.ttl / m.max, 0, 1)
      const grow = 1 - k
      ctx.save()
      ctx.globalAlpha = 0.35 + 0.65 * k
      ctx.strokeStyle = `rgba(${m.color}, ${0.85 * k + 0.1})`
      ctx.lineWidth = 2.4
      const r = 12 + grow * 18
      ctx.beginPath(); ctx.ellipse(m.x, m.y, r, r * 0.62, 0, 0, Math.PI * 2); ctx.stroke()
      if (m.type === 'attack') {
        ctx.beginPath(); ctx.ellipse(m.x, m.y, r * 0.55, r * 0.62 * 0.55, 0, 0, Math.PI * 2); ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(m.x - r * 0.42, m.y); ctx.lineTo(m.x + r * 0.42, m.y)
        ctx.moveTo(m.x, m.y - r * 0.42); ctx.lineTo(m.x, m.y + r * 0.42)
        ctx.stroke()
      }
      ctx.restore()
    }
  }

  drawUnit(ctx, u, t) {
    const ds = MODEL_SCALE * u.def.size
    const flying = !!u.def.flying
    if (u.state === 'dead') {
      ctx.save()
      ctx.globalAlpha = 0.34
      drawDino(ctx, u.type, u.x, u.y + 8, u.dir, ds * 0.94, t, u.phase || 0, { pal: u.pal, rotate: (u.dir > 0 ? 1 : -1) * 1.32 })
      ctx.restore()
      return
    }
    if (u.state === 'escaped') return
    // Shadow
    drawDinoShadow(ctx, u.x + (flying ? 6 : 0), u.y + (flying ? 26 : 17 * ds), ds * (flying ? 1.45 : 1.25), flying)
    // Selection & hover rings
    const isSel = this.selected.includes(u)
    const isHover = this.hoverUnit === u
    if (isSel || isHover) {
      ctx.save()
      const pulse = 0.5 + 0.5 * Math.sin(t * 5 + u.x * 0.02)
      const rx = u.visW * 0.62 + 6 + pulse * 3
      const ry = u.visH * 0.48 + 4 + pulse * 1.5
      ctx.beginPath(); ctx.ellipse(u.x, u.y + (flying ? 26 : 15 * ds), rx, ry, 0, 0, Math.PI * 2)
      if (isSel) {
        ctx.fillStyle = `rgba(255, 214, 130, ${0.10 + pulse * 0.06})`
        ctx.fill()
        ctx.strokeStyle = `rgba(255, 220, 150, ${0.72 + pulse * 0.28})`; ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.lineDashOffset = -t * 14
        ctx.stroke(); ctx.setLineDash([])
      } else {
        ctx.strokeStyle = 'rgba(255, 246, 220, 0.42)'; ctx.lineWidth = 1.4; ctx.stroke()
      }
      ctx.restore()
    }
    // Hit flash aura
    if (u.hitFlash > 0) {
      ctx.save()
      ctx.globalAlpha = clamp(u.hitFlash * 5, 0, 0.5)
      ctx.fillStyle = u.side === 'player' ? 'rgba(255,160,120,.8)' : 'rgba(255,230,180,.8)'
      ctx.beginPath(); ctx.ellipse(u.x, u.y - 2, 30 * ds + 6, 22 * ds + 4, 0, 0, Math.PI * 2); ctx.fill()
      ctx.restore()
    }
    const moving = u.state === 'moving' || u.state === 'approaching' || u.state === 'routing'
    drawDino(ctx, u.type, u.x, u.y, u.dir, ds, t, (u.phase || 0) + u.x * 0.011, {
      pal: u.pal, moving, attacking: u.attackAnim > 0.02,
    })

    // Overhead strength & morale bars
    const bw = clamp((u.halfW * 2) * 0.72, 44, 104)
    const bx = u.x - bw / 2
    const by = u.y - u.halfH - ds * 46 - 22
    const hp = clamp(u.hp / Math.max(1, u.maxHp), 0, 1)
    const mo = clamp(u.morale / Math.max(1, u.maxMorale), 0, 1)
    ctx.save()
    ctx.fillStyle = 'rgba(6, 12, 11, 0.72)'
    ctx.fillRect(bx - 1, by - 1, bw + 2, 7)
    ctx.fillStyle = hp > 0.5 ? (u.side === 'player' ? '#86df9a' : '#e9695a') : hp > 0.25 ? '#ecc15e' : '#ff8a5c'
    ctx.fillRect(bx, by, bw * hp, 4)
    ctx.fillStyle = 'rgba(6, 12, 11, 0.66)'
    ctx.fillRect(bx - 1, by + 6, bw + 2, 3)
    ctx.fillStyle = u.state === 'routing' ? '#ff7d6b' : (u.side === 'player' ? '#f1d08a' : '#d99a86')
    ctx.fillRect(bx, by + 7, bw * mo, 1.6)
    ctx.strokeStyle = u.side === 'player' ? 'rgba(255, 220, 150, 0.35)' : 'rgba(255, 150, 130, 0.30)'
    ctx.lineWidth = 0.8
    ctx.strokeRect(bx - 1, by - 1, bw + 2, 7)

    // Routing marker
    if (u.state === 'routing') {
      ctx.font = '700 12px "Barlow Condensed", sans-serif'
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,8,6,.85)'
      ctx.strokeText('ROUTING!', u.x, by - 9)
      ctx.fillStyle = '#ff9d8a'
      ctx.fillText('ROUTING!', u.x, by - 9)
    }
    // Name plate on hover or selection
    if (isHover || isSel) {
      const name = u.def.name.toUpperCase()
      ctx.font = '600 11px "Barlow Condensed", sans-serif'
      const tw = ctx.measureText(name).width + 16
      const ny = by - (u.state === 'routing' ? 24 : 10)
      ctx.fillStyle = 'rgba(8, 15, 13, 0.86)'
      ctx.beginPath()
      const r = 4, nx = u.x - tw / 2, nh = 17
      ctx.moveTo(nx + r, ny - nh / 2); ctx.lineTo(nx + tw - r, ny - nh / 2); ctx.quadraticCurveTo(nx + tw, ny - nh / 2, nx + tw, ny - nh / 2 + r)
      ctx.lineTo(nx + tw, ny + nh / 2 - r); ctx.quadraticCurveTo(nx + tw, ny + nh / 2, nx + tw - r, ny + nh / 2)
      ctx.lineTo(nx + r, ny + nh / 2); ctx.quadraticCurveTo(nx, ny + nh / 2, nx, ny + nh / 2 - r)
      ctx.lineTo(nx, ny - nh / 2 + r); ctx.quadraticCurveTo(nx, ny - nh / 2, nx + r, ny - nh / 2); ctx.closePath(); ctx.fill()
      ctx.strokeStyle = u.side === 'player' ? 'rgba(255,220,150,.6)' : 'rgba(255,150,130,.55)'; ctx.lineWidth = 1; ctx.stroke()
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillStyle = u.side === 'player' ? '#ffe6b6' : '#ffd0c2'
      ctx.fillText(name, u.x, ny + 0.5)
    }
    ctx.restore()
  }

  draw() {
    const ctx = this.ctx
    const cw = this.canvas.width, ch = this.canvas.height
    if (!cw || !ch) return
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, cw, ch)
    ctx.fillStyle = '#07110f'
    ctx.fillRect(0, 0, cw, ch)
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    // Baked world backdrop (extends BAKE_BLEED beyond the tactical field)
    if (this.background) {
      const [bx0, by0] = this.w2s(-BAKE_BLEED, -BAKE_BLEED)
      const [bx1, by1] = this.w2s(this.W + BAKE_BLEED, this.H + BAKE_BLEED)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(this.background, bx0, by0, bx1 - bx0, by1 - by0)
    }

    const t = this.animT || 0
    ctx.save()
    ctx.translate(this.ox, this.oy)
    ctx.scale(this.scale, this.scale)
    drawAmbientMotes(ctx, this.W, this.H, t, this.cfg.biome, this.dpr)
    this.drawMarkers(ctx)

    // Ground unit shadows are drawn with the units below; sort ground units by depth, flying last.
    const sorted = [...this.units].sort((a, b) => {
      const af = a.def.flying ? 1 : 0, bf = b.def.flying ? 1 : 0
      if (af !== bf) return af - bf
      return a.y - b.y
    })

    // Faint field border carving out the tactical arena
    ctx.save()
    ctx.strokeStyle = 'rgba(255, 238, 200, 0.10)'
    ctx.lineWidth = 2
    ctx.setLineDash([10, 10])
    ctx.strokeRect(14, 22, this.W - 28, this.H - 40)
    ctx.setLineDash([])
    ctx.restore()

    for (const u of sorted) this.drawUnit(ctx, u, t)

    // Projectiles
    for (const p of this.projectiles) {
      ctx.save()
      if (p.type === 'acid') {
        ctx.shadowColor = 'rgba(170, 240, 88, .95)'; ctx.shadowBlur = 14
        ctx.fillStyle = '#b9f25e'
        ctx.beginPath(); ctx.arc(p.x, p.y, 4.4, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = 'rgba(240,255,190,.9)'
        ctx.beginPath(); ctx.arc(p.x - 1.2, p.y - 1.2, 1.5, 0, Math.PI * 2); ctx.fill()
      } else if (p.type === 'bolt') {
        ctx.shadowColor = 'rgba(255, 205, 110, .95)'; ctx.shadowBlur = 16
        ctx.strokeStyle = '#ffe3a2'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'
        const a = Math.atan2(p.ty - p.sy, p.tx - p.sx)
        ctx.beginPath(); ctx.moveTo(p.x - Math.cos(a) * 16, p.y - Math.sin(a) * 16); ctx.lineTo(p.x + Math.cos(a) * 4, p.y + Math.sin(a) * 4); ctx.stroke()
        ctx.fillStyle = '#fff4d2'; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill()
      } else {
        ctx.shadowColor = 'rgba(210, 240, 255, .9)'; ctx.shadowBlur = 8
        ctx.strokeStyle = '#eaf7ff'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'
        const a = Math.atan2(p.ty - p.sy, p.tx - p.sx)
        ctx.beginPath(); ctx.moveTo(p.x - Math.cos(a) * 10, p.y - Math.sin(a) * 10); ctx.lineTo(p.x, p.y); ctx.stroke()
      }
      ctx.restore()
    }

    // Shockwave rings
    for (const s of this.shocks) {
      const k = clamp(1 - s.ttl / s.max, 0, 1)
      const rx = s.r0 + (s.r1 - s.r0) * (1 - Math.pow(1 - k, 2))
      const ry = rx * (s.flat || 0.62)
      ctx.save()
      ctx.globalAlpha = clamp(1 - k, 0, 1)
      ctx.beginPath(); ctx.ellipse(s.x, s.y, rx, ry, 0, 0, Math.PI * 2)
      if (s.fill) { ctx.fillStyle = s.fill; ctx.fill() }
      ctx.strokeStyle = s.color; ctx.lineWidth = s.width || 2.4; ctx.stroke()
      ctx.restore()
    }

    // Particles
    for (const p of this.particles) {
      const k = clamp(p.life / p.max, 0, 1)
      ctx.save()
      ctx.globalAlpha = k
      ctx.fillStyle = p.color
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * k), 0, Math.PI * 2); ctx.fill()
      ctx.restore()
    }

    // Floating combat text
    for (const f of this.floatTexts) {
      const a = clamp(f.life / Math.min(0.45, f.max), 0, 1)
      ctx.save()
      ctx.globalAlpha = a
      ctx.font = `700 ${f.size || 17}px "Barlow Condensed", "Arial Narrow", sans-serif`
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(9, 8, 6, 0.82)'
      ctx.strokeText(f.text, f.x, f.y)
      ctx.fillStyle = f.color
      ctx.fillText(f.text, f.x, f.y)
      ctx.restore()
    }
    ctx.restore()

    // Soft screen vignette to seat the HUD
    const vg = ctx.createRadialGradient(this.vw / 2, this.vh / 2, Math.min(this.vw, this.vh) * 0.36, this.vw / 2, this.vh / 2, Math.max(this.vw, this.vh) * 0.72)
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2, 7, 6, 0.5)')
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, this.vw, this.vh)
  }
}

function lerp(a, b, k) { return a + (b - a) * k }
function rgbaCol(hex, a) {
  const n = parseInt(hex.replace('#', ''), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}
function themeName(biome) {
  return (THEMES[biome] || THEMES.forest).name
}
