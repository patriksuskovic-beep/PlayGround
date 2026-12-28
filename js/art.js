// Procedural palaeo-art. Every dinosaur on screen is drawn with canvas paths.
import { UNITS, PALETTES } from './data.js'

const OUTLINE = 'rgba(16,11,8,0.62)'

function ell(ctx, x, y, rx, ry, rot = 0) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2)
}

function fillShape(ctx, color, outline = true, lw = 1.25, stroke = OUTLINE) {
  ctx.fillStyle = color
  ctx.fill()
  if (outline) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = lw
    ctx.stroke()
  }
}

function path(ctx, build, color, outline = true, lw = 1.25, stroke = OUTLINE) {
  ctx.beginPath()
  build(ctx)
  ctx.closePath()
  fillShape(ctx, color, outline, lw, stroke)
}

function stroke(ctx, build, color, w = 2) {
  ctx.beginPath()
  build(ctx)
  ctx.strokeStyle = color
  ctx.lineWidth = w
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.stroke()
}

function line(ctx, pts, color, w = 2) {
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
  ctx.strokeStyle = color
  ctx.lineWidth = w
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.stroke()
}

function leg(ctx, pts, color, w, lw = 1.2) {
  // A thick, two-tone limb with a subtle dark outline
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
  ctx.strokeStyle = OUTLINE
  ctx.lineWidth = w + lw * 2
  ctx.stroke()
  ctx.strokeStyle = color
  ctx.lineWidth = w
  ctx.stroke()
}

function foot(ctx, x, y, w, color, claws = 3) {
  ell(ctx, x + w * 0.25, y, w * 0.7, w * 0.34, -0.05)
  fillShape(ctx, color, true, 1.1)
  ctx.fillStyle = 'rgba(245,235,210,.8)'
  for (let i = 0; i < claws; i++) {
    ctx.beginPath()
    ctx.arc(x + w * 0.75 + i * w * 0.16, y + w * 0.05, Math.max(0.7, w * 0.1), 0, Math.PI * 2)
    ctx.fill()
  }
}

function horn(ctx, x1, y1, x2, y2, w, color, curve = 0, lw = 1.1) {
  const mx = (x1 + x2) / 2 + curve
  const my = (y1 + y2) / 2
  ctx.beginPath()
  ctx.moveTo(x1 - w, y1)
  ctx.quadraticCurveTo(mx - w * 0.55, my, x2, y2)
  ctx.quadraticCurveTo(mx + w * 0.55, my, x1 + w, y1)
  ctx.closePath()
  fillShape(ctx, color, true, lw)
}

function eye(ctx, x, y, pal, r = 1.35) {
  ell(ctx, x, y, r, r)
  ctx.fillStyle = pal.eye
  ctx.fill()
  ctx.strokeStyle = OUTLINE
  ctx.lineWidth = 0.8
  ctx.stroke()
  ell(ctx, x + r * 0.25, y, r * 0.42, r * 0.75)
  ctx.fillStyle = '#1a120c'
  ctx.fill()
}

function eyeSet(ctx, x, y, pal, r = 1.35) {
  eye(ctx, x, y, pal, r)
}

// ── Raptor ───────────────────────────────────────────────────
function drawRaptor(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 12 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 15 + phase) * 2.6 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 12 + phase)) * 1.3 : Math.sin(t * 2 + phase) * 0.45
  ctx.translate(atk * 0.8, bob)

  path(ctx, c => { c.moveTo(-10, -3); c.bezierCurveTo(-23, -4, -35, -8, -48, -16); c.bezierCurveTo(-38, -1, -25, 6, -8, 5); c.closePath() }, pal.body)
  stroke(ctx, c => { c.moveTo(-22, -4); c.lineTo(-27, -10); c.moveTo(-30, -7); c.lineTo(-35, -12) }, pal.feather, 1.8)

  leg(ctx, [[-3, 3], [-8 + st * 4, 11], [-2 + st * 8, 17.2]], pal.dark, 3.8)
  foot(ctx, -2 + st * 8, 17.2, 4.2, pal.dark, 2)

  ell(ctx, 0, -2, 14, 8.2, -0.14)
  fillShape(ctx, pal.body)
  ell(ctx, 3, 1.5, 9, 4.2, -0.1)
  fillShape(ctx, pal.belly, false)
  ctx.save()
  ctx.globalAlpha = 0.22
  ell(ctx, -2, -6, 9, 3.2, -0.25)
  fillShape(ctx, pal.light, false)
  ctx.restore()

  // Neck and head
  path(ctx, c => { c.moveTo(7, -7); c.bezierCurveTo(12, -12, 15, -18, 20, -20); c.bezierCurveTo(25, -21, 27, -17, 23, -13); c.bezierCurveTo(19, -9, 16, -4, 12, 0); c.closePath() }, pal.body)
  path(ctx, c => { c.moveTo(17, -23); c.bezierCurveTo(21, -29, 30, -28, 37, -23); c.lineTo(42, -20); c.bezierCurveTo(39, -17, 33, -17, 28, -18); c.lineTo(21, -17); c.closePath() }, pal.light)
  // Feather crest
  line(ctx, [[22, -26], [11, -32]], pal.accent, 2)
  line(ctx, [[24, -25], [14, -28]], pal.accent2, 1.6)
  line(ctx, [[21, -23], [9, -26]], pal.feather, 1.5)
  // jaw + eye + feather markings
  stroke(ctx, c => { c.moveTo(27, -18.5); c.lineTo(38, -18.3) }, OUTLINE, 0.9)
  eye(ctx, 27, -23.2, pal, 1.35)
  line(ctx, [[-7, -8], [-2, -2]], pal.accent, 1.6)
  line(ctx, [[-1, -10], [4, -4]], pal.accent, 1.4)

  leg(ctx, [[1, 3], [2 + st * 4, 11], [7 + st * 9, 17.4]], pal.body, 4.6)
  foot(ctx, 7 + st * 9, 17.4, 4.6, pal.body, 2)
  // little feathered arm
  path(ctx, c => { c.moveTo(5, -2); c.lineTo(12, 0); c.lineTo(14, 3.5); c.lineTo(10, 3); c.closePath() }, pal.accent)
}

