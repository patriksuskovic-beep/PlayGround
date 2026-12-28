// DINO CITY — Pangaea Bay
// An original open-world dinosaur crime sandbox built on Three.js.
import * as THREE from 'three'
import '@fontsource/bebas-neue/400.css'
import '@fontsource/rajdhani/500.css'
import '@fontsource/rajdhani/600.css'
import '@fontsource/rajdhani/700.css'
import '@fontsource/permanent-marker/400.css'
import './styles/base.css'
import './styles/game.css'
import {
  buildWorld, LOC, XS, ZS, BLOCKS, terrainHeight, collideCircle, segmentBlocked, blockCenter,
} from './world.js'
import {
  createTRex, createVinny, createDinoPed, createCar, createEgg, createMarker, animateMarker,
  createCrate, createCanister, createLabelSprite,
} from './models.js'
import { G, glowTexture } from './geo.js'
import { CHAPTERS, COLORS, EGG_SPOTS, RADIO_TRACKS } from './game/missions.js'
import { DinoAudio } from './game/audio.js'
import * as HUD from './game/hud.js'
import { FX } from './game/fx.js'
import { ApexBoss } from './game/boss.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const rand = (a = 1, b = 0) => b + Math.random() * (a - b)
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const TAU = Math.PI * 2
function angleDelta(a, b) {
  let d = b - a
  while (d > Math.PI) d -= TAU
  while (d < -Math.PI) d += TAU
  return d
}

// ── Renderer / scene / world ─────────────────────────────────────────────────
const canvas = document.getElementById('game-canvas')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.08
renderer.outputColorSpace = THREE.SRGBColorSpace

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.3, 2200)
scene.add(camera)
const world = buildWorld(scene, renderer)
const colliders = world.colliders
const fx = new FX(scene)
const audio = new DinoAudio()

// ── Static characters & props ────────────────────────────────────────────────
const vinny = createVinny()
const vinnyY = terrainHeight(LOC.vinny.x, LOC.vinny.z)
vinny.root.position.set(LOC.vinny.x, vinnyY, LOC.vinny.z)
vinny.root.rotation.y = Math.PI * 0.94
scene.add(vinny.root)
const vinnyTag = createLabelSprite('VINNY — FIXER', '#ffe27a')
vinnyTag.position.set(LOC.vinny.x, vinnyY + 4.2, LOC.vinny.z)
vinnyTag.scale.set(4.0, 1.0, 1)
scene.add(vinnyTag)

const rex = createTRex()
scene.add(rex.root)

// Objective marker pool (one per colour)
const markerPool = new Map()
function getMarker(color, big = true) {
  const key = `${color}:${big ? 1 : 0}`
  if (!markerPool.has(key)) {
    const m = createMarker(color, { big })
    scene.add(m)
    markerPool.set(key, m)
  }
  return markerPool.get(key)
}
function hideAllMarkers() {
  for (const m of markerPool.values()) m.visible = false
}

// Golden eggs
const eggs = EGG_SPOTS.map((spot, i) => {
  const mesh = createEgg()
  mesh.position.set(spot.x, terrainHeight(spot.x, spot.z), spot.z)
  scene.add(mesh)
  return { ...spot, index: i, mesh, taken: false, phase: i * 1.21 }
})

// ── Game state ───────────────────────────────────────────────────────────────
const state = {
  mode: 'title',
  titleTime: 0,
  time: 0,
  frame: 0,
  chapterIndex: 0,
  completed: 0,
  phase: 'meet',        // meet | active | finishing | freeroam
  stepIndex: 0,
  step: null,
  rt: {},
  eggsCollected: 0,
  markerSpec: null,
  heat: 0,
  stars: 0,
  lastCrime: -100,
  combo: 0,
  kills: 0,
  wrecks: 0,
  copSpawnTimer: 1,
  wastedTimer: 0,
  finalTimer: 0,
  radioSync: '',
}

const player = {
  pos: new THREE.Vector3(LOC.spawn.x, 0, LOC.spawn.z),
  yaw: 0,
  speed: 0,
  health: 100,
  cash: 0,
  biteTimer: -1,
  biteHitDone: false,
  biteCd: 0,
  roarTimer: -1,
  roarDone: false,
  roarCd: 0,
  hurtTimer: 0,
  invuln: 1,
  lastHurt: -100,
  dead: false,
  carrying: [],
  carryGroup: null,
}

let camYaw = 0
let camPitch = 0.22
let camDist = 17
let shake = 0
const keys = new Set()
const joy = { x: 0, y: 0, active: false, pid: null }
let mobileSprint = false
let drag = null

const peds = []
const traffic = []
const cops = []
let boss = null

// ── Small geometry helpers ───────────────────────────────────────────────────
function pointBlocked(x, z, r = 1.1) {
  if (Math.abs(x) > 255 || z < -255 || z > 152) return true
  for (const c of colliders) {
    if (x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r) return true
  }
  return false
}
function towerBlocked(x, z, r = 0.9) {
  for (const c of colliders) {
    if (c.tag !== 'building' && c.tag !== 'museum' && c.tag !== 'kronos') continue
    if (x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r) return true
  }
  return false
}
function constrainPlayer() {
  collideCircle(player.pos, 1.9)
  if (player.pos.z > 151.5) {
    if (player.pos.x > -73.3 && player.pos.x < -58.7) {
      player.pos.x = clamp(player.pos.x, -73.3, -58.7)
      player.pos.z = Math.min(player.pos.z, 188.5)
    } else {
      player.pos.z = 151.5
    }
  }
}
function formatMoney(n) { return '$' + Math.round(n).toLocaleString('en-US') }

// ── Heist loot carried on Rex's back ────────────────────────────────────────
function attachCarry(kind) {
  if (!player.carryGroup) {
    player.carryGroup = new THREE.Group()
    player.root.add(player.carryGroup)
  }
  if (kind === 'crate') {
    const crate = createCrate()
    crate.scale.setScalar(0.82)
    crate.position.set(0, 6.35, 2.0)
    player.carryGroup.add(crate)
    player.carryGroup.userData.crate = crate
  } else {
    const idx = player.carryGroup.children.length
    const can = createCanister()
    can.scale.setScalar(0.62)
    can.position.set(idx === 0 ? -0.9 : 0.9, 5.75, 1.9)
    player.carryGroup.add(can)
  }
}
function clearCarry() {
  if (player.carryGroup) {
    player.root.remove(player.carryGroup)
    while (player.carryGroup.children.length) player.carryGroup.remove(player.carryGroup.children[0])
    player.carryGroup = null
  }
}

// ── Objective marker + missions ──────────────────────────────────────────────
function chapter() { return CHAPTERS[state.chapterIndex] || null }

function setObjectiveMarker(spec) {
  hideAllMarkers()
  state.markerSpec = spec || null
  state.activeMarker = null
  if (!spec) return
  const m = getMarker(spec.color ?? COLORS.gold, spec.big !== false)
  m.position.set(spec.x, terrainHeight(spec.x, spec.z) + 0.02, spec.z)
  m.visible = true
  state.activeMarker = m
}

function updateMarkerForStep() {
  if (state.mode === 'title' || state.mode === 'ending') { setObjectiveMarker(null); return }
  let spec = null
  if (state.phase === 'meet' && state.chapterIndex < 5) {
    spec = { x: LOC.vinny.x, z: LOC.vinny.z + 0.6, color: COLORS.gold, big: true }
  } else if (state.phase === 'active' && state.step) {
    const st = state.step
    if (st.type === 'goto' && st.marker) spec = { x: st.pos.x, z: st.pos.z, color: st.marker.color, big: st.marker.big }
    else if (st.type === 'collect') {
      const idx = state.rt.collected.findIndex((v) => !v)
      if (idx >= 0) spec = { x: st.points[idx].x, z: st.points[idx].z, color: st.markerColor || COLORS.cyan, big: true }
    }
  }
  setObjectiveMarker(spec)
}

function initStep() {
  const ch = chapter()
  if (!ch) return
  const st = ch.steps[state.stepIndex]
  state.step = st
  const rt = { progress: 0, collected: [], arrived: false }
  if (st.type === 'eggs') rt.progress = Math.min(st.count, state.eggsCollected)
  if (st.type === 'collect') rt.collected = st.points.map(() => false)
  state.rt = rt
  updateMarkerForStep()
  checkStepComplete()
}

function startChapter() {
  const ch = chapter()
  if (!ch || state.phase !== 'meet') return
  state.phase = 'active'
  state.stepIndex = 0
  state.combo = Math.max(state.combo, 0)
  HUD.showAlert(ch.id === 5 ? 'FINAL CHAPTER' : `CHAPTER ${ch.id}`, ch.title.toUpperCase())
  if (ch.intro) HUD.showDialogue(ch.intro.speaker, ch.intro.text, 5400)
  audio.sfx('click')
  initStep()
}

function arriveAtStep() {
  const st = state.step
  if (!st || st.type !== 'goto' || state.rt.arrived) return
  state.rt.arrived = true
  const oa = st.onArrive || {}
  if (st.dropCarry) clearCarry()
  if (oa.carry) attachCarry(oa.carry)
  if (oa.heat) {
    state.lastCrime = state.time
    addHeat(oa.heat)
  }
  if (oa.clearHeat) clearHeat()
  if (oa.alert) HUD.showAlert(oa.alert[0], oa.alert[1])
  if (oa.speaker) HUD.showDialogue(oa.speaker, oa.text, 5400)
  if (oa.spawnBoss) spawnBoss()
  audio.sfx('success')
  completeStep()
}

function completeStep() {
  const ch = chapter()
  if (!ch) return
  state.stepIndex++
  if (state.stepIndex >= ch.steps.length) completeChapter()
  else {
    audio.sfx('pickup')
    initStep()
    checkStepComplete()
  }
}

function completeChapter() {
  const ch = chapter()
  if (!ch) return
  state.completed = ch.id
  addCash(ch.reward)
  audio.sfx('success')
  setObjectiveMarker(null)
  HUD.showBanner('MISSION PASSED', ch.title.toUpperCase(), `+$${ch.reward.toLocaleString('en-US')} <span>RESPECT +</span>`)
  if (state.completed >= 5) {
    state.phase = 'finishing'
    state.step = null
    state.finalTimer = 2.7
    clearCarry()
  } else {
    state.chapterIndex++
    state.phase = 'meet'
    state.stepIndex = 0
    state.step = null
    state.rt = {}
    updateMarkerForStep()
  }
}

