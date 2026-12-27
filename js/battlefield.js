// Pre-rendered battlefield backdrops. One richly painted ground is baked per battle
// so the realtime loop only has to draw actors, effects and ambient atmosphere.
import { THEMES } from './data.js'

export const BAKE_BLEED = 150

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

function hashStr(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}

function shade(hex, amt) {
  const c = hex.replace('#', '')
  const n = parseInt(c.length === 3 ? c.split('').map(x => x + x).join('') : c, 16)
  let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt
  return `rgb(${clamp(r, 0, 255)},${clamp(g, 0, 255)},${clamp(b, 0, 255)})`
}

function rgba(hex, a) {
  const c = hex.replace('#', '')
  const n = parseInt(c.length === 3 ? c.split('').map(x => x + x).join('') : c, 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

function softBlob(ctx, x, y, rx, ry, rot, color, alpha) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function grassTuft(ctx, x, y, s, color, alpha, rnd) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.strokeStyle = color
  ctx.lineWidth = Math.max(0.8, 1.25 * s)
  ctx.lineCap = 'round'
  const blades = 4 + Math.floor(rnd() * 3)
  for (let i = 0; i < blades; i++) {
    const off = (i - (blades - 1) / 2) * 2.2 * s
    const h = (6 + rnd() * 7) * s
    const bend = (rnd() - 0.5) * 6 * s
    ctx.beginPath()
    ctx.moveTo(x + off, y)
    ctx.quadraticCurveTo(x + off + bend * 0.4, y - h * 0.6, x + off + bend, y - h)
    ctx.stroke()
  }
  ctx.restore()
}

function fern(ctx, x, y, s, rot, colA, colB, rnd) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.lineCap = 'round'
  const fronds = 5 + Math.floor(rnd() * 3)
  for (let f = 0; f < fronds; f++) {
    const ang = -1.15 + f * (2.3 / (fronds - 1)) + (rnd() - 0.5) * 0.15
    const len = (26 + rnd() * 18) * s
    ctx.save()
    ctx.rotate(ang)
    // stem
    ctx.strokeStyle = colB
    ctx.lineWidth = 1.6 * s
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(len * 0.5, -len * 0.25, len, -len * 0.12)
    ctx.stroke()
    // leaflets
    const n = 6
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 0.5)
      const px = len * t
      const py = -len * (0.28 * t * (1 - t) * 2 + 0.12 * t)
      const lw = (1 - t * 0.75) * 7 * s
      ctx.fillStyle = i % 2 ? colA : colB
      for (const side of [-1, 1]) {
        ctx.beginPath()
        ctx.ellipse(px + lw * 0.35, py + side * lw * 0.62, lw * 0.95, lw * 0.34, side * 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()
  }
  ctx.restore()
}

function canopy(ctx, x, y, r, col, hi, rnd) {
  ctx.save()
  // trunk hint
  ctx.strokeStyle = 'rgba(24, 16, 10, 0.8)'
  ctx.lineWidth = r * 0.22
  ctx.lineCap = 'round'
  ctx.beginPath(); ctx.moveTo(x, y + r * 0.2); ctx.quadraticCurveTo(x - r * 0.12, y + r * 0.75, x - r * 0.3, y + r * 1.25); ctx.stroke()
  const blobs = 7
  for (let i = 0; i < blobs; i++) {
    const a = rnd() * Math.PI * 2
    const d = rnd() * r * 0.55
    const rr = r * (0.48 + rnd() * 0.3)
    ctx.fillStyle = i < 3 ? hi : col
    ctx.beginPath()
    ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7 - r * 0.15, rr, 0, Math.PI * 2)
    ctx.fill()
  }
  // dappled highlights
  ctx.fillStyle = rgba(hi, 0.28)
  for (let i = 0; i < 5; i++) {
    const a = rnd() * Math.PI * 2, d = rnd() * r * 0.55
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6 - r * 0.25, r * (0.12 + rnd() * 0.14), 0, Math.PI * 2); ctx.fill()
  }
  ctx.restore()
}