// ── Dilophosaurus ────────────────────────────────────────────
function drawDilo(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 11 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 14 + phase) * 2.4 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 11 + phase)) * 1.2 : Math.sin(t * 2.1 + phase) * 0.4
  ctx.translate(atk, bob)

  path(ctx, c => { c.moveTo(-11, -2); c.bezierCurveTo(-24, -3, -34, -6, -45, -13); c.bezierCurveTo(-37, 1, -25, 7, -9, 6); c.closePath() }, pal.body)
  stroke(ctx, c => { c.moveTo(-20, -4); c.lineTo(-25, -8); c.moveTo(-29, -6); c.lineTo(-34, -10) }, pal.accent, 1.6)

  leg(ctx, [[-3, 4], [-8 + st * 4, 11], [-3 + st * 8, 17.4]], pal.dark, 3.8)
  foot(ctx, -3 + st * 8, 17.4, 4, pal.dark, 2)

  // neck fan
  path(ctx, c => { c.moveTo(7, -10); c.quadraticCurveTo(4, -20, 9, -24); c.quadraticCurveTo(13, -19, 15, -13); c.quadraticCurveTo(12, -7, 9, -3); c.closePath() }, pal.accent2)
  line(ctx, [[9, -8], [8, -21]], 'rgba(20,12,8,.35)', 1)
  line(ctx, [[11, -10], [11, -19]], 'rgba(20,12,8,.35)', 1)

  ell(ctx, 0, -1, 14.5, 8.4, -0.12)
  fillShape(ctx, pal.body)
  ell(ctx, 3, 2.2, 9.5, 4.4, -0.08)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.22; ell(ctx, -2, -5, 9, 3.2, -0.2); fillShape(ctx, pal.light, false); ctx.restore()

  path(ctx, c => { c.moveTo(7, -6); c.bezierCurveTo(12, -12, 15, -18, 21, -20); c.bezierCurveTo(25, -21, 27, -17, 23, -13); c.bezierCurveTo(18, -8, 15, -3, 11, 1); c.closePath() }, pal.body)
  path(ctx, c => { c.moveTo(18, -22); c.bezierCurveTo(22, -28, 31, -27, 37, -22); c.bezierCurveTo(39, -20, 41, -18, 38, -17); c.bezierCurveTo(33, -16, 29, -17, 22, -16); c.closePath() }, pal.light)
  // Twin crests
  path(ctx, c => { c.moveTo(22, -25); c.quadraticCurveTo(20, -37, 10, -36); c.quadraticCurveTo(17, -31, 17, -24); c.closePath() }, pal.accent)
  path(ctx, c => { c.moveTo(26, -25); c.quadraticCurveTo(27, -38, 17, -40); c.quadraticCurveTo(23, -33, 22, -25); c.closePath() }, pal.accent2)
  stroke(ctx, c => { c.moveTo(28, -17.8); c.lineTo(38, -17.6) }, OUTLINE, 0.9)
  // tiny teeth
  line(ctx, [[34, -17.6], [34, -15.8]], pal.horn, 1)
  line(ctx, [[37, -17.5], [37, -15.8]], pal.horn, 1)
  eye(ctx, 28, -22.2, pal, 1.3)
  line(ctx, [[-5, -8], [1, -3]], pal.accent2, 1.5)
  line(ctx, [[2, -9], [7, -4]], pal.accent, 1.5)

  leg(ctx, [[1, 4], [2 + st * 4, 11], [7 + st * 9, 17.5]], pal.body, 4.5)
  foot(ctx, 7 + st * 9, 17.5, 4.4, pal.body, 2)
  path(ctx, c => { c.moveTo(5, -2); c.lineTo(12, 0); c.lineTo(14, 3.2); c.lineTo(10, 3); c.closePath() }, pal.accent)
}

// ── Parasaurolophus ──────────────────────────────────────────
function drawPara(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 10 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 13 + phase) * 2 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 10 + phase)) * 0.9 : Math.sin(t * 2 + phase) * 0.35
  ctx.translate(atk, bob)

  path(ctx, c => { c.moveTo(-14, 0); c.bezierCurveTo(-27, 0, -37, -5, -48, -11); c.bezierCurveTo(-40, 4, -27, 8, -12, 8); c.closePath() }, pal.body)

  leg(ctx, [[-10, 5], [-14 + st * 3, 12], [-11 + st * 6, 17.6]], pal.dark, 5.2)
  foot(ctx, -11 + st * 6, 17.6, 5, pal.dark)
  leg(ctx, [[7, 6], [5 - st * 3, 12], [8 - st * 6, 17.6]], pal.dark, 5)

  ell(ctx, 0, 0, 19.5, 11.2, -0.05)
  fillShape(ctx, pal.body)
  ell(ctx, 2, 4.8, 14.5, 5.2, -0.04)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.2; ell(ctx, -3, -5, 12, 4.5, -0.18); fillShape(ctx, pal.light, false); ctx.restore()

  // Neck
  path(ctx, c => { c.moveTo(9, -7); c.bezierCurveTo(14, -15, 17, -23, 22, -28); c.lineTo(29, -31); c.bezierCurveTo(29, -24, 25, -14, 21, -3); c.closePath() }, pal.body)
  // Head
  path(ctx, c => { c.moveTo(23, -31); c.bezierCurveTo(30, -36, 39, -35, 44, -30); c.lineTo(47, -26); c.bezierCurveTo(43, -24, 37, -25, 31, -26); c.closePath() }, pal.light)
  path(ctx, c => { c.moveTo(43, -29.5); c.quadraticCurveTo(50, -28, 49, -24); c.quadraticCurveTo(45, -24, 40, -26); c.closePath() }, pal.accent2)
  // Long swept-back crest
  path(ctx, c => { c.moveTo(28, -33); c.bezierCurveTo(19, -44, 4, -46, -8, -37); c.bezierCurveTo(3, -39, 14, -35, 22, -28); c.closePath() }, pal.accent)
  stroke(ctx, c => { c.moveTo(24, -33); c.bezierCurveTo(15, -40, 4, -41, -4, -37.5) }, 'rgba(20,12,8,.28)', 1)
  // stripe markings along crest
  for (const [x, y] of [[19, -37], [12, -39], [5, -38.5]]) {
    stroke(ctx, c => { c.moveTo(x, y); c.lineTo(x - 2, y + 3) }, 'rgba(20,12,8,.25)', 1)
  }
  eye(ctx, 34, -30.5, pal, 1.3)
  stroke(ctx, c => { c.moveTo(37, -25.2); c.lineTo(45, -25.8) }, OUTLINE, 0.85)

  leg(ctx, [[-7, 6], [-9 + st * 3, 12], [-6 + st * 7, 17.8]], pal.body, 6)
  foot(ctx, -6 + st * 7, 17.8, 5.4, pal.body)
  leg(ctx, [[10, 6], [12 + st * 3.5, 12], [12 + st * 7, 17.8]], pal.body, 6.2)
  foot(ctx, 12 + st * 7, 17.8, 5.6, pal.body)

  // back stripes
  line(ctx, [[-8, -10], [-5, -4]], pal.accent, 1.7)
  line(ctx, [[-1, -11], [2, -5]], pal.accent, 1.5)
}