function onBossDefeated() {
  boss = null
  state.boss = null
  HUD.setBoss(0)
  setObjectiveMarker(null)
  if (state.mode === 'playing' && state.phase === 'active' && state.step && state.step.type === 'boss') {
    completeStep()
  }
}

function pickupCanister(idx) {
  const st = state.step
  state.rt.collected[idx] = true
  attachCarry('canister')
  audio.sfx('pickup')
  const pt = st.points[idx]
  HUD.floater('BIO-CANISTER SECURED', camera, { x: pt.x, y: 3.4, z: pt.z }, 'green')
  const oa = st.onPickup
  if (oa) {
    if (oa.heat) { state.lastCrime = state.time; addHeat(oa.heat) }
    if (oa.alert) HUD.showAlert(oa.alert[0], oa.alert[1])
  }
  updateMarkerForStep()
  checkStepComplete()
}

function checkStepComplete() {
  if (state.mode !== 'playing' || state.phase !== 'active' || !state.step) return
  const st = state.step, rt = state.rt
  if (st.type === 'wreck' && rt.progress >= st.count) completeStep()
  else if (st.type === 'eggs' && rt.progress >= st.count) completeStep()
  else if (st.type === 'collect' && rt.collected.every(Boolean)) completeStep()
}

function updateMissions(dt) {
  const px = player.pos.x, pz = player.pos.z
  if (state.phase === 'meet' && state.chapterIndex < 5) {
    if (Math.hypot(px - LOC.vinny.x, pz - LOC.vinny.z) < 5.0) startChapter()
  } else if (state.phase === 'active' && state.step) {
    const st = state.step, rt = state.rt
    if (st.type === 'goto' && !rt.arrived) {
      if (Math.hypot(px - st.pos.x, pz - st.pos.z) < st.radius) arriveAtStep()
    } else if (st.type === 'collect') {
      for (let i = 0; i < st.points.length; i++) {
        if (rt.collected[i]) continue
        if (Math.hypot(px - st.points[i].x, pz - st.points[i].z) < 4.2) {
          pickupCanister(i)
          break
        }
      }
    }
  } else if (state.phase === 'finishing') {
    state.finalTimer -= dt
    if (state.finalTimer <= 0) showEnding()
  }
}

function tryInteract() {
  if (state.mode !== 'playing' || player.dead) return
  const px = player.pos.x, pz = player.pos.z
  if (state.phase === 'meet' && state.chapterIndex < 5) {
    if (Math.hypot(px - LOC.vinny.x, pz - LOC.vinny.z) < 9) startChapter()
    return
  }
  if (state.phase === 'active' && state.step) {
    const st = state.step
    if (st.type === 'goto' && !state.rt.arrived && Math.hypot(px - st.pos.x, pz - st.pos.z) < st.radius + 4) arriveAtStep()
    else if (st.type === 'collect' && st.item === 'canister') {
      for (let i = 0; i < st.points.length; i++) {
        if (!state.rt.collected[i] && Math.hypot(px - st.points[i].x, pz - st.points[i].z) < 6.5) { pickupCanister(i); break }
      }
    }
  }
}

// ── Economy, mayhem & heat ───────────────────────────────────────────────────
function getMult() { return Math.min(9, 1 + Math.floor(state.combo / 2)) }

function addCash(n) {
  player.cash = Math.max(0, player.cash + n)
  HUD.setCash(player.cash)
}

function addHeat(h) {
  if (state.boss) return
  state.heat = clamp(state.heat + h, 0, 5)
}

function registerCrime(baseCash, heatAdd) {
  state.combo += 1
  state.lastCrime = state.time
  const reward = Math.round(baseCash * getMult())
  if (reward > 0) addCash(reward)
  if (heatAdd) addHeat(heatAdd)
  return reward
}

// ── Damage & wasted ──────────────────────────────────────────────────────────
let lastHurtSfx = 0
function damagePlayer(amount, dx = 0, dz = 0, source = '') {
  if (state.mode !== 'playing' || player.dead || player.invuln > 0) return
  player.health -= amount
  player.lastHurt = state.time
  player.hurtTimer = 0.32
  shake = Math.max(shake, Math.min(0.6, 0.2 + amount * 0.018))
  HUD.hurtFlash()
  HUD.setHealth(player.health)
  if (state.time - lastHurtSfx > 0.18) {
    lastHurtSfx = state.time
    audio.sfx('hurt')
  }
  if (amount >= 9 || Math.random() < 0.3) {
    HUD.floater(`-${Math.round(amount)}`, camera, { x: player.pos.x, y: 6.4, z: player.pos.z }, 'bad')
  }
  player.pos.x += dx * 1.15
  player.pos.z += dz * 1.15
  constrainPlayer()
  if (player.health <= 0) {
    player.health = 0
    HUD.setHealth(0)
    startWasted(source)
  }
}

function startWasted(source = '') {
  if (player.dead) return
  player.dead = true
  player.speed = 0
  state.mode = 'wasted'
  state.wastedTimer = 3.0
  state.wastedBill = Math.min(player.cash, 300)
  player.cash -= state.wastedBill
  HUD.setCash(player.cash)
  HUD.text('wastedBill', `-$${Math.round(state.wastedBill).toLocaleString('en-US')}`)
  const reasons = {
    APEX: 'Project Apex turned you into a fossil.',
    cop: 'The rangers and the LAPD-vibes sent you back to the Cretaceous.',
    copCar: 'You got flattened by the long arm of the law.',
  }
  HUD.text('wastedReason', reasons[source] || 'The city sends its regards.')
  HUD.text('respawnCount', '3')
  HUD.show(HUD.el.wastedScreen)
  HUD.hideDialogue()
  clearInput()
  audio.sfx('wasted')
}

function clearThreats() {
  removeAllCops()
  if (boss) { boss.destroy(); boss = null }
  state.boss = null
  HUD.setBoss(0)
  fx.clear()
}

function softResetChapter(announce = true) {
  clearThreats()
  clearCarry()
  player.health = 100
  player.dead = false
  player.hurtTimer = 0
  player.biteTimer = -1
  player.roarTimer = -1
  player.biteCd = 0
  player.roarCd = 0
  player.invuln = 1.5
  player.speed = 0
  player.pos.set(LOC.spawn.x, 0, LOC.spawn.z)
  player.yaw = 0
  camYaw = 0
  camPitch = 0.22
  camDist = 17
  shake = 0
  state.heat = 0
  state.stars = 0
  state.combo = 0
  state.lastCrime = -100
  state.finalTimer = 0
  state.phase = 'meet'
  state.stepIndex = 0
  state.step = null
  state.rt = {}
  if (state.completed >= 5) {
    state.chapterIndex = 5
    state.phase = 'freeroam'
  } else {
    state.chapterIndex = Math.min(state.chapterIndex, 4)
  }
  player.root.position.set(player.pos.x, terrainHeight(player.pos.x, player.pos.z), player.pos.z)
  player.root.rotation.y = 0
  rex.setHurt(0)
  HUD.setHealth(100)
  HUD.setWanted(0)
  HUD.setMayhem(0, 1)
  HUD.setBoss(0)
  updateMarkerForStep()
  if (announce) {
    const ch = chapter()
    HUD.showAlert('CHAPTER RESTARTED', ch ? ch.title.toUpperCase() : 'FREE ROAM')
  }
}

function respawnNow() {
  if (state.mode !== 'wasted' && state.mode !== 'playing') return
  HUD.hide(HUD.el.wastedScreen)
  clearInput()
  state.mode = 'playing'
  softResetChapter(false)
  HUD.showAlert('PATCHED UP', 'BACK ON THE STREETS')
}

// ── Eggs ─────────────────────────────────────────────────────────────────────
function collectEgg(egg) {
  egg.taken = true
  egg.mesh.visible = false
  state.eggsCollected++
  addCash(500)
  audio.sfx('pickup')
  audio.sfx('cash')
  HUD.floater('GOLDEN EGG  +$500', camera, { x: egg.x, y: 2.6, z: egg.z }, 'gold')
  fx.ring({ x: egg.x, z: egg.z, y: 0.1 }, 0xffd23f, { maxR: 7, dur: 0.5 })
  if (state.phase === 'active' && state.step && state.step.type === 'eggs') {
    state.rt.progress = Math.min(state.step.count, state.rt.progress + 1)
    checkStepComplete()
  }
}

function updateEggs(dt, t) {
  const px = player.pos.x, pz = player.pos.z
  for (const egg of eggs) {
    if (egg.taken) continue
    const u = egg.mesh.userData
    egg.mesh.rotation.y += dt * 0.9
    u.egg.position.y = 1.25 + Math.sin(t * 2.1 + egg.phase) * 0.18
    u.halo.rotation.z += dt * 1.6
    u.ring.rotation.z += dt * 0.7
    u.glow.material.opacity = 0.6 + Math.sin(t * 3 + egg.phase) * 0.16
    if (state.mode === 'playing' && !player.dead) {
      if (Math.hypot(px - egg.x, pz - egg.z) < 3.6) collectEgg(egg)
    }
  }
}

function resetEggs() {
  state.eggsCollected = 0
  for (const egg of eggs) {
    egg.taken = false
    egg.mesh.visible = true
  }
}

// ── Boss spawn ───────────────────────────────────────────────────────────────
function spawnBoss() {
  if (boss) return
  boss = new ApexBoss(scene, fx, audio, {
    getPlayer: () => ({ x: player.pos.x, z: player.pos.z }),
    damagePlayer: (amt, dx, dz) => damagePlayer(amt, dx, dz, 'APEX'),
    onHpChange: (hp, max) => HUD.setBoss(hp, max),
    floater: (msg, pos, tone) => HUD.floater(msg, camera, pos, tone),
    shake: (v) => { shake = Math.max(shake, v) },
    onDefeated: () => onBossDefeated(),
  })
  state.boss = boss
  HUD.setBoss(boss.hp, boss.maxHp)
  shake = Math.max(shake, 0.7)
  fx.ring({ x: LOC.plaza.x, z: LOC.plaza.z, y: 0.2 }, 0xff5a4f, { maxR: 34, dur: 0.8 })
  audio.sfx('roarBoss')
}

// ── Player actions ───────────────────────────────────────────────────────────
function triggerBite() {
  if (state.mode !== 'playing' || player.dead) return
  if (player.biteTimer >= 0 || player.biteCd > 0) return
  player.biteTimer = 0
  player.biteHitDone = false
  player.biteCd = 0.6
  audio.sfx('bite')
}