function rock(ctx, x, y, s, theme, rnd, alpha = 1, snow = false) {
  const w = 24 * s * (0.8 + rnd() * 0.6)
  const h = 17 * s * (0.8 + rnd() * 0.5)
  ctx.save()
  ctx.globalAlpha = alpha
  // ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.30)'
  ctx.beginPath(); ctx.ellipse(x + w * 0.18, y + 2 * s, w * 0.95, h * 0.34, 0, 0, Math.PI * 2); ctx.fill()
  // rock body
  ctx.beginPath()
  ctx.moveTo(x - w, y + 2 * s)
  ctx.lineTo(x - w * 0.72, y - h * 0.62)
  ctx.lineTo(x - w * 0.18, y - h)
  ctx.lineTo(x + w * 0.42, y - h * 0.82)
  ctx.lineTo(x + w, y + 2 * s)
  ctx.closePath()
  const g = ctx.createLinearGradient(x - w, y - h, x + w, y + 2 * s)
  g.addColorStop(0, shade(theme.rock, 28))
  g.addColorStop(0.55, theme.rock)
  g.addColorStop(1, shade(theme.rock, -34))
  ctx.fillStyle = g
  ctx.fill()
  ctx.strokeStyle = 'rgba(12, 12, 10, .5)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  // facets
  ctx.beginPath()
  ctx.moveTo(x - w * 0.18, y - h)
  ctx.lineTo(x + w * 0.1, y - h * 0.35)
  ctx.lineTo(x + w * 0.42, y - h * 0.82)
  ctx.closePath()
  ctx.fillStyle = 'rgba(255, 244, 220, 0.16)'
  ctx.fill()
  if (snow) {
    ctx.beginPath()
    ctx.moveTo(x - w * 0.72, y - h * 0.62)
    ctx.lineTo(x - w * 0.18, y - h)
    ctx.lineTo(x + w * 0.42, y - h * 0.82)
    ctx.lineTo(x + w * 0.2, y - h * 0.55)
    ctx.lineTo(x - w * 0.2, y - h * 0.74)
    ctx.lineTo(x - w * 0.5, y - h * 0.4)
    ctx.closePath()
    ctx.fillStyle = 'rgba(228, 242, 248, .8)'
    ctx.fill()
  }
  ctx.restore()
}

function bonePile(ctx, x, y, s, rot, rnd) {
  ctx.save()
  ctx.translate(x, y); ctx.rotate(rot)
  ctx.strokeStyle = 'rgba(228, 216, 188, 0.62)'
  ctx.lineCap = 'round'
  // ribs
  for (let i = 0; i < 4; i++) {
    ctx.lineWidth = (2.6 - i * 0.3) * s
    ctx.beginPath()
    ctx.arc(-8 * s + i * 7 * s, 0, (16 - i * 2) * s, Math.PI * 1.03, Math.PI * 1.9)
    ctx.stroke()
  }
  ctx.lineWidth = 3.2 * s
  ctx.beginPath(); ctx.moveTo(-27 * s, 1 * s); ctx.quadraticCurveTo(0, 4 * s, 26 * s, -1 * s); ctx.stroke()
  ctx.restore()
}

function jaggedLine(ctx, x, y, len, angle, segs, rnd, jitter) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  let a = angle
  let px = x, py = y
  for (let i = 0; i < segs; i++) {
    a += (rnd() - 0.5) * jitter
    px += Math.cos(a) * len / segs
    py += Math.sin(a) * len / segs
    ctx.lineTo(px, py)
  }
  ctx.stroke()
}

/**
 * Bake a battlefield backdrop extending BAKE_BLEED units beyond the play field.
 */