// ── Triceratops ──────────────────────────────────────────────
function drawTrike(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 9 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 12 + phase) * 3 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 9 + phase)) * 0.9 : Math.sin(t * 2 + phase) * 0.3
  ctx.translate(atk, bob)

  path(ctx, c => { c.moveTo(-18, 1); c.bezierCurveTo(-29, 2, -38, 5, -47, 10); c.bezierCurveTo(-36, 11, -26, 10, -15, 8); c.closePath() }, pal.body)

  leg(ctx, [[-11, 8], [-14 + st * 3, 13], [-12 + st * 6, 17.5]], pal.dark, 7.4)
  foot(ctx, -12 + st * 6, 17.5, 6.2, pal.dark)
  leg(ctx, [[8, 8], [7 - st * 3, 13], [9 - st * 6, 17.5]], pal.dark, 7)

  ell(ctx, 0, 0, 23, 13, -0.03)
  fillShape(ctx, pal.body)
  ell(ctx, 1, 5.5, 17, 6, -0.02)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.2; ell(ctx, -2, -6, 15, 5.2, -0.15); fillShape(ctx, pal.light, false); ctx.restore()

  // Tail club-less tail stripes
  stroke(ctx, c => { c.moveTo(-29, 3.5); c.lineTo(-31, 1) }, pal.accent, 1.8)

  // Frill
  path(ctx, c => { c.moveTo(11, -10); c.bezierCurveTo(19, -34, 42, -34, 42, -12); c.bezierCurveTo(42, 1, 31, 9, 17, 6); c.closePath() }, pal.accent)
  // frill scalloped edge
  for (const [x, y] of [[21, -27], [29, -30], [37, -25], [40, -16], [37, -7]]) {
    ell(ctx, x, y, 2.2, 2.2)
    fillShape(ctx, pal.accent2, true, 1)
  }
  ctx.save(); ctx.globalAlpha = 0.28; ell(ctx, 27, -13, 10, 11, 0.3); fillShape(ctx, pal.accent2, false); ctx.restore()
  line(ctx, [[20, -17], [34, -22]], 'rgba(20,12,8,.25)', 1.1)
  line(ctx, [[21, -8], [36, -12]], 'rgba(20,12,8,.25)', 1.1)

  // Head
  path(ctx, c => { c.moveTo(15, -10); c.bezierCurveTo(26, -13, 40, -9, 47, -2); c.bezierCurveTo(46, 5, 36, 8, 26, 7); c.bezierCurveTo(18, 6, 13, 2, 13, -4); c.closePath() }, pal.light)
  path(ctx, c => { c.moveTo(42, -2.5); c.quadraticCurveTo(51, -1, 49, 3.8); c.quadraticCurveTo(43, 3, 40, 1); c.closePath() }, pal.accent2)
  // horns
  horn(ctx, 33, -9, 43, -25, 2.8, pal.horn, -1.5)
  horn(ctx, 26, -8, 34, -28, 3.2, pal.horn, -2)
  horn(ctx, 41, -1, 47, -11, 2.3, pal.horn, 0.5)
  // brow ridges
  ell(ctx, 30, -5, 4.5, 3.4, -0.2); fillShape(ctx, pal.dark, false)
  eye(ctx, 31.5, -5, pal, 1.35)
  stroke(ctx, c => { c.moveTo(38, 2.8); c.quadraticCurveTo(43, 4, 47, 2.4) }, OUTLINE, 1)
  // cheek marking
  line(ctx, [[20, -1], [25, 2.5]], pal.accent, 1.5)

  leg(ctx, [[-9, 8], [-11 + st * 3, 13], [-9 + st * 7, 17.6]], pal.body, 8.4)
  foot(ctx, -9 + st * 7, 17.6, 6.8, pal.body, 3)
  leg(ctx, [[11, 8], [13 + st * 3.5, 13], [13 + st * 7, 17.6]], pal.body, 8.6)
  foot(ctx, 13 + st * 7, 17.6, 7, pal.body, 3)
}