function doBiteHit() {
  const fx0 = -Math.sin(player.yaw), fz0 = -Math.cos(player.yaw)
  const px = player.pos.x, pz = player.pos.z
  let hit = false

  for (let i = peds.length - 1; i >= 0; i--) {
    const ped = peds[i]
    if (ped.state === 'gone') continue
    const dx = ped.x - px, dz = ped.z - pz
    const dist = Math.hypot(dx, dz) || 1
    const dot = (dx * fx0 + dz * fz0) / dist
    if (dist < 6.4 && (dot > 0.1 || dist < 3.4)) {
      chompPed(ped)
      hit = true
    }
  }

  for (const car of traffic) {
    if (car.wrecked || car.dead) continue
    const dx = car.x - px, dz = car.z - pz
    const dist = Math.hypot(dx, dz) || 1
    const dot = (dx * fx0 + dz * fz0) / dist
    if (dist < 7.6 && (dot > 0.02 || dist < 3.8)) {
      damageCar(car, 42)
      hit = true
    }
  }

  for (const cop of cops.slice()) {
    if (!cop.alive) continue
    const dx = cop.x - px, dz = cop.z - pz
    const dist = Math.hypot(dx, dz) || 1
    const dot = (dx * fx0 + dz * fz0) / dist
    if (cop.kind === 'foot') {
      if (dist < 6.5 && (dot > 0.05 || dist < 3.2)) { damageCopFoot(cop, 115); hit = true }
    } else if (cop.kind === 'car') {
      if (dist < 8.0 && (dot > 0.0 || dist < 4.2)) { damageCopCar(cop, 48); hit = true }
    }
  }

  if (boss && !boss.dead && !boss.removed) {
    const dx = boss.x - px, dz = boss.z - pz
    const dist = Math.hypot(dx, dz) || 1
    const dot = (dx * fx0 + dz * fz0) / dist
    if (dist < 11.5 && (dot > 0.0 || dist < 5.6)) {
      const res = boss.takeBite()
      if (res) {
        hit = true
        audio.sfx('hit')
        fx.burst({ x: boss.x, z: boss.z, y: 2 }, res.weak ? 0xffe27a : 0xffa040, { scale: 0.9, dur: 0.5, y: 5 })
        shake = Math.max(shake, 0.32)
        HUD.floater(res.weak ? `CRITICAL  -${res.damage}` : `-${res.damage}`, camera, { x: boss.x, y: 9, z: boss.z }, res.weak ? 'good' : 'hit')
      }
    }
  }

  if (hit) shake = Math.max(shake, 0.2)
  scarePeds(px + fx0 * 4, pz + fz0 * 4, 10)
}

function triggerRoar() {
  if (state.mode !== 'playing' || player.dead) return
  if (player.roarTimer >= 0 || player.roarCd > 0) return
  player.roarTimer = 0
  player.roarDone = false
  player.roarCd = 5.5
  audio.sfx('roar')
  shake = Math.max(shake, 0.32)
}

function doRoarEffect() {
  const px = player.pos.x, pz = player.pos.z
  const pos = { x: px, y: player.root.position.y, z: pz }
  fx.ring(pos, 0xffd166, { maxR: 30, dur: 0.7, opacity: 0.8 })
  fx.ring(pos, 0xfff3c4, { maxR: 18, dur: 0.55, opacity: 0.6, delay: 0.07 })
  shake = Math.max(shake, 0.48)
  scarePeds(px, pz, 34)
  for (const cop of cops) {
    if (!cop.alive) continue
    const d = Math.hypot(cop.x - px, cop.z - pz)
    if (cop.kind === 'foot' && d < 25) { cop.stun = Math.max(cop.stun || 0, 3.4); cop.shootCd = Math.max(cop.shootCd, 1.2) }
    else if (cop.kind === 'car' && d < 28) { cop.stun = Math.max(cop.stun || 0, 3.0); cop.shootCd = Math.max(cop.shootCd, 1.2) }
  }
  if (boss && !boss.dead && !boss.removed) {
    const d = Math.hypot(boss.x - px, boss.z - pz)
    if (d < 36) {
      const res = boss.roarStun()
      if (res === 'interrupted') {
        HUD.floater('CHARGE INTERRUPTED!', camera, { x: boss.x, y: 10, z: boss.z }, 'good')
        fx.ring({ x: boss.x, z: boss.z, y: 0.2 }, 0xffd166, { maxR: 14, dur: 0.5 })
        shake = Math.max(shake, 0.5)
      } else if (res === 'stunned') {
        HUD.floater('APEX STUNNED!', camera, { x: boss.x, y: 10, z: boss.z }, 'good')
      }
    }
  }
}

function updatePlayer(dt, t) {
  if (player.biteCd > 0) player.biteCd -= dt
  if (player.roarCd > 0) player.roarCd -= dt
  if (player.invuln > 0) player.invuln -= dt
  if (player.biteTimer >= 0) {
    player.biteTimer += dt / 0.62
    if (!player.biteHitDone && player.biteTimer >= 0.2) { player.biteHitDone = true; doBiteHit() }
    if (player.biteTimer >= 1) player.biteTimer = -1
  }
  if (player.roarTimer >= 0) {
    player.roarTimer += dt / 1.05
    if (!player.roarDone && player.roarTimer >= 0.16) { player.roarDone = true; doRoarEffect() }
    if (player.roarTimer >= 1.08) player.roarTimer = -1
  }
  if (player.hurtTimer > 0) player.hurtTimer -= dt
  rex.setHurt(player.hurtTimer > 0 ? clamp(player.hurtTimer / 0.32, 0, 1) * 0.8 : 0)

  const can = state.mode === 'playing' && !player.dead
  let fwd = 0, strafe = 0
  if (can) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1
    if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1
    if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1
    if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1
    fwd += joy.y
    strafe += joy.x
    const l = Math.hypot(fwd, strafe)
    if (l > 1) { fwd /= l; strafe /= l }
  }
  const fX = -Math.sin(camYaw), fZ = -Math.cos(camYaw)
  const rX = Math.cos(camYaw), rZ = -Math.sin(camYaw)
  let mx = fX * fwd + rX * strafe, mz = fZ * fwd + rZ * strafe
  const ml = Math.hypot(mx, mz)
  const mag = Math.min(1, ml)
  if (ml > 0.0001) { mx /= ml; mz /= ml }
  const wantSprint = can && (keys.has('ShiftLeft') || keys.has('ShiftRight') || mobileSprint) && mag > 0.1
  let maxSpeed = wantSprint ? 15.5 : 8.8
  if (player.biteTimer >= 0 && player.biteTimer < 0.55) maxSpeed *= 0.35
  if (player.roarTimer >= 0) maxSpeed *= 0.12
  const targetSpeed = can ? mag * maxSpeed : 0
  player.speed += (targetSpeed - player.speed) * Math.min(1, dt * 10)
  if (Math.abs(player.speed) < 0.03) player.speed = 0

  if (can && mag > 0.05) {
    const desired = Math.atan2(-mx, -mz)
    player.yaw += clamp(angleDelta(player.yaw, desired), -11 * dt, 11 * dt)
    player.pos.x += mx * player.speed * dt
    player.pos.z += mz * player.speed * dt
    constrainPlayer()
  }

  if (boss && !boss.dead && !boss.removed) {
    const dx = player.pos.x - boss.x, dz = player.pos.z - boss.z
    const d = Math.hypot(dx, dz)
    if (d > 0.01 && d < 5.2) {
      player.pos.x = boss.x + (dx / d) * 5.2
      player.pos.z = boss.z + (dz / d) * 5.2
      constrainPlayer()
    }
  }

  if (can && player.health < 100 && state.time - player.lastHurt > 6) {
    player.health = Math.min(100, player.health + dt * 3.2)
    HUD.setHealth(player.health)
  }

  const py = terrainHeight(player.pos.x, player.pos.z)
  player.root.position.set(player.pos.x, py, player.pos.z)
  player.root.rotation.y = player.yaw
  rex.update(dt, {
    time: t,
    speed: player.speed,
    moving: player.speed > 0.4 && (can || state.mode === 'title'),
    sprint: wantSprint && player.speed > 10,
    bite: player.biteTimer >= 0 && player.biteTimer <= 1 ? player.biteTimer : -1,
    roar: player.roarTimer >= 0 && player.roarTimer <= 1 ? player.roarTimer : -1,
  })
}

// ── Camera ───────────────────────────────────────────────────────────────────
function updateGameCamera(dt) {
  const px = player.pos.x, pz = player.pos.z
  const baseY = player.root.position.y
  const targetY = baseY + 4.5
  const cp = Math.cos(camPitch), sp = Math.sin(camPitch)
  let dist = camDist
  let cx = px, cy = targetY, cz = pz + dist
  for (let i = 0; i < 10; i++) {
    cx = px + Math.sin(camYaw) * cp * dist
    cz = pz + Math.cos(camYaw) * cp * dist
    cy = targetY + sp * dist + 1.0
    if (cy < 1.5) cy = 1.5
    if (towerBlocked(cx, cz, 0.9) && cy < 42) { dist *= 0.84; continue }
    break
  }
  const amp = shake * 1.05
  camera.position.set(cx + (Math.random() - 0.5) * amp, cy + (Math.random() - 0.5) * amp, cz + (Math.random() - 0.5) * amp)
  camera.lookAt(px, targetY, pz)
  shake = Math.max(0, shake - dt * 3.2)
}

function updateTitleCamera(dt) {
  state.titleTime += dt
  const t = state.titleTime
  const cx = 22 + Math.sin(t * 0.085) * 13
  const cy = 15.5 + Math.sin(t * 0.14) * 1.3
  const cz = 213 + Math.cos(t * 0.1) * 5
  camera.position.set(cx, cy, cz)
  camera.lookAt(6 + Math.sin(t * 0.07) * 6, 30, -28)
  shake = 0
}

function updateWorldIdle(dt, t) {
  if (state.activeMarker) animateMarker(state.activeMarker, t, 0)
  vinny.update(dt, t)
  vinnyTag.position.y = vinnyY + 4.25 + Math.sin(t * 2) * 0.1
  vinnyTag.material.opacity = 0.92 + Math.sin(t * 3.1) * 0.06
}

// ── Dino pedestrians ─────────────────────────────────────────────────────────
const PED_KEYS = ['hawaiian', 'touristPink', 'touristBlue', 'touristGreen', 'localYellow', 'localPurple',
  'suit', 'suitGrey', 'suitBurgundy', 'scientist', 'hawaiian', 'touristPink', 'touristBlue', 'localYellow']

