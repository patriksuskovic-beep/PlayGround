// DOM HUD helpers: element cache, banners, floating text and the minimap.
import * as THREE from 'three'
import { XS, ZS, BLOCKS, LOC, ROAD_HALF, SPECIAL } from '../world.js'

const $ = (id) => document.getElementById(id)

export const el = {}
for (const id of [
  'hud', 'missionPanel', 'missionChip', 'missionIndex', 'missionTag', 'missionTitle', 'missionObjective',
  'objectiveText', 'missionDistance', 'missionHint', 'clock', 'pauseBtn', 'wantedRow', 'mayhemChip',
  'mayhemMult', 'cashRow', 'cashValue', 'radioChip', 'radioName', 'radioTrack', 'bossBar', 'bossHpNum', 'bossFill',
  'minimapWrap', 'minimap', 'northMark', 'vitals', 'healthNum', 'healthFill', 'desktopHints',
  'mobileControls', 'joystick', 'joystickKnob', 'btnSprint', 'btnRoar', 'btnBite', 'dialogueBox',
  'dialogueSpeaker', 'dialogueText', 'alertBanner', 'alertKicker', 'alertText', 'missionBanner',
  'mpSmall', 'mpTitle', 'mpReward', 'floaters', 'fx-hurt', 'startScreen', 'startBtn', 'howBtn', 'howTo',
  'howClose', 'howStart', 'pauseScreen', 'pauseCash', 'pauseStory', 'pauseEggs', 'pauseHeat', 'chapterList',
  'resumeBtn', 'restartBtn', 'soundBtn', 'titleBtn', 'wastedScreen', 'wastedReason', 'wastedBill',
  'respawnBtn', 'respawnCount', 'endingScreen', 'endEggs', 'endCash', 'endTime', 'continueBtn',
  'endingTitleBtn', 'loading', 'game-canvas',
]) el[id] = $(id)

let dialogueTimer = null
let alertTimer = null
let bannerTimer = null
const starEls = el.wantedRow ? [...el.wantedRow.querySelectorAll('svg')] : []

export function text(id, value) {
  const node = el[id]
  if (node && node.textContent !== String(value)) node.textContent = value
}
export function show(node) { if (node) node.classList.remove('hidden') }
export function hide(node) { if (node) node.classList.add('hidden') }

// ── Banners & dialogue ───────────────────────────────────────────────────────
export function showDialogue(speaker, line, duration = 4600) {
  if (!el.dialogueBox) return
  text('dialogueSpeaker', speaker)
  text('dialogueText', line)
  el.dialogueBox.classList.remove('hidden')
  el.dialogueBox.classList.remove('pop')
  void el.dialogueBox.offsetWidth
  el.dialogueBox.classList.add('pop')
  clearTimeout(dialogueTimer)
  dialogueTimer = setTimeout(() => el.dialogueBox?.classList.add('hidden'), duration)
}
export function hideDialogue() {
  clearTimeout(dialogueTimer)
  if (el.dialogueBox) el.dialogueBox.classList.add('hidden')
}

export function showAlert(kicker, message, duration = 2300) {
  if (!el.alertBanner) return
  text('alertKicker', kicker)
  text('alertText', message)
  el.alertBanner.classList.remove('hidden')
  el.alertBanner.classList.remove('pop')
  void el.alertBanner.offsetWidth
  el.alertBanner.classList.add('pop')
  clearTimeout(alertTimer)
  alertTimer = setTimeout(() => el.alertBanner?.classList.add('hidden'), duration)
}

export function showBanner(small, title, reward, duration = 3400) {
  if (!el.missionBanner) return
  text('mpSmall', small)
  text('mpTitle', title)
  if (reward) el.mpReward.innerHTML = reward
  el.missionBanner.classList.remove('hidden')
  el.missionBanner.classList.remove('pop')
  void el.missionBanner.offsetWidth
  el.missionBanner.classList.add('pop')
  clearTimeout(bannerTimer)
  bannerTimer = setTimeout(() => el.missionBanner?.classList.add('hidden'), duration)
}

// ── Floating combat text ─────────────────────────────────────────────────────
const _proj = new THREE.Vector3()
export function floater(message, camera, worldPos = null, tone = '') {
  if (!el.floaters) return
  const node = document.createElement('div')
  node.className = `floater ${tone}`
  node.textContent = message
  let x = window.innerWidth / 2 + (Math.random() - 0.5) * 80
  let y = window.innerHeight * 0.42 + (Math.random() - 0.5) * 50
  if (camera && worldPos) {
    _proj.set(worldPos.x, worldPos.y ?? 5, worldPos.z).project(camera)
    if (_proj.z < 1) {
      x = (_proj.x * 0.5 + 0.5) * window.innerWidth
      y = (-_proj.y * 0.5 + 0.5) * window.innerHeight
    }
  }
  x = Math.max(60, Math.min(window.innerWidth - 60, x))
  y = Math.max(70, Math.min(window.innerHeight - 110, y))
  node.style.left = `${x}px`
  node.style.top = `${y}px`
  el.floaters.appendChild(node)
  node.addEventListener('animationend', () => node.remove(), { once: true })
  while (el.floaters.children.length > 26) el.floaters.firstChild.remove()
}