// ── Stegosaurus ──────────────────────────────────────────────
function drawStego(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 8 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 11 + phase) * 2.8 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 8 + phase)) * 0.7 : Math.sin(t * 2 + phase) * 0.25
  ctx.translate(atk, bob)

  // Tail and thagomizer
  path(ctx, c => { c.moveTo(-16, 1); c.bezierCurveTo(-28, 3, -40, 4, -52, 0); c.bezierCurveTo(-45, 10, -28, 11, -13, 9); c.closePath() }, pal.body)
  for (const [x1, y1, x2, y2] of [[-37, 2, -47, -8], [-43, 2, -56, -4], [-43, 4, -53, 12]]) {
    horn(ctx, x1, y1, x2, y2, 2.2, pal.horn)
  }

  // Back plates (behind the body's top edge)
  const plates = [[-20, -7, 17, pal.accent], [-9, -10, 25, pal.accent2], [3, -12, 29, pal.accent], [15, -11, 24, pal.accent2], [25, -7, 15, pal.accent]]
  for (const [x, y, h, col] of plates) {
    path(ctx, c => { c.moveTo(x - 8, y); c.quadraticCurveTo(x - 4, y - h * 0.7, x + 2, y - h); c.quadraticCurveTo(x + 8, y - h * 0.55, x + 9, y); c.closePath() }, col, true, 1.3)
    stroke(ctx, c => { c.moveTo(x, y - 2); c.lineTo(x + 1, y - h + 4) }, 'rgba(20,12,8,.25)', 1)
  }

  leg(ctx, [[-11, 7], [-14 + st * 3, 13], [-12 + st * 6, 17.6]], pal.dark, 7.2)
  foot(ctx, -12 + st * 6, 17.6, 6, pal.dark)
  leg(ctx, [[11, 8], [10 - st * 3, 13], [12 - st * 6, 17.6]], pal.dark, 7)

  ell(ctx, 0, 1, 24, 14, -0.03)
  fillShape(ctx, pal.body)
  ell(ctx, 2, 6.5, 18, 6.5, -0.02)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.2; ell(ctx, -3, -6, 15, 5.5, -0.15); fillShape(ctx, pal.light, false); ctx.restore()

  // Head
  path(ctx, c => { c.moveTo(21, -1); c.quadraticCurveTo(29, -5, 35, 0); c.quadraticCurveTo(39, 4, 32, 7); c.quadraticCurveTo(25, 8, 20, 5); c.closePath() }, pal.light)
  path(ctx, c => { c.moveTo(31, 2); c.quadraticCurveTo(37, 2.5, 36, 6); c.quadraticCurveTo(32, 6, 30, 4.5); c.closePath() }, pal.accent2)
  eye(ctx, 28, 0.5, pal, 1.25)
  stroke(ctx, c => { c.moveTo(29, 5.4); c.lineTo(34, 5) }, OUTLINE, 0.85)

  leg(ctx, [[-10, 8], [-12 + st * 3.2, 13], [-9 + st * 7, 17.7]], pal.body, 8.2)
  foot(ctx, -9 + st * 7, 17.7, 6.6, pal.body)
  leg(ctx, [[12, 8], [14 + st * 3.5, 13], [14 + st * 7, 17.7]], pal.body, 8.4)
  foot(ctx, 14 + st * 7, 17.7, 6.8, pal.body)

  // spots
  ell(ctx, -6, 0, 3.4, 2.4, 0.2); fillShape(ctx, pal.accent, false); ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1
  ell(ctx, 5, 2, 2.8, 2, 0.2); fillShape(ctx, pal.accent, false); ctx.globalAlpha = 0.3; ctx.fill(); ctx.globalAlpha = 1
}

// ── Ankylosaurus ─────────────────────────────────────────────
function drawAnkylo(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 8 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 11 + phase) * 2.8 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 8 + phase)) * 0.5 : Math.sin(t * 2 + phase) * 0.2
  ctx.translate(atk, bob)

  // Clubbed tail
  path(ctx, c => { c.moveTo(-16, 4); c.bezierCurveTo(-27, 5, -35, 6, -43, 5); c.lineTo(-44, 10); c.bezierCurveTo(-32, 12, -24, 11, -14, 10); c.closePath() }, pal.body)
  ell(ctx, -47, 6.5, 12, 9, -0.1)
  fillShape(ctx, pal.dark)
  horn(ctx, -55, 2, -62, -4, 2.2, pal.horn)
  horn(ctx, -56, 12, -63, 18, 2.2, pal.horn)
  horn(ctx, -44, -1, -48, -8, 2, pal.horn)

  leg(ctx, [[-11, 9], [-14 + st * 2.5, 13.5], [-12 + st * 5, 17.6]], pal.dark, 8)
  foot(ctx, -12 + st * 5, 17.6, 6.6, pal.dark)
  leg(ctx, [[10, 10], [9 - st * 2.5, 14], [11 - st * 5, 17.6]], pal.dark, 7.6)

  ell(ctx, 0, 3, 25, 13.5, 0.02)
  fillShape(ctx, pal.body)
  ell(ctx, 2, 8.5, 18, 5.6, 0.0)
  fillShape(ctx, pal.belly, false)

  // Armour plates and spikes
  const scutes = [[-15, -6, 8, 7], [-4, -8, 9, 8], [8, -8, 9, 8], [18, -5, 8, 7]]
  for (const [x, y, rx, ry] of scutes) {
    ell(ctx, x, y, rx, ry, 0.1)
    fillShape(ctx, pal.plate, true, 1.2)
    ctx.save(); ctx.globalAlpha = 0.28; ell(ctx, x - 1.5, y - 2, rx * 0.5, ry * 0.4, 0.2); fillShape(ctx, pal.light, false); ctx.restore()
  }
  for (const [x, y, dx, dy] of [[-17, -10, -6, -5], [-6, -13, -2, -8], [7, -13, 2, -8], [17, -10, 6, -6]]) {
    horn(ctx, x, y, x + dx, y + dy, 2.4, pal.horn)
  }
  // side studs
  for (const [x, y] of [[-11, 1], [0, 2], [11, 1]]) {
    ell(ctx, x, y, 2, 2); fillShape(ctx, pal.accent, true, 0.9)
  }

  // Low, broad head
  path(ctx, c => { c.moveTo(20, 2); c.quadraticCurveTo(30, -2, 38, 4); c.quadraticCurveTo(41, 10, 31, 12); c.quadraticCurveTo(23, 12, 19, 8); c.closePath() }, pal.light)
  horn(ctx, 24, 2.5, 17, -2.5, 2.3, pal.horn)
  horn(ctx, 24, 11, 17, 15, 2.3, pal.horn)
  eye(ctx, 31, 5, pal, 1.25)
  stroke(ctx, c => { c.moveTo(32, 9.5); c.quadraticCurveTo(36, 9, 39, 7.5) }, OUTLINE, 0.85)

  leg(ctx, [[-9, 9], [-11 + st * 2.8, 13.5], [-8 + st * 5.5, 17.7]], pal.body, 9.2)
  foot(ctx, -8 + st * 5.5, 17.7, 7, pal.body)
  leg(ctx, [[13, 9], [15 + st * 2.8, 13.5], [15 + st * 5.5, 17.7]], pal.body, 9.4)
  foot(ctx, 15 + st * 5.5, 17.7, 7.2, pal.body)
}