function randomPedSpawn() {
  for (let tries = 0; tries < 60; tries++) {
    const zone = Math.random() < 0.32 ? 'promenade' : Math.random() < 0.5 ? 'beach' : 'sidewalk'
    let x, z
    if (zone === 'promenade') { x = rand(240, -240); z = rand(99.2, 91.5) }
    else if (zone === 'beach') {
      x = rand(238, -238); z = rand(144, 104)
      if (x > -80 && x < -52) continue
    } else {
      const b = pick(BLOCKS), side = Math.floor(rand(4)), t = rand(27, -27), off = 30.2
      if (side === 0) { x = b.x + t; z = b.z + off }
      else if (side === 1) { x = b.x + t; z = b.z - off }
      else if (side === 2) { x = b.x + off; z = b.z + t }
      else { x = b.x - off; z = b.z + t }
    }
    if (Math.hypot(x - player.pos.x, z - player.pos.z) < 12) continue
    if (!pointBlocked(x, z, 1.3)) return { x, z, zone }
  }
  return { x: -104, z: 95.4, zone: 'promenade' }
}

function pickWanderTarget(ped) {
  for (let tries = 0; tries < 10; tries++) {
    let tx, tz
    if (ped.zone === 'promenade') {
      tx = clamp(ped.x + rand(30, -30), -242, 242); tz = rand(99.4, 91.4)
    } else if (ped.zone === 'beach') {
      tx = clamp(ped.x + rand(34, -34), -240, 240); tz = rand(144, 104)
      if (tx > -80 && tx < -52) continue
    } else if (ped.zone === 'sidewalk') {
      let best = BLOCKS[0], bd = 1e9
      for (const b of BLOCKS) { const d = (b.x - ped.x) ** 2 + (b.z - ped.z) ** 2; if (d < bd) { bd = d; best = b } }
      const side = Math.floor(Math.random() * 4), t = rand(27, -27), off = 30.2
      if (side === 0) { tx = best.x + t; tz = best.z + off }
      else if (side === 1) { tx = best.x + t; tz = best.z - off }
      else if (side === 2) { tx = best.x + off; tz = best.z + t }
      else { tx = best.x - off; tz = best.z + t }
    } else {
      const a = rand(TAU), r = rand(24, 9)
      tx = clamp(ped.x + Math.cos(a) * r, -242, 242); tz = clamp(ped.z + Math.sin(a) * r, -246, 146)
    }
    if (Math.hypot(tx - ped.x, tz - ped.z) < 4 && tries < 7) continue
    if (!pointBlocked(tx, tz, 0.8)) { ped.target = { x: tx, z: tz }; ped.targetTimer = rand(16, 8); return }
  }
  ped.target = { x: clamp(ped.x + rand(10, -10), -238, 238), z: clamp(ped.z + rand(6, -6), -244, 144) }
  ped.targetTimer = 5
}

function spawnPed(ped) {
  if (ped.mesh) scene.remove(ped.mesh)
  const s = randomPedSpawn()
  ped.x = s.x; ped.z = s.z; ped.zone = s.zone
  ped.state = 'walk'; ped.fleeTimer = 0; ped.speed = rand(2.6, 1.45)
  ped.yaw = rand(TAU); ped.walkPhase = rand(TAU); ped.target = null
  ped.mesh = createDinoPed(pick(PED_KEYS))
  ped.mesh.scale.setScalar(rand(1.06, 0.9))
  ped.mesh.position.set(ped.x, terrainHeight(ped.x, ped.z), ped.z)
  scene.add(ped.mesh)
  pickWanderTarget(ped)
}
function makePed() { const ped = { mesh: null }; spawnPed(ped); return ped }
function populatePeds(n) { for (let i = 0; i < n; i++) peds.push(makePed()) }
function cleanupPeds() { for (const p of peds) if (p.mesh) scene.remove(p.mesh); peds.length = 0 }

function startFlee(ped, fromX, fromZ, strong = false) {
  if (ped.state === 'gone') return
  let dx = ped.x - fromX, dz = ped.z - fromZ
  const d = Math.hypot(dx, dz) || 1
  dx = dx / d + rand(0.55, -0.55); dz = dz / d + rand(0.55, -0.55)
  const l = Math.hypot(dx, dz) || 1
  ped.fleeDir = { x: dx / l, z: dz / l }
  ped.state = 'flee'
  ped.fleeTimer = strong ? rand(4.8, 3.0) : rand(3.4, 1.8)
}
function scarePeds(x, z, radius, strong = true) {
  for (const ped of peds) {
    if (ped.state === 'gone') continue
    if (Math.hypot(ped.x - x, ped.z - z) < radius) startFlee(ped, x, z, strong)
  }
}
function chompPed(ped) {
  if (ped.state === 'gone') return
  ped.state = 'gone'
  ped.mesh.visible = false
  ped.respawn = rand(15, 8)
  state.kills++
  audio.sfx('chomp')
  fx.burst({ x: ped.x, z: ped.z, y: 0.2 }, 0xffe0b0, { scale: 0.22, dur: 0.28, y: 1.4 })
  fx.ring({ x: ped.x, z: ped.z, y: 0.05 }, 0xff7a5c, { maxR: 4, dur: 0.32, opacity: 0.7 })
  const reward = registerCrime(28, 0.34)
  HUD.floater(`+$${reward}`, camera, { x: ped.x, y: 2.4, z: ped.z }, 'gold')
}

function updatePeds(dt, t, idle = false) {
  const px = player.pos.x, pz = player.pos.z
  for (const ped of peds) {
    if (ped.state === 'gone') {
      if (!idle) { ped.respawn -= dt; if (ped.respawn <= 0) spawnPed(ped) }
      continue
    }
    if (!idle && player.speed > 10.5 && Math.hypot(ped.x - px, ped.z - pz) < 6.2) startFlee(ped, px, pz, false)

    if (ped.state === 'flee') {
      if (!idle) {
        ped.fleeTimer -= dt
        const sp = 8.2
        const nx = ped.x + ped.fleeDir.x * sp * dt, nz = ped.z + ped.fleeDir.z * sp * dt
        if (pointBlocked(nx, nz, 0.7) || nz > 146 || Math.abs(nx) > 246) {
          const a = Math.atan2(ped.fleeDir.z, ped.fleeDir.x) + (Math.random() < 0.5 ? 1 : -1) * 1.25
          ped.fleeDir = { x: Math.cos(a), z: Math.sin(a) }
        } else { ped.x = nx; ped.z = nz }
        ped.yaw = Math.atan2(-ped.fleeDir.x, -ped.fleeDir.z)
        ped.walkPhase += dt * 16
        if (ped.fleeTimer <= 0) {
          ped.state = 'walk'; ped.zone = 'free'; pickWanderTarget(ped); ped.speed = rand(2.6, 1.45)
        }
      }
    } else {
      const tx = ped.target.x - ped.x, tz = ped.target.z - ped.z
      const td = Math.hypot(tx, tz)
      if (!idle) {
        ped.targetTimer -= dt
        if (td < 0.9 || ped.targetTimer <= 0) pickWanderTarget(ped)
        else {
          const dirx = tx / td, dirz = tz / td, sp = ped.speed
          const nx = ped.x + dirx * sp * dt, nz = ped.z + dirz * sp * dt
          if (pointBlocked(nx, nz, 0.65)) pickWanderTarget(ped)
          else {
            ped.x = nx; ped.z = nz
            ped.walkPhase += dt * (3.2 + sp * 1.7)
            const desired = Math.atan2(-dirx, -dirz)
            ped.yaw += clamp(angleDelta(ped.yaw, desired), -6 * dt, 6 * dt)
          }
        }
      }
    }
    if (ped.mesh) {
      const y = terrainHeight(ped.x, ped.z)
      ped.mesh.position.set(ped.x, y + Math.abs(Math.sin(ped.walkPhase)) * 0.07, ped.z)
      ped.mesh.rotation.y = ped.yaw
      ped.mesh.rotation.z = Math.sin(ped.walkPhase) * 0.048
      ped.mesh.visible = ped.state !== 'gone'
    }
  }
}

// ── Traffic ──────────────────────────────────────────────────────────────────
const CAR_COLORS = [0xd94a3d, 0xf2b134, 0x3d8bd9, 0x4fbf8b, 0xe9e3d5, 0x8b5cf6, 0xff7f50, 0x2b3148, 0xf56b9a, 0x52d1dc]

function spawnTrafficCar() {
  const type = pick(['sedan', 'sedan', 'taxi', 'sports', 'van', 'sports', 'sedan'])
  const axis = Math.random() < 0.5 ? 'x' : 'z'
  const dir = Math.random() < 0.5 ? 1 : -1
  const line = axis === 'x' ? pick(ZS) : pick(XS)
  const lane = axis === 'x' ? (dir > 0 ? 4.2 : -4.2) : (dir > 0 ? -4.2 : 4.2)
  const x = axis === 'x' ? rand(285, -285) : line + lane
  const z = axis === 'x' ? line + lane : rand(96, -282)
  const color = type === 'taxi' ? 0xffc928 : pick(CAR_COLORS)
  const group = createCar(type, color)
  const car = {
    group, type, color, axis, line, lane, dir, x, z, hp: 72, wrecked: false, dead: false,
    wreckTimer: 0, fxTimer: 0, wobble: 0, speed: rand(13, 8), baseSpeed: rand(13, 8),
  }
  const dx = axis === 'x' ? dir : 0, dz = axis === 'z' ? dir : 0
  car.yaw = Math.atan2(-dx, -dz)
  group.rotation.y = car.yaw
  group.position.set(x, terrainHeight(x, z), z)
  scene.add(group)
  traffic.push(car)
}
function populateTraffic(n) { for (let i = 0; i < n; i++) spawnTrafficCar() }
function cleanupTraffic() { for (const car of traffic) scene.remove(car.group); traffic.length = 0 }

function damageCar(car, dmg) {
  if (car.wrecked || car.dead) return
  car.hp -= dmg
  car.wobble = 0.35
  audio.sfx('hit')
  fx.burst({ x: car.x, z: car.z, y: 0.6 }, 0xffc857, { scale: 0.35, dur: 0.28, y: 1.3 })
  if (car.hp <= 0) wreckTrafficCar(car)
}