export function hurtFlash() {
  if (!el['fx-hurt']) return
  el['fx-hurt'].classList.remove('show')
  void el['fx-hurt'].offsetWidth
  el['fx-hurt'].classList.add('show')
  clearTimeout(hurtFlash._t)
  hurtFlash._t = setTimeout(() => el['fx-hurt']?.classList.remove('show'), 160)
}

export function setHealth(hp) {
  const v = Math.max(0, Math.min(100, Math.round(hp)))
  text('healthNum', v)
  if (el.healthFill) el.healthFill.style.width = `${v}%`
  if (el.vitals) el.vitals.classList.toggle('low', v <= 30)
}

export function setCash(cash) {
  text('cashValue', '$' + Math.round(cash).toLocaleString('en-US'))
  text('pauseCash', '$' + Math.round(cash).toLocaleString('en-US'))
}

export function setWanted(stars) {
  starEls.forEach((svg, i) => svg.classList.toggle('on', i < stars))
}

export function setMayhem(combo, mult) {
  if (!el.mayhemChip) return
  if (combo <= 0) { el.mayhemChip.classList.add('hidden'); return }
  el.mayhemChip.classList.remove('hidden')
  text('mayhemMult', `×${mult}`)
  el.mayhemChip.classList.toggle('hot', mult >= 4)
}

export function setBoss(hp, max) {
  if (!el.bossBar) return
  if (hp <= 0) { el.bossBar.classList.add('hidden'); return }
  el.bossBar.classList.remove('hidden')
  const pct = Math.max(0, Math.min(100, (hp / max) * 100))
  if (el.bossFill) el.bossFill.style.width = `${pct}%`
  text('bossHpNum', `${Math.max(0, Math.ceil(hp))} / ${max}`)
}

export function setRadio(track) {
  if (!el.radioTrack) return
  const line = `${track.name} — ${track.artist}`
  if (el.radioTrack.textContent !== line) el.radioTrack.textContent = line
}

// ── Pause / ending panels ────────────────────────────────────────────────────
export function fillPause({ cash, story, eggs, stars, chapters, chapterIndex, completed, phase, soundOn }) {
  text('pauseCash', '$' + Math.round(cash).toLocaleString('en-US'))
  text('pauseStory', `${story} / 5`)
  text('pauseEggs', `${eggs} / 12`)
  text('pauseHeat', stars > 0 ? '★'.repeat(stars) : 'Clean')
  text('soundBtn', `RADIO & SFX: ${soundOn ? 'ON' : 'OFF'}`)
  if (el.chapterList) {
    el.chapterList.innerHTML = ''
    chapters.forEach((ch, i) => {
      const li = document.createElement('li')
      const done = i < completed
      const current = i === chapterIndex && !done && completed < 5
      li.className = done ? 'done' : current ? 'current' : 'locked'
      const mark = done ? '✓' : current ? '▶' : '·'
      const note = done ? 'COMPLETED' : current ? (phase === 'active' ? 'IN PROGRESS' : 'AVAILABLE') : 'LOCKED'
      li.innerHTML = `<span class="ch-mark">${mark}</span><span class="ch-name">${ch.title}</span><span class="ch-note">${note}</span>`
      el.chapterList.appendChild(li)
    })
  }
}

export function fillEnding({ eggs, cash, time }) {
  text('endEggs', `${eggs} / 12`)
  text('endCash', '$' + Math.round(cash).toLocaleString('en-US'))
  const m = Math.floor(time / 60), s = Math.floor(time % 60)
  text('endTime', `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`)
}

// ── Minimap ──────────────────────────────────────────────────────────────────
const MM = 440
const SCALE = MM / 560
const CX = 220
const CZ = 220 - (-52) * SCALE // world z = -52 maps to canvas centre 220

function mx(x) { return CX + x * SCALE }
function mz(z) { return CZ + z * SCALE }