// ── Carnotaurus ──────────────────────────────────────────────
function drawCarno(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 12 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 15 + phase) * 3.2 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 12 + phase)) * 1.1 : Math.sin(t * 2.1 + phase) * 0.4
  ctx.translate(atk, bob)

  path(ctx, c => { c.moveTo(-12, -1); c.bezierCurveTo(-26, -3, -40, -8, -54, -14); c.bezierCurveTo(-44, 1, -27, 8, -10, 7); c.closePath() }, pal.body)
  stroke(ctx, c => { c.moveTo(-22, -2); c.lineTo(-26, -7); c.moveTo(-33, -5); c.lineTo(-37, -10); c.moveTo(-43, -8); c.lineTo(-47, -12) }, pal.accent, 1.7)

  leg(ctx, [[-4, 3], [-11 + st * 4, 12], [-4 + st * 8, 17.6]], pal.dark, 6)
  foot(ctx, -4 + st * 8, 17.6, 5.6, pal.dark)

  ell(ctx, 0, -3, 18.5, 12, -0.14)
  fillShape(ctx, pal.body)
  ell(ctx, 3, 2.5, 12, 5.6, -0.08)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.22; ell(ctx, -3, -8, 11, 4.2, -0.2); fillShape(ctx, pal.light, false); ctx.restore()

  // Neck + skull
  path(ctx, c => { c.moveTo(10, -9); c.bezierCurveTo(17, -21, 29, -27, 42, -22); c.bezierCurveTo(48, -20, 52, -16, 49, -11); c.lineTo(38, -9); c.bezierCurveTo(31, -7, 22, -5, 14, -1); c.closePath() }, pal.light)
  // lower jaw
  path(ctx, c => { c.moveTo(18, -3); c.bezierCurveTo(28, -2, 38, -5, 48, -10); c.lineTo(46, -4); c.bezierCurveTo(37, 2, 27, 2, 19, 1); c.closePath() }, pal.body)
  // teeth
  for (const [x, y] of [[33, -8.8], [37, -9.6], [41, -10.4]]) line(ctx, [[x, y], [x + 0.5, y + 2.6]], pal.horn, 1.3)
  line(ctx, [[35, -3.4], [35.5, -5.8]], pal.horn, 1.2)
  line(ctx, [[40, -4.8], [40.5, -7.4]], pal.horn, 1.2)
  // brow horns
  horn(ctx, 30, -23, 25, -35, 3.2, pal.horn, -2.5)
  horn(ctx, 37, -24, 34, -38, 3.3, pal.horn, -2)
  ell(ctx, 36, -19, 4.2, 3.6, -0.15); fillShape(ctx, pal.dark, false)
  eye(ctx, 36.5, -19, pal, 1.45)
  line(ctx, [[29, -25], [25, -31]], pal.accent2, 1.3)

  // stubby arm
  line(ctx, [[15, -1], [21, 2.5], [19, 5.5]], pal.body, 3.2)
  line(ctx, [[19, 5.5], [22, 6.5]], pal.horn, 1.2)

  ell(ctx, -1, 3.5, 8.5, 9.5, 0.1); fillShape(ctx, pal.body)
  leg(ctx, [[1, 4], [-1 + st * 4, 12], [5 + st * 9, 17.7]], pal.body, 7.6)
  foot(ctx, 5 + st * 9, 17.7, 6.2, pal.body)
  line(ctx, [[-8, -10], [-4, -3]], pal.accent2, 1.7)
  line(ctx, [[0, -12], [4, -5]], pal.accent, 1.5)
}