function wreckTrafficCar(car) {
  if (car.wrecked) return
  car.wrecked = true
  car.wreckTimer = 7.5
  car.fxTimer = 0.3
  const body = car.group.userData.body
  body.rotation.z = (Math.random() < 0.5 ? -1 : 1) * 0.2
  body.rotation.x = 0.06
  body.position.y = 0.12
  fx.explosion({ x: car.x, y: 0.1, z: car.z }, 1)
  audio.sfx('explosion')
  shake = Math.max(shake, 0.38)
  const reward = registerCrime(150, 0.45)
  HUD.floater(`WRECKED  +$${reward}`, camera, { x: car.x, y: 3.4, z: car.z }, 'gold')
  state.wrecks++
  scarePeds(car.x, car.z, 16)
  if (state.phase === 'active' && state.step && state.step.type === 'wreck') {
    state.rt.progress = Math.min(state.step.count, state.rt.progress + 1)
    checkStepComplete()
  }
}

function updateTraffic(dt) {
  for (const car of traffic) {
    if (car.dead) continue
    if (car.wrecked) {
      car.wreckTimer -= dt
      car.fxTimer -= dt
      if (car.fxTimer <= 0) {
        car.fxTimer = 0.42
        fx.burst({ x: car.x + rand(0.8, -0.8), z: car.z + rand(0.8, -0.8), y: 0.5 }, 0xff8a30, { scale: 0.45, dur: 0.5, y: 1.0 })
      }
      if (car.wreckTimer <= 0) { car.dead = true; scene.remove(car.group) }
      continue
    }
    const sp = car.speed
    if (car.axis === 'x') {
      car.x += car.dir * sp * dt
      if (car.x > 288) car.x = -288
      else if (car.x < -288) car.x = 288
    } else {
      car.z += car.dir * sp * dt
      if (car.z > 99) car.z = -284
      else if (car.z < -284) car.z = 99
    }
    car.group.position.set(car.x, terrainHeight(car.x, car.z), car.z)
    if (car.wobble > 0) {
      car.wobble -= dt
      car.group.userData.body.rotation.z = Math.sin(car.wobble * 40) * 0.06 * Math.max(0, car.wobble)
      if (car.wobble <= 0) car.group.userData.body.rotation.z = 0
    }
  }
  for (let i = traffic.length - 1; i >= 0; i--) {
    if (traffic[i].dead) { traffic.splice(i, 1); spawnTrafficCar() }
  }
}

// ── Law enforcement ──────────────────────────────────────────────────────────
function pickRoadPoint(minD, maxD) {
  const px = player.pos.x, pz = player.pos.z
  for (let tries = 0; tries < 90; tries++) {
    let x, z
    const mode = Math.random()
    if (mode < 0.45) { x = pick(XS) + rand(7, -7); z = pick(ZS) + rand(7, -7) }
    else if (mode < 0.75) { x = rand(268, -268); z = pick(ZS) + rand(4, -4) }
    else { x = pick(XS) + rand(4, -4); z = rand(88, -274) }
    const d = Math.hypot(x - px, z - pz)
    if (d < minD || d > maxD) continue
    if (pointBlocked(x, z, 2.2)) continue
    return { x, z }
  }
  return { x: XS[Math.floor(rand(7))], z: ZS[Math.floor(rand(5))] }
}

function pickFootSpawn() {
  const px = player.pos.x, pz = player.pos.z
  for (let tries = 0; tries < 60; tries++) {
    const a = rand(TAU), r = rand(34, 22)
    const x = clamp(px + Math.cos(a) * r, -242, 242)
    const z = clamp(pz + Math.sin(a) * r, -246, 145)
    if (z > 101 && x > -78 && x < -54) continue
    if (pointBlocked(x, z, 1.2)) continue
    return { x, z }
  }
  const pt = pickRoadPoint(20, 42)
  return pt
}

function removeCop(cop) {
  if (!cop.removedVisual) {
    cop.removedVisual = true
    if (cop.kind === 'car') scene.remove(cop.group)
    else if (cop.kind === 'foot') scene.remove(cop.mesh)
    else if (cop.kind === 'heli') { scene.remove(cop.group); scene.remove(cop.spot) }
  }
  cop.alive = false
}
function removeAllCops() {
  for (const c of cops) removeCop(c)
  cops.length = 0
}

function spawnCopCar(type = 'ranger') {
  const pal = { ranger: 0x3f5e39, police: 0x1d2f57, swat: 0x2a3040, kronos: 0x2a7f60 }
  const group = createCar(type, pal[type] || 0x1d2f57)
  const pt = pickRoadPoint(34, 88)
  const hp = type === 'swat' ? 200 : 140
  const cop = {
    kind: 'car', type, group, x: pt.x, z: pt.z, yaw: 0, hp, maxHp: hp,
    shootCd: rand(1.3, 0.6), stun: 0, stuck: 0, alive: true, removedVisual: false,
  }
  const dx = player.pos.x - cop.x, dz = player.pos.z - cop.z
  cop.yaw = Math.atan2(-dx, -dz)
  group.rotation.y = cop.yaw
  group.position.set(cop.x, terrainHeight(cop.x, cop.z), cop.z)
  scene.add(group)
  cops.push(cop)
  audio.sfx('siren')
}

function spawnCopFoot(type = 'ranger') {
  const outfit = type === 'swat' ? 'swat' : type === 'cop' ? 'cop' : 'ranger'
  const hp = type === 'swat' ? 170 : type === 'cop' ? 95 : 70
  const speed = type === 'swat' ? 4.1 : type === 'cop' ? 5.4 : 4.8
  const pt = pickFootSpawn()
  const mesh = createDinoPed(outfit)
  mesh.scale.setScalar(1.04)
  mesh.position.set(pt.x, terrainHeight(pt.x, pt.z), pt.z)
  scene.add(mesh)
  cops.push({
    kind: 'foot', type, mesh, x: pt.x, z: pt.z, yaw: 0, hp, maxHp: hp, speed,
    shootCd: rand(1.6, 0.5), stun: 0, alive: true, removedVisual: false, walkPhase: rand(TAU),
  })
}

function makeHeli() {
  const group = new THREE.Group()
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a2238, roughness: 0.42, metalness: 0.5, flatShading: true })
  const glass = new THREE.MeshStandardMaterial({ color: 0x1c3346, roughness: 0.2, metalness: 0.4, flatShading: true })
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b, toneMapped: false })
  const blueMat = new THREE.MeshBasicMaterial({ color: 0x4d8dff, toneMapped: false })
  const body = new THREE.Mesh(G.box(2.7, 1.5, 4.4), dark); body.position.y = 0; group.add(body)
  const cabin = new THREE.Mesh(G.sphere(1, 10, 8), glass); cabin.scale.set(1.05, 0.78, 1.45); cabin.position.set(0, 0.05, -1.1); group.add(cabin)
  const tail = new THREE.Mesh(G.box(0.5, 0.45, 4.2), dark); tail.position.set(0, 0.25, 3.9); group.add(tail)
  const fin = new THREE.Mesh(G.box(0.14, 1.1, 0.8), dark); fin.position.set(0, 0.75, 5.7); group.add(fin)
  const skid1 = new THREE.Mesh(G.box(0.14, 0.14, 4.2), dark); skid1.position.set(-0.95, -1.05, 0); group.add(skid1)
  const skid2 = new THREE.Mesh(G.box(0.14, 0.14, 4.2), dark); skid2.position.set(0.95, -1.05, 0); group.add(skid2)
  for (const z of [-1.1, 1.1]) {
    const strut = new THREE.Mesh(G.box(2.2, 0.1, 0.1), dark); strut.position.set(0, -0.85, z); group.add(strut)
  }
  const rotor = new THREE.Group(); rotor.position.set(0, 1.15, 0); group.add(rotor)
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(G.box(8.2, 0.08, 0.32), dark)
    blade.rotation.y = (i / 4) * Math.PI
    rotor.add(blade)
  }
  const tailRotor = new THREE.Group(); tailRotor.position.set(0.3, 0.32, 5.7); group.add(tailRotor)
  const tr1 = new THREE.Mesh(G.box(0.08, 1.7, 0.2), dark); tailRotor.add(tr1)
  const tr2 = new THREE.Mesh(G.box(0.08, 0.2, 1.7), dark); tailRotor.add(tr2)
  const l1 = new THREE.Mesh(G.box(0.22, 0.22, 0.22), lightMat); l1.position.set(-1.2, 0.1, -2); group.add(l1)
  const l2 = new THREE.Mesh(G.box(0.22, 0.22, 0.22), blueMat); l2.position.set(1.2, 0.1, -2); group.add(l2)

  const spot = new THREE.Mesh(
    new THREE.CircleGeometry(5.2, 28).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
  )
  spot.renderOrder = 2
  scene.add(spot)
  return { group, rotor, tailRotor, spot }
}

function spawnHeli() {
  const h = makeHeli()
  const a = rand(TAU)
  const x = player.pos.x + Math.cos(a) * 26, z = player.pos.z + Math.sin(a) * 26
  h.group.position.set(x, 23, z)
  scene.add(h.group)
  cops.push({
    kind: 'heli', type: 'heli', group: h.group, rotor: h.rotor, tailRotor: h.tailRotor, spot: h.spot,
    x, z, y: 23, angle: a, shootCd: 1.6, stun: 0, alive: true, removedVisual: false,
  })
  audio.sfx('siren')
}

function copShoot(from, dmg, chance, color = 0xffe08a) {
  fx.tracer(from, { x: player.pos.x + rand(1.2, -1.2), y: player.root.position.y + 4, z: player.pos.z + rand(1.2, -1.2) }, color)
  if (Math.random() < chance) damagePlayer(dmg, 0, 0, 'cop')
}

function damageCopFoot(cop, dmg) {
  if (!cop.alive) return
  cop.hp -= dmg
  audio.sfx('hit')
  fx.burst({ x: cop.x, z: cop.z, y: 0.2 }, 0xffc857, { scale: 0.25, dur: 0.25, y: 1.4 })
  if (cop.hp <= 0) killCopFoot(cop)
  else cop.stun = Math.max(cop.stun || 0, 0.22)
}
function killCopFoot(cop) {
  if (!cop.alive) return
  removeCop(cop)
  state.kills++
  audio.sfx('chomp')
  fx.ring({ x: cop.x, z: cop.z, y: 0.05 }, 0xff5a4f, { maxR: 5, dur: 0.35, opacity: 0.8 })
  const reward = registerCrime(cop.type === 'swat' ? 90 : 45, 0.55)
  HUD.floater(`+$${reward}`, camera, { x: cop.x, y: 2.4, z: cop.z }, 'gold')
}
function damageCopCar(cop, dmg) {
  if (!cop.alive) return
  cop.hp -= dmg
  cop.group.userData.body.rotation.z = rand(0.1, -0.1)
  audio.sfx('hit')
  fx.burst({ x: cop.x, z: cop.z, y: 0.6 }, 0xffc857, { scale: 0.5, dur: 0.3, y: 1.4 })
  if (cop.hp <= 0) wreckCopCar(cop)
}
function wreckCopCar(cop) {
  if (!cop.alive) return
  removeCop(cop)
  fx.explosion({ x: cop.x, y: 0.1, z: cop.z }, 1.15)
  audio.sfx('explosion')
  shake = Math.max(shake, 0.42)
  scarePeds(cop.x, cop.z, 18)
  const reward = registerCrime(cop.type === 'swat' ? 260 : 170, 0.4)
  HUD.floater(`WRECKED  +$${reward}`, camera, { x: cop.x, y: 3.6, z: cop.z }, 'gold')
}