export function drawMinimap(info) {
  const canvas = el.minimap
  if (!canvas || !info) return
  const ctx = canvas.getContext('2d')
  const W = MM
  ctx.clearRect(0, 0, W, W)
  ctx.save()
  ctx.beginPath(); ctx.arc(W / 2, W / 2, W / 2 - 2, 0, Math.PI * 2); ctx.clip()

  // Base
  ctx.fillStyle = '#241c36'
  ctx.fillRect(0, 0, W, W)

  // Ocean + beach
  ctx.fillStyle = '#0f5b78'
  ctx.fillRect(0, mz(151), W, W)
  ctx.fillStyle = '#e0b98a'
  ctx.fillRect(0, mz(101), W, mz(151) - mz(101))
  // Promenade
  ctx.fillStyle = '#d5bfa9'
  ctx.fillRect(mx(-276), mz(89), 552 * SCALE, 12 * SCALE)
  // City ground
  ctx.fillStyle = '#3f3a55'
  ctx.fillRect(0, 0, W, mz(88))

  // Blocks
  for (const b of BLOCKS) {
    const key = `${b.col},${b.row}`
    const special = SPECIAL[key]
    let col = '#5b5478'
    if (special === 'park') col = '#3f8a52'
    else if (special === 'kronos') col = '#2f6a5d'
    else if (special === 'plaza') col = '#7a5f9e'
    else if (special === 'museum') col = '#b7a48e'
    ctx.fillStyle = col
    ctx.fillRect(mx(b.x - 26), mz(b.z - 26), 52 * SCALE, 52 * SCALE)
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'
    ctx.lineWidth = 1.5
    ctx.strokeRect(mx(b.x - 26), mz(b.z - 26), 52 * SCALE, 52 * SCALE)
  }

  // Roads
  ctx.strokeStyle = '#1c1d2c'
  ctx.lineCap = 'butt'
  ctx.lineWidth = 18 * SCALE
  for (const z of ZS) { ctx.beginPath(); ctx.moveTo(0, mz(z)); ctx.lineTo(W, mz(z)); ctx.stroke() }
  for (const x of XS) { ctx.beginPath(); ctx.moveTo(mx(x), 0); ctx.lineTo(mx(x), mz(88)); ctx.stroke() }
  ctx.lineWidth = 1.4
  ctx.strokeStyle = 'rgba(255,214,110,0.5)'
  ctx.setLineDash([5, 8])
  for (const z of ZS) { ctx.beginPath(); ctx.moveTo(0, mz(z)); ctx.lineTo(W, mz(z)); ctx.stroke() }
  for (const x of XS) { ctx.beginPath(); ctx.moveTo(mx(x), 0); ctx.lineTo(mx(x), mz(88)); ctx.stroke() }
  ctx.setLineDash([])

  // Pier
  ctx.fillStyle = '#8a6648'
  ctx.fillRect(mx(LOC.pierX - 8), mz(100), 16 * SCALE, 92 * SCALE)

  // Eggs
  if (info.eggs) {
    for (const e of info.eggs) {
      if (e.taken) continue
      ctx.fillStyle = '#ffd23f'
      ctx.beginPath(); ctx.arc(mx(e.x), mz(e.z), 4.2, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = 'rgba(255,210,63,0.4)'; ctx.lineWidth = 2; ctx.stroke()
    }
  }

  // Cops
  if (info.cops) {
    for (const c of info.cops) {
      const pulse = 5 + Math.sin(info.time * 10 + (c.x || 0)) * 1.5
      ctx.fillStyle = c.heli ? '#6fb5ff' : '#ff4d4d'
      ctx.beginPath(); ctx.arc(mx(c.x), mz(c.z), pulse * 0.7, 0, Math.PI * 2); ctx.fill()
    }
  }

  // Boss
  if (info.boss) {
    const p = 8 + Math.sin(info.time * 6) * 2
    ctx.fillStyle = '#ff5a4f'
    ctx.beginPath(); ctx.arc(mx(info.boss.x), mz(info.boss.z), p, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = '#ffe27a'; ctx.lineWidth = 2.5; ctx.stroke()
  }

  // Objective marker
  if (info.marker) {
    const p = 7 + Math.sin(info.time * 5) * 2.5
    ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 3.5
    ctx.beginPath(); ctx.arc(mx(info.marker.x), mz(info.marker.z), p + 3, 0, Math.PI * 2); ctx.stroke()
    ctx.fillStyle = '#fff3b0'
    ctx.beginPath(); ctx.arc(mx(info.marker.x), mz(info.marker.z), 4, 0, Math.PI * 2); ctx.fill()
  }

  // Player arrow (canvas y grows with +z; model forward is (-sin yaw, -cos yaw))
  const px = mx(info.player.x), pz = mz(info.player.z)
  ctx.save()
  ctx.translate(px, pz)
  ctx.rotate(-info.player.yaw)
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 6
  ctx.fillStyle = '#ffffff'
  ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(9, 10); ctx.lineTo(0, 5.5); ctx.lineTo(-9, 10); ctx.closePath(); ctx.fill()
  ctx.shadowBlur = 0
  ctx.fillStyle = '#c6ff3d'
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(5.5, 6.5); ctx.lineTo(0, 3.5); ctx.lineTo(-5.5, 6.5); ctx.closePath(); ctx.fill()
  ctx.restore()

  ctx.restore()
}