// ── Tyrannosaurus ────────────────────────────────────────────
function drawTyranno(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 10 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 12 + phase) * 4 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 10 + phase)) * 1.4 : Math.sin(t * 2 + phase) * 0.5
  ctx.translate(atk, bob)

  // Massive tail
  path(ctx, c => { c.moveTo(-15, -3); c.bezierCurveTo(-33, -5, -48, -10, -62, -17); c.bezierCurveTo(-50, 0, -31, 10, -12, 9); c.closePath() }, pal.body)
  stroke(ctx, c => { c.moveTo(-26, -3); c.lineTo(-30, -9); c.moveTo(-37, -6); c.lineTo(-42, -12); c.moveTo(-48, -10); c.lineTo(-53, -15) }, pal.accent, 2)

  leg(ctx, [[-5, 4], [-13 + st * 5, 14], [-5 + st * 9, 17.4]], pal.dark, 7.6)
  foot(ctx, -5 + st * 9, 17.4, 7, pal.dark)

  ell(ctx, 0, -4, 25, 16, -0.12)
  fillShape(ctx, pal.body)
  ell(ctx, 4, 3.5, 17, 8, -0.06)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.2; ell(ctx, -4, -11, 15, 6, -0.2); fillShape(ctx, pal.light, false); ctx.restore()

  // Back markings
  for (const [x, y] of [[-14, -8], [-7, -11], [0, -12]]) {
    stroke(ctx, c => { c.moveTo(x, y); c.lineTo(x + 3, y + 6) }, pal.dark, 2)
  }

  // Huge skull
  path(ctx, c => { c.moveTo(12, -12); c.bezierCurveTo(20, -29, 37, -36, 54, -28); c.bezierCurveTo(60, -25, 63, -20, 59, -14); c.lineTo(46, -11); c.lineTo(28, -6); c.lineTo(16, -1); c.closePath() }, pal.light)
  // lower jaw
  path(ctx, c => { c.moveTo(22, -1); c.bezierCurveTo(35, 1, 50, -5, 60, -12); c.lineTo(58, -5); c.bezierCurveTo(47, 7, 32, 9, 21, 6); c.closePath() }, pal.body)
  // teeth
  for (const [x, y] of [[41, -11], [46, -12.2], [51, -13.6], [56, -15.2]]) line(ctx, [[x, y], [x + 0.8, y + 3.2]], pal.horn, 1.5)
  for (const [x, y] of [[43, -4.2], [48, -6], [53, -8.4]]) line(ctx, [[x, y], [x + 0.4, y - 2.8]], pal.horn, 1.4)
  // brow ridge and eye
  ell(ctx, 42, -22, 5.5, 4.6, -0.2); fillShape(ctx, pal.dark, false)
  eye(ctx, 42, -22, pal, 1.55)
  line(ctx, [[34, -29], [29, -35]], pal.accent2, 1.7)
  stroke(ctx, c => { c.moveTo(24, -15); c.quadraticCurveTo(37, -13, 48, -17) }, 'rgba(20,12,8,.25)', 1.2)

  // Tiny arm
  line(ctx, [[18, 2], [25, 6], [22, 9]], pal.body, 3.4)
  line(ctx, [[22, 9], [26, 10]], pal.horn, 1.3)
  line(ctx, [[22, 9], [24.5, 11.5]], pal.horn, 1.2)

  ell(ctx, -2, 4, 10.5, 12, 0.1); fillShape(ctx, pal.body)
  leg(ctx, [[0, 5], [-3 + st * 4.5, 13], [5 + st * 10, 17.6]], pal.body, 9.6)
  foot(ctx, 5 + st * 10, 17.6, 7.6, pal.body)
  line(ctx, [[-6, 7], [1, 8.5]], pal.dark, 1.6)
}

// ── Longneck ─────────────────────────────────────────────────
function drawLongneck(ctx, pal, t, phase, moving, attacking) {
  const st = Math.sin(t * 7 + phase) * (moving ? 1 : 0)
  const atk = attacking ? Math.sin(t * 10 + phase) * 3.4 : 0
  const bob = moving ? -Math.abs(Math.sin(t * 7 + phase)) * 0.8 : Math.sin(t * 1.8 + phase) * 0.4
  ctx.translate(atk, bob)

  // Whip tail
  path(ctx, c => { c.moveTo(-17, 2); c.bezierCurveTo(-33, 3, -49, 1, -64, -9); c.bezierCurveTo(-53, 7, -35, 11, -14, 10); c.closePath() }, pal.body)

  leg(ctx, [[-12, 8], [-14 + st * 3, 13], [-13 + st * 6, 17.4]], pal.dark, 8.4)
  foot(ctx, -13 + st * 6, 17.4, 7, pal.dark)
  leg(ctx, [[10, 9], [8 - st * 3, 13.5], [10 - st * 6, 17.4]], pal.dark, 8.2)

  ell(ctx, 0, 0, 26, 15, -0.04)
  fillShape(ctx, pal.body)
  ell(ctx, 2, 6.5, 19, 6.5, -0.03)
  fillShape(ctx, pal.belly, false)
  ctx.save(); ctx.globalAlpha = 0.2; ell(ctx, -3, -7, 16, 5.5, -0.16); fillShape(ctx, pal.light, false); ctx.restore()

  // Long neck (tapering ribbon)
  path(ctx, c => { c.moveTo(11, -10); c.bezierCurveTo(23, -22, 27, -40, 33, -56); c.lineTo(43, -57); c.bezierCurveTo(40, -38, 34, -19, 23, -2); c.closePath() }, pal.body)
  stroke(ctx, c => { c.moveTo(16, -10); c.bezierCurveTo(25, -23, 29, -39, 35, -53) }, pal.light, 2.2)
  // markings on the neck
  for (const [x, y] of [[19, -17], [24, -27], [28, -37], [31, -46]]) {
    stroke(ctx, c => { c.moveTo(x, y); c.lineTo(x + 7, y - 2) }, pal.dark, 2)
  }

  // Head
  path(ctx, c => { c.moveTo(32, -58); c.bezierCurveTo(38, -64, 48, -64, 54, -59); c.bezierCurveTo(57, -56, 54, -52, 48, -52); c.bezierCurveTo(42, -51, 36, -52, 32, -53); c.closePath() }, pal.light)
  ell(ctx, 39, -61, 5, 3.4, -0.25); fillShape(ctx, pal.accent, true, 1)
  eye(ctx, 46, -58.2, pal, 1.3)
  stroke(ctx, c => { c.moveTo(46, -54.6); c.quadraticCurveTo(51, -54.2, 54, -56.5) }, OUTLINE, 0.9)

  leg(ctx, [[-10, 9], [-12 + st * 3.2, 13.5], [-9 + st * 7, 17.6]], pal.body, 10)
  foot(ctx, -9 + st * 7, 17.6, 8, pal.body)
  leg(ctx, [[14, 9], [17 + st * 3.5, 13.5], [16 + st * 7, 17.6]], pal.body, 10.2)
  foot(ctx, 16 + st * 7, 17.6, 8.2, pal.body)

  // spots
  ell(ctx, -7, 1, 4, 2.8, 0.15); fillShape(ctx, pal.accent, false); ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1
  ell(ctx, 4, 3, 3.4, 2.4, 0.15); fillShape(ctx, pal.accent, false); ctx.globalAlpha = 0.3; ctx.fill(); ctx.globalAlpha = 1
}

