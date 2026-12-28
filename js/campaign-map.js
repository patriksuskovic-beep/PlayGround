// The campaign map: an illustrated, animated canvas of the lost continent.
import { REGIONS, REGION_MAP, FACTIONS, factionOf, UNITS, THEMES, PALETTES, CONTINENT } from './data.js'
import { REGION_CELLS, REGION_CENTROID, REGION_NEIGHBORS, regionAt, pointInPolygon } from './geo.js'
import { drawDino } from './art.js'

const W = 1200, H = 760
const OWNER_FILL = {
  verdant: 'rgba(70, 148, 96, 0.46)',
  ashfang: 'rgba(190, 66, 48, 0.46)',
  skytalon: 'rgba(60, 134, 198, 0.46)',
  wild: 'rgba(166, 146, 100, 0.20)',
}
const OWNER_EDGE = {
  verdant: '#9fe3a8', ashfang: '#ff9b7a', skytalon: '#8fd4ff', wild: '#d8c697',
}
const BIOME_BASE = {
  forest: '#536646', volcan: '#63473d', tundra: '#74868f', savanna: '#8b7747', marsh: '#48604f', coast: '#7c8767',
}

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

function bboxOf(poly) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const p of poly) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]) }
  return { x0, y0, x1, y1 }
}

function makeDecor() {
  const decor = {}
  REGIONS.forEach((region, idx) => {
    const rnd = mulberry32(1337 + idx * 97)
    const cell = REGION_CELLS[region.id]
    const bb = bboxOf(cell)
    const items = []
    const terrain = region.terrain.toLowerCase()
    const wantsPeak = /ridge|peak|highland|mesa|glacier|spine|caldera/.test(terrain)
    const volcano = /volcan|caldera/.test(terrain)
    const trees = region.biome === 'forest' ? 9 : region.biome === 'marsh' ? 6 : region.biome === 'coast' ? 4 : region.biome === 'savanna' ? 2 : 0
    const peaks = wantsPeak ? 3 : 0
    const add = (type, size) => {
      for (let tries = 0; tries < 30; tries++) {
        const x = bb.x0 + rnd() * (bb.x1 - bb.x0)
        const y = bb.y0 + rnd() * (bb.y1 - bb.y0)
        if (!pointInPolygon(x, y, cell)) continue
        if (Math.hypot(x - region.seed[0], y - region.seed[1]) < 44) continue
        // keep features off the label line
        if (Math.abs(x - region.seed[0]) < 46 && y > region.seed[1] + 26 && y < region.seed[1] + 60) continue
        if (items.some(it => Math.hypot(it.x - x, it.y - y) < 26)) continue
        items.push({ type, x, y, s: size * (0.8 + rnd() * 0.5), seed: rnd() })
        return
      }
    }
    if (volcano) {
      // Place the volcano on the far side of the settlement
      for (let tries = 0; tries < 30; tries++) {
        const x = region.seed[0] + (rnd() - 0.5) * 90
        const y = region.seed[1] - 34 - rnd() * 28
        if (pointInPolygon(x, y, cell) && y > 20) { items.push({ type: 'volcano', x, y, s: 1.1 + rnd() * 0.2, seed: rnd() }); break }
      }
    }
    for (let i = 0; i < peaks; i++) add('peak', 1 + rnd() * 0.35)
    for (let i = 0; i < trees; i++) add('tree', 0.9 + rnd() * 0.4)
    const tufts = region.biome === 'volcan' ? 4 : 7
    for (let i = 0; i < tufts; i++) add('tuft', 0.8 + rnd() * 0.5)
    const rocks = /obsidian|badland|tar|glass|chasm|rift|cape/.test(terrain) ? 4 : 2
    for (let i = 0; i < rocks; i++) add('rock', 0.8 + rnd() * 0.5)
    if (/bonewood|titan|tar/.test(terrain) || region.id === 'dust_basin') add('bones', 1)
    if (region.biome === 'savanna') add('acacia', 1.1)
    decor[region.id] = items
  })
  return decor
}

const SERPENT = [] // segments for the decorative sea serpent

export class CampaignMap {
  constructor(canvas, opts = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.opts = opts // { getInset, onRegionClick, onRegionRightClick, onHover }
    this.state = null
    this.ui = { selectedRegionId: null, selectedArmyId: null, moveTargets: null, hoverRegionId: null, hoverArmyId: null, pulse: 0 }
    this.armyHits = []
    this.decor = makeDecor()
    this.dpr = 1
    this.scale = 1
    this.baseScale = 1
    this.ox = 0
    this.oy = 0
    this.zoom = 1
    this.panX = 0
    this.panY = 0
    this.panTargetX = null
    this.panTargetY = null
    this.autoZoomDone = false
    this.inset = { top: 72, right: 0, bottom: 0, left: 0 }
    this.t = 0
    this.particles = []
    this.dragStart = null
    this.running = true
    this.onResize = () => { this.resize(); this.layout() }
    window.addEventListener('resize', this.onResize)
    this._ro = new ResizeObserver(() => { this.resize(); this.layout() })
    this._ro.observe(document.documentElement)
    this.bindInput()
    this.resize()
    this.layout()
    this.last = performance.now()
    this.loop = this.loop.bind(this)
    requestAnimationFrame(this.loop)
  }

  destroy() {
    this.running = false
    window.removeEventListener('resize', this.onResize)
    this._ro?.disconnect()
    if (this.canvas._cmHandlers) {
      for (const [ev, fn] of this.canvas._cmHandlers) this.canvas.removeEventListener(ev, fn)
    }
  }

  resize() {
    this.dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = window.innerWidth, h = window.innerHeight
    if (this.canvas.width !== Math.round(w * this.dpr) || this.canvas.height !== Math.round(h * this.dpr)) {
      this.canvas.width = Math.round(w * this.dpr)
      this.canvas.height = Math.round(h * this.dpr)
    }
    this.vw = w; this.vh = h
  }

  layout() {
    this.inset = this.opts.getInset ? this.opts.getInset() : { top: 80, right: 400, bottom: 12, left: 12 }
    const availW = Math.max(200, this.vw - this.inset.left - this.inset.right)
    const availH = Math.max(160, this.vh - this.inset.top - this.inset.bottom)
    this.baseScale = Math.min(availW / W, availH / H) * 0.985
    // On phones, open the campaign already zoomed toward the selected province so
    // labels and borders stay legible; the player can pinch / use the zoom buttons.
    if (!this.autoZoomDone && this.vw <= 900 && this.state && this.opts.isActive?.()) {
      this.autoZoomDone = true
      // Phones in portrait zoom in hard; tablets a little; squat landscape keeps most of the map.
      this.zoom = this.vw < 600 ? 1.75 : (this.vh > this.vw ? 1.6 : 1.15)
    }
    this.applyView()
    this.serpent = []
    const rnd = mulberry32(4242)
    for (let i = 0; i < 9; i++) {
      const x = W * 0.48 + i * 38 + Math.sin(i * 1.3) * 10
      const y = H - 16 + Math.sin(i * 1.1 + 0.5) * 12
      this.serpent.push({ x, y, r: 9 - i * 0.55, i })
    }
  }