export function bakeBattlefield(W, H, biome, seedStr) {
  const theme = THEMES[biome] || THEMES.forest
  const rnd = mulberry32(hashStr(seedStr || biome))
  const BL = BAKE_BLEED
  const k = 1.12
  const cv = document.createElement('canvas')
  cv.width = Math.round((W + 2 * BL) * k)
  cv.height = Math.round((H + 2 * BL) * k)
  const ctx = cv.getContext('2d')
  ctx.scale(k, k)
  ctx.translate(BL, BL)
  const X0 = -BL, Y0 = -BL, X1 = W + BL, Y1 = H + BL
  const tw = W + 2 * BL, th = H + 2 * BL

  // 1. Base earth
  ctx.fillStyle = theme.ground2
  ctx.fillRect(X0, Y0, tw, th)
  const base = ctx.createLinearGradient(0, Y0, 0, Y1)
  base.addColorStop(0, shade(theme.ground, -22))
  base.addColorStop(0.28, theme.ground)
  base.addColorStop(0.55, shade(theme.ground, 8))
  base.addColorStop(0.8, theme.ground)
  base.addColorStop(1, shade(theme.ground, -24))
  ctx.fillStyle = base
  ctx.fillRect(X0, Y0, tw, th)

  // 2. Broad mottled washes
  const washes = [theme.grass, theme.ground2, theme.dirt, shade(theme.ground, 18), theme.tuft, shade(theme.grass, -18)]
  const nWash = Math.round(tw * th / 17000)
  for (let i = 0; i < nWash; i++) {
    const x = X0 + rnd() * tw, y = Y0 + rnd() * th
    const rx = 40 + rnd() * 150, ry = 22 + rnd() * 70
    softBlob(ctx, x, y, rx, ry, rnd() * Math.PI, washes[Math.floor(rnd() * washes.length)], 0.08 + rnd() * 0.10)
  }

  // 3. A trampled fighting ground through the middle
  for (let i = 0; i < 24; i++) {
    const x = -60 + (i / 23) * (W + 120) + (rnd() - 0.5) * 40
    const y = H * 0.5 + Math.sin(i * 0.75) * H * 0.11 + (rnd() - 0.5) * 30
    softBlob(ctx, x, y, 62 + rnd() * 55, 26 + rnd() * 26, (rnd() - 0.5) * 0.5, theme.dirt, 0.10 + rnd() * 0.06)
  }

  // 4. Biome-specific ground character
  if (biome === 'volcan') {
    // basalt slabs and glowing fissures
    for (let i = 0; i < 16; i++) {
      const x = X0 + rnd() * tw, y = Y0 + rnd() * th
      softBlob(ctx, x, y, 30 + rnd() * 60, 15 + rnd() * 30, rnd() * 3, '#1f1717', 0.28)
    }
    for (let i = 0; i < 26; i++) {
      const x = X0 + rnd() * tw, y = Y0 + rnd() * (th * 0.9)
      const len = 90 + rnd() * 170, ang = (rnd() - 0.5) * 1.4 + (rnd() > 0.5 ? 0 : Math.PI * 0.9)
      ctx.save()
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      ctx.strokeStyle = 'rgba(255, 110, 35, 0.14)'; ctx.lineWidth = 11
      jaggedLine(ctx, x, y, len, ang, 7, rnd, 1.1)
      ctx.strokeStyle = 'rgba(255, 124, 42, 0.55)'; ctx.lineWidth = 3.2
      jaggedLine(ctx, x, y, len, ang, 7, rnd, 1.1)
      ctx.strokeStyle = 'rgba(255, 222, 140, 0.85)'; ctx.lineWidth = 1.1
      jaggedLine(ctx, x, y, len, ang, 7, rnd, 1.1)
      ctx.restore()
    }
    // ash patches
    for (let i = 0; i < 26; i++) softBlob(ctx, X0 + rnd() * tw, Y0 + rnd() * th, 40 + rnd() * 90, 14 + rnd() * 30, rnd() * 3, '#7d7069', 0.06)
  } else if (biome === 'tundra') {
    for (let i = 0; i < 34; i++) {
      softBlob(ctx, X0 + rnd() * tw, Y0 + rnd() * th, 38 + rnd() * 110, 12 + rnd() * 34, rnd() * Math.PI, '#dfeef4', 0.08 + rnd() * 0.10)
    }
    for (let i = 0; i < 12; i++) softBlob(ctx, X0 + rnd() * tw, Y0 + rnd() * th, 22 + rnd() * 40, 18 + rnd() * 28, rnd() * 3, '#5f8ea3', 0.22)
    ctx.save()
    ctx.strokeStyle = 'rgba(210, 238, 248, 0.26)'; ctx.lineWidth = 1.3; ctx.lineCap = 'round'
    for (let i = 0; i < 22; i++) {
      const x = X0 + rnd() * tw, y = Y0 + rnd() * th, a = rnd() * Math.PI
      const l = 14 + rnd() * 30
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
      ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 0.9) * l * 0.6, y + Math.sin(a + 0.9) * l * 0.6); ctx.stroke()
    }
    ctx.restore()
  } else if (biome === 'marsh' || biome === 'coast') {
    const pools = biome === 'marsh' ? 11 : 5
    for (let i = 0; i < pools; i++) {
      const x = X0 + rnd() * tw, y = H * 0.25 + rnd() * H * 0.7, rx = 45 + rnd() * 80, ry = 18 + rnd() * 30
      ctx.save()
      const g = ctx.createLinearGradient(x, y - ry, x, y + ry)
      g.addColorStop(0, 'rgba(70, 120, 116, .70)'); g.addColorStop(0.55, 'rgba(38, 82, 84, .78)'); g.addColorStop(1, 'rgba(18, 46, 50, .85)')
      ctx.fillStyle = g
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, (rnd() - 0.5) * 0.3, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = 'rgba(170, 205, 180, .28)'; ctx.lineWidth = 2.2; ctx.stroke()
      ctx.strokeStyle = 'rgba(214, 236, 224, .28)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round'
      ctx.beginPath(); ctx.ellipse(x - rx * 0.18, y - ry * 0.22, rx * 0.48, ry * 0.42, 0, Math.PI * 1.05, Math.PI * 1.72); ctx.stroke()
      ctx.restore()
      for (let r = 0; r < 4; r++) {
        const rx2 = x + (rnd() - 0.5) * rx * 1.8, ry2 = y + ry + rnd() * 8
        ctx.save(); ctx.strokeStyle = theme.tuft; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.5; ctx.lineCap = 'round'
        for (let b = -1; b <= 1; b++) { ctx.beginPath(); ctx.moveTo(rx2 + b * 3, ry2); ctx.quadraticCurveTo(rx2 + b * 5, ry2 - 11, rx2 + b * 8, ry2 - 19); ctx.stroke() }
        ctx.restore()
      }
    }
    if (biome === 'coast') {
      for (let i = 0; i < 20; i++) softBlob(ctx, X0 + rnd() * tw, Y0 + rnd() * th, 50 + rnd() * 90, 16 + rnd() * 30, rnd(), theme.tuft, 0.07)
    }
  } else if (biome === 'savanna') {
    for (let i = 0; i < 24; i++) softBlob(ctx, X0 + rnd() * tw, Y0 + rnd() * th, 60 + rnd() * 110, 18 + rnd() * 36, rnd(), '#c4a054', 0.07)
    ctx.save(); ctx.strokeStyle = 'rgba(50, 34, 18, 0.32)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round'
    for (let i = 0; i < 26; i++) {
      const x = X0 + rnd() * tw, y = Y0 + rnd() * th
      jaggedLine(ctx, x, y, 20 + rnd() * 34, rnd() * Math.PI, 4, rnd, 1.7)
    }
    ctx.restore()
  } else {
    // forest floor: leaf litter and moss
    for (let i = 0; i < 60; i++) softBlob(ctx, X0 + rnd() * tw, Y0 + rnd() * th, 6 + rnd() * 22, 3 + rnd() * 8, rnd() * Math.PI, rnd() > 0.5 ? '#6d5b34' : theme.tuft, 0.16)
  }

  // 5. Scattered grass tufts and ferns across the whole field
  const tuftCount = Math.round(tw * th / 3000)
  for (let i = 0; i < tuftCount; i++) {
    const x = X0 + rnd() * tw, y = Y0 + rnd() * th
    grassTuft(ctx, x, y, 0.7 + rnd() * 0.8, rnd() > 0.45 ? theme.tuft : theme.grass, 0.28 + rnd() * 0.35, rnd)
  }
  if (biome === 'forest' || biome === 'marsh' || biome === 'coast') {
    const ferns = biome === 'forest' ? 24 : 12
    for (let i = 0; i < ferns; i++) {
      const edge = rnd() > 0.5
      const x = X0 + rnd() * tw
      const y = edge ? (rnd() > 0.5 ? H - 22 - rnd() * 34 : 26 + rnd() * 22) : Y0 + rnd() * th
      if (y > H * 0.14 && y < H * 0.86) continue
      fern(ctx, x, y, 0.65 + rnd() * 0.6, (rnd() - 0.5) * 0.7, rnd() > 0.5 ? theme.grass : theme.tuft, theme.tuft, rnd)
    }
  }
  // tiny flowers / mushrooms
  if (biome !== 'volcan') {
    const n = biome === 'tundra' ? 10 : 38
    for (let i = 0; i < n; i++) {
      const x = X0 + rnd() * tw, y = Y0 + rnd() * th
      ctx.fillStyle = biome === 'tundra' ? 'rgba(228,244,250,.55)' : (rnd() > 0.5 ? 'rgba(246,214,130,.55)' : 'rgba(230,170,190,.45)')
      ctx.beginPath(); ctx.arc(x, y, 1.1 + rnd() * 1.5, 0, Math.PI * 2); ctx.fill()
    }
  }

  // 6. Rocks along the verges and a few pebbles inside the arena
  for (let i = 0; i < 26; i++) {
    const top = rnd() > 0.5
    const x = X0 + rnd() * tw
    const y = top ? Y0 + rnd() * (BL + 26) : Y1 - rnd() * (BL + 26)
    rock(ctx, x, y, 1.1 + rnd() * 1.1, theme, rnd, 0.95, biome === 'tundra')
  }
  for (let i = 0; i < 10; i++) {
    const x = 40 + rnd() * (W - 80), y = 70 + rnd() * (H - 140)
    rock(ctx, x, y, 0.3 + rnd() * 0.22, theme, rnd, 0.7, false)
  }
  // bones of old battlegrounds
  for (let i = 0; i < 5; i++) {
    const top = rnd() > 0.5
    const x = W * (0.12 + rnd() * 0.76)
    const y = top ? 18 + rnd() * 34 : H - 22 - rnd() * 34
    bonePile(ctx, x, y, 0.8 + rnd() * 0.5, (rnd() - 0.5) * 0.8, rnd)
  }

  // 7. Framing foliage / rock formations in the top and bottom margins
  const edgeY = [Y0 + 10, Y0 + 42, H - 26, H - 2, Y1 - 20]
  for (let i = 0; i < 28; i++) {
    const x = X0 + rnd() * tw
    const y = edgeY[Math.floor(rnd() * edgeY.length)] + (rnd() - 0.5) * 14
    const s = 1 + rnd() * 0.8
    if (biome === 'volcan') {
      rock(ctx, x, y + 8, 1.6 + rnd() * 1.6, theme, rnd, 0.95, false)
      if (rnd() > 0.5) {
        ctx.save(); ctx.fillStyle = 'rgba(255, 122, 48, .5)'; ctx.shadowColor = 'rgba(255,100,30,.9)'; ctx.shadowBlur = 14
        ctx.beginPath(); ctx.arc(x + 10, y - 4, 3 + rnd() * 3, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      }
    } else if (biome === 'tundra' || biome === 'savanna') {
      if (rnd() > 0.45) rock(ctx, x, y + 8, 1.3 + rnd() * 1.2, theme, rnd, 0.95, biome === 'tundra')
      else {
        // dry scrub
        ctx.save(); ctx.strokeStyle = rgba(theme.tuft, 0.55); ctx.lineWidth = 2; ctx.lineCap = 'round'
        for (let b = 0; b < 6; b++) { ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.quadraticCurveTo(x + (b - 2.5) * 5, y - 4, x + (b - 2.2) * 11, y - 18 - rnd() * 10); ctx.stroke() }
        ctx.restore()
      }
    } else {
      // ferns & broadleaf plants
      fern(ctx, x, y, s, (rnd() - 0.5) * 0.6, theme.grass, theme.tuft, rnd)
      if (rnd() > 0.5) grassTuft(ctx, x + 22, y + 6, 1.3, theme.tuft, 0.5, rnd)
    }
  }
  // Canopy clusters in the corners (only for lush biomes) for a cinematic frame
  if (['forest', 'marsh', 'coast', 'savanna'].includes(biome)) {
    const col = biome === 'savanna' ? '#3f4a24' : biome === 'coast' ? '#27442f' : '#173326'
    const hi = biome === 'savanna' ? '#7a7c3c' : biome === 'coast' ? '#4c7442' : '#33603f'
    canopy(ctx, X0 + 18, Y0 + 26, 74, col, hi, rnd)
    canopy(ctx, X0 + 96, Y0 + 6, 48, col, hi, rnd)
    canopy(ctx, X1 - 26, Y0 + 22, 70, col, hi, rnd)
    canopy(ctx, X1 - 4, H - 20, 66, col, hi, rnd)
    canopy(ctx, X0 + 22, H - 8, 62, col, hi, rnd)
  }

  // 8. Sun pool & atmospheric vignette
  const sun = ctx.createRadialGradient(W * 0.38, H * 0.3, 10, W * 0.38, H * 0.3, Math.max(W, H) * 0.55)
  sun.addColorStop(0, 'rgba(255, 236, 185, 0.13)'); sun.addColorStop(0.5, 'rgba(255, 226, 170, 0.04)'); sun.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = sun
  ctx.fillRect(X0, Y0, tw, th)
  const topD = ctx.createLinearGradient(0, Y0, 0, 90)
  topD.addColorStop(0, 'rgba(4, 10, 9, 0.72)'); topD.addColorStop(0.45, 'rgba(4, 10, 9, 0.26)'); topD.addColorStop(1, 'rgba(4,10,9,0)')
  ctx.fillStyle = topD; ctx.fillRect(X0, Y0, tw, BL + 90)
  const botD = ctx.createLinearGradient(0, H - 90, 0, Y1)
  botD.addColorStop(0, 'rgba(4, 10, 9, 0)'); botD.addColorStop(0.55, 'rgba(4, 10, 9, 0.26)'); botD.addColorStop(1, 'rgba(4, 10, 9, 0.74)')
  ctx.fillStyle = botD; ctx.fillRect(X0, H - 90, tw, BL + 90)
  for (const [cx, cy] of [[X0, Y0], [X1, Y0], [X0, Y1], [X1, Y1]]) {
    const vg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300)
    vg.addColorStop(0, 'rgba(2, 7, 7, 0.55)'); vg.addColorStop(1, 'rgba(2,7,7,0)')
    ctx.fillStyle = vg; ctx.fillRect(cx - 300, cy - 300, 600, 600)
  }
  return cv
}

export function drawAmbientMotes(ctx, W, H, t, biome, dpr = 1) {
  // Slow drifting pollen / ash motes, drawn in world space.
  const count = 28
  for (let i = 0; i < count; i++) {
    const seed = i * 137.51
    const x = ((seed * 3.1 + t * (6 + i % 5) * (i % 2 ? 1 : -0.6)) % (W + 80) + W + 80) % (W + 80) - 40
    const y = ((seed * 1.7 + Math.sin(t * 0.4 + i) * 26 + t * 4) % (H + 60) + H + 60) % (H + 60) - 30
    const r = 1 + (i % 4) * 0.45
    const tw = 0.35 + 0.35 * Math.sin(t * 1.6 + i * 2.1)
    const col = biome === 'volcan' ? `rgba(255, 142, 66, ${0.18 + tw * 0.3})` : biome === 'tundra' ? `rgba(232, 246, 252, ${0.16 + tw * 0.3})` : `rgba(255, 232, 170, ${0.10 + tw * 0.24})`
    ctx.fillStyle = col
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  }
}