// ── Pteranodon (flying) ──────────────────────────────────────
function drawPtera(ctx, pal, t, phase, moving, attacking) {
  const flap = Math.sin(t * 5.5 + phase) * 0.26 + (moving ? 0.02 : 0.1)
  const bob = Math.sin(t * 2.4 + phase) * 1.6
  const atk = attacking ? Math.sin(t * 13 + phase) * 3 : 0
  ctx.translate(atk, bob)

  // Far wing
  ctx.save()
  ctx.translate(-4, -3)
  ctx.rotate(-flap * 0.85 - 0.05)
  path(ctx, c => { c.moveTo(0, 0); c.bezierCurveTo(-10, -20, -28, -34, -52, -34); c.bezierCurveTo(-40, -22, -28, -10, -18, 2); c.closePath() }, pal.wingDark)
  ctx.restore()

  // Body
  ell(ctx, -2, 0, 13, 6.2, -0.2)
  fillShape(ctx, pal.body)
  ell(ctx, 1, 3, 8, 3.2, -0.1)
  fillShape(ctx, pal.belly, false)
  // Tucked legs
  line(ctx, [[-6, 4], [-12, 9], [-9, 11]], pal.dark, 1.8)

  // Neck, head, crest and beak
  path(ctx, c => { c.moveTo(7, -3); c.bezierCurveTo(13, -8, 18, -11, 23, -10); c.lineTo(24, -5); c.bezierCurveTo(18, -4, 13, -1, 9, 2); c.closePath() }, pal.body)
  path(ctx, c => { c.moveTo(23, -12); c.bezierCurveTo(16, -21, 5, -23, -7, -18); c.bezierCurveTo(5, -18, 14, -15, 20, -8); c.closePath() }, pal.accent)
  path(ctx, c => { c.moveTo(21, -12); c.quadraticCurveTo(29, -15, 34, -11); c.quadraticCurveTo(31, -7, 23, -6); c.closePath() }, pal.light)
  path(ctx, c => { c.moveTo(31, -12); c.lineTo(53, -7); c.lineTo(52, -4.6); c.lineTo(31, -7.2); c.closePath() }, pal.horn)
  eye(ctx, 28, -10.5, pal, 1.3)

  // Near wing
  ctx.save()
  ctx.translate(-1, -4)
  ctx.rotate(flap)
  path(ctx, c => { c.moveTo(2, 0); c.bezierCurveTo(-6, -24, -26, -42, -58, -38); c.bezierCurveTo(-42, -25, -28, -9, -17, 4); c.bezierCurveTo(-9, 8, -1, 6, 2, 0); c.closePath() }, pal.wing)
  // membrane ribs
  stroke(ctx, c => { c.moveTo(0, -2); c.bezierCurveTo(-14, -12, -30, -22, -48, -32) }, 'rgba(20,25,30,.28)', 1.2)
  stroke(ctx, c => { c.moveTo(-4, 1); c.bezierCurveTo(-18, -3, -32, -12, -44, -24) }, 'rgba(20,25,30,.22)', 1.1)
  stroke(ctx, c => { c.moveTo(-8, 3); c.quadraticCurveTo(-20, 0, -30, -8) }, 'rgba(20,25,30,.2)', 1)
  // wing claw
  line(ctx, [[1, -2], [5, -8]], pal.horn, 2)
  ctx.restore()
}

// ── Quetzalcoatlus (flying) ──────────────────────────────────
function drawQuetzal(ctx, pal, t, phase, moving, attacking) {
  const flap = Math.sin(t * 4.6 + phase) * 0.24 + 0.08
  const bob = Math.sin(t * 2 + phase) * 2
  const atk = attacking ? Math.sin(t * 11 + phase) * 3.6 : 0
  ctx.translate(atk, bob)

  // Far wing
  ctx.save()
  ctx.translate(-4, -4)
  ctx.rotate(-flap * 0.85 - 0.08)
  path(ctx, c => { c.moveTo(0, 0); c.bezierCurveTo(-12, -28, -38, -52, -72, -50); c.bezierCurveTo(-54, -34, -38, -14, -22, 4); c.closePath() }, pal.wingDark)
  ctx.restore()

  // Body
  ell(ctx, -2, 2, 16, 8, -0.18)
  fillShape(ctx, pal.body)
  ell(ctx, 1, 6.5, 10, 4, -0.1)
  fillShape(ctx, pal.belly, false)

  // Long neck + head + giant beak
  path(ctx, c => { c.moveTo(8, -2); c.bezierCurveTo(18, -10, 28, -16, 38, -17); c.lineTo(40, -10); c.bezierCurveTo(30, -9, 19, -2, 10, 5); c.closePath() }, pal.body)
  path(ctx, c => { c.moveTo(36, -20); c.bezierCurveTo(42, -24, 49, -22, 52, -17); c.quadraticCurveTo(48, -11, 40, -12); c.closePath() }, pal.light)
  path(ctx, c => { c.moveTo(49, -20); c.lineTo(76, -13); c.lineTo(74, -9.5); c.lineTo(48, -12); c.closePath() }, pal.horn)
  path(ctx, c => { c.moveTo(42, -22); c.bezierCurveTo(34, -30, 22, -31, 12, -26); c.bezierCurveTo(22, -25, 32, -22, 38, -17); c.closePath() }, pal.accent2)
  eye(ctx, 44, -17.5, pal, 1.4)
  // Tucked legs
  line(ctx, [[-10, 7], [-18, 13], [-14, 15]], pal.dark, 2.2)

  // Near wing
  ctx.save()
  ctx.translate(-1, -4)
  ctx.rotate(flap)
  path(ctx, c => { c.moveTo(2, 0); c.bezierCurveTo(-8, -34, -36, -62, -78, -56); c.bezierCurveTo(-58, -38, -40, -14, -22, 6); c.bezierCurveTo(-11, 11, -1, 8, 2, 0); c.closePath() }, pal.wing)
  // rich membrane ribs
  stroke(ctx, c => { c.moveTo(0, -2); c.bezierCurveTo(-18, -19, -42, -38, -66, -49) }, 'rgba(15,25,35,.30)', 1.4)
  stroke(ctx, c => { c.moveTo(-4, 1); c.bezierCurveTo(-22, -8, -42, -24, -60, -41) }, 'rgba(15,25,35,.24)', 1.2)
  stroke(ctx, c => { c.moveTo(-8, 4); c.bezierCurveTo(-22, -1, -38, -12, -52, -28) }, 'rgba(15,25,35,.2)', 1.1)
  stroke(ctx, c => { c.moveTo(-11, 6); c.quadraticCurveTo(-25, 3, -38, -10) }, 'rgba(15,25,35,.18)', 1)
  // golden wing tip markings
  stroke(ctx, c => { c.moveTo(-52, -45); c.quadraticCurveTo(-63, -52, -74, -54) }, pal.accent, 2.2)
  line(ctx, [[1, -2], [6, -9]], pal.horn, 2.3)
  ctx.restore()
}