  /** Compute scale/offset from base fit + zoom + pan, clamping pan to the map bounds. */
  applyView() {
    const { vw, vh, inset } = this
    const viewW = Math.max(1, vw - inset.left - inset.right)
    const viewH = Math.max(1, vh - inset.top - inset.bottom)
    this.viewW = viewW
    this.viewH = viewH
    this.zoom = Math.max(1, Math.min(3.2, this.zoom || 1))
    this.scale = this.baseScale * this.zoom
    const totalW = W * this.scale, totalH = H * this.scale
    const maxPanX = Math.max(0, (totalW - viewW) / 2)
    const maxPanY = Math.max(0, (totalH - viewH) / 2)
    this.maxPanX = maxPanX
    this.maxPanY = maxPanY
    this.panX = Math.max(-maxPanX, Math.min(maxPanX, this.panX || 0))
    this.panY = Math.max(-maxPanY, Math.min(maxPanY, this.panY || 0))
    this.ox = inset.left + viewW / 2 + this.panX - totalW / 2
    this.oy = inset.top + viewH / 2 + this.panY - totalH / 2
    this.opts.onZoomChange?.(this.zoom)
  }

  /** Set zoom while keeping the world point under (ax, ay) fixed on screen. */
  zoomAt(nextZoom, ax, ay) {
    const z = Math.max(1, Math.min(3.2, nextZoom))
    const [wx, wy] = this.s2w(ax, ay)
    this.zoom = z
    this.panTargetX = null
    this.panTargetY = null
    this.scale = this.baseScale * z
    // Solve for pan so the anchor world point lands on (ax, ay).
    const cx0 = this.inset.left + this.viewW / 2
    const cy0 = this.inset.top + this.viewH / 2
    this.panX = ax - cx0 - (wx - W / 2) * this.scale
    this.panY = ay - cy0 - (wy - H / 2) * this.scale
    this.applyView()
  }

  zoomBy(factor) {
    if (!this.viewW) return
    const ax = this.inset.left + this.viewW / 2
    const ay = this.inset.top + this.viewH / 2
    this.zoomAt(this.zoom * factor, ax, ay)
  }

  resetView() {
    this.zoom = 1
    this.panX = 0
    this.panY = 0
    this.panTargetX = null
    this.panTargetY = null
    this.applyView()
  }

  /** Pan (smoothly unless immediate) so a province sits in the middle of the visible map area. */
  focusRegion(regionId, smooth = true) {
    const region = REGION_MAP[regionId]
    if (!region || !this.baseScale) return
    if (this.zoom <= 1.001) {
      this.panTargetX = 0
      this.panTargetY = 0
      if (!smooth) { this.panX = 0; this.panY = 0; this.applyView() }
      return
    }
    const sc = this.baseScale * this.zoom
    const cl = (v, m) => Math.max(-m, Math.min(m, v))
    const tx = cl((W / 2 - region.seed[0]) * sc, this.maxPanX || 0)
    const ty = cl((H / 2 - region.seed[1]) * sc, this.maxPanY || 0)
    if (smooth) {
      this.panTargetX = tx
      this.panTargetY = ty
    } else {
      this.panX = tx
      this.panY = ty
      this.panTargetX = null
      this.panTargetY = null
      this.applyView()
    }
  }

  setState(state) { this.state = state }
  setUI(ui) { this.ui = { ...this.ui, ...ui } }
  highlight(ids) { this.ui.moveTargets = ids }

  w2s(x, y) { return [this.ox + x * this.scale, this.oy + y * this.scale] }
  s2w(x, y) { return [(x - this.ox) / this.scale, (y - this.oy) / this.scale] }

  armyAt(sx, sy, pad = 0) {
    let best = null, bestD = Infinity
    for (const h of this.armyHits) {
      const d = Math.hypot(sx - h.x, sy - h.y)
      if (d <= h.r + pad && d < bestD) { bestD = d; best = h }
    }
    return best
  }

  bindInput() {
    const c = this.canvas
    const handlers = []
    const on = (ev, fn, opts) => { c.addEventListener(ev, fn, opts); handlers.push([ev, fn]) }
    const coords = e => {
      const r = c.getBoundingClientRect()
      return [(e.clientX - r.left), (e.clientY - r.top)]
    }
    const pointers = new Map()
    let pinch = null
    const pinchInfo = () => {
      const [p1, p2] = [...pointers.values()]
      return { dist: Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), cx: (p1[0] + p2[0]) / 2, cy: (p1[1] + p2[1]) / 2 }
    }