function clearHeat() {
  removeAllCops()
  state.heat = 0
  state.stars = 0
  state.lastCrime = -100
  state.copSpawnTimer = 1.2
  HUD.setWanted(0)
}

function updateWanted(dt) {
  if (!boss && state.heat > 0 && state.time - state.lastCrime > 6.5) {
    state.heat = Math.max(0, state.heat - dt * 0.23)
    if (state.heat <= 0.0001) {
      state.heat = 0
      if (cops.length) removeAllCops()
    }
  }
  const stars = (boss || state.heat <= 0.05) ? 0 : Math.min(5, Math.max(1, Math.ceil(state.heat)))
  if (stars !== state.stars) {
    const prev = state.stars
    state.stars = stars
    HUD.setWanted(stars)
    if (stars > prev) {
      HUD.showAlert('WANTED', stars >= 5 ? 'MAX HEAT — CHOPPER INBOUND' : `HEAT LEVEL ${stars}`)
      if (prev === 0) audio.sfx('siren')
    }
  }
  if (boss || stars <= 0) return
  state.copSpawnTimer -= dt
  if (state.copSpawnTimer > 0) return
  let cars = 0, foot = 0, heli = false
  for (const c of cops) {
    if (!c.alive) continue
    if (c.kind === 'car') cars++
    else if (c.kind === 'foot') foot++
    else heli = true
  }
  const maxCars = Math.min(3, stars)
  const maxFoot = Math.min(3, 1 + stars)
  let spawned = false
  if (cars < maxCars) {
    const type = stars >= 3 && Math.random() < 0.55 ? 'swat' : stars >= 2 ? 'police' : 'ranger'
    spawnCopCar(type)
    spawned = true
    state.copSpawnTimer = 1.9
  }
  if (foot < maxFoot) {
    const type = stars >= 4 && Math.random() < 0.55 ? 'swat' : stars >= 2 ? 'cop' : 'ranger'
    spawnCopFoot(type)
    spawned = true
    state.copSpawnTimer = 1.9
  }
  if (stars >= 5 && !heli) {
    spawnHeli()
    spawned = true
    state.copSpawnTimer = 1.9
  }
  if (!spawned) state.copSpawnTimer = 0.8
}

function updateCops(dt, t) {
  const px = player.pos.x, pz = player.pos.z
  for (const cop of cops) {
    if (!cop.alive) continue
    if (cop.stun > 0) cop.stun -= dt
    const dx = px - cop.x, dz = pz - cop.z
    const dist = Math.hypot(dx, dz) || 1
    if (cop.kind === 'car') {
      cop.shootCd -= dt
      const los = !segmentBlocked(cop.x, cop.z, px, pz)
      if (cop.stun <= 0) {
        const desired = Math.atan2(-dx, -dz)
        cop.yaw += clamp(angleDelta(cop.yaw, desired), -2.4 * dt, 2.4 * dt)
        const shouldMove = dist > 22 || !los
        if (shouldMove) {
          const sp = cop.type === 'police' ? 12.5 : cop.type === 'ranger' ? 10.5 : 9.2
          const fwx = -Math.sin(cop.yaw), fwz = -Math.cos(cop.yaw)
          const np = { x: cop.x + fwx * sp * dt, z: cop.z + fwz * sp * dt }
          collideCircle(np, 1.5)
          const moved = Math.hypot(np.x - cop.x, np.z - cop.z)
          cop.x = np.x; cop.z = np.z
          if (moved < sp * dt * 0.35) cop.stuck += dt
          else cop.stuck = Math.max(0, cop.stuck - dt * 0.6)
          if (cop.stuck > 1.8) {
            cop.stuck = 0
            const pt = pickRoadPoint(30, 56)
            cop.x = pt.x; cop.z = pt.z
          }
        }
        if (dist < 27 && los && cop.shootCd <= 0) {
          cop.shootCd = (cop.type === 'swat' ? 0.85 : 1.2) + rand(0.45)
          copShoot({ x: cop.x, y: 1.8, z: cop.z }, cop.type === 'swat' ? 7 : cop.type === 'police' ? 5.5 : 4.2, cop.type === 'swat' ? 0.62 : 0.55)
        }
      }
      if (dist > 180) { removeCop(cop); continue }
      cop.group.position.set(cop.x, terrainHeight(cop.x, cop.z), cop.z)
      cop.group.rotation.y = cop.yaw
    } else if (cop.kind === 'foot') {
      cop.shootCd -= dt
      if (cop.stun <= 0) {
        const los = !segmentBlocked(cop.x, cop.z, px, pz)
        if (dist > 10) {
          const np = { x: cop.x + (dx / dist) * cop.speed * dt, z: cop.z + (dz / dist) * cop.speed * dt }
          collideCircle(np, 0.7)
          cop.x = np.x; cop.z = np.z
          cop.walkPhase += dt * 9
        }
        if (dist < 28 && los && cop.shootCd <= 0) {
          cop.shootCd = 1.25 + rand(0.55)
          copShoot({ x: cop.x, y: terrainHeight(cop.x, cop.z) + 1.5, z: cop.z }, cop.type === 'swat' ? 7.5 : cop.type === 'cop' ? 5.5 : 4.4, cop.type === 'swat' ? 0.62 : 0.52)
        }
        const desired = Math.atan2(-dx, -dz)
        cop.yaw += clamp(angleDelta(cop.yaw, desired), -8 * dt, 8 * dt)
        if (dist > 190) { removeCop(cop); continue }
      }
      const y = terrainHeight(cop.x, cop.z)
      cop.mesh.position.set(cop.x, y + Math.abs(Math.sin(cop.walkPhase)) * 0.065, cop.z)
      cop.mesh.rotation.y = cop.yaw
      cop.mesh.rotation.z = cop.stun > 0 ? Math.sin(t * 16) * 0.1 : Math.sin(cop.walkPhase) * 0.045
    } else if (cop.kind === 'heli') {
      cop.angle += dt * 0.42
      const tx = px + Math.cos(cop.angle) * 26, tz = pz + Math.sin(cop.angle) * 26
      const k = Math.min(1, dt * 2.2)
      cop.x += (tx - cop.x) * k
      cop.z += (tz - cop.z) * k
      cop.y = 23 + Math.sin(t * 1.4) * 1.1
      cop.group.position.set(cop.x, cop.y, cop.z)
      cop.group.rotation.y = Math.atan2(-(px - cop.x), -(pz - cop.z))
      cop.rotor.rotation.y += dt * 32
      cop.tailRotor.rotation.x += dt * 36
      cop.spot.position.set(px, terrainHeight(px, pz) + 0.16, pz)
      cop.spot.material.opacity = 0.16 + 0.05 * Math.sin(t * 9)
      cop.shootCd -= dt
      if (cop.stun <= 0 && cop.shootCd <= 0) {
        cop.shootCd = 1.05 + rand(0.5)
        copShoot({ x: cop.x, y: cop.y - 1.5, z: cop.z }, 6, 0.45, 0xffb347)
      }
      if (state.stars < 5) { removeCop(cop); continue }
    }
  }
  for (let i = cops.length - 1; i >= 0; i--) if (!cops[i].alive) cops.splice(i, 1)
}

// ── HUD + radio sync ─────────────────────────────────────────────────────────
let soundOn = true
let hudLastCombo = -1
let mapTimer = 0
player.root = rex.root

function currentEggTarget() {
  let best = null, bd = 1e9
  for (const egg of eggs) {
    if (egg.taken) continue
    const d = Math.hypot(player.pos.x - egg.x, player.pos.z - egg.z)
    if (d < bd) { bd = d; best = egg }
  }
  return best
}

function updateMissionHUD() {
  const ch = chapter()
  let chip = 'STORY', index = 'CHAPTER 1 / 5', tag = 'MISSION', title = '', objective = '', hint = '', dist = ''

  if (state.phase === 'meet' && ch && state.chapterIndex < 5) {
    chip = ch.tag
    index = `CHAPTER ${ch.id} / 5`
    tag = 'MISSION'
    title = ch.title
    objective = 'Meet Vinny the Fixer'
    hint = 'Walk into the yellow beam'
    dist = Math.round(Math.hypot(player.pos.x - LOC.vinny.x, player.pos.z - LOC.vinny.z)) + ' m'
  } else if (state.phase === 'active' && ch && state.step) {
    const st = state.step
    chip = ch.tag
    index = `CHAPTER ${ch.id} / 5`
    tag = st.type === 'boss' ? 'FINALE' : 'MISSION'
    title = ch.title
    objective = st.text
    hint = st.hint || ''
    if (st.type === 'wreck') dist = `${state.rt.progress} / ${st.count} WRECKED`
    else if (st.type === 'eggs') dist = `${state.rt.progress} / ${st.count} EGGS`
    else if (st.type === 'collect') dist = `${state.rt.collected.filter(Boolean).length} / ${st.points.length} SECURED`
    else if (st.type === 'boss') {
      dist = boss && !boss.removed
        ? Math.round(Math.hypot(player.pos.x - boss.x, player.pos.z - boss.z)) + ' m'
        : 'TARGET DOWN'
    } else if (st.type === 'goto') {
      dist = Math.round(Math.hypot(player.pos.x - st.pos.x, player.pos.z - st.pos.z)) + ' m'
    }
  } else if (state.phase === 'finishing' || state.phase === 'complete') {
    chip = 'STORY'
    index = 'CHAPTER 5 / 5'
    tag = 'COMPLETE'
    title = ch ? ch.title : 'Project Apex'
    objective = 'Pangaea Bay is yours'
    hint = 'Enjoy the view, king'
    dist = '5 / 5'
  } else {
    chip = 'FREE ROAM'
    index = 'PANGAEA BAY'
    tag = 'SANDBOX'
    title = 'King of Pangaea Bay'
    objective = `Hunt golden eggs  ·  ${Math.min(12, state.eggsCollected)} / 12`
    hint = 'Cause mayhem. No rules. No curfew.'
    dist = `${Math.min(12, state.eggsCollected)} / 12 EGGS`
  }

  HUD.text('missionChip', chip)
  HUD.text('missionIndex', index)
  HUD.text('missionTag', tag)
  HUD.text('missionTitle', title)
  HUD.text('objectiveText', objective)
  HUD.text('missionHint', hint)
  HUD.text('missionDistance', dist)
}