const DRAWERS = {
  raptor: drawRaptor, dilo: drawDilo, para: drawPara, trike: drawTrike, stego: drawStego,
  ankylo: drawAnkylo, carno: drawCarno, tyranno: drawTyranno, longneck: drawLongneck,
  ptera: drawPtera, quetzal: drawQuetzal,
}

/**
 * Draw a dinosaur in side profile facing right in local space.
 * The caller is responsible for ground shadows and hit flashes.
 */
export function drawDino(ctx, type, x, y, dir, size, t, phase = 0, opts = {}) {
  const meta = UNITS[type]
  const artType = meta?.art || type
  const drawer = DRAWERS[artType] || DRAWERS[type] || drawRaptor
  const pal = opts.pal || PALETTES.verdant
  ctx.save()
  ctx.translate(x, y)
  if (opts.rotate) ctx.rotate(opts.rotate)
  ctx.scale(dir * size, size)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  drawer(ctx, pal, t, phase, opts.moving ? 1 : 0, opts.attacking ? 1 : 0)
  if (meta?.general) drawGeneralCrown(ctx, meta.crown || [0, -30])
  ctx.restore()
}

function drawGeneralCrown(ctx, [cx, cy]) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.shadowColor = 'rgba(255, 214, 120, 0.95)'
  ctx.shadowBlur = 5
  ctx.beginPath()
  ctx.moveTo(-6.4, 2.4)
  ctx.lineTo(-7.4, -5.4)
  ctx.lineTo(-3.5, -2.7)
  ctx.lineTo(0, -8)
  ctx.lineTo(3.5, -2.7)
  ctx.lineTo(7.4, -5.4)
  ctx.lineTo(6.4, 2.4)
  ctx.closePath()
  ctx.fillStyle = '#ffd873'
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.strokeStyle = 'rgba(62, 34, 8, 0.9)'
  ctx.lineWidth = 1.1
  ctx.stroke()
  ctx.fillStyle = '#e3583e'
  ctx.beginPath(); ctx.arc(0, -1.1, 1.35, 0, Math.PI * 2); ctx.fill()
  ctx.restore()
}

/** Soft ground shadow beneath a dinosaur (already in world coordinates). */
export function drawDinoShadow(ctx, x, y, size, flying = false) {
  ctx.save()
  ctx.fillStyle = flying ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.32)'
  ctx.beginPath()
  ctx.ellipse(x, y, (flying ? 20 : 26) * size, (flying ? 6 : 7.5) * size, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export function dinoLength(type) {
  const u = UNITS[type]
  return 62 * (u ? u.size : 1)
}

export function paletteFor(factionId) {
  return PALETTES[factionId] || PALETTES.wild
}

// Cached illustrated portraits for unit cards, army rosters and recruit lists.
const PORTRAIT_SCALE = {
  raptor: 0.95, trike: 0.86, para: 0.82, dilo: 0.9, stego: 0.8, ankylo: 0.78,
  carno: 0.8, tyranno: 0.68, longneck: 0.72, ptera: 0.76, quetzal: 0.58,
}
const portraitCache = new Map()

export function dinoPortrait(type, factionId, opts = {}) {
  const key = `${type}|${factionId}|${opts.size || 0}`
  if (portraitCache.has(key)) return portraitCache.get(key)
  const w = opts.w || 132, h = opts.h || 92
  const cv = document.createElement('canvas')
  cv.width = w; cv.height = h
  const ctx = cv.getContext('2d')
  const pal = paletteFor(factionId)
  const meta = UNITS[type] || {}
  const artType = meta.art || type
  const scale = (PORTRAIT_SCALE[artType] || 0.85) * (h / 92)
  const flying = !!meta.flying || artType === 'ptera' || artType === 'quetzal'
  const x = w * 0.5 - (flying ? 8 * scale : 0)
  const y = h * (flying ? 0.52 : 0.6)
  drawDino(ctx, type, x, y, 1, scale, 0, 0, { pal, moving: false })
  const url = cv.toDataURL('image/png')
  portraitCache.set(key, url)
  return url
}