    on('pointermove', e => {
      if (pointers.has(e.pointerId)) pointers.set(e.pointerId, coords(e))
      if (pinch && pointers.size >= 2) {
        const info = pinchInfo()
        const z = Math.max(1, Math.min(3.2, pinch.zoom * info.dist / Math.max(1, pinch.dist)))
        this.zoom = z
        this.scale = this.baseScale * z
        const cx0 = this.inset.left + this.viewW / 2
        const cy0 = this.inset.top + this.viewH / 2
        this.panX = info.cx - cx0 - (pinch.wx - W / 2) * this.scale
        this.panY = info.cy - cy0 - (pinch.wy - H / 2) * this.scale
        this.applyView()
        return
      }
      const [sx, sy] = coords(e)
      if (this.dragStart) {
        const dx = sx - this.dragStart[0], dy = sy - this.dragStart[1]
        if (!this.dragStart.moved && Math.hypot(dx, dy) > 8 && this.zoom > 1.001) {
          this.dragStart.moved = true
          this.panTargetX = null
          this.panTargetY = null
        }
        if (this.dragStart.moved) {
          this.panX = this.dragStart.panX - dx
          this.panY = this.dragStart.panY - dy
          this.applyView()
          c.style.cursor = 'grabbing'
          return
        }
      }
      const hit = this.armyAt(sx, sy, e.pointerType === 'touch' ? 8 : 3)
      const [wx, wy] = this.s2w(sx, sy)
      const reg = hit ? { id: hit.regionId } : regionAt(wx, wy)
      const id = reg ? reg.id : null
      const hitId = hit ? hit.armyId : null
      if (hitId !== this.ui.hoverArmyId) this.ui.hoverArmyId = hitId
      if (id !== this.ui.hoverRegionId) {
        this.ui.hoverRegionId = id
        if (!this.dragStart?.moved) c.style.cursor = id ? 'pointer' : 'default'
      }
    })
    on('pointerleave', () => { this.ui.hoverRegionId = null; this.ui.hoverArmyId = null; c.style.cursor = 'default' })
    on('pointerdown', e => {
      if (e.button === 2) return
      pointers.set(e.pointerId, coords(e))
      this.panTargetX = null
      this.panTargetY = null
      try { c.setPointerCapture(e.pointerId) } catch { /* pointer capture unsupported */ }
      if (pointers.size === 2 && this.zoom > 1.001) {
        const info = pinchInfo()
        const [wx, wy] = this.s2w(info.cx, info.cy)
        pinch = { dist: info.dist, zoom: this.zoom, wx, wy }
        this.dragStart = null
      } else if (pointers.size === 1) {
        const [x, y] = coords(e)
        this.dragStart = Object.assign([x, y], { panX: this.panX, panY: this.panY, moved: false })
      }
    })
    const finish = e => {
      if (!pointers.has(e.pointerId)) return
      const wasPinch = !!pinch
      pointers.delete(e.pointerId)
      try { c.releasePointerCapture(e.pointerId) } catch { /* ignore */ }
      if (wasPinch) {
        if (pointers.size < 2) pinch = null
        return
      }
      const d = this.dragStart
      this.dragStart = null
      c.style.cursor = 'default'
      if (!d || e.button === 2 || e.type === 'pointercancel') return
      const [sx, sy] = coords(e)
      if (d.moved || Math.hypot(sx - d[0], sy - d[1]) > 10) return
      const hit = this.armyAt(sx, sy, e.pointerType === 'touch' ? 9 : 4)
      if (hit && this.opts.onArmyClick) {
        this.ui.hoverArmyId = null
        this.opts.onArmyClick(hit.armyId, hit.regionId)
        return
      }
      const [wx, wy] = this.s2w(sx, sy)
      const reg = regionAt(wx, wy)
      if (reg) this.opts.onRegionClick?.(reg.id)
    }
    on('pointerup', finish)
    on('pointercancel', finish)
    on('wheel', e => {
      if (!this.opts.isActive?.()) return
      e.preventDefault()
      const [sx, sy] = coords(e)
      this.zoomAt(this.zoom * Math.exp(-e.deltaY * 0.0014), sx, sy)
    }, { passive: false })
    on('contextmenu', e => {
      e.preventDefault()
      this.opts.onRegionRightClick?.()
    })
    c._cmHandlers = handlers
    c.style.touchAction = 'none'
  }

  spawnAmbient(dt) {
    // Drifting embers / fireflies across the map for life.
    this._amb = this._amb || []
    if (this._amb.length < 26 && Math.random() < dt * 3) {
      this._amb.push({
        x: Math.random() * W, y: 80 + Math.random() * (H - 160),
        vx: (Math.random() - 0.3) * 12, vy: -4 - Math.random() * 8,
        r: 1 + Math.random() * 2.2, life: 0, max: 4 + Math.random() * 5,
        hue: Math.random() < 0.5 ? '255,196,110' : '160,230,190',
      })
    }
    for (const p of this._amb) { p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt }
    this._amb = this._amb.filter(p => p.life < p.max)
  }

  loop(now) {
    if (!this.running) return
    const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000))
    this.last = now
    this.t += dt
    if (this.panTargetX != null && this.panTargetY != null) {
      const k = 1 - Math.exp(-dt * 9)
      this.panX += (this.panTargetX - this.panX) * k
      this.panY += (this.panTargetY - this.panY) * k
      if (Math.hypot(this.panTargetX - this.panX, this.panTargetY - this.panY) < 0.4) {
        this.panX = this.panTargetX
        this.panY = this.panTargetY
        this.panTargetX = null
        this.panTargetY = null
      }
      this.applyView()
    }
    this.spawnAmbient(dt)
    this.draw()
    requestAnimationFrame(this.loop)
  }

  draw() {
    const ctx = this.ctx
    const { vw, vh } = this
    if (!vw) return
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    ctx.clearRect(0, 0, vw, vh)
    // Ocean backdrop
    const bg = ctx.createLinearGradient(0, 0, vw, vh)
    bg.addColorStop(0, '#081b1e'); bg.addColorStop(0.5, '#0d282b'); bg.addColorStop(1, '#071417')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, vw, vh)
    const glow = ctx.createRadialGradient(vw * 0.42, vh * 0.48, 40, vw * 0.42, vh * 0.48, Math.max(vw, vh) * 0.7)
    glow.addColorStop(0, 'rgba(54,105,94,.38)'); glow.addColorStop(0.55, 'rgba(20,56,58,.16)'); glow.addColorStop(1, 'rgba(4,12,14,.0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, vw, vh)

    this.drawOcean(ctx)
    if (this.state) {
      // Keep the zoomed map inside the space left free by the HUD panels.
      ctx.save()
      ctx.beginPath()
      ctx.rect(this.inset.left - 2, this.inset.top - 2, Math.max(1, this.viewW + 4), Math.max(1, this.viewH + 4))
      ctx.clip()
      this.drawMap(ctx)
      ctx.restore()
    }
    this.drawOverlayFX(ctx)
  }

  drawOcean(ctx) {
    const t = this.t
    // Cartographic graticule
    ctx.save()
    ctx.strokeStyle = 'rgba(190, 222, 205, 0.06)'
    ctx.lineWidth = 1
    const step = 64
    for (let x = -64 + ((t * 2) % step); x < this.vw + step; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 40, this.vh); ctx.stroke()
    }
    for (let y = 30; y < this.vh; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(this.vw, y); ctx.stroke()
    }
    ctx.restore()

    // Animated wave strokes (screen-space)
    ctx.save()
    ctx.lineWidth = 1.1
    for (let i = 0; i < 46; i++) {
      const rx = (i * 197.3) % 1
      const x = ((i * 379 + t * 6 * (i % 2 ? 1 : -1)) % (this.vw + 100)) - 50
      const y = 90 + ((i * 97.7) % Math.max(100, this.vh - 120))
      const len = 14 + (i % 4) * 7
      const ph = Math.sin(t * 1.2 + i) * 3
      ctx.strokeStyle = `rgba(140, 196, 190, ${0.06 + (i % 3) * 0.025})`
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + len * 0.5, y - 4 + ph, x + len, y)
      ctx.stroke()
    }
    ctx.restore()

    // Compass rose, anchored to the bottom-left of the map fit
    this.drawCompass(ctx)

    // Cartographic ocean labels in world space (hidden once the map is zoomed in)
    if (this.zoom <= 1.02) {
      ctx.save()
      ctx.translate(this.ox, this.oy)
      ctx.scale(this.scale, this.scale)
      ctx.fillStyle = 'rgba(196, 220, 208, 0.20)'
      ctx.font = '600 19px Cinzel, serif'
      ctx.textAlign = 'center'
      ctx.fillText('T H E   S U N D E R E D   S E A', 870, 735)
      ctx.save()
      ctx.translate(82, 140)
      ctx.rotate(Math.PI / 2)
      ctx.font = '600 15px Cinzel, serif'
      ctx.fillStyle = 'rgba(196, 220, 208, 0.16)'
      ctx.fillText('S E A   O F   A S H', 0, 0)
      ctx.restore()
      this.drawSerpent(ctx)
      ctx.restore()
    }
  }

  drawCompass(ctx) {
    if (this.zoom > 1.02) return
    const x = this.ox + W * this.scale * 0.065
    const y = this.oy + H * this.scale * 0.88
    const r = Math.max(18, Math.min(34, 26 * this.scale + 12))
    if (y > this.vh - 10) return
    ctx.save()
    ctx.translate(x, y)
    ctx.globalAlpha = 0.62
    ctx.strokeStyle = 'rgba(220, 200, 150, 0.5)'
    ctx.fillStyle = 'rgba(10, 24, 25, 0.45)'
    ctx.lineWidth = 1.2
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
    ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.stroke()
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4
      const big = i % 2 === 0
      const len = big ? r * 0.95 : r * 0.6
      ctx.beginPath()
      ctx.moveTo(Math.cos(a + Math.PI / 2) * r * 0.13, Math.sin(a + Math.PI / 2) * r * 0.13)
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len)
      ctx.lineTo(Math.cos(a - Math.PI / 2) * r * 0.13, Math.sin(a - Math.PI / 2) * r * 0.13)
      ctx.closePath()
      ctx.fillStyle = big ? (i === 0 ? 'rgba(232,196,120,.75)' : 'rgba(214,190,140,.35)') : 'rgba(180,210,200,.18)'
      ctx.fill()
    }
    ctx.fillStyle = 'rgba(238, 210, 150, 0.85)'
    ctx.font = '700 11px Cinzel, serif'
    ctx.textAlign = 'center'
    ctx.fillText('N', 0, -r - 5)
    ctx.restore()
  }

  drawSerpent(ctx) {
    // A sleepy sea serpent looping through the southern ocean
    const t = this.t
    ctx.save()
    ctx.lineCap = 'round'
    for (let i = 0; i < 11; i++) {
      const x = 500 + i * 27 + Math.sin(t * 0.6 + i * 0.7) * 2
      const base = 722 + Math.sin(i * 0.8 + 0.6) * 12
      const arc = Math.sin(i * 0.62 + 0.3) * 18
      const y = base - arc
      const r = i === 0 ? 14 : i === 1 ? 12 : Math.max(2, 10 - i * 0.7)
      ctx.beginPath()
      ctx.ellipse(x, y, r * 1.15, r, 0, 0, Math.PI * 2)
      ctx.fillStyle = i < 2 ? 'rgba(10, 34, 34, 0.82)' : 'rgba(12, 38, 38, 0.72)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(120, 178, 164, 0.18)'
      ctx.lineWidth = 1.4
      ctx.stroke()
    }
    // head horn + eye
    ctx.fillStyle = 'rgba(120, 178, 164, 0.35)'
    ctx.beginPath(); ctx.moveTo(487, 700); ctx.lineTo(474, 682); ctx.lineTo(497, 694); ctx.closePath(); ctx.fill()
    ctx.beginPath(); ctx.arc(498, 706, 2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(240, 205, 120, .65)'; ctx.fill()
    ctx.restore()
  }

  drawMap(ctx) {
    const state = this.state
    const ui = this.ui
    const t = this.t
    const s = this.scale
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.2)

    // Shallow water halo around the continent
    ctx.save()
    ctx.translate(this.ox, this.oy)
    ctx.scale(s, s)
    this.continentHalo(ctx, pulse)
    ctx.restore()

    // Land cells in world space
    ctx.save()
    ctx.translate(this.ox, this.oy)
    ctx.scale(s, s)
    for (const region of REGIONS) {
      const cell = REGION_CELLS[region.id]
      const rs = state.regions[region.id]
      const theme = THEMES[region.biome] || THEMES.forest
      ctx.beginPath()
      this.tracePoly(ctx, cell)
      ctx.closePath()
      ctx.fillStyle = BIOME_BASE[region.biome] || '#5a6b4b'
      ctx.fill()
      // terrain wash
      const grad = ctx.createLinearGradient(region.seed[0] - 130, region.seed[1] - 90, region.seed[0] + 130, region.seed[1] + 100)
      grad.addColorStop(0, theme.accent + '26')
      grad.addColorStop(0.55, 'rgba(0,0,0,0)')
      grad.addColorStop(1, 'rgba(8,12,10,.28)')
      ctx.fillStyle = grad
      ctx.fill()
      // owner overlay
      ctx.fillStyle = OWNER_FILL[rs.owner] || OWNER_FILL.wild
      ctx.fill()
      // soft shading toward cell edge
      ctx.save()
      ctx.clip()
      const cx = REGION_CENTROID[region.id][0], cy = REGION_CENTROID[region.id][1]
      const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 150)
      rad.addColorStop(0, 'rgba(255,240,205,.10)')
      rad.addColorStop(0.65, 'rgba(0,0,0,0)')
      rad.addColorStop(1, 'rgba(6,10,8,.30)')
      ctx.fillStyle = rad
      ctx.fillRect(cx - 180, cy - 180, 360, 360)
      // parchment contour rings
      ctx.strokeStyle = 'rgba(18, 24, 18, 0.10)'
      ctx.lineWidth = 1.2
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath()
        ctx.ellipse(cx, cy, 34 * r, 22 * r, -0.3, 0, Math.PI * 2)
        ctx.stroke()
      }
      // terrain decorations
      for (const it of this.decor[region.id] || []) this.drawDecor(ctx, it, theme)
      ctx.restore()
    }
    // River system
    this.drawRivers(ctx)
    // Cell borders
    for (const region of REGIONS) {
      const cell = REGION_CELLS[region.id]
      ctx.beginPath()
      this.tracePoly(ctx, cell)
      ctx.closePath()
      ctx.strokeStyle = 'rgba(16, 22, 16, 0.56)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.strokeStyle = 'rgba(255, 240, 205, 0.08)'
      ctx.lineWidth = 0.6
      ctx.stroke()
    }
    // Coastline & cliff shadow
    this.drawCoast(ctx)
    ctx.restore()

    // Highlights (in screen-space for crisp lines)
    ctx.save()
    for (const region of REGIONS) {
      const rs = state.regions[region.id]
      const [sx, sy] = this.w2s(region.seed[0], region.seed[1])
      const isSel = ui.selectedRegionId === region.id
      const isHover = ui.hoverRegionId === region.id
      const isTarget = ui.moveTargets && ui.moveTargets.includes(region.id)
      const cellPts = REGION_CELLS[region.id].map(p => this.w2s(p[0], p[1]))
      if (isTarget) {
        const targetOwner = rs.owner
        const hostile = targetOwner !== state.playerFaction
        const col = hostile ? '255, 126, 96' : '255, 214, 130'
        ctx.beginPath()
        this.traceScreenPoly(ctx, cellPts)
        ctx.closePath()
        ctx.fillStyle = `rgba(${col}, ${0.10 + pulse * 0.10})`
        ctx.fill()
        ctx.strokeStyle = `rgba(${col}, ${0.75 + pulse * 0.25})`
        ctx.lineWidth = 2.4
        ctx.setLineDash([7, 5])
        ctx.lineDashOffset = -t * 18
        ctx.stroke()
        ctx.setLineDash([])
      }
      if (isHover && !isSel) {
        ctx.beginPath()
        this.traceScreenPoly(ctx, cellPts)
        ctx.closePath()
        ctx.fillStyle = 'rgba(255, 245, 215, 0.07)'
        ctx.fill()
      }
      if (isSel) {
        ctx.save()
        ctx.shadowColor = 'rgba(255, 208, 120, .85)'
        ctx.shadowBlur = 14
        ctx.beginPath()
        this.traceScreenPoly(ctx, cellPts)
        ctx.closePath()
        ctx.strokeStyle = `rgba(255, 224, 158, ${0.86 + pulse * 0.14})`
        ctx.lineWidth = 2.8
        ctx.stroke()
        ctx.restore()
        ctx.beginPath()
        this.traceScreenPoly(ctx, cellPts)
        ctx.closePath()
        ctx.strokeStyle = 'rgba(60, 38, 12, .55)'
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }
    ctx.restore()

    // Armies, settlements and labels in crisp screen-space
    this.drawSymbols(ctx, state, ui, t, pulse)
    this.drawAmbientEmbers(ctx)
  }

  continentHalo(ctx, pulse) {
    const poly = CONTINENT
    ctx.save()
    ctx.beginPath(); this.tracePoly(ctx, poly); ctx.closePath()
    ctx.fillStyle = 'rgba(36, 86, 82, 0.55)'
    ctx.shadowColor = 'rgba(86, 170, 160, 0.55)'
    ctx.shadowBlur = 34
    ctx.fill()
    ctx.restore()
    ctx.save()
    ctx.beginPath(); this.tracePoly(ctx, poly); ctx.closePath()
    ctx.strokeStyle = 'rgba(150, 214, 198, 0.16)'
    ctx.lineWidth = 14
    ctx.stroke()
    ctx.strokeStyle = 'rgba(180, 226, 210, 0.11)'
    ctx.lineWidth = 26
    ctx.stroke()
    ctx.restore()
  }

  drawCoast(ctx) {
    const poly = CONTINENT
    if (!poly) return
    ctx.save()
    ctx.beginPath(); this.tracePoly(ctx, poly); ctx.closePath()
    ctx.lineJoin = 'round'
    ctx.strokeStyle = 'rgba(9, 14, 12, 0.75)'
    ctx.lineWidth = 7
    ctx.stroke()
    ctx.strokeStyle = 'rgba(214, 188, 131, 0.85)'
    ctx.lineWidth = 4.2
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255, 236, 190, 0.38)'
    ctx.lineWidth = 1.3
    ctx.stroke()
    ctx.restore()
  }

  drawRivers(ctx) {
    const rivers = [
      [[520, 100], [535, 190], [560, 270], [540, 360], [585, 460], [650, 552], [735, 578]],
      [[175, 290], [255, 320], [350, 368], [440, 420], [520, 500], [560, 578]],
      [[980, 390], [920, 420], [860, 444], [800, 470], [735, 505], [700, 560]],
    ]
    ctx.save()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (const pts of rivers) {
      ctx.beginPath()
      ctx.moveTo(pts[0][0], pts[0][1])
      // Smooth Catmull-Rom spline through every river point (rivers vary in length).
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)]
        const p1 = pts[i]
        const p2 = pts[i + 1]
        const p3 = pts[Math.min(pts.length - 1, i + 2)]
        const c1x = p1[0] + (p2[0] - p0[0]) / 6
        const c1y = p1[1] + (p2[1] - p0[1]) / 6
        const c2x = p2[0] - (p3[0] - p1[0]) / 6
        const c2y = p2[1] - (p3[1] - p1[1]) / 6
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p2[0], p2[1])
      }
      ctx.strokeStyle = 'rgba(14, 32, 32, 0.35)'
      ctx.lineWidth = 5.5
      ctx.stroke()
      ctx.strokeStyle = 'rgba(104, 176, 178, 0.62)'
      ctx.lineWidth = 2.6
      ctx.stroke()
      ctx.strokeStyle = 'rgba(210, 240, 236, 0.26)'
      ctx.lineWidth = 0.9
      ctx.stroke()
    }
    ctx.restore()
  }

  drawDecor(ctx, it, theme) {
    const { x, y, s, type, seed } = it
    if (type === 'tree') {
      ctx.fillStyle = 'rgba(10, 18, 12, 0.25)'
      ctx.beginPath(); ctx.ellipse(x + 3 * s, y + 2 * s, 8 * s, 3 * s, 0, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#3b2b1d'
      ctx.fillRect(x - 1.2 * s, y - 2 * s, 2.4 * s, 5 * s)
      const col = seed > 0.5 ? '#244531' : '#1e3d2c'
      for (let k = 0; k < 3; k++) {
        ctx.beginPath()
        ctx.moveTo(x, y - (21 - k * 5) * s)
        ctx.lineTo(x - (8.5 - k * 0.8) * s, y - (5 + k * 2) * s)
        ctx.lineTo(x + (8.5 - k * 0.8) * s, y - (5 + k * 2) * s)
        ctx.closePath()
        ctx.fillStyle = k === 0 ? col : (k === 1 ? '#2b5038' : '#346042')
        ctx.fill()
        ctx.strokeStyle = 'rgba(8, 14, 10, 0.5)'
        ctx.lineWidth = 1
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(255, 240, 196, 0.16)'
      ctx.beginPath(); ctx.moveTo(x, y - 21 * s); ctx.lineTo(x - 7 * s, y - 8 * s); ctx.lineTo(x - 1 * s, y - 8 * s); ctx.closePath(); ctx.fill()
    } else if (type === 'acacia') {
      ctx.fillStyle = 'rgba(10, 14, 10, 0.25)'
      ctx.beginPath(); ctx.ellipse(x + 4 * s, y + 2 * s, 15 * s, 4 * s, 0, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#3c2c1e'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round'
      ctx.beginPath(); ctx.moveTo(x, y + 2 * s); ctx.lineTo(x - 1 * s, y - 10 * s); ctx.moveTo(x - 1 * s, y - 7 * s); ctx.lineTo(x - 8 * s, y - 13 * s); ctx.moveTo(x - 0.5 * s, y - 7 * s); ctx.lineTo(x + 7 * s, y - 12 * s); ctx.stroke()
      ctx.fillStyle = '#5e6c36'
      ctx.beginPath(); ctx.ellipse(x - 2 * s, y - 15 * s, 15 * s, 5.5 * s, -0.05, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = 'rgba(218, 202, 138, 0.25)'
      ctx.beginPath(); ctx.ellipse(x - 4 * s, y - 17 * s, 9 * s, 2.8 * s, -0.1, 0, Math.PI * 2); ctx.fill()
    } else if (type === 'peak') {
      const h = 26 * s, w = 16 * s
      ctx.fillStyle = 'rgba(8, 12, 10, 0.25)'
      ctx.beginPath(); ctx.ellipse(x + 5 * s, y + 2 * s, w * 0.95, 5 * s, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.moveTo(x - w, y + 2 * s); ctx.lineTo(x - 1 * s, y - h); ctx.lineTo(x + w, y + 2 * s); ctx.closePath()
      ctx.fillStyle = theme.rock; ctx.fill()
      ctx.strokeStyle = 'rgba(12, 14, 13, 0.55)'; ctx.lineWidth = 1.1; ctx.stroke()
      ctx.beginPath(); ctx.moveTo(x - 1 * s, y - h); ctx.lineTo(x + w, y + 2 * s); ctx.lineTo(x + 2 * s, y + 2 * s); ctx.closePath()
      ctx.fillStyle = 'rgba(10, 14, 13, 0.35)'; ctx.fill()
      ctx.beginPath(); ctx.moveTo(x - 1 * s, y - h); ctx.lineTo(x - 7 * s, y - h * 0.62); ctx.lineTo(x - 2 * s, y - h * 0.7); ctx.lineTo(x + 0.5 * s, y - h * 0.58); ctx.lineTo(x + 4 * s, y - h * 0.68); ctx.closePath()
      ctx.fillStyle = theme.accent + 'aa'; ctx.fill()
    } else if (type === 'volcano') {
      const w = 30 * s, h = 34 * s
      ctx.fillStyle = 'rgba(8, 10, 9, 0.35)'
      ctx.beginPath(); ctx.ellipse(x + 4 * s, y + 3 * s, w, 6 * s, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.moveTo(x - w, y + 3 * s); ctx.lineTo(x - 7 * s, y - h); ctx.lineTo(x + 7 * s, y - h); ctx.lineTo(x + w, y + 3 * s); ctx.closePath()
      ctx.fillStyle = '#3c2c28'; ctx.fill()
      ctx.strokeStyle = 'rgba(12, 10, 9, 0.7)'; ctx.lineWidth = 1.2; ctx.stroke()
      ctx.beginPath(); ctx.moveTo(x + 1 * s, y - h); ctx.lineTo(x + w, y + 3 * s); ctx.lineTo(x + 9 * s, y + 3 * s); ctx.closePath(); ctx.fillStyle = 'rgba(8,6,6,.35)'; ctx.fill()
      // glowing crater & lava
      ctx.save()
      ctx.shadowColor = 'rgba(255, 128, 48, .9)'; ctx.shadowBlur = 10 * s * (1 + Math.sin(this.t * 2.5 + seed * 9) * 0.15)
      ctx.beginPath(); ctx.ellipse(x, y - h, 7 * s, 2.6 * s, 0, 0, Math.PI * 2); ctx.fillStyle = '#ff9645'; ctx.fill()
      ctx.restore()
      ctx.strokeStyle = '#ff8b3d'; ctx.lineWidth = 2 * s; ctx.lineCap = 'round'
      ctx.beginPath(); ctx.moveTo(x - 2 * s, y - h + 2 * s); ctx.quadraticCurveTo(x - 7 * s, y - h * 0.55, x - 11 * s, y - h * 0.15); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(x + 2 * s, y - h + 2 * s); ctx.quadraticCurveTo(x + 8 * s, y - h * 0.5, x + 5 * s, y - 3 * s); ctx.stroke()
    } else if (type === 'rock') {
      const r = 6 * s
      ctx.fillStyle = 'rgba(8,10,9,.22)'
      ctx.beginPath(); ctx.ellipse(x + 2 * s, y + 2 * s, r * 1.2, r * 0.4, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.moveTo(x - r, y + 1 * s); ctx.lineTo(x - r * 0.5, y - r * 0.8); ctx.lineTo(x + r * 0.4, y - r); ctx.lineTo(x + r, y + 1 * s); ctx.closePath()
      ctx.fillStyle = theme.rock; ctx.fill()
      ctx.strokeStyle = 'rgba(10, 12, 10, 0.55)'; ctx.lineWidth = 1; ctx.stroke()
      ctx.beginPath(); ctx.moveTo(x - r * 0.5, y - r * 0.8); ctx.lineTo(x + r * 0.4, y - r); ctx.lineTo(x + r * 0.1, y - r * 0.1); ctx.closePath(); ctx.fillStyle = 'rgba(255,240,210,.16)'; ctx.fill()
    } else if (type === 'bones') {
      ctx.save()
      ctx.translate(x, y); ctx.rotate(-0.25 + seed * 0.5)
      ctx.strokeStyle = 'rgba(236, 224, 194, 0.78)'; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round'
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.arc(0, 0, (14 - i * 2.4) * s, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke()
      }
      ctx.beginPath(); ctx.moveTo(-14 * s, 0); ctx.lineTo(14 * s, 0); ctx.stroke()
      ctx.restore()
    } else { // tuft
      ctx.strokeStyle = 'rgba(190, 196, 126, 0.42)'; ctx.lineWidth = 1.3; ctx.lineCap = 'round'
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(x + i * 2.6 * s, y); ctx.quadraticCurveTo(x + i * 4 * s, y - 4 * s, x + i * 5.5 * s, y - 7 * s); ctx.stroke()
      }
    }
  }

  drawSymbols(ctx, state, ui, t, pulse) {
    const s = this.scale
    const compact = s < 0.50
    this.armyHits = []
    const player = state.playerFaction
    const armyGroups = new Map()
    for (const a of state.armies) {
      if (!a.units.length && !a.emptyHost) continue
      if (!armyGroups.has(a.regionId)) armyGroups.set(a.regionId, [])
      armyGroups.get(a.regionId).push(a)
    }

    // Draw armies after settlements so labels stay legible; first pass labels, second markers/tokens
    for (const region of REGIONS) {
      const rs = state.regions[region.id]
      const owner = rs.owner
      const f = factionOf(owner)
      const [cx, cy] = this.w2s(region.seed[0], region.seed[1])
      const isSel = ui.selectedRegionId === region.id
      const isHover = ui.hoverRegionId === region.id
      const isCapital = REGION_MAP[region.id].capitalOf === owner
      const bob = Math.sin(t * 2 + region.seed[0] * 0.05) * 1.2

      // Settlement marker
      const R = Math.max(11, Math.min(15, 12 * s + 3))
      ctx.save()
      ctx.translate(cx, cy)
      // shadow
      ctx.beginPath(); ctx.ellipse(0, R * 0.85, R * 1.15, R * 0.42, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,.36)'; ctx.fill()
      // outer ring
      if (isSel) {
        ctx.beginPath(); ctx.arc(0, 0, R + 6 + pulse * 2.5, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255, 214, 130, ${0.45 + pulse * 0.35})`; ctx.lineWidth = 2.2; ctx.stroke()
      }
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2)
      ctx.fillStyle = '#13201c'; ctx.fill()
      ctx.lineWidth = isCapital ? 3 : 2.4
      ctx.strokeStyle = owner === 'wild' ? '#c8b88e' : f.bright || f.color
      ctx.stroke()
      if (isCapital) {
        ctx.beginPath(); ctx.arc(0, 0, R + 2.5, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(246, 210, 128, .9)'; ctx.lineWidth = 1.2; ctx.stroke()
      }
      // Keep/tower glyph
      const g = R * 0.58
      ctx.fillStyle = owner === 'wild' ? '#c8b88e' : f.bright || f.color
      ctx.fillRect(-g * 0.75, -g * 0.15, g * 1.5, g * 1.05)
      ctx.fillRect(-g * 0.95, -g * 0.55, g * 0.45, g * 0.9)
      ctx.fillRect(-g * 0.2, -g * 0.62, g * 0.4, g * 0.6)
      ctx.fillRect(g * 0.5, -g * 0.55, g * 0.45, g * 0.9)
      ctx.fillStyle = '#13201c'
      ctx.fillRect(-g * 0.22, g * 0.35, g * 0.44, g * 0.55)
      if (isCapital) {
        // tiny crown
        ctx.beginPath()
        ctx.moveTo(-g * 0.8, -g * 1.08); ctx.lineTo(-g * 0.55, -g * 1.6); ctx.lineTo(-g * 0.2, -g * 1.28)
        ctx.lineTo(0, -g * 1.82); ctx.lineTo(g * 0.2, -g * 1.28); ctx.lineTo(g * 0.55, -g * 1.6); ctx.lineTo(g * 0.8, -g * 1.08)
        ctx.closePath(); ctx.fillStyle = '#f6d280'; ctx.fill()
      }
      ctx.restore()

      // Region label plate
      const showLabel = !compact || rs.owner === player || isSel || isHover || (ui.moveTargets && ui.moveTargets.includes(region.id)) || isCapital
      if (showLabel) {
        const label = region.name
        const fontPx = compact ? 9 : 11.5
        ctx.save()
        ctx.font = `600 ${fontPx}px "Barlow Condensed", "Arial Narrow", sans-serif`
        const letter = compact ? 0.6 : 1.1
        const text = label.toUpperCase().split('').join('\u200a')
        const w = Math.max(ctx.measureText(text).width + (isCapital ? 14 : 8), compact ? 34 : 46)
        const h = compact ? 15 : 18
        const lx = cx, ly = cy + R + (compact ? 5 : 7)
        ctx.beginPath()
        const rr = 5
        this.roundRect(ctx, lx - w / 2, ly, w, h, rr)
        ctx.fillStyle = 'rgba(9, 17, 15, 0.82)'
        ctx.fill()
        ctx.strokeStyle = isSel ? 'rgba(255,214,130,.85)' : 'rgba(232, 200, 130, 0.22)'
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.fillStyle = isCapital ? '#ffe3a6' : '#f2e8d2'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText((isCapital ? '✦ ' : '') + text, lx, ly + h / 2 + 0.5)
        ctx.restore()
      }

      // Army tokens
      const here = armyGroups.get(region.id) || []
      const sorted = [...here].sort((a, b) => (a.faction === player ? -1 : 1) - (b.faction === player ? -1 : 1))
      sorted.forEach((army, i) => {
        const af = factionOf(army.faction)
        const pal = PALETTES[army.faction] || PALETTES.wild
        const R2 = Math.max(15, Math.min(21, 17 * s + 4)) - (sorted.length > 2 && i > 1 ? 2 : 0)
        const ax = cx + (compact ? (-R - 2) : (-R - 24 - (i > 0 ? 30 : 0)))
        const ay = cy - R2 - 9 - (compact ? 0 : 4) + bob + (i > 1 ? 28 : 0)
        if (compact && i > 0) return // declutter on phones: one host per province
        const gdef = army.general ? UNITS[army.general] : null
        const hasGen = !!gdef?.general && (army.generalHp ?? 100) > 0
        const selArmy = ui.selectedArmyId === army.id
        const hoverArmy = ui.hoverArmyId === army.id
        this.armyHits.push({ armyId: army.id, regionId: region.id, x: ax, y: ay, r: R2 + (hasGen ? 5 : 2), general: hasGen })
        ctx.save()
        ctx.translate(ax, ay)
        // gold ring + crown badge mark a General-led host
        if (hasGen) {
          ctx.beginPath(); ctx.arc(0, 0, R2 + 3.4, 0, Math.PI * 2)
          ctx.strokeStyle = 'rgba(255, 216, 132, .72)'; ctx.lineWidth = 1.5; ctx.stroke()
        }
        if (hoverArmy && !selArmy) {
          ctx.beginPath(); ctx.arc(0, 0, R2 + 4.6, 0, Math.PI * 2)
          ctx.strokeStyle = 'rgba(255, 246, 220, .8)'; ctx.lineWidth = 1.8; ctx.stroke()
        }
        // host glow for the selected host
        if (selArmy) {
          ctx.beginPath(); ctx.arc(0, 0, R2 + 5 + pulse * 2.5, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(255, 218, 138, ${0.5 + pulse * 0.4})`; ctx.lineWidth = 2.6; ctx.stroke()
          // little pennant
          ctx.beginPath(); ctx.moveTo(0, -R2 - 2); ctx.lineTo(0, -R2 - 17)
          ctx.strokeStyle = '#f3d593'; ctx.lineWidth = 1.6; ctx.stroke()
          ctx.beginPath(); ctx.moveTo(0, -R2 - 17); ctx.lineTo(12, -R2 - 13); ctx.lineTo(0, -R2 - 8); ctx.closePath()
          ctx.fillStyle = '#f3d593'; ctx.fill()
        }
        // token body
        ctx.beginPath(); ctx.arc(0, 0, R2 + 2.5, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill()
        ctx.beginPath(); ctx.arc(0, 0, R2, 0, Math.PI * 2)
        const g = ctx.createLinearGradient(0, -R2, 0, R2)
        g.addColorStop(0, af.dark || '#243'); g.addColorStop(1, '#0c1513')
        ctx.fillStyle = g; ctx.fill()
        ctx.lineWidth = 2.6; ctx.strokeStyle = hasGen ? '#f3d28c' : (af.bright || af.color)
        ctx.stroke()
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,235,190,.25)'; ctx.beginPath(); ctx.arc(0, 0, R2 - 2.5, 0, Math.PI * 2); ctx.stroke()
        // dinosaur portrait (General portrait for a General-led host, or tent glyph for an empty host)
        if (hasGen || army.units.length) {
          ctx.save()
          ctx.beginPath(); ctx.arc(0, 0, R2 - 1.5, 0, Math.PI * 2); ctx.clip()
          drawDino(ctx, hasGen ? army.general : army.units[0].type, -R2 * 0.05, R2 * 0.48, army.faction === player ? 1 : -1, R2 / 48, t, i * 1.7, { pal, moving: false })
          ctx.restore()
        } else {
          ctx.save()
          ctx.strokeStyle = af.bright || af.color || '#d8c697'
          ctx.fillStyle = af.bright || af.color || '#d8c697'
          ctx.lineWidth = 1.9
          ctx.lineCap = 'round'
          ctx.lineJoin = 'round'
          const u = R2 * 0.52
          ctx.beginPath()
          ctx.moveTo(-u, u * 0.72); ctx.lineTo(0, -u * 0.72); ctx.lineTo(u, u * 0.72)
          ctx.moveTo(0, -u * 0.72); ctx.lineTo(0, u * 0.72)
          ctx.stroke()
          ctx.font = `700 ${Math.round(R2 * 0.62)}px "Barlow Condensed", sans-serif`
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          ctx.fillText('+', u * 1.02, -u * 0.7)
          ctx.restore()
        }
        if (hasGen) this.drawCrownBadge(ctx, -R2 * 0.72, -R2 * 0.76, R2 * 0.33)
        // stack badge
        if (army.units.length > 1) {
          ctx.beginPath(); ctx.arc(R2 * 0.78, R2 * 0.72, 8.5, 0, Math.PI * 2); ctx.fillStyle = '#f3d593'; ctx.fill()
          ctx.fillStyle = '#1a140c'; ctx.font = '700 10px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          ctx.fillText(String(army.units.length), R2 * 0.78, R2 * 0.76)
        }
        // movement pips (player only)
        if (army.faction === player) {
          const maxM = Math.max(1, af.moveBonus + 1)
          for (let m = 0; m < maxM; m++) {
            ctx.beginPath(); ctx.arc((m - (maxM - 1) / 2) * 7, R2 + 6.5, 2.1, 0, Math.PI * 2)
            ctx.fillStyle = m < army.moves ? '#ffe09a' : 'rgba(12,20,18,.85)'; ctx.fill()
            ctx.strokeStyle = 'rgba(255,225,160,.5)'; ctx.lineWidth = 0.8; ctx.stroke()
          }
        }
        ctx.restore()
      })
    }
  }

  drawCrownBadge(ctx, x, y, size) {
    ctx.save()
    ctx.translate(x, y)
    const r = Math.max(5.4, size)
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2)
    ctx.fillStyle = '#1a140c'; ctx.fill()
    ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 1.4; ctx.stroke()
    const w = r * 0.92
    ctx.beginPath()
    ctx.moveTo(-w * 0.62, w * 0.36)
    ctx.lineTo(-w * 0.74, -w * 0.34)
    ctx.lineTo(-w * 0.25, -w * 0.02)
    ctx.lineTo(0, -w * 0.68)
    ctx.lineTo(w * 0.25, -w * 0.02)
    ctx.lineTo(w * 0.74, -w * 0.34)
    ctx.lineTo(w * 0.62, w * 0.36)
    ctx.closePath()
    ctx.fillStyle = '#ffd873'; ctx.fill()
    ctx.restore()
  }

  drawAmbientEmbers(ctx) {
    if (!this._amb) return
    ctx.save()
    for (const p of this._amb) {
      const [sx, sy] = this.w2s(p.x, p.y)
      const a = Math.sin((p.life / p.max) * Math.PI) * 0.65
      ctx.beginPath(); ctx.arc(sx, sy, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${p.hue}, ${a})`
      ctx.shadowColor = `rgba(${p.hue}, .8)`; ctx.shadowBlur = 6
      ctx.fill()
    }
    ctx.restore()
  }

  drawOverlayFX(ctx) {
    const { vw, vh } = this
    const vg = ctx.createRadialGradient(vw * 0.45, vh * 0.5, Math.min(vw, vh) * 0.35, vw * 0.45, vh * 0.5, Math.max(vw, vh) * 0.78)
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2,8,9,.62)')
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, vw, vh)
    // drifting mist banks
    ctx.save()
    for (let i = 0; i < 3; i++) {
      const mx = ((this.t * (4 + i * 2) + i * 520) % (vw + 520)) - 260
      const my = vh * (0.34 + i * 0.2)
      const gr = ctx.createRadialGradient(mx, my, 0, mx, my, 240)
      gr.addColorStop(0, `rgba(164, 200, 186, ${0.035 + i * 0.01})`); gr.addColorStop(1, 'rgba(164,200,186,0)')
      ctx.fillStyle = gr
      ctx.fillRect(mx - 240, my - 240, 480, 480)
    }
    ctx.restore()
  }

  tracePoly(ctx, poly) {
    if (!poly || !poly.length) return
    ctx.moveTo(poly[0][0], poly[0][1])
    for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1])
    ctx.closePath()
  }

  traceScreenPoly(ctx, pts) {
    ctx.moveTo(pts[0][0], pts[0][1])
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
    ctx.closePath()
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y)
  }
}