function clockString() {
  const mins = (18 * 60 + 42 + Math.floor(state.time * 0.5)) % (24 * 60)
  const h = String(Math.floor(mins / 60)).padStart(2, '0')
  const m = String(mins % 60).padStart(2, '0')
  return `${h}:${m} · 27°C`
}

function updateHUD(dt) {
  if (state.mode !== 'playing' && state.mode !== 'wasted') return
  if (state.mode === 'playing') {
    updateMissionHUD()
    if (hudLastCombo !== state.combo) {
      hudLastCombo = state.combo
      HUD.setMayhem(state.combo, getMult())
    }
  }
  HUD.text('clock', clockString())

  // Radio: the procedural station advances trackIndex as songs finish.
  const ti = audio.trackIndex % RADIO_TRACKS.length
  if (state.radioSync !== ti) {
    state.radioSync = ti
    HUD.setRadio(RADIO_TRACKS[ti])
  }

  mapTimer -= dt
  if (mapTimer <= 0) {
    mapTimer = 0.08
    HUD.drawMinimap({
      player: { x: player.pos.x, z: player.pos.z, yaw: player.yaw },
      time: state.time,
      eggs,
      cops: cops.filter((c) => c.alive).map((c) => ({ x: c.x, z: c.z, heli: c.kind === 'heli' })),
      boss: boss && !boss.removed ? { x: boss.x, z: boss.z } : null,
      marker: state.markerSpec ? { x: state.markerSpec.x, z: state.markerSpec.z } : null,
    })
  }
}

// ── Input helpers ────────────────────────────────────────────────────────────
function clearInput() {
  keys.clear()
  drag = null
  joy.active = false
  joy.x = 0
  joy.y = 0
  joy.pid = null
  mobileSprint = false
  if (HUD.el.joystickKnob) HUD.el.joystickKnob.style.transform = ''
  if (HUD.el.joystick) HUD.el.joystick.classList.remove('active')
  if (HUD.el.btnSprint) HUD.el.btnSprint.classList.remove('active')
}

// ── Game flow: title, pause, wasted, ending ─────────────────────────────────
function resetGame() {
  clearInput()
  clearThreats()
  clearCarry()
  resetEggs()

  state.time = 0
  state.combo = 0
  state.kills = 0
  state.wrecks = 0
  state.heat = 0
  state.stars = 0
  state.lastCrime = -100
  state.chapterIndex = 0
  state.completed = 0
  state.phase = 'meet'
  state.stepIndex = 0
  state.step = null
  state.rt = {}
  state.markerSpec = null
  state.activeMarker = null
  state.finalTimer = 0
  state.copSpawnTimer = 1
  state.radioSync = ''
  hudLastCombo = -1
  mapTimer = 0

  player.cash = 0
  player.health = 100
  player.dead = false
  player.biteTimer = -1
  player.biteHitDone = false
  player.biteCd = 0
  player.roarTimer = -1
  player.roarDone = false
  player.roarCd = 0
  player.hurtTimer = 0
  player.invuln = 1.2
  player.lastHurt = -100
  player.speed = 0
  player.pos.set(LOC.spawn.x, 0, LOC.spawn.z)
  player.yaw = 0
  player.root.position.set(player.pos.x, terrainHeight(player.pos.x, player.pos.z), player.pos.z)
  player.root.rotation.y = 0
  rex.setHurt(0)

  camYaw = 0
  camPitch = 0.22
  camDist = 17
  shake = 0
  audio.trackIndex = 0

  HUD.hide(HUD.el.wastedScreen)
  HUD.hide(HUD.el.endingScreen)
  HUD.hide(HUD.el.pauseScreen)
  HUD.hideDialogue()
  HUD.setCash(0)
  HUD.setHealth(100)
  HUD.setWanted(0)
  HUD.setMayhem(0, 1)
  HUD.setBoss(0)
  HUD.setRadio(RADIO_TRACKS[0])
  HUD.text('respawnCount', '3')
  HUD.text('wastedBill', '$0')
  updateMarkerForStep()
  updateMissionHUD()
}

let starting = false
function startGame() {
  if (starting || state.mode !== 'title') return
  starting = true
  audio.ensure()
  audio.sfx('click')
  HUD.hide(HUD.el.howTo)
  HUD.hide(HUD.el.pauseScreen)
  HUD.hide(HUD.el.endingScreen)
  HUD.hide(HUD.el.wastedScreen)
  if (HUD.el.startScreen) {
    HUD.el.startScreen.classList.add('leaving')
    window.setTimeout(() => {
      HUD.hide(HUD.el.startScreen)
      HUD.el.startScreen.classList.remove('leaving')
    }, 660)
  }
  state.mode = 'playing'
  resetGame()
  HUD.show(HUD.el.hud)
  HUD.el.hud?.setAttribute('aria-hidden', 'false')
  document.body.classList.remove('state-menu')
  document.body.classList.add('state-playing')
  lastTime = performance.now()
  HUD.showAlert('PANGAEA BAY', 'FIND VINNY THE FIXER')
  HUD.showDialogue('VINNY', 'Rex, baby! Over here by the promenade. We got work to do.', 5600)
  window.setTimeout(() => { starting = false }, 760)
}

function setPaused(paused) {
  if (paused) {
    if (state.mode !== 'playing') return
    state.mode = 'paused'
    clearInput()
    HUD.fillPause({
      cash: player.cash,
      story: state.completed,
      eggs: state.eggsCollected,
      stars: state.stars,
      chapters: CHAPTERS,
      chapterIndex: state.chapterIndex,
      completed: state.completed,
      phase: state.phase,
      soundOn,
    })
    HUD.show(HUD.el.pauseScreen)
    audio.sfx('click')
  } else if (state.mode === 'paused') {
    state.mode = 'playing'
    HUD.hide(HUD.el.pauseScreen)
    lastTime = performance.now()
    audio.sfx('click')
  }
}
function togglePause() { setPaused(state.mode !== 'paused') }

function toggleSound() {
  soundOn = !soundOn
  audio.ensure()
  audio.setEnabled(soundOn)
  HUD.text('soundBtn', `RADIO & SFX: ${soundOn ? 'ON' : 'OFF'}`)
  if (soundOn) audio.sfx('click')
}

function restartChapter() {
  HUD.hide(HUD.el.pauseScreen)
  HUD.hideDialogue()
  clearInput()
  state.mode = 'playing'
  softResetChapter(true)
  lastTime = performance.now()
  audio.sfx('click')
}

function quitToTitle() {
  clearInput()
  HUD.hide(HUD.el.pauseScreen)
  HUD.hide(HUD.el.endingScreen)
  HUD.hide(HUD.el.wastedScreen)
  HUD.hide(HUD.el.howTo)
  HUD.hide(HUD.el.hud)
  HUD.el.hud?.setAttribute('aria-hidden', 'true')
  HUD.hideDialogue()
  clearThreats()
  clearCarry()
  resetEggs()

  state.mode = 'title'
  state.titleTime = 0
  state.phase = 'meet'
  state.chapterIndex = 0
  state.completed = 0
  state.stepIndex = 0
  state.step = null
  state.rt = {}
  state.markerSpec = null
  state.activeMarker = null
  state.heat = 0
  state.stars = 0
  state.combo = 0
  state.finalTimer = 0
  state.time = 0
  player.dead = false
  player.speed = 0
  player.health = 100
  player.biteTimer = -1
  player.roarTimer = -1
  player.pos.set(LOC.spawn.x, 0, LOC.spawn.z)
  player.yaw = 0
  camYaw = 0
  camPitch = 0.22
  camDist = 17
  shake = 0
  rex.setHurt(0)
  player.root.position.set(player.pos.x, terrainHeight(player.pos.x, player.pos.z), player.pos.z)
  player.root.rotation.y = 0
  setObjectiveMarker(null)
  HUD.hide(HUD.el.floaters)
  if (HUD.el.floaters) HUD.el.floaters.innerHTML = ''

  HUD.setHealth(100)
  HUD.setWanted(0)
  HUD.setMayhem(0, 1)
  HUD.setBoss(0)
  document.body.classList.remove('state-playing')
  document.body.classList.add('state-menu')
  if (HUD.el.startScreen) {
    HUD.el.startScreen.classList.remove('leaving')
    HUD.show(HUD.el.startScreen)
  }
}

function showEnding() {
  if (state.mode === 'ending' || state.mode === 'title') return
  state.mode = 'ending'
  state.phase = 'complete'
  clearInput()
  clearThreats()
  setObjectiveMarker(null)
  HUD.hideDialogue()
  HUD.fillEnding({ eggs: Math.min(12, state.eggsCollected), cash: player.cash, time: state.time })
  HUD.show(HUD.el.endingScreen)
  audio.sfx('success')
}

function continueFreeRoam() {
  if (state.mode !== 'ending') return
  HUD.hide(HUD.el.endingScreen)
  clearInput()
  state.mode = 'playing'
  state.phase = 'freeroam'
  state.chapterIndex = 5
  state.step = null
  state.stepIndex = 0
  state.rt = {}
  state.finalTimer = 0
  player.health = 100
  HUD.setHealth(100)
  updateMarkerForStep()
  updateMissionHUD()
  lastTime = performance.now()
  HUD.showAlert('FREE ROAM', 'PANGAEA BAY IS YOURS')
  audio.sfx('click')
}

// ── Input: keyboard, mouse look, bite click, touch ──────────────────────────
const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']

window.addEventListener('keydown', (e) => {
  const code = e.code
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) e.preventDefault()

  if (e.repeat) {
    if (state.mode === 'playing' && MOVE_KEYS.includes(code)) keys.add(code)
    return
  }

  if (code === 'Escape') {
    if (HUD.el.howTo && !HUD.el.howTo.classList.contains('hidden')) { HUD.hide(HUD.el.howTo); return }
    if (state.mode === 'playing' || state.mode === 'paused') togglePause()
    return
  }

  if (state.mode === 'title') {
    if (code === 'Enter' && (HUD.el.howTo?.classList.contains('hidden') ?? true)) startGame()
    return
  }

  if (code === 'KeyM') { toggleSound(); return }
  if (state.mode !== 'playing') return

  if (MOVE_KEYS.includes(code)) { keys.add(code); return }
  if (code === 'Space' || code === 'KeyJ') { triggerBite(); return }
  if (code === 'KeyF' || code === 'KeyQ') { triggerRoar(); return }
  if (code === 'KeyE' || code === 'Enter') { tryInteract(); return }
  if (code === 'KeyP') { togglePause(); return }
})

window.addEventListener('keyup', (e) => { keys.delete(e.code) })
window.addEventListener('blur', () => { keys.clear(); drag = null })
window.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') document.body.classList.add('touch-device')
}, { capture: true })
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.mode === 'playing') setPaused(true)
})

const LOOK = { sx: 0, sy: 0, moved: 0, t: 0, type: '' }
function onCanvasDown(e) {
  if (state.mode !== 'playing') return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  // On touch screens the left lower area belongs to the virtual joystick.
  if (e.pointerType === 'touch' && e.clientX < window.innerWidth * 0.46 && e.clientY > window.innerHeight * 0.34) return
  if (drag) return
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
  LOOK.sx = e.clientX; LOOK.sy = e.clientY; LOOK.moved = 0; LOOK.t = performance.now(); LOOK.type = e.pointerType
  try { canvas.setPointerCapture(e.pointerId) } catch { /* ignore */ }
  e.preventDefault()
}
function onCanvasMove(e) {
  if (!drag || drag.id !== e.pointerId || state.mode !== 'playing') return
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y
  drag.x = e.clientX; drag.y = e.clientY
  LOOK.moved += Math.abs(dx) + Math.abs(dy)
  const sens = e.pointerType === 'touch' ? 0.0062 : 0.0046
  camYaw -= dx * sens
  camPitch = clamp(camPitch + dy * sens * 0.8, 0.05, 0.95)
}
function onCanvasUp(e) {
  if (!drag || drag.id !== e.pointerId) return
  drag = null
  if (state.mode !== 'playing') return
  if (LOOK.moved < 9 && performance.now() - LOOK.t < 380) triggerBite()
}
function onCanvasCancel(e) {
  if (drag && drag.id === e.pointerId) drag = null
}
canvas.addEventListener('pointerdown', onCanvasDown)
canvas.addEventListener('pointermove', onCanvasMove)
canvas.addEventListener('pointerup', onCanvasUp)
canvas.addEventListener('pointercancel', onCanvasCancel)
canvas.addEventListener('lostpointercapture', onCanvasCancel)
canvas.addEventListener('contextmenu', (e) => e.preventDefault())
canvas.addEventListener('wheel', (e) => {
  if (state.mode !== 'playing') return
  e.preventDefault()
  camDist = clamp(camDist + Math.sign(e.deltaY) * 1.6, 9, 30)
}, { passive: false })

// Virtual joystick
const joyEl = HUD.el.joystick
const knobEl = HUD.el.joystickKnob
function updateJoystick(e) {
  if (!joyEl) return
  const r = joyEl.getBoundingClientRect()
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2
  const max = r.width * 0.32
  let dx = e.clientX - cx, dy = e.clientY - cy
  const len = Math.hypot(dx, dy)
  if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max }
  joy.x = dx / max
  joy.y = -dy / max
  if (knobEl) knobEl.style.transform = `translate(${dx}px, ${dy}px)`
}
function resetJoystick(e) {
  if (e && joy.pid !== null && e.pointerId !== joy.pid) return
  joy.active = false; joy.pid = null; joy.x = 0; joy.y = 0
  if (knobEl) knobEl.style.transform = ''
  if (joyEl) joyEl.classList.remove('active')
}
if (joyEl) {
  joyEl.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'playing') return
    joy.active = true; joy.pid = e.pointerId
    joyEl.classList.add('active')
    try { joyEl.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    updateJoystick(e)
    e.preventDefault(); e.stopPropagation()
  })
  joyEl.addEventListener('pointermove', (e) => {
    if (!joy.active || joy.pid !== e.pointerId) return
    updateJoystick(e)
    e.preventDefault()
  })
  joyEl.addEventListener('pointerup', resetJoystick)
  joyEl.addEventListener('pointercancel', resetJoystick)
  joyEl.addEventListener('lostpointercapture', resetJoystick)
}

function bindTap(node, fn) {
  if (!node) return
  node.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation()
    fn()
  })
}
bindTap(HUD.el.btnBite, triggerBite)
bindTap(HUD.el.btnRoar, triggerRoar)
if (HUD.el.btnSprint) {
  const on = (e) => {
    if (state.mode !== 'playing') return
    e.preventDefault(); e.stopPropagation()
    mobileSprint = true
    HUD.el.btnSprint.classList.add('active')
  }
  const off = () => { mobileSprint = false; HUD.el.btnSprint.classList.remove('active') }
  HUD.el.btnSprint.addEventListener('pointerdown', on)
  HUD.el.btnSprint.addEventListener('pointerup', off)
  HUD.el.btnSprint.addEventListener('pointercancel', off)
  HUD.el.btnSprint.addEventListener('lostpointercapture', off)
}

// ── UI buttons ───────────────────────────────────────────────────────────────
HUD.el.startBtn?.addEventListener('click', startGame)
HUD.el.howBtn?.addEventListener('click', () => { audio.ensure(); audio.sfx('click'); HUD.show(HUD.el.howTo) })
HUD.el.howClose?.addEventListener('click', () => { audio.sfx('click'); HUD.hide(HUD.el.howTo) })
HUD.el.howStart?.addEventListener('click', startGame)
HUD.el.howTo?.addEventListener('pointerdown', (e) => { if (e.target === HUD.el.howTo) HUD.hide(HUD.el.howTo) })
HUD.el.pauseBtn?.addEventListener('click', () => setPaused(true))
HUD.el.resumeBtn?.addEventListener('click', () => setPaused(false))
HUD.el.restartBtn?.addEventListener('click', restartChapter)
HUD.el.soundBtn?.addEventListener('click', toggleSound)
HUD.el.titleBtn?.addEventListener('click', quitToTitle)
HUD.el.respawnBtn?.addEventListener('click', respawnNow)
HUD.el.continueBtn?.addEventListener('click', continueFreeRoam)
HUD.el.endingTitleBtn?.addEventListener('click', quitToTitle)

// ── Resize ───────────────────────────────────────────────────────────────────
window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
})

// ── Main loop ────────────────────────────────────────────────────────────────
let lastTime = performance.now()
let animTime = 0
let loadingDismissed = false

function tick(dt, t) {
  const mode = state.mode

  if (mode === 'title') {
    updateTitleCamera(dt)
    updatePlayer(dt, t)
    updateWorldIdle(dt, t)
    updatePeds(dt, t, true)
    updateTraffic(dt)
    updateEggs(dt, t)
    fx.update(dt)
    world.update(dt, t, camera)
    return
  }

  if (mode === 'paused') return

  if (mode === 'ending') {
    updateWorldIdle(dt, t)
    updatePeds(dt, t, true)
    updateTraffic(dt)
    updateEggs(dt, t)
    fx.update(dt)
    world.update(dt, t, camera)
    return
  }

  if (mode === 'wasted') {
    state.wastedTimer -= dt
    HUD.text('respawnCount', Math.max(0, Math.ceil(state.wastedTimer)))
    if (state.wastedTimer <= 0) respawnNow()
    updatePlayer(dt, t)
    updateWorldIdle(dt, t)
    updatePeds(dt, t, true)
    updateTraffic(dt)
    updateEggs(dt, t)
    updateGameCamera(dt)
    fx.update(dt)
    world.update(dt, t, camera)
    updateHUD(dt)
    return
  }

  // mode === 'playing'
  state.time += dt
  updatePlayer(dt, t)
  updateMissions(dt)
  updateEggs(dt, t)
  if (boss && !boss.removed) boss.update(dt, t)
  updateWanted(dt)
  updateCops(dt, t)
  updatePeds(dt, t)
  updateTraffic(dt)

  if (state.combo > 0 && state.time - state.lastCrime > 12) state.combo = 0

  updateGameCamera(dt)
  updateWorldIdle(dt, t)
  fx.update(dt)
  world.update(dt, t, camera)
  updateHUD(dt)
}

function frame(now) {
  requestAnimationFrame(frame)
  const raw = (now - lastTime) / 1000
  lastTime = now
  const dt = clamp(Number.isFinite(raw) ? raw : 0, 0, 0.05)
  if (state.mode !== 'paused') {
    animTime += dt
    tick(dt, animTime)
  }
  renderer.render(scene, camera)
  state.frame++
  if (!loadingDismissed) {
    loadingDismissed = true
    window.setTimeout(() => HUD.el.loading?.classList.add('done'), 280)
  }
}

// ── Boot ─────────────────────────────────────────────────────────────────────
populatePeds(38)
populateTraffic(28)
player.root.position.set(player.pos.x, terrainHeight(player.pos.x, player.pos.z), player.pos.z)
player.root.rotation.y = 0
HUD.hide(HUD.el.hud)
HUD.setCash(0)
HUD.setHealth(100)
HUD.setWanted(0)
HUD.setMayhem(0, 1)
HUD.setBoss(0)
HUD.setRadio(RADIO_TRACKS[0])
updateMissionHUD()
state.mode = 'title'
lastTime = performance.now()

// Dev-only inspection hook (stripped from production builds).
if (import.meta.env.DEV) {
  window.__dino = {
    state, player, eggs, peds, traffic, cops,
    get boss() { return boss },
    teleport(x, z) { player.pos.set(x, 0, z); constrainPlayer() },
    triggerBite, triggerRoar, tryInteract,
    wreckOne() {
      const c = traffic.find((car) => !car.wrecked && !car.dead)
      if (c) { damageCar(c, 999); return true }
      return false
    },
    hurtBoss() { if (boss && !boss.dead) boss.takeBite() },
    finishBoss() { if (boss && !boss.dead) { boss.hp = 1; boss.takeBite() } },
    hurt(n = 100) { player.invuln = 0; damagePlayer(n, 0, 0, 'cop') },
  }
}

requestAnimationFrame((now) => {
  lastTime = now
  requestAnimationFrame(frame)
})
