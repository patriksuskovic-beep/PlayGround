import * as THREE from 'three';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import './style.css';
import {
  BLOCKS, PALETTE_ORDER, PRESET, START_FUNDS, GRID_W, GRID_H, BLOCK_LABELS,
  computeStats, PADDOCK_DEFS, LOCATIONS, ROADS, MED_SPOTS, DINO_DEFS, INCIDENT_META,
  SHIFT_DURATION, ISLAND,
} from './data.js';
import {
  buildVehicleMesh, makeDino, animateDino, makeMarkerSprite,
} from './models.js';
import { createWorld, isOnRoad } from './world.js';
import { mulberry32 } from './environment.js';
import { createAudio } from './audio.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pad2 = (n) => String(n).padStart(2, '0');
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
const dist2d = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);

function angDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

const BLOCK_STYLE = {
  C: { bg: '#41603c', fg: '#f2f4e4' },
  A: { bg: '#2e4037', fg: '#e9f2e4' },
  E: { bg: '#3b4448', fg: '#ffb45e' },
  F: { bg: '#8d3b2b', fg: '#ffe9dd' },
  W: { bg: '#131a1c', fg: '#d6ded9' },
  S: { bg: '#8a5a31', fg: '#fff0d4' },
  B: { bg: '#4c5a42', fg: '#ffe173' },
  L: { bg: '#4f6577', fg: '#ffe9b0' },
  H: { bg: '#c58a2c', fg: '#221606' },
  M: { bg: '#e9e5d6', fg: '#a62c22' },
  T: { bg: '#3f5266', fg: '#7ff2e4' },
  R: { bg: '#44596a', fg: '#7ff2e4' },
};

const ICONS = {
  fence: '<svg viewBox="0 0 24 24"><path d="M4 3h2.4v18H4zM17.6 3H20v18h-2.4zM6.4 7H11l1.3-2.2 1.3 2.2h4v2.2h-6.4L9.6 11 6.4 9.2zM17.6 14.2v2.2h-5l-1.4 2.3-1.4-2.3h-3v-2.2h4.6l1.2-1.4z"/></svg>',
  power: '<svg viewBox="0 0 24 24"><path d="M13.2 2 4.5 13.6h5.3L7.8 22l9.7-12.4h-5.8z"/></svg>',
  med: '<svg viewBox="0 0 24 24"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z"/></svg>',
  dino: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.5" rx="6.4" ry="5.4"/><ellipse cx="4.7" cy="7.8" rx="2" ry="2.7" transform="rotate(-18 4.7 7.8)"/><ellipse cx="9.2" cy="4.9" rx="2" ry="2.8"/><ellipse cx="14.8" cy="4.9" rx="2" ry="2.8"/><ellipse cx="19.3" cy="7.8" rx="2" ry="2.7" transform="rotate(18 19.3 7.8)"/></svg>',
  sleep: '<svg viewBox="0 0 24 24"><path d="M5 5h12l-8.4 10H17v4H5v-4l8.4-10H5z"/></svg>',
  idle: '<svg viewBox="0 0 24 24"><path d="M12 2.6 21.4 12 12 21.4 2.6 12z" opacity=".55"/><path d="M12 7.4 16.6 12 12 16.6 7.4 12z"/></svg>',
};

const MM = [600, 501]; // minimap drawing resolution (matches the 5x island aspect)

// ---------------------------------------------------------------------------
// Renderer / scene / camera
// ---------------------------------------------------------------------------
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1822);
const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 950);
camera.position.set(206, 74, 122);
camera.lookAt(0, 4, ISLAND.cz - 8);

const audio = createAudio();

// ---------------------------------------------------------------------------
// Game state
// ---------------------------------------------------------------------------
const state = {
  mode: 'title', // title | garage | shift | result
  paused: false,
  guideOpen: false,
  shiftNum: 1,
  bank: START_FUNDS,
  layout: PRESET.slice(),
  stats: computeStats(PRESET),
  linked: new Set(),
  selectedBlock: null,
  rigSerial: 47,
};

const garageCam = { yaw: 0.68, pitch: 0.34, dist: 14.2, idle: 0, dragging: false };

const rig = {
  mesh: null, layoutKey: '', root: null,
  pos: new THREE.Vector3(), heading: Math.PI, speed: 0, steer: 0, steerVis: 0,
  fuel: 0, battery: 0, hull: 0, temp: 46, darts: 0, dartTimer: 0,
  onRoad: true, lights: false, lightsLevel: 0, lightsManual: null,
  overheated: false, overheatWarned: false, wheelSpin: 0,
  tilt: 0, bob: 0, turretYaw: 0, turretPitch: 0, turretKick: 0, targetDino: null,
  lastDamageAt: -99,
};

const shift = {
  elapsed: 0, timeLeft: SHIFT_DURATION, integrity: 100, storm: 0, gridPowered: true,
  incidents: [], nextId: 1, nextSpawnAt: 3.2, rng: Math.random,
  resolved: 0, rewards: 0, escaped: 0, serviceVisits: 0,
  holdKey: null, holdProgress: 0, holdCandidate: null,
  pendingDarts: [], tracers: [],
  camYaw: 0, camPitch: 0.33, camDist: 17, camPos: new THREE.Vector3(), snapCam: true,
  camShake: 0, camFocus: { x: 0, z: 0 },
  warnedFuel: false, warnedBattery: false, warnedIntegrity: false, warnedHull: false, warnedTemp: false,
  scheduled: { power: false, dino: false, med: false },
  result: null, endReason: null,
  shownHull: 1,
};

const keys = Object.create(null);
const touch = { joyId: null, joyX: 0, joyY: 0, brake: false, act: false };

// DOM references
const el = {
  loading: $('loading'), landing: $('landing'), garage: $('garage'), hud: $('hud'),
  guide: $('guide'), pause: $('pause'), result: $('result'),
  toasts: $('toasts'), shotFeedback: $('shotFeedback'), actionPrompt: $('actionPrompt'),
  promptRing: $('promptRing'), promptTitle: $('promptTitle'), promptSub: $('promptSub'),
  stormTint: $('storm-tint'), flash: $('flash'), damage: $('damage'),
};

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
let world = null;
let beaconsGroup = null;
let serviceBeacon = null;
let previewRig = null;
let dinos = [];
let clock = null;
let simTime = 0;

async function boot() {
  try {
    await Promise.all([
      document.fonts.load('600 40px "Barlow Condensed"'),
      document.fonts.load('700 40px "Barlow Condensed"'),
      document.fonts.load('800 40px "Barlow Condensed"'),
      document.fonts.load('600 20px "JetBrains Mono"'),
      document.fonts.load('600 14px "Inter"'),
    ]);
  } catch (e) { /* fonts are optional */ }
  requestAnimationFrame(() => requestAnimationFrame(() => {
    try {
      initWorld();
    } catch (err) {
      console.error(err);
      const box = el.loading.querySelector('.loading-box');
      const sub = box.querySelector('.loading-sub');
      if (sub) sub.textContent = 'BOOT FAILURE';
      const bar = box.querySelector('.loading-bar');
      if (bar) bar.style.display = 'none';
      const p = document.createElement('div');
      p.className = 'loading-error';
      p.textContent = String(err && err.stack ? err.stack : err);
      box.appendChild(p);
    }
  }));
}

function initWorld() {
  world = createWorld(scene);
  world.onThunder(() => {
    audio.thunder();
    if (state.mode === 'shift' && !state.paused) shift.camShake = Math.max(shift.camShake, 0.4);
  });
  beaconsGroup = new THREE.Group();
  scene.add(beaconsGroup);
  initDinos();
  serviceBeacon = makeBeacon('service', '#9bd46a', 0.8);
  serviceBeacon.group.position.set(LOCATIONS.service.x, 0.05, LOCATIONS.service.z);
  serviceBeacon.group.visible = false;

  cacheUI();
  buildGarageUI();
  recomputeStats();
  ensureRigMesh();
  bindInput();
  bindUI();
  resize();
  window.addEventListener('resize', resize);

  clock = new THREE.Clock();
  enterTitle();
  requestAnimationFrame(frame);

  setTimeout(() => {
    el.loading.classList.add('done');
    setTimeout(() => { if (el.loading && el.loading.parentNode) el.loading.parentNode.removeChild(el.loading); }, 650);
  }, 220);
}

// ---------------------------------------------------------------------------
// Beacons
// ---------------------------------------------------------------------------
function makeBeacon(kind, color = '#ffb02e', scale = 1) {
  const g = new THREE.Group();
  const col = new THREE.Color(color);
  const sprite = makeMarkerSprite(kind, color);
  sprite.position.y = 5.5;
  sprite.scale.setScalar(2.95 * scale);
  g.add(sprite);
  const beamMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * scale, 0.95 * scale, 15, 12, 1, true), beamMat);
  beam.position.y = 7.5;
  g.add(beam);
  const ringMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.82, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.0 * scale, 2.45 * scale, 40), ringMat);
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12;
  g.add(ring);
  const inner = new THREE.Mesh(new THREE.RingGeometry(0.5 * scale, 0.74 * scale, 24), ringMat);
  inner.rotation.x = -Math.PI / 2; inner.position.y = 0.13;
  g.add(inner);
  g.visible = false;
  beaconsGroup.add(g);
  return { group: g, sprite, beam, ring, inner, beamMat, ringMat, phase: Math.random() * 6.28, baseH: sprite.position.y, scale, kind, color };
}

function updateBeacon(b, time, speed = 1, boost = 0) {
  const ph = time * speed + b.phase;
  b.sprite.position.y = b.baseH + Math.sin(ph * 2.1) * 0.26;
  const ss = b.scale * (1 + Math.sin(ph * 3.3) * 0.05 + boost * 0.06);
  b.sprite.scale.setScalar(2.95 * ss);
  const rs = 1 + Math.sin(ph * 2.7) * 0.07 + boost * 0.08;
  b.ring.scale.setScalar(rs);
  b.inner.scale.setScalar(1 + Math.sin(ph * 3.9 + 1.2) * 0.16);
  b.ringMat.opacity = 0.62 + 0.26 * Math.sin(ph * 2.9);
  b.beamMat.opacity = 0.15 + 0.07 * Math.sin(ph * 1.9 + 0.6);
}

function disposeBeacon(b) {
  if (!b) return;
  beaconsGroup.remove(b.group);
  b.beam.geometry.dispose(); b.beamMat.dispose();
  b.ring.geometry.dispose(); b.inner.geometry.dispose(); b.ringMat.dispose();
  if (b.sprite.material.map) b.sprite.material.map.dispose();
  b.sprite.material.dispose();
}

function setBeaconsVisible(v) {
  if (!beaconsGroup) return;
  beaconsGroup.visible = v;
  if (!v) {
    dinos.forEach((d) => { d.beacon.group.visible = false; d.sleepBeacon.group.visible = false; });
    if (serviceBeacon) serviceBeacon.group.visible = false;
  }
}

// ---------------------------------------------------------------------------
// Dinosaurs (runtime)
// ---------------------------------------------------------------------------
function initDinos() {
  dinos = DINO_DEFS.map((def, i) => ({
    def, group: null, x: 0, z: 0, heading: 0, state: 'contained', tx: 0, tz: 0, wait: 0,
    dartsLeft: def.darts, lying: false, phase: 0, seed: i * 1.73 + 0.4, attackCD: 0, fleeT: 0,
    biteAnim: 0, moveAnim: 0, moveLerp: 0, returnFrom: { x: 0, z: 0 }, returnTo: { x: 0, z: 0 }, returnT: 0, returnDur: 2.4,
    beacon: makeBeacon('dino', '#ff4b3e', 0.9), sleepBeacon: makeBeacon('sleep', '#48d7ff', 0.85),
    alive: false,
  }));
  dinos.forEach((d) => {
    const g = makeDino(d.def);
    g.visible = false;
    scene.add(g);
    d.group = g;
  });
}

function paddockOf(d) { return PADDOCK_DEFS.find((p) => p.id === d.def.paddock); }

function pickHomeTarget(d) {
  const p = paddockOf(d);
  const a = Math.random() * Math.PI * 2;
  const rad = Math.sqrt(Math.random()) * p.r * 0.66;
  d.tx = p.x + Math.cos(a) * rad;
  d.tz = p.z + Math.sin(a) * rad;
}

function pickLooseTarget(d) {
  for (let tries = 0; tries < 24; tries++) {
    const a = Math.random() * Math.PI * 2;
    const rr = Math.sqrt(Math.random()) * 0.82;
    const x = Math.cos(a) * ISLAND.rx * rr;
    const z = ISLAND.cz + Math.sin(a) * ISLAND.rz * rr;
    let bad = false;
    for (const p of PADDOCK_DEFS) if (Math.hypot(x - p.x, z - p.z) < p.r + 3.5) bad = true;
    if (Math.hypot(x - LOCATIONS.aviary.x, z - LOCATIONS.aviary.z) < 13.5) bad = true;
    if (Math.abs(x - LOCATIONS.power.x) < 12 && Math.abs(z - LOCATIONS.power.z) < 10) bad = true;
    if (Math.abs(x - LOCATIONS.garage.x) < 12 && Math.abs(z - LOCATIONS.garage.z) < 9) bad = true;
    if (Math.abs(x - LOCATIONS.visitor.x) < 14 && Math.abs(z - LOCATIONS.visitor.z) < 10) bad = true;
    if (Math.abs(x - LOCATIONS.visitorPlaza.x) < 11 && Math.abs(z - LOCATIONS.visitorPlaza.z) < 9) bad = true;
    if (Math.abs(x - LOCATIONS.helipad.x) < 8 && Math.abs(z - LOCATIONS.helipad.z) < 8) bad = true;
    if (!bad) { d.tx = x; d.tz = z; return; }
  }
  d.tx = 0; d.tz = ISLAND.cz + 22;
}

function resetDino(d, index) {
  const p = paddockOf(d);
  // index within this paddock so co-located species start apart from each other
  const local = DINO_DEFS.filter((x) => x.paddock === d.def.paddock).findIndex((x) => x.id === d.def.id);
  const k = local >= 0 ? local : index;
  const a = (k * 2.399 + 0.6) % (Math.PI * 2);
  const rad = p.r * (0.24 + (k % 3) * 0.15);
  d.x = p.x + Math.cos(a) * rad;
  d.z = p.z + Math.sin(a) * rad;
  d.state = 'contained';
  d.dartsLeft = d.def.darts;
  d.lying = false; d.lyingAmt = 0; d.fleeT = 0; d.attackCD = 0; d.biteAnim = 0; d.moveAnim = 0; d.moveLerp = 0;
  d.phase = Math.random() * 6;
  d.wait = 1 + Math.random() * 4;
  d.returnT = 0;
  pickHomeTarget(d);
  d.group.visible = true;
  d.group.position.set(d.x, 0, d.z);
  d.group.rotation.set(0, 0, 0);
  if (d.group.userData.parts) d.group.userData.parts.rig && (d.group.userData.parts.rig.rotation.z = 0);
  d.beacon.group.visible = false;
  d.sleepBeacon.group.visible = false;
}

// ---------------------------------------------------------------------------
// Rig mesh helpers
// ---------------------------------------------------------------------------
function disposeRigMesh(mesh) {
  if (!mesh) return;
  mesh.root.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  [...(mesh.lensMats || []), ...(mesh.strobeMats || [])].forEach((m) => m.dispose());
}

function ensureRigMesh() {
  const key = state.layout.join('');
  if (rig.mesh && rig.layoutKey === key) return;
  if (rig.mesh) {
    scene.remove(rig.mesh.root);
    disposeRigMesh(rig.mesh);
    rig.mesh = null;
  }
  rig.mesh = buildVehicleMesh(state.layout);
  rig.layoutKey = key;
  rig.root = rig.mesh.root;
  rig.root.visible = false;
  scene.add(rig.root);
}

function rebuildPreview() {
  if (!world) return;
  const ws = world.workshop;
  if (previewRig) {
    ws.group.remove(previewRig.root);
    disposeRigMesh(previewRig);
  }
  previewRig = buildVehicleMesh(state.layout);
  previewRig.spot.intensity = 0;
  previewRig.root.position.set(0, 0, 0);
  ws.group.add(previewRig.root);
  previewRig.lensMats.forEach((m) => { m.emissiveIntensity = 1.5; });
  previewRig.strobeMats.forEach((m) => { m.emissiveIntensity = 2.4; });
}

// ---------------------------------------------------------------------------
// Garage — building & logic
// ---------------------------------------------------------------------------
const garageEls = { cells: [], palette: [] };

function computeLinked(layout) {
  const out = new Set();
  const seatIdx = layout.indexOf('S');
  if (seatIdx < 0) return out;
  out.add(seatIdx);
  const q = [seatIdx];
  while (q.length) {
    const i = q.shift();
    const r = Math.floor(i / GRID_W), c = i % GRID_W;
    [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([nr, nc]) => {
      if (nr < 0 || nr >= GRID_H || nc < 0 || nc >= GRID_W) return;
      const ni = nr * GRID_W + nc;
      if (!out.has(ni) && layout[ni] && layout[ni] !== '.') { out.add(ni); q.push(ni); }
    });
  }
  return out;
}

function recomputeStats() {
  state.stats = computeStats(state.layout);
  state.linked = computeLinked(state.layout);
}

function buildGarageUI() {
  const grid = $('buildGrid');
  for (let i = 0; i < GRID_W * GRID_H; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cell empty';
    b.dataset.i = String(i);
    grid.appendChild(b);
  }
  grid.addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (cell) onCellClick(Number(cell.dataset.i));
  });
  grid.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const cell = e.target.closest('.cell');
    if (cell) onCellRightClick(Number(cell.dataset.i));
  });
  const pal = $('palette');
  PALETTE_ORDER.forEach((id) => {
    const b = BLOCKS[id];
    const st = BLOCK_STYLE[id];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'palette-item';
    btn.dataset.block = id;
    btn.title = `${b.name} — ${b.desc}`;
    btn.style.setProperty('--bc', st.bg);
    btn.style.setProperty('--tc', st.fg);
    btn.innerHTML = `<span class="p-swatch">${id}</span><span class="p-info"><span class="p-name"><em>${b.name}</em><b>${money(b.cost)}</b></span><span class="p-desc">${b.desc}</span></span><span class="p-count" hidden></span>`;
    btn.addEventListener('click', () => onPaletteClick(id));
    pal.appendChild(btn);
  });
  garageEls.cells = Array.from(grid.children);
  garageEls.palette = Array.from(pal.children);
}

function onPaletteClick(id) {
  audio.unlock();
  state.selectedBlock = state.selectedBlock === id ? null : id;
  audio.click();
  updateGarageUI();
}

function onCellClick(i) {
  audio.unlock();
  const cur = state.layout[i];
  const sel = state.selectedBlock;
  const occupied = cur && cur !== '.';
  if (!sel) {
    if (occupied) { state.layout[i] = '.'; audio.place(); afterLayoutChange(i); }
    return;
  }
  if (cur === sel) { state.layout[i] = '.'; audio.place(); afterLayoutChange(i); return; }
  const addCost = BLOCKS[sel].cost;
  const removeCost = occupied ? BLOCKS[cur].cost : 0;
  const availableAfter = state.bank - (state.stats.cost - removeCost + addCost);
  if (availableAfter < 0) {
    audio.deny();
    showToast(`INSUFFICIENT FUNDS — SHORT ${money(-availableAfter)}`, 'warn');
    return;
  }
  state.layout[i] = sel;
  audio.place();
  afterLayoutChange(i);
}

function onCellRightClick(i) {
  const cur = state.layout[i];
  if (cur && cur !== '.') {
    audio.unlock();
    state.layout[i] = '.';
    audio.place();
    afterLayoutChange(i);
  }
}

function afterLayoutChange(popIndex) {
  recomputeStats();
  updateGarageUI();
  rebuildPreview();
  if (popIndex !== undefined && garageEls.cells[popIndex]) {
    const c = garageEls.cells[popIndex];
    c.classList.remove('pop');
    void c.offsetWidth;
    c.classList.add('pop');
  }
}

function stripBay() {
  audio.unlock(); audio.click();
  state.layout.fill('.');
  state.selectedBlock = null;
  recomputeStats();
  updateGarageUI();
  rebuildPreview();
}

function applyPreset() {
  audio.unlock();
  const cost = computeStats(PRESET).cost;
  if (state.bank < cost) {
    audio.deny();
    showToast('NOT ENOUGH FUNDS FOR THE STANDARD RIG', 'warn');
    return;
  }
  state.layout = PRESET.slice();
  state.selectedBlock = null;
  audio.deploy();
  recomputeStats();
  updateGarageUI();
  rebuildPreview();
}

function updateGarageUI() {
  const s = state.stats;
  const available = state.bank - s.cost;
  const fundsEl = $('funds');
  fundsEl.textContent = money(available);
  $('fundsBox').classList.toggle('neg', available < 0);
  $('specCost').textContent = `${money(s.cost)} build`;
  $('frameCount').textContent = String(state.layout.filter((c) => c && c !== '.').length);
  $('moduleHint').textContent = state.selectedBlock ? `${BLOCK_LABELS[state.selectedBlock]} selected · click bay` : 'select & place';

  const hasSeat = state.layout.includes('S');
  garageEls.cells.forEach((c, i) => {
    const ch = state.layout[i];
    const filled = !!(ch && ch !== '.');
    if (filled) {
      const st = BLOCK_STYLE[ch];
      c.className = 'cell filled' + (hasSeat && !state.linked.has(i) ? ' unlinked' : '');
      c.style.setProperty('--bc', st.bg);
      c.style.setProperty('--tc', st.fg);
      c.innerHTML = `<span class="cell-glyph">${ch}</span>`;
      c.setAttribute('aria-label', `${BLOCKS[ch].name} at bay cell ${i + 1}`);
    } else {
      c.className = 'cell empty';
      c.style.removeProperty('--bc');
      c.style.removeProperty('--tc');
      c.innerHTML = '';
      c.setAttribute('aria-label', `Empty bay cell ${i + 1}`);
    }
  });

  garageEls.palette.forEach((p) => {
    const id = p.dataset.block;
    const count = s.counts[id] || 0;
    p.classList.toggle('selected', state.selectedBlock === id);
    const cnt = p.querySelector('.p-count');
    cnt.hidden = count === 0;
    cnt.textContent = '×' + count;
    p.classList.toggle('cant', available - BLOCKS[id].cost < 0);
  });

  const drive = s.wheels >= 6 ? '6×6' : s.wheels >= 4 ? '4×4' : '4×2';
  const tiles = [
    ['TOP SPEED', `${s.speedKmh}<small>KM/H</small>`, ''],
    ['ACCEL', `${s.accel.toFixed(1)}<small>M/S²</small>`, ''],
    ['MASS', `${Math.round(s.weight)}<small>KG</small>`, s.weight > 355 ? 'warn' : ''],
    ['HULL', `${s.maxHp}`, ''],
    ['FUEL', `${Math.round(s.fuelCap)}<small>L</small>`, ''],
    ['BATTERY', `${Math.round(s.batteryCap)}<small>KWH</small>`, ''],
    ['DARTS', `${s.dartCap}`, s.turrets ? 'good' : ''],
    ['COOLING', `${s.coolers ? '×' + s.coolers : '—'}`, s.coolers ? 'good' : 'warn'],
  ];
  $('specGrid').innerHTML = tiles.map(([k, v, cls]) => `<div class="spec-tile ${cls}"><span>${k}</span><b>${v}</b></div>`).join('');
  $('checkList').innerHTML = s.checks.map((c) => `<div class="check ${c.ok ? 'ok' : ''}"><i>${c.ok ? '✓' : '✕'}</i><div>${c.label}${c.ok ? '' : `<small>${c.hint}</small>`}</div></div>`).join('');

  $('rigCode').textContent = `RW-${pad2(state.rigSerial)}`;
  $('rigSummary').textContent = `${drive} EXPEDITION CHASSIS · ${s.power} ENGINE${s.power === 1 ? '' : 'S'} · ${s.wheels} WHEELS`;

  const firstBad = s.checks.find((c) => !c.ok);
  const ok = s.valid && available >= 0;
  $('btnDeploy').disabled = !ok;
  const note = $('deployNote');
  note.classList.toggle('ok', ok);
  note.classList.toggle('bad', !ok);
  note.textContent = ok ? 'READY FOR DEPLOYMENT' : (available < 0 ? `OVER BUDGET BY ${money(-available)}` : firstBad.hint.toUpperCase());
}

// ---------------------------------------------------------------------------
// Mode transitions
// ---------------------------------------------------------------------------
function hideModals() {
  el.guide.classList.add('hidden');
  el.pause.classList.add('hidden');
  el.result.classList.add('hidden');
  state.guideOpen = false;
}

function enterTitle() {
  state.mode = 'title';
  state.paused = false;
  hideModals();
  resetCameraFor('title');
  if (world) { world.resetPaddocks(); world.setAllPowered(true); }
  el.landing.classList.remove('hidden');
  el.garage.classList.add('hidden');
  el.hud.classList.add('hidden');
  document.body.dataset.mode = 'title';
  if (rig.mesh) rig.mesh.root.visible = false;
  dinos.forEach((d) => { d.group.visible = false; });
  setBeaconsVisible(false);
  applyOverlay(0, 0, 0);
  audio.setEngine(false, 0, 0, 0);
  audio.setRain(0);
}

function enterGarage() {
  state.mode = 'garage';
  state.paused = false;
  hideModals();
  resetCameraFor('garage');
  el.landing.classList.add('hidden');
  el.garage.classList.remove('hidden');
  el.hud.classList.add('hidden');
  document.body.dataset.mode = 'garage';
  if (rig.mesh) rig.mesh.root.visible = false;
  dinos.forEach((d) => { d.group.visible = false; });
  setBeaconsVisible(false);
  garageCam.idle = 0;
  recomputeStats();
  updateGarageUI();
  rebuildPreview();
  applyOverlay(0, 0, 0);
  audio.setEngine(false, 0, 0, 0);
  audio.setRain(0);
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 800 ? 1.75 : 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------------------
// Colliders & constants for the island drive
// ---------------------------------------------------------------------------
const RIG_RADIUS = 1.75;
const PLAZA_X = LOCATIONS.visitorPlaza.x, PLAZA_Z = LOCATIONS.visitorPlaza.z;
const COLLIDER_BOXES = [
  { x: LOCATIONS.garage.x, z: LOCATIONS.garage.z, hw: 7.85, hd: 4.55 },               // Ranger HQ
  { x: LOCATIONS.visitor.x, z: LOCATIONS.visitor.z + 1.0, hw: 10.1, hd: 3.3 },        // Visitor Center
  { x: LOCATIONS.power.x, z: LOCATIONS.power.z, hw: 7.9, hd: 3.9 },                   // Power Station + tanks
];
const COLLIDER_CIRCLES = [
  { x: PLAZA_X, z: PLAZA_Z + 0.1, r: 2.55 },                                          // plaza fountain
  { x: LOCATIONS.powerConsole.x, z: LOCATIONS.powerConsole.z, r: 1.7 },               // grid console
  { x: LOCATIONS.aviary.x, z: LOCATIONS.aviary.z, r: 10.65 },                         // aviary dome
  { x: LOCATIONS.garage.x + 9.8, z: LOCATIONS.garage.z - 6.2, r: 1.5 },               // parked jeeps
  { x: PLAZA_X - 9.8, z: PLAZA_Z - 0.6, r: 1.5 },
  { x: PLAZA_X + 10.0, z: PLAZA_Z - 1.0, r: 1.5 },
];
const SERVICE_POINT = { x: LOCATIONS.service.x, z: LOCATIONS.service.z - 1.0 };
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
let lastBumpAt = -9;

// ---------------------------------------------------------------------------
// Shift lifecycle
// ---------------------------------------------------------------------------
function startShift() {
  recomputeStats();
  const s = state.stats;
  const available = state.bank - s.cost;
  if (!s.valid || available < 0) {
    audio.deny();
    showToast('RIG IS NOT READY — CHECK THE BUILD LIST', 'warn');
    return;
  }
  audio.unlock();
  ensureRigMesh();
  state.mode = 'shift';
  state.paused = false;
  hideModals();
  el.landing.classList.add('hidden');
  el.garage.classList.add('hidden');
  el.hud.classList.remove('hidden');
  document.body.dataset.mode = 'shift';
  resetCameraFor('shift');
  clearTransientFX();

  // clear previous shift leftovers
  shift.incidents.forEach((inc) => { if (inc.beacon) disposeBeacon(inc.beacon); });
  shift.pendingDarts.length = 0;
  shift.tracers.forEach((t) => { scene.remove(t.line); t.line.geometry.dispose(); t.line.material.dispose(); });
  shift.tracers.length = 0;

  shift.elapsed = 0; shift.timeLeft = SHIFT_DURATION; shift.integrity = 100; shift.storm = 0.14;
  shift.gridPowered = true; shift.incidents = []; shift.nextId = 1; shift.nextSpawnAt = 3.2;
  shift.rng = mulberry32(9173 + state.shiftNum * 131);
  shift.resolved = 0; shift.rewards = 0; shift.escaped = 0; shift.serviceVisits = 0;
  shift.holdKey = null; shift.holdProgress = 0; shift.holdCandidate = null;
  shift.camYaw = 0; shift.camPitch = 0.33; shift.camDist = 17; shift.snapCam = true;
  shift.camShake = 0; shift.damageFlash = 0;
  shift.warnedFuel = shift.warnedBattery = shift.warnedIntegrity = shift.warnedHull = shift.warnedTemp = false;
  shift.scheduled.power = false; shift.scheduled.dino = false; shift.scheduled.med = false;
  shift.result = null; shift.endReason = null;
  shift.recovered = 0; shift.holdLock = false; shift.lastLookAt = -99;
  shift.storm = stormAt(0);
  touch.joyX = 0; touch.joyY = 0; touch.brake = false; touch.act = false;
  for (const k in keys) keys[k] = false;
  resetJoystickUI();

  // rig runtime snapshot
  rig.stats = s;
  rig.pos.set(LOCATIONS.spawn.x, 0, LOCATIONS.spawn.z);
  rig.heading = LOCATIONS.spawn.heading;
  rig.speed = 0; rig.steer = 0; rig.steerVis = 0;
  rig.fuel = s.fuelCap; rig.battery = s.batteryCap; rig.hull = s.maxHp; rig.temp = 46;
  rig.darts = s.dartCap; rig.dartTimer = 0; rig.onRoad = true;
  rig.lightsManual = null; rig.lights = false; rig.lightsLevel = 0;
  rig.overheated = false; rig.overheatWarned = false;
  rig.turretYaw = 0; rig.turretPitch = 0; rig.turretKick = 0; rig.targetDino = null;
  rig.lastDamageAt = -99; rig.wheelSpin = 0; rig.tilt = 0; rig.bob = 0;
  if (rig.mesh) {
    rig.mesh.root.visible = true;
    rig.mesh.root.position.copy(rig.pos);
    rig.mesh.root.rotation.set(0, rig.heading, 0);
  }

  world.resetPaddocks();
  world.setAllPowered(true);
  dinos.forEach((d, i) => resetDino(d, i));
  setBeaconsVisible(true);
  serviceBeacon.group.visible = true;

  el.actionPrompt.classList.add('hidden');
  shift.camPos.set(rig.pos.x, 8, rig.pos.z + 14);
  updateShiftCamera(0, true);
  applyOverlay(shift.storm * 0.6, 0, 0);

  audio.deploy();
  showToast(`<b>SHIFT ${pad2(state.shiftNum)}</b> — STORM FRONT INBOUND. PATROL THE ISLAND.`, 'info');
  showFeedback(`SHIFT ${pad2(state.shiftNum)}`, 'DRIVE · WASD / JOYSTICK   ·   INTERACT · HOLD E   ·   TRANQ · SPACE', 'hit');
  updateShiftHUD(0, true);
}

function newRun() {
  state.bank = START_FUNDS;
  state.shiftNum = 1;
  state.layout = PRESET.slice();
  state.selectedBlock = null;
  state.rigSerial = 47;
  recomputeStats();
  enterTitle();
}

// ---------------------------------------------------------------------------
// Incidents
// ---------------------------------------------------------------------------
function metaOf(type) { return INCIDENT_META[type]; }

function containedDinos(paddockId) {
  return dinos.filter((d) => d.def.paddock === paddockId && d.state === 'contained');
}

function createBreach(paddockDef, opts = {}) {
  const ang = opts.angle ?? paddockDef.breachAngles[Math.floor(shift.rng() * paddockDef.breachAngles.length)];
  world.setBreach(paddockDef.id, true, ang);
  const rOut = paddockDef.r + 1.5;
  const x = paddockDef.x + Math.cos(ang) * rOut;
  const z = paddockDef.z + Math.sin(ang) * rOut;
  const inc = {
    id: shift.nextId++, type: 'fence', paddockId: paddockDef.id, breachAngle: ang, x, z,
    seconds: metaOf('fence').seconds, holdRadius: 7.5, name: paddockDef.name,
    escapeAt: shift.elapsed + (opts.instant ? 0.04 : 26 + shift.rng() * 12),
    beacon: makeBeacon('fence', metaOf('fence').color),
  };
  inc.beacon.group.position.set(x, 0.05, z);
  inc.beacon.group.visible = true;
  shift.incidents.push(inc);
  return inc;
}

function spawnBreach(opts = {}) {
  const busy = new Set(shift.incidents.filter((i) => i.type === 'fence').map((i) => i.paddockId));
  let cands = PADDOCK_DEFS.filter((p) => !busy.has(p.id) && containedDinos(p.id).length > 0);
  if (!cands.length) cands = PADDOCK_DEFS.filter((p) => !busy.has(p.id));
  if (!cands.length) return null;
  let def = cands[Math.floor(shift.rng() * cands.length)];
  if (opts.paddockId) { const want = cands.find((p) => p.id === opts.paddockId); if (want) def = want; }
  const inc = createBreach(def, opts);
  showToast(`<b>FENCE BREACH</b> — ${def.name} · PATCH IT BEFORE DINOS SLIP OUT`, 'warn');
  audio.alarm();
  return inc;
}

function spawnPower() {
  if (!shift.gridPowered || shift.incidents.some((i) => i.type === 'power')) return null;
  shift.gridPowered = false;
  world.setAllPowered(false);
  const inc = {
    id: shift.nextId++, type: 'power', x: LOCATIONS.powerConsole.x, z: LOCATIONS.powerConsole.z,
    seconds: metaOf('power').seconds, holdRadius: 7.2,
    beacon: makeBeacon('power', metaOf('power').color, 0.95),
  };
  inc.beacon.group.position.set(inc.x, 1.15, inc.z - 0.4);
  inc.beacon.group.visible = true;
  shift.incidents.push(inc);
  showToast('<b>GRID FAILURE</b> — RESTART THE CONSOLE AT THE POWER STATION', 'bad');
  audio.alarm();
  return inc;
}

function spawnMed(spotIdx) {
  const used = new Set(shift.incidents.filter((i) => i.type === 'med').map((i) => i.spotIdx));
  const avail = MED_SPOTS.map((s, i) => i).filter((i) => !used.has(i));
  if (!avail.length) return null;
  const idx = spotIdx !== undefined && avail.includes(spotIdx) ? spotIdx : avail[Math.floor(shift.rng() * avail.length)];
  const spot = MED_SPOTS[idx];
  const inc = {
    id: shift.nextId++, type: 'med', spotIdx: idx, x: spot.x, z: spot.z, label: spot.label,
    seconds: metaOf('med').seconds, holdRadius: 6.5,
    beacon: makeBeacon('med', metaOf('med').color, 0.9),
  };
  inc.beacon.group.position.set(spot.x, 0.05, spot.z);
  inc.beacon.group.visible = true;
  shift.incidents.push(inc);
  showToast(`<b>GUEST INJURED</b> — EVACUATE AT ${spot.label.toUpperCase()}`, 'warn');
  audio.alarm();
  return inc;
}

function escapeDino(d, pad) {
  d.state = 'loose';
  d.lying = false;
  d.fleeT = 0;
  d.attackCD = 1.4;
  d.wait = 0;
  if (pad) {
    const rOut = pad.r + 3.4;
    d.x = pad.x + Math.cos(pad.breachAngle) * rOut;
    d.z = pad.z + Math.sin(pad.breachAngle) * rOut;
  }
  pickLooseTarget(d);
  shift.escaped++;
  const inc = {
    id: shift.nextId++, type: 'dino', dinoId: d.def.id, x: d.x, z: d.z, seconds: 0,
    beacon: null, holdRadius: 0, name: d.def.name,
  };
  shift.incidents.push(inc);
  d.incidentId = inc.id;
  d.beacon.group.visible = true;
  showToast(`<b>CONTAINMENT LOST</b> — ${d.def.name.toUpperCase()} IS LOOSE (${paddockOf(d).name})`, 'bad');
  audio.alarm();
  return inc;
}

function spawnIncident(type) {
  const fieldCount = shift.incidents.filter((i) => i.type !== 'dino').length;
  if (fieldCount >= 4) return null;
  if (type === 'dino') {
    const outCount = dinos.filter((d) => d.state === 'loose' || d.state === 'tranq' || d.state === 'returning').length;
    if (outCount >= 2) return null;
    const busy = new Set(shift.incidents.filter((i) => i.type === 'fence').map((i) => i.paddockId));
    const cands = PADDOCK_DEFS.filter((p) => !busy.has(p.id) && containedDinos(p.id).length > 0);
    if (!cands.length) return spawnBreach();
    const def = cands[Math.floor(shift.rng() * cands.length)];
    const inc = createBreach(def, { instant: true });
    const pool = containedDinos(def.id);
    const d = pool[Math.floor(shift.rng() * pool.length)];
    showToast(`<b>FENCE BREACH</b> — ${def.name}`, 'warn');
    escapeDino(d, { x: def.x, z: def.z, r: def.r, breachAngle: inc.breachAngle });
    // This breach has already released its dinosaur; don't let the
    // unpatched-breach timer release a second one on the next tick.
    inc.escapeAt = undefined;
    return inc;
  }
  if (type === 'fence') return spawnBreach();
  if (type === 'power') return spawnPower();
  if (type === 'med') return spawnMed();
  return null;
}

function pickSpawnType() {
  const t = shift.elapsed / SHIFT_DURATION;
  const active = shift.incidents;
  const hasPower = active.some((i) => i.type === 'power');
  const hasMed = active.some((i) => i.type === 'med');
  const fieldCount = active.filter((i) => i.type !== 'dino').length;
  const options = [];
  const fenceOpen = PADDOCK_DEFS.some((p) => !active.some((i) => i.type === 'fence' && i.paddockId === p.id) && containedDinos(p.id).length > 0);
  if (fenceOpen) options.push(['fence', 0.42]);
  if (shift.gridPowered && !hasPower) options.push(['power', 0.15 + t * 0.05]);
  if (!hasMed) options.push(['med', 0.2]);
  if (t > 0.1 && fieldCount < 3) options.push(['dino', 0.12 + t * 0.13]);
  if (!options.length) {
    if (shift.gridPowered) options.push(['power', 1]);
    if (!hasMed) options.push(['med', 1]);
  }
  if (!options.length) return null;
  const total = options.reduce((a, o) => a + o[1], 0);
  let r = shift.rng() * total;
  for (const [k, w] of options) { r -= w; if (r <= 0) return k; }
  return options[options.length - 1][0];
}

function updateIncidentSpawns() {
  const t = shift.elapsed;
  if (shift.nextId === 1 && t >= 3.2) {
    spawnBreach();
    shift.nextSpawnAt = t + 16 + shift.rng() * 5;
    return;
  }
  if (!shift.scheduled.power && t >= 25) {
    shift.scheduled.power = true;
    spawnPower();
  }
  if (!shift.scheduled.dino && t >= 68) {
    shift.scheduled.dino = true;
    if (!dinos.some((d) => d.state !== 'contained')) spawnIncident('dino');
  }
  if (t >= shift.nextSpawnAt) {
    const type = pickSpawnType();
    const inc = type ? spawnIncident(type) : null;
    const prog = clamp(t / SHIFT_DURATION, 0, 1);
    shift.nextSpawnAt = t + (inc ? lerp(22, 14, prog) + shift.rng() * 4 : 2.5);
  }
  // unpatched breaches eventually let a dinosaur slip out
  for (const inc of [...shift.incidents]) {
    if (inc.type !== 'fence' || inc.escapeAt === undefined) continue;
    if (t >= inc.escapeAt) {
      inc.escapeAt = undefined;
      const pool = containedDinos(inc.paddockId);
      if (pool.length) {
        const def = PADDOCK_DEFS.find((p) => p.id === inc.paddockId);
        const d = pool[Math.floor(shift.rng() * pool.length)];
        escapeDino(d, { x: def.x, z: def.z, r: def.r, breachAngle: inc.breachAngle });
      }
    }
  }
}

function updateIncidentsLive(dt) {
  let drain = 0;
  for (const inc of shift.incidents) {
    if (inc.type === 'fence') {
      drain += inc.escapeAt === undefined ? 0.7 : 0.58;
    } else if (inc.type === 'power') {
      drain += 0.72;
    } else if (inc.type === 'med') {
      drain += 0.5;
    } else if (inc.type === 'dino') {
      const d = dinos.find((x) => x.def.id === inc.dinoId);
      if (d) { inc.x = d.x; inc.z = d.z; }
    }
  }
  for (const d of dinos) {
    if (d.state === 'loose') drain += d.def.threat * 1.7;
    else if (d.state === 'tranq') drain += d.def.threat * 0.35;
  }
  drain *= 0.86 + shift.storm * 0.3;
  if (drain > 0) shift.integrity = Math.max(0, shift.integrity - drain * dt);
}

function removeIncident(inc) {
  const idx = shift.incidents.indexOf(inc);
  if (idx >= 0) shift.incidents.splice(idx, 1);
  if (inc.beacon) { disposeBeacon(inc.beacon); inc.beacon = null; }
}

function addIntegrity(v) {
  shift.integrity = Math.min(100, shift.integrity + v);
}

function reward(amount, title, sub) {
  shift.resolved++;
  shift.rewards += amount;
  audio.done();
  showToast(`<b>${title}</b> +${money(amount)} — ${sub}`, 'ok');
  showFeedback(`${title}  +${money(amount)}`, sub, 'hit');
}

function startWinch(d) {
  const inc = shift.incidents.find((i) => i.type === 'dino' && i.dinoId === d.def.id);
  if (inc) removeIncident(inc);
  d.state = 'returning';
  d.lying = false;
  d.returnFrom = { x: d.x, z: d.z };
  const p = paddockOf(d);
  const a = Math.random() * Math.PI * 2, rr = Math.random() * p.r * 0.4;
  d.returnTo = { x: p.x + Math.cos(a) * rr, z: p.z + Math.sin(a) * rr };
  d.returnT = 0; d.returnDur = 2.3;
  d.beacon.group.visible = false; d.sleepBeacon.group.visible = false;
  addIntegrity(5);
  reward(metaOf('dino').reward, `${d.def.name.toUpperCase()} RECOVERED`, `Winched home to ${p.name}`);
}

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------
const ui = { ready: false };
function cacheUI() {
  [
    'hudShift', 'hudPhase', 'hudClock', 'hudIntegrity', 'integrityBar', 'hudAlert', 'alertIcon', 'alertTitle', 'alertCount', 'alertSub', 'alertDist',
    'tSpeed', 'tSurface', 'rowFuel', 'barFuel', 'valFuel', 'rowBattery', 'barBattery', 'valBattery', 'rowTemp', 'barTemp', 'valTemp', 'rowHull', 'barHull', 'valHull',
    'chipTurret', 'valDarts', 'chipWinch', 'chipMed', 'chipLights', 'btnSoundTitle', 'minimap', 'resKicker', 'resTitle', 'resSub', 'resGrade', 'resStats',
    'resPrimary', 'resSecondary', 'resTertiary', 'joystick', 'joyKnob', 'touchHand', 'touchAct', 'touchTranq', 'promptRing',
  ].forEach((id) => { ui[id] = $(id); });
  ui.integrityBox = ui.hudIntegrity.parentElement;
  ui.gradeSpan = ui.resGrade.querySelector('span');
  ui.ringSpan = ui.promptRing.querySelector('span');
  ui.minimap.width = MM[0];
  ui.minimap.height = MM[1];
  ui.minimapCtx = ui.minimap.getContext('2d');
  ui.ready = true;
}

function showToast(html, kind = 'info') {
  const d = document.createElement('div');
  d.className = `toast ${kind}`;
  d.innerHTML = `<span class="ti"></span><span>${html}</span>`;
  el.toasts.appendChild(d);
  while (el.toasts.children.length > 4) el.toasts.firstChild.remove();
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 320); }, 4300);
}

let feedbackTimer = 0;
function showFeedback(main, sub, cls = 'hit') {
  el.shotFeedback.className = `shot-feedback show ${cls}`;
  el.shotFeedback.innerHTML = `${main}${sub ? `<small>${sub}</small>` : ''}`;
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => el.shotFeedback.classList.remove('show'), 1500);
}

function applyOverlay(storm, flash, damage) {
  el.stormTint.style.opacity = clamp(storm, 0, 1).toFixed(3);
  el.flash.style.opacity = clamp(flash, 0, 0.6).toFixed(3);
  el.damage.style.opacity = clamp(damage, 0, 0.85).toFixed(3);
}

function stormAt(t) {
  const k = clamp(t / SHIFT_DURATION, 0, 1);
  return clamp(0.14 + 0.78 * Math.pow(k, 0.82) + 0.055 * Math.sin(t * 0.19 + 0.6), 0, 1);
}

function resetCameraFor(mode) {
  camera.clearViewOffset();
  camera.fov = mode === 'garage' ? 32 : mode === 'shift' ? 54 : mode === 'result' ? 48 : 46;
  camera.updateProjectionMatrix();
}

function resetJoystickUI() {
  touch.joyX = 0; touch.joyY = 0;
  if (ui.joyKnob) ui.joyKnob.style.transform = 'translate(0px, 0px)';
}

// ---------------------------------------------------------------------------
// UI bindings
// ---------------------------------------------------------------------------
function refreshSoundBtn() {
  if (ui.btnSoundTitle) ui.btnSoundTitle.classList.toggle('muted', !audio.isEnabled());
}

function toggleSound() {
  audio.unlock();
  const on = !audio.isEnabled();
  audio.setEnabled(on);
  refreshSoundBtn();
  if (on) audio.select();
}

function openGuide() {
  state.guideOpen = true;
  el.guide.classList.remove('hidden');
  audio.click();
}

function closeGuide() {
  state.guideOpen = false;
  el.guide.classList.add('hidden');
  audio.click();
}

function togglePause(force) {
  if (state.mode !== 'shift') return;
  const next = force === undefined ? !state.paused : !!force;
  if (next === state.paused) return;
  state.paused = next;
  el.pause.classList.toggle('hidden', !next);
  if (next) {
    closeGuideSilent();
    clearKeys();
    touch.brake = false; touch.act = false;
    resetJoystickUI();
    audio.setEngine(false, 0, 0, 0);
    audio.setRain(0);
    audio.click();
  } else {
    closeGuideSilent();
    audio.unlock();
    audio.click();
  }
}

function closeGuideSilent() {
  state.guideOpen = false;
  el.guide.classList.add('hidden');
}

function abandonShift() {
  hideModals();
  state.paused = false;
  enterTitle();
  showToast('<b>SHIFT ABANDONED</b> — NO PAYOUT ISSUED', 'warn');
}

function bindUI() {
  $('btnStart').addEventListener('click', () => { audio.unlock(); audio.deploy(); enterGarage(); });
  $('btnGuide').addEventListener('click', () => { audio.unlock(); openGuide(); });
  document.querySelectorAll('[data-close="guide"]').forEach((b) => b.addEventListener('click', closeGuide));
  el.guide.addEventListener('click', (e) => { if (e.target === el.guide) closeGuide(); });

  $('btnBackTitle').addEventListener('click', () => { audio.unlock(); audio.click(); enterTitle(); });
  $('btnClear').addEventListener('click', stripBay);
  $('btnPreset').addEventListener('click', applyPreset);
  $('btnDeploy').addEventListener('click', startShift);

  $('btnPause').addEventListener('click', () => { audio.unlock(); togglePause(true); });
  $('btnResume').addEventListener('click', () => togglePause(false));
  $('btnPauseGuide').addEventListener('click', () => { audio.unlock(); openGuide(); });
  $('btnAbandon').addEventListener('click', abandonShift);
  ui.btnSoundTitle.addEventListener('click', toggleSound);
  refreshSoundBtn();

  ui.resPrimary.addEventListener('click', () => { audio.unlock(); audio.select(); startShift(); });
  ui.resSecondary.addEventListener('click', () => { audio.unlock(); audio.click(); enterGarage(); });
  ui.resTertiary.addEventListener('click', () => { audio.unlock(); audio.click(); newRun(); });

  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (document.body.classList.contains('touch') && ui.ringSpan) ui.ringSpan.textContent = 'ACT';
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
function clearKeys() { for (const k in keys) keys[k] = false; }

function isDown(...codes) {
  for (const c of codes) if (keys[c]) return true;
  return false;
}

function toggleLights() {
  if (!rig.stats || !rig.stats.lights) {
    audio.deny();
    showFeedback('NO SEARCHLIGHT', 'Install a searchlight module in the bay', 'miss');
    return;
  }
  if (rig.lightsManual === null) rig.lightsManual = false;
  else if (rig.lightsManual === false) rig.lightsManual = true;
  else rig.lightsManual = null;
  audio.click();
  const mode = rig.lightsManual === null ? 'AUTO' : rig.lightsManual ? 'MANUAL ON' : 'MANUAL OFF';
  showFeedback('SEARCHLIGHT', mode, 'hit');
}

function bindInput() {
  window.addEventListener('keydown', (e) => {
    const code = e.code;
    const blockScroll = ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    if (blockScroll.includes(code) && (state.mode === 'shift' || state.guideOpen)) e.preventDefault();
    if (e.repeat) return;
    keys[code] = true;

    if (code === 'Escape' || code === 'KeyP') {
      if (state.mode === 'shift') {
        if (state.guideOpen) closeGuide();
        else togglePause();
      } else if (state.guideOpen) closeGuide();
      return;
    }
    if (state.mode !== 'shift' || state.paused) return;
    if (code === 'Space') fireDart();
    else if (code === 'KeyL') toggleLights();
    else if (code === 'KeyM') toggleSound();
    else if (code === 'KeyE') audio.unlock();
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
  window.addEventListener('blur', clearKeys);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.mode === 'shift' && !state.paused) togglePause(true);
  });

  // touch detection on first real touch (covers hybrid devices)
  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' && !document.body.classList.contains('touch')) {
      document.body.classList.add('touch');
      if (ui.ringSpan) ui.ringSpan.textContent = 'ACT';
    }
    audio.unlock();
  }, true);

  // camera drag (canvas)
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (state.mode === 'garage') {
      garageCam.dragging = true; garageCam.idle = 0;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      canvas.classList.add('dragging');
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
    } else if (state.mode === 'shift' && !state.paused) {
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      canvas.classList.add('dragging');
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    if (state.mode === 'garage') {
      garageCam.yaw -= dx * 0.006;
      garageCam.pitch = clamp(garageCam.pitch + dy * 0.004, 0.06, 1.15);
      garageCam.idle = 0;
    } else if (state.mode === 'shift') {
      shift.camYaw -= dx * 0.0052;
      shift.camPitch = clamp(shift.camPitch + dy * 0.004, 0.06, 1.15);
      shift.lastLookAt = simTime;
    }
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    canvas.classList.remove('dragging');
    garageCam.dragging = false;
    garageCam.idle = 0;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const dir = e.deltaY > 0 ? 1 : -1;
    if (state.mode === 'garage') {
      garageCam.dist = clamp(garageCam.dist + dir * 0.9, 9, 27);
      garageCam.idle = 0;
    } else if (state.mode === 'shift' && !state.paused) {
      shift.camDist = clamp(shift.camDist + dir * 1.2, 9, 28);
    }
  }, { passive: false });

  // touch joystick
  const joy = ui.joystick, knob = ui.joyKnob;
  let joyId = null;
  const moveJoy = (e) => {
    const r = joy.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const max = r.width * 0.3;
    const d = Math.hypot(dx, dy);
    if (d > max) { dx = (dx / d) * max; dy = (dy / d) * max; }
    touch.joyX = dx / max; touch.joyY = dy / max;
    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };
  joy.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    joyId = e.pointerId;
    try { joy.setPointerCapture(joyId); } catch (_) { /* noop */ }
    moveJoy(e);
  });
  joy.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) moveJoy(e); });
  const endJoy = (e) => { if (e.pointerId !== joyId) return; joyId = null; resetJoystickUI(); };
  joy.addEventListener('pointerup', endJoy);
  joy.addEventListener('pointercancel', endJoy);
  joy.addEventListener('lostpointercapture', endJoy);

  // touch action buttons
  const bindHold = (btn, onDown, onUp) => {
    let pid = null;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); pid = e.pointerId;
      try { btn.setPointerCapture(pid); } catch (_) { /* noop */ }
      btn.classList.add('pressed'); onDown();
    });
    const up = (e) => {
      if (e.pointerId !== pid) return;
      pid = null; btn.classList.remove('pressed'); onUp();
    };
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
  };
  bindHold(ui.touchAct, () => { touch.act = true; }, () => { touch.act = false; });
  bindHold(ui.touchHand, () => { touch.brake = true; }, () => { touch.brake = false; });
  ui.touchTranq.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    ui.touchTranq.classList.add('pressed');
    fireDart();
  });
  const releaseTranq = () => ui.touchTranq.classList.remove('pressed');
  ui.touchTranq.addEventListener('pointerup', releaseTranq);
  ui.touchTranq.addEventListener('pointercancel', releaseTranq);
  ui.touchTranq.addEventListener('pointerleave', releaseTranq);
  ['touchHand', 'touchAct', 'touchTranq', 'joystick'].forEach((id) => {
    ui[id].addEventListener('contextmenu', (e) => e.preventDefault());
  });
}

// ---------------------------------------------------------------------------
// Tranq turret
// ---------------------------------------------------------------------------
function nearestLoose(maxDist = 52) {
  let best = null, bd = maxDist;
  for (const d of dinos) {
    if (d.state !== 'loose') continue;
    const dd = dist2d(rig.pos.x, rig.pos.z, d.x, d.z);
    if (dd < bd) { bd = dd; best = d; }
  }
  return best;
}

function updateTurret(dt) {
  rig.targetDino = nearestLoose(52);
  if (!rig.mesh || !rig.mesh.turretHead) return;
  let targetYaw = 0, targetPitch = 0;
  const d = rig.targetDino;
  if (d) {
    const dx = d.x - rig.pos.x, dz = d.z - rig.pos.z;
    const worldAng = Math.atan2(dx, dz);
    targetYaw = clamp(angDiff(worldAng, rig.heading), -2.5, 2.5);
    const horiz = Math.max(3, Math.hypot(dx, dz));
    const targetY = d.def.height * 0.52;
    targetPitch = clamp(-Math.atan2(targetY - 2.05, horiz), -0.6, 0.25);
  }
  rig.turretYaw += angDiff(targetYaw, rig.turretYaw) * Math.min(1, dt * 7);
  rig.turretPitch += (targetPitch - rig.turretPitch) * Math.min(1, dt * 7);
  rig.mesh.turretHead.rotation.y = rig.turretYaw;
  rig.mesh.turretHead.rotation.x = rig.turretPitch;

  if (rig.darts < rig.stats.dartCap) {
    rig.dartTimer += dt;
    if (rig.dartTimer >= 4) {
      rig.dartTimer -= 4;
      rig.darts = Math.min(rig.stats.dartCap, rig.darts + 1);
      if (rig.battery > 0.4) rig.battery -= 0.4;
    }
  } else {
    rig.dartTimer = 0;
  }
}

function fireDart() {
  if (state.mode !== 'shift' || state.paused) return;
  if (!rig.mesh || !rig.stats) return;
  if (rig.stats.turrets < 1) {
    audio.deny();
    showFeedback('NO TURRET', 'Install a tranq turret in the bay', 'miss');
    return;
  }
  if (rig.darts <= 0) {
    audio.deny();
    showFeedback('TURRET EMPTY', 'Darts recharge every 4 seconds', 'miss');
    return;
  }
  if (rig.battery < 1.2) {
    audio.deny();
    showFeedback('BATTERY LOW', 'Cannot charge the turret', 'miss');
    return;
  }
  const d = rig.targetDino;
  if (!d || d.state !== 'loose') {
    audio.deny();
    showFeedback('NO TARGET', 'Turret locks onto loose dinosaurs in range', 'miss');
    return;
  }
  rig.darts--; rig.battery -= 1.2;
  rig.turretKick = 1;
  audio.shot();

  const sx = rig.pos.x + Math.sin(rig.heading) * 0.9;
  const sy = 2.05;
  const sz = rig.pos.z + Math.cos(rig.heading) * 0.9;
  const ty = d.def.height * 0.52;
  const geo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(sx, sy, sz), new THREE.Vector3(d.x, ty, d.z),
  ]);
  const mat = new THREE.LineBasicMaterial({ color: 0x7ff2e4, transparent: true, opacity: 0.95 });
  const line = new THREE.Line(geo, mat);
  line.frustumCulled = false;
  scene.add(line);
  shift.pendingDarts.push({
    line, sx, sy, sz, tx: d.x, ty, tz: d.z, t: 0,
    dur: Math.max(0.14, Math.hypot(d.x - sx, d.z - sz) / 78),
    dinoId: d.def.id,
  });
}

function hitDino(d) {
  if (!d || d.state !== 'loose') return;
  d.dartsLeft = Math.max(0, d.dartsLeft - 1);
  d.biteAnim = 1; d.roarAnim = 1; d.fleeT = 1.4;
  if (d.dartsLeft <= 0) {
    d.state = 'tranq';
    d.lying = true;
    d.moveLerp = 0;
    d.attackCD = 0;
    d.beacon.group.visible = false;
    d.sleepBeacon.group.position.set(d.x, 0.05, d.z);
    d.sleepBeacon.group.visible = true;
    const inc = shift.incidents.find((i) => i.type === 'dino' && i.dinoId === d.def.id);
    if (inc) { inc.x = d.x; inc.z = d.z; if (inc.beacon) inc.beacon.group.visible = false; }
    audio.tranq();
    showFeedback(`${d.def.name.toUpperCase()} TRANQUILIZED`, 'Hold E beside it to winch it home', 'kill');
    addIntegrity(2);
  } else {
    audio.hit();
    const left = d.dartsLeft;
    showFeedback(`${d.def.name.toUpperCase()} HIT`, `${left} more dart${left === 1 ? '' : 's'} to sedate`, 'hit');
  }
}

const _dv = new THREE.Vector3();
function updateDarts(dt) {
  const pend = shift.pendingDarts;
  for (let i = pend.length - 1; i >= 0; i--) {
    const p = pend[i];
    p.t += dt / p.dur;
    const d = dinos.find((x) => x.def.id === p.dinoId);
    if (d && d.state === 'loose') { p.tx = d.x; p.tz = d.z; p.ty = d.def.height * 0.52; }
    const k = Math.min(1, p.t);
    const sx = rig.pos.x + Math.sin(rig.heading) * 0.9, sy = 2.05, sz = rig.pos.z + Math.cos(rig.heading) * 0.9;
    const hx = lerp(sx, p.tx, k), hy = lerp(sy, p.ty, k) + Math.sin(k * Math.PI) * 0.55, hz = lerp(sz, p.tz, k);
    const k2 = Math.max(0, k - 0.2);
    const tx2 = lerp(sx, p.tx, k2), ty2 = lerp(sy, p.ty, k2) + Math.sin(k2 * Math.PI) * 0.55, tz2 = lerp(sz, p.tz, k2);
    const attr = p.line.geometry.attributes.position;
    attr.setXYZ(0, tx2, ty2, tz2);
    attr.setXYZ(1, hx, hy, hz);
    attr.needsUpdate = true;
    if (p.t >= 1) {
      pend.splice(i, 1);
      // hand the streak over to the tracer fade pool
      shift.tracers.push({ line: p.line, life: 0.2, max: 0.2 });
      hitDino(d);
    }
  }
  for (let i = shift.tracers.length - 1; i >= 0; i--) {
    const t = shift.tracers[i];
    t.life -= dt;
    if (t.life <= 0) {
      scene.remove(t.line);
      t.line.geometry.dispose();
      t.line.material.dispose();
      shift.tracers.splice(i, 1);
    } else {
      t.line.material.opacity = (t.life / t.max) * 0.9;
    }
  }
}

// ---------------------------------------------------------------------------
// Field actions (hold E)
// ---------------------------------------------------------------------------
function getActionCandidate() {
  const px = rig.pos.x, pz = rig.pos.z;
  let best = null;
  const consider = (c) => {
    if (c.dist > c.range) return;
    if (!best || c.dist < best.dist) best = c;
  };
  const s = rig.stats || state.stats;

  for (const d of dinos) {
    if (d.state !== 'tranq') continue;
    consider({
      key: 'winch-' + d.def.id, kind: 'winch', inc: null, dino: d,
      dist: dist2d(px, pz, d.x, d.z), range: 6.6, seconds: 1.8,
      title: `WINCH ${d.def.name.toUpperCase()} HOME`,
      sub: `Hold E — haul back to ${paddockOf(d).name}`,
      blocked: s.winch < 1, blockedTitle: 'WINCH REQUIRED', blockedSub: 'Install a winch module in the Vehicle Bay',
    });
  }

  for (const inc of shift.incidents) {
    if (inc.type === 'fence') {
      consider({
        key: 'inc-' + inc.id, kind: 'fence', inc, dist: dist2d(px, pz, inc.x, inc.z), range: inc.holdRadius, seconds: inc.seconds,
        title: 'PATCH FENCE BREACH', sub: `${inc.name} — hold E before a dino slips out`,
      });
    } else if (inc.type === 'power') {
      consider({
        key: 'inc-' + inc.id, kind: 'power', inc, dist: dist2d(px, pz, inc.x, inc.z), range: inc.holdRadius, seconds: inc.seconds,
        title: 'RESTART POWER GRID', sub: 'Power Station console — hold E',
      });
    } else if (inc.type === 'med') {
      consider({
        key: 'inc-' + inc.id, kind: 'med', inc, dist: dist2d(px, pz, inc.x, inc.z), range: inc.holdRadius, seconds: inc.seconds,
        title: 'STABILIZE INJURED GUEST', sub: `${inc.label} — evacuate with the med bay`,
        blocked: s.medical < 1, blockedTitle: 'MED BAY REQUIRED', blockedSub: 'Install a medical bay to treat guests',
      });
    }
  }

  consider({
    key: 'service', kind: 'service', inc: null, dist: dist2d(px, pz, SERVICE_POINT.x, SERVICE_POINT.z), range: 5.4, seconds: 1.6,
    title: 'SERVICE & REFUEL RIG', sub: 'Refill fuel & battery · repair hull',
  });

  return best;
}

function completeAction(c) {
  const s = rig.stats || state.stats;
  if (c.kind === 'fence') {
    const inc = c.inc;
    removeIncident(inc);
    world.setBreach(inc.paddockId, false);
    addIntegrity(6);
    reward(metaOf('fence').reward, 'BREACH PATCHED', `${inc.name} is secure again`);
  } else if (c.kind === 'power') {
    removeIncident(c.inc);
    shift.gridPowered = true;
    world.setAllPowered(true);
    addIntegrity(4);
    reward(metaOf('power').reward, 'GRID RESTORED', 'Electrified fences are back online');
  } else if (c.kind === 'med') {
    removeIncident(c.inc);
    addIntegrity(3);
    reward(metaOf('med').reward, 'GUEST STABILIZED', `${c.inc.label} evacuation complete`);
  } else if (c.kind === 'winch') {
    startWinch(c.dino);
  } else if (c.kind === 'service') {
    rig.fuel = s.fuelCap;
    rig.battery = s.batteryCap;
    rig.hull = s.maxHp;
    rig.temp = Math.min(rig.temp, 46);
    rig.overheated = false;
    shift.serviceVisits = (shift.serviceVisits || 0) + 1;
    shift.warnedFuel = shift.warnedBattery = shift.warnedHull = shift.warnedTemp = false;
    audio.done();
    showToast('<b>RIG SERVICED</b> — FUEL, BATTERY &amp; HULL RESTORED', 'ok');
    showFeedback('RIG SERVICED', 'Fuel · Battery · Hull restored', 'hit');
  }
}

function updateAction(dt) {
  const cand = getActionCandidate();
  shift.holdCandidate = cand;

  if (cand) {
    el.actionPrompt.classList.remove('hidden');
    el.promptTitle.textContent = cand.blocked ? cand.blockedTitle : cand.title;
    el.promptSub.textContent = cand.blocked ? cand.blockedSub : cand.sub;
    el.actionPrompt.classList.toggle('ready', !cand.blocked);
    el.actionPrompt.classList.toggle('blocked', !!cand.blocked);
    el.promptRing.style.setProperty('--p', (clamp(shift.holdProgress, 0, 1) * 100).toFixed(1));
  } else {
    el.actionPrompt.classList.add('hidden');
    el.promptRing.style.setProperty('--p', '0');
  }

  const holding = isDown('KeyE') || touch.act;
  if (!holding) {
    shift.holdKey = null; shift.holdProgress = 0; shift.holdLock = false;
    return;
  }
  if (shift.holdLock || !cand || cand.blocked) return;
  if (shift.holdKey !== cand.key) { shift.holdKey = cand.key; shift.holdProgress = 0; }
  shift.holdProgress += dt / cand.seconds;
  el.promptRing.style.setProperty('--p', (clamp(shift.holdProgress, 0, 1) * 100).toFixed(1));
  audio.repairTick(clamp(shift.holdProgress, 0, 1));
  if (shift.holdProgress >= 1) {
    shift.holdProgress = 0; shift.holdKey = null; shift.holdLock = true;
    el.promptRing.style.setProperty('--p', '0');
    completeAction(cand);
  }
}

// ---------------------------------------------------------------------------
// Dinosaur simulation
// ---------------------------------------------------------------------------
let ropeLine = null;
function ensureRope() {
  if (ropeLine) return ropeLine;
  const pts = [];
  for (let i = 0; i < 10; i++) pts.push(new THREE.Vector3());
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.9 });
  ropeLine = new THREE.Line(geo, mat);
  ropeLine.frustumCulled = false;
  ropeLine.visible = false;
  scene.add(ropeLine);
  return ropeLine;
}

function updateRope() {
  let target = null;
  for (const d of dinos) if (d.state === 'returning') { target = d; break; }
  if (!target) { if (ropeLine) ropeLine.visible = false; return; }
  const rope = ensureRope();
  rope.visible = true;
  const attr = rope.geometry.attributes.position;
  const sx = rig.pos.x, sy = 2.15, sz = rig.pos.z;
  const ex = target.x, ey = target.group.position.y + target.def.height * 0.42, ez = target.z;
  const N = attr.count;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    attr.setXYZ(i, lerp(sx, ex, t), lerp(sy, ey, t) + Math.sin(t * Math.PI) * 0.5, lerp(sz, ez, t));
  }
  attr.needsUpdate = true;
}

function updateDinos(dt, time) {
  const s = rig.stats;
  for (const d of dinos) {
    const def = d.def;
    let moving = 0;
    d.biteAnim = Math.max(0, (d.biteAnim || 0) - dt * 1.8);

    if (d.state === 'contained') {
      const dx = d.tx - d.x, dz = d.tz - d.z;
      const dist = Math.hypot(dx, dz);
      d.eyeBoost = 0;
      if (d.wait > 0) {
        d.wait -= dt;
      } else if (dist < 0.55) {
        d.wait = 1.6 + Math.random() * 3.2;
        pickHomeTarget(d);
      } else {
        const step = Math.min(dist, def.speed * 0.55 * dt);
        d.x += (dx / dist) * step; d.z += (dz / dist) * step;
        d.heading += angDiff(Math.atan2(dx, dz), d.heading) * Math.min(1, dt * 4);
        moving = 0.55;
      }
      d.moveLerp += (moving - d.moveLerp) * Math.min(1, dt * 6);
      d.group.position.set(d.x, 0, d.z);
      d.group.rotation.y = d.heading;
      animateDino(d, d.moveLerp, dt, time);
      continue;
    }

    if (d.state === 'tranq') {
      d.eyeBoost = 0;
      d.moveLerp += (0 - d.moveLerp) * Math.min(1, dt * 6);
      if (d.sleepBeacon.group.visible) d.sleepBeacon.group.position.set(d.x, 0.05, d.z);
      d.group.position.set(d.x, 0, d.z);
      d.group.rotation.y = d.heading;
      animateDino(d, 0, dt, time);
      continue;
    }

    if (d.state === 'returning') {
      d.returnT += dt;
      const k = clamp(d.returnT / d.returnDur, 0, 1);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      d.x = lerp(d.returnFrom.x, d.returnTo.x, e);
      d.z = lerp(d.returnFrom.z, d.returnTo.z, e);
      d.eyeBoost = 0;
      d.group.position.set(d.x, Math.sin(k * Math.PI) * 2.8, d.z);
      d.group.rotation.y = d.heading;
      animateDino(d, 0.2, dt, time);
      if (k >= 1) {
        d.state = 'contained';
        d.x = d.returnTo.x; d.z = d.returnTo.z;
        d.group.position.set(d.x, 0, d.z);
        d.lying = false; d.dartsLeft = def.darts; d.attackCD = 0;
        d.wait = 1.2 + Math.random() * 2;
        pickHomeTarget(d);
        shift.recovered = (shift.recovered || 0) + 1;
        showToast(`<b>${def.name.toUpperCase()} SECURED</b> — BACK IN ${paddockOf(d).name}`, 'ok');
      }
      continue;
    }

    // ---- loose ----
    const dRig = dist2d(d.x, d.z, rig.pos.x, rig.pos.z);
    d.attackCD = Math.max(0, d.attackCD - dt);
    d.eyeBoost = def.aggressive ? Math.min(1, (d.eyeBoost || 0) + dt * 2.5) : 0;
    const chase = def.aggressive && dRig < def.detect;
    const flee = !def.aggressive && dRig < 10;

    if (chase) {
      if (dRig <= def.attackRange) {
        if (d.attackCD <= 0 && rig.hull > 0) {
          d.attackCD = 2.6; d.biteAnim = 1; d.roarAnim = 1;
          const dmg = def.damage * (1 - (s.damageReduction || 0));
          rig.hull = Math.max(0, rig.hull - dmg);
          rig.lastDamageAt = time;
          shift.damageFlash = 0.9;
          shift.camShake = Math.max(shift.camShake, 0.78);
          const kn = Math.atan2(rig.pos.x - d.x, rig.pos.z - d.z);
          rig.pos.x += Math.sin(kn) * 1.1; rig.pos.z += Math.cos(kn) * 1.1;
          rig.speed *= 0.35;
          audio.hurt();
          showFeedback('RIG HIT', `${def.name} — hull -${Math.round(dmg)}`, 'miss');
        }
        if (rig.hull <= 0) break;
      } else {
        const dx = rig.pos.x - d.x, dz = rig.pos.z - d.z;
        const step = Math.min(dRig, def.runSpeed * dt);
        d.x += (dx / dRig) * step; d.z += (dz / dRig) * step;
        d.heading += angDiff(Math.atan2(dx, dz), d.heading) * Math.min(1, dt * 5);
        moving = 1;
      }
    } else if (flee) {
      const a = Math.atan2(d.x - rig.pos.x, d.z - rig.pos.z);
      d.x += Math.sin(a) * def.runSpeed * dt;
      d.z += Math.cos(a) * def.runSpeed * dt;
      d.heading += angDiff(a, d.heading) * Math.min(1, dt * 5);
      moving = 1;
      if (d.wait <= 0) { pickLooseTarget(d); d.wait = 1.1; }
    } else {
      const dx = d.tx - d.x, dz = d.tz - d.z;
      const dist = Math.hypot(dx, dz);
      if (d.wait > 0) {
        d.wait -= dt;
      } else if (dist < 0.8) {
        d.wait = 1.2 + Math.random() * 2.6;
        pickLooseTarget(d);
      } else {
        const step = Math.min(dist, def.speed * 0.85 * dt);
        d.x += (dx / dist) * step; d.z += (dz / dist) * step;
        d.heading += angDiff(Math.atan2(dx, dz), d.heading) * Math.min(1, dt * 4);
        moving = 0.7;
      }
    }

    // stay on dry land and outside paddock fences
    _dv.set(d.x, 0, d.z);
    world.clampToIsland(_dv, 0.87);
    d.x = _dv.x; d.z = _dv.z;
    for (const pd of PADDOCK_DEFS) {
      const ddx = d.x - pd.x, ddz = d.z - pd.z;
      const dd = Math.hypot(ddx, ddz);
      const minR = pd.r + 1.0;
      if (dd < minR) {
        const nx = dd > 0.001 ? ddx / dd : 1, nz = dd > 0.001 ? ddz / dd : 0;
        d.x = pd.x + nx * minR; d.z = pd.z + nz * minR;
      }
    }
    if (d.beacon.group.visible) d.beacon.group.position.set(d.x, 0.05, d.z);

    d.moveLerp += (moving - d.moveLerp) * Math.min(1, dt * 6);
    d.group.position.set(d.x, 0, d.z);
    d.group.rotation.y = d.heading;
    animateDino(d, d.moveLerp, dt, time);
  }
}

// ---------------------------------------------------------------------------
// Rig driving, resources and collisions
// ---------------------------------------------------------------------------
function resolveRigCollisions(prevX, prevZ) {
  const p = rig.pos;
  let hit = 0;
  const push = (nx, nz, pen) => {
    if (pen <= 0) return;
    p.x += nx * pen; p.z += nz * pen;
    if (pen > hit) hit = pen;
  };

  if (world.clampToIsland(p, 0.925)) hit = Math.max(hit, 0.4);

  for (const b of COLLIDER_BOXES) {
    const dx = p.x - b.x, dz = p.z - b.z;
    const ox = b.hw + RIG_RADIUS - Math.abs(dx);
    const oz = b.hd + RIG_RADIUS - Math.abs(dz);
    if (ox > 0 && oz > 0) {
      if (ox < oz) push(Math.sign(dx) || 1, 0, ox);
      else push(0, Math.sign(dz) || 1, oz);
    }
  }
  for (const c of COLLIDER_CIRCLES) {
    const dx = p.x - c.x, dz = p.z - c.z;
    const d = Math.hypot(dx, dz), min = c.r + RIG_RADIUS;
    if (d < min) {
      const nx = d > 0.001 ? dx / d : 1, nz = d > 0.001 ? dz / d : 0;
      push(nx, nz, min - d);
    }
  }
  for (const pd of PADDOCK_DEFS) {
    const pad = world.getPaddock(pd.id);
    const dx = p.x - pd.x, dz = p.z - pd.z;
    const d = Math.hypot(dx, dz);
    const inner = pd.r - 0.35 - RIG_RADIUS;
    const outer = pd.r + 0.35 + RIG_RADIUS;
    if (d > inner && d < outer) {
      const ang = Math.atan2(dz, dx);
      if (pad && pad.breached && Math.abs(angDiff(ang, pad.breachAngle)) < 0.36) continue;
      const prevD = Math.hypot(prevX - pd.x, prevZ - pd.z);
      const nx = dx / (d || 1), nz = dz / (d || 1);
      if (prevD >= pd.r) push(nx, nz, outer - d);
      else push(-nx, -nz, d - inner);
    }
  }
  return hit;
}

function warnOnce(key, html, kind = 'warn') {
  if (shift[key]) return;
  shift[key] = true;
  showToast(html, kind);
  audio.alarm();
}

function updateDrive(dt) {
  const s = rig.stats;
  const throttle = clamp((isDown('KeyW', 'ArrowUp') ? 1 : 0) - (isDown('KeyS', 'ArrowDown') ? 1 : 0) - touch.joyY, -1, 1);
  const steerIn = clamp((isDown('KeyA', 'ArrowLeft') ? 1 : 0) - (isDown('KeyD', 'ArrowRight') ? 1 : 0) - touch.joyX, -1, 1);
  const brake = isDown('ShiftLeft', 'ShiftRight') || touch.brake;
  const engineOn = rig.fuel > 0;
  rig.onRoad = isOnRoad(rig.pos.x, rig.pos.z);
  if (rig.onRoad && !rig.wasOnRoad) {
    // crossing back onto pavement
  }
  rig.wasOnRoad = rig.onRoad;

  const maxFwd = s.maxSpeed * (rig.onRoad ? 1 : 0.62) * (rig.overheated ? 0.5 : 1);
  const accel = s.accel * (rig.onRoad ? 1 : 0.72) * (rig.overheated ? 0.55 : 1);

  if (brake) {
    rig.speed -= Math.sign(rig.speed) * Math.min(Math.abs(rig.speed), 20 * dt);
  } else if (engineOn && Math.abs(throttle) > 0.02) {
    if (rig.speed * throttle < 0) {
      rig.speed += Math.sign(throttle) * Math.min(Math.abs(rig.speed), (14 + Math.abs(throttle) * 4) * dt);
    } else {
      const maxV = throttle > 0 ? maxFwd : maxFwd * 0.42;
      const rate = accel * (0.6 + 0.4 * Math.abs(throttle)) * (throttle < 0 ? 0.85 : 1) * dt;
      if (Math.abs(rig.speed) < maxV) rig.speed += Math.sign(throttle) * rate;
      else rig.speed += (Math.sign(throttle) * maxV - rig.speed) * Math.min(1, dt * 3.2);
    }
  } else {
    const drag = (0.8 + Math.abs(rig.speed) * 0.14 + (rig.onRoad ? 0 : 0.9)) * dt;
    rig.speed -= Math.sign(rig.speed) * Math.min(Math.abs(rig.speed), drag);
  }
  if (Math.abs(rig.speed) < 0.015 && Math.abs(throttle) < 0.02) rig.speed = 0;

  const speedNorm = clamp(Math.abs(rig.speed) / Math.max(4, s.maxSpeed), 0, 1);
  if (rig.speed > maxFwd) rig.speed += (maxFwd - rig.speed) * Math.min(1, dt * 3);
  if (rig.speed < -maxFwd * 0.45) rig.speed += (-maxFwd * 0.45 - rig.speed) * Math.min(1, dt * 3);

  const steerSpeed = clamp(Math.abs(rig.speed) / 3.0, 0, 1);
  const dir = rig.speed >= 0 ? 1 : -1;
  rig.heading += steerIn * s.handling * steerSpeed * dir * (rig.onRoad ? 1 : 0.8) * 1.15 * dt;
  if (rig.heading > Math.PI * 2) rig.heading -= Math.PI * 2;
  if (rig.heading < -Math.PI * 2) rig.heading += Math.PI * 2;
  rig.steerVis += (steerIn - rig.steerVis) * Math.min(1, dt * 8);
  rig.steer = steerIn;

  // integrate + collide
  const prevX = rig.pos.x, prevZ = rig.pos.z;
  rig.pos.x += Math.sin(rig.heading) * rig.speed * dt;
  rig.pos.z += Math.cos(rig.heading) * rig.speed * dt;
  const hit = resolveRigCollisions(prevX, prevZ);
  if (hit > 0.03) {
    const impact = Math.abs(rig.speed);
    rig.speed *= 0.8;
    if (impact > 4.4 && simTime - lastBumpAt > 0.65) {
      lastBumpAt = simTime;
      const dmg = clamp((impact - 3) * 0.55, 0.8, 9) * (1 - s.damageReduction);
      rig.hull = Math.max(0, rig.hull - dmg);
      rig.lastDamageAt = simTime;
      shift.camShake = Math.max(shift.camShake, 0.34);
      shift.damageFlash = Math.max(shift.damageFlash || 0, 0.35);
      rig.speed *= -0.2;
      audio.deny();
      showFeedback('IMPACT', `Hull -${Math.max(1, Math.round(dmg))}`, 'miss');
    }
  }

  // ---- lights ----
  const hasLights = s.lights > 0 && rig.battery > 0.25;
  const wantLights = hasLights && (rig.lightsManual === null ? shift.storm > 0.34 : rig.lightsManual);
  rig.lights = wantLights;
  rig.lightsLevel += ((wantLights ? 1 : 0) - rig.lightsLevel) * Math.min(1, dt * 6);
  if (rig.mesh) {
    rig.mesh.spot.intensity = rig.lightsLevel * 480;
    rig.mesh.lensMats.forEach((m) => { m.emissiveIntensity = 0.3 + rig.lightsLevel * 3.6; });
    const medActive = shift.incidents.some((i) => i.type === 'med');
    rig.mesh.strobeMats.forEach((m) => {
      m.emissiveIntensity = medActive ? 1.4 + 2.2 * Math.abs(Math.sin(simTime * 8)) : 0.75 + 0.25 * Math.sin(simTime * 2.1);
    });
  }

  // ---- fuel / battery ----
  const throttleAbs = Math.abs(throttle);
  const load = throttleAbs * (0.5 + speedNorm * 0.7) * (rig.onRoad ? 1 : 1.25);
  const fuelBefore = rig.fuel;
  rig.fuel = Math.max(0, rig.fuel - dt * (0.018 + load * 0.68 + Math.abs(rig.speed) * 0.004));
  if (fuelBefore > 0 && rig.fuel <= 0) {
    audio.deny();
    showToast('<b>OUT OF FUEL</b> — ENGINE DEAD. HOLD E AT THE SERVICE BAY TO REFUEL', 'bad');
    showFeedback('ENGINE DEAD', 'Out of fuel', 'miss');
  }
  rig.battery = Math.max(0, rig.battery - dt * (0.028 + rig.lightsLevel * 0.17));

  // ---- engine temperature ----
  const effCoolers = 1 + s.coolers * 0.4;
  const heat = throttleAbs * (0.55 + s.heatFactor * 1.05) * (0.65 + 0.35 * speedNorm) * (rig.onRoad ? 1 : 1.2)
    + Math.max(0, Math.abs(rig.speed) - 7) * 0.12;
  const cool = (0.35 + (rig.temp - 40) * 0.012) * effCoolers * (1 + rig.lightsLevel * 0.12);
  rig.temp = clamp(rig.temp + (heat - cool) * dt * 3.0, 40, 150);
  if (!rig.overheated && rig.temp >= 116) {
    rig.overheated = true;
    showToast('<b>ENGINE OVERHEATED</b> — EASE OFF THE THROTTLE OR FIT COOLERS', 'bad');
    audio.alarm();
  } else if (rig.overheated && rig.temp <= 98) {
    rig.overheated = false;
    showToast('<b>ENGINE TEMPERATURE NORMAL</b> — FULL POWER RESTORED', 'ok');
  }
  if (rig.overheated) rig.hull = Math.max(0, rig.hull - dt * 2.4 * (1 - s.damageReduction * 0.5));

  // ---- warnings ----
  if (rig.fuel > 0 && rig.fuel / s.fuelCap < 0.22) warnOnce('warnedFuel', '<b>FUEL LOW</b> — REFUEL AT THE HQ SERVICE BAY');
  if (rig.battery / s.batteryCap < 0.2) warnOnce('warnedBattery', '<b>BATTERY LOW</b> — LIGHTS AND TURRET WILL SOON CUT OUT');
  if (rig.temp > 104) warnOnce('warnedTemp', '<b>ENGINE RUNNING HOT</b> — EASE OFF OR FIT COOLERS');
  if (rig.hull / s.maxHp < 0.3) warnOnce('warnedHull', '<b>HULL CRITICAL</b> — REPAIR AT THE HQ SERVICE BAY', 'bad');

  // ---- visuals ----
  rig.bob += dt * (4 + speedNorm * 15);
  const bobY = Math.sin(rig.bob) * 0.022 * speedNorm * (rig.onRoad ? 1 : 1.7)
    + (rig.overheated ? Math.sin(simTime * 38) * 0.012 : 0);
  if (rig.mesh) {
    rig.mesh.root.position.set(rig.pos.x, bobY, rig.pos.z);
    rig.mesh.root.rotation.y = rig.heading;
    const body = rig.mesh.body;
    body.rotation.z += (-rig.steerVis * speedNorm * 0.055 - body.rotation.z) * Math.min(1, dt * 7);
    const pitch = (throttle > 0 ? -0.014 : throttle < 0 ? 0.012 : 0) * speedNorm;
    body.rotation.x += (pitch - body.rotation.x) * Math.min(1, dt * 5);
    const spin = (rig.speed * dt) / 0.45;
    rig.mesh.wheels.forEach((w) => {
      w.spin.rotation.x += spin;
      if (w.front) w.steer.rotation.y = rig.steerVis * 0.42;
    });
    rig.mesh.fans.forEach((f, i) => {
      f.rotation.y += dt * (6 + speedNorm * 18 + (rig.temp > 92 ? 16 : 0)) * (i % 2 ? -1 : 1);
    });
    rig.turretKick = Math.max(0, (rig.turretKick || 0) - dt * 5);
    if (rig.mesh.turretHead) {
      // tiny recoil slide
      rig.mesh.turretHead.position.z = -(rig.turretKick || 0) * 0.12;
    }
  }
}

// ---------------------------------------------------------------------------
// Shift simulation tick
// ---------------------------------------------------------------------------
function simulateShift(dt, time) {
  const s = rig.stats;
  shift.elapsed += dt;
  shift.timeLeft = Math.max(0, SHIFT_DURATION - shift.elapsed);
  shift.damageFlash = Math.max(0, (shift.damageFlash || 0) - dt * 1.9);
  shift.camShake = Math.max(0, shift.camShake - dt * 1.7);
  shift.storm += (stormAt(shift.elapsed) - shift.storm) * Math.min(1, dt * 1.5);

  updateDrive(dt);
  if (rig.hull <= 0) { finishShift('rig'); return; }

  updateTurret(dt);
  updateDarts(dt);
  updateDinos(dt, time);
  updateRope();
  if (rig.hull <= 0) { finishShift('rig'); return; }

  updateIncidentSpawns();
  updateIncidentsLive(dt);
  if (state.mode !== 'shift') return;
  updateAction(dt);

  if (shift.integrity <= 0) { shift.integrity = 0; finishShift('integrity'); return; }
  if (shift.timeLeft <= 0) { finishShift('time'); return; }
  if (rig.hull <= 0) { finishShift('rig'); return; }

  // beacons
  for (const inc of shift.incidents) {
    if (!inc.beacon) continue;
    if (inc.type === 'dino') {
      const d = dinos.find((x) => x.def.id === inc.dinoId);
      if (d) {
        const loose = d.state === 'loose';
        inc.beacon.group.visible = loose;
        if (loose) inc.beacon.group.position.set(d.x, 0.05, d.z);
      }
    }
    if (inc.beacon.group.visible) updateBeacon(inc.beacon, time, inc.type === 'dino' ? 1.5 : 1, inc.type === 'dino' ? 1 : 0);
  }
  if (serviceBeacon && serviceBeacon.group.visible) updateBeacon(serviceBeacon, time, 0.75, 0);
  for (const d of dinos) {
    if (d.beacon.group.visible) updateBeacon(d.beacon, time, 1.5, 1);
    if (d.sleepBeacon.group.visible) updateBeacon(d.sleepBeacon, time, 0.8, 0);
  }

  updateShiftCamera(dt, false);
  updateShiftHUD(dt, false);

  const thr = rig.fuel > 0 ? clamp((isDown('KeyW', 'ArrowUp') ? 1 : 0) - (isDown('KeyS', 'ArrowDown') ? 1 : 0) - touch.joyY, -1, 1) : 0;
  audio.setEngine(true, clamp(Math.abs(rig.speed) / Math.max(4, s.maxSpeed), 0, 1), thr, rig.onRoad ? 0.2 : 0.7);
  audio.setRain(shift.storm * 0.95);
  applyOverlay(shift.storm * 0.62, (world.env.flash || 0) * 0.75, shift.damageFlash || 0);
}

// ---------------------------------------------------------------------------
// Cameras
// ---------------------------------------------------------------------------
function updateShiftCamera(dt, snap) {
  const s = shift;
  const speedNorm = clamp(Math.abs(rig.speed) / 11, 0, 1);
  if (simTime - (s.lastLookAt ?? -99) > 2.2 && Math.abs(rig.speed) > 1.2) {
    s.camYaw += angDiff(0, s.camYaw) * Math.min(1, dt * 1.5);
  }
  const dist = s.camDist + speedNorm * 1.8;
  const angle = rig.heading + Math.PI + s.camYaw;
  const cp = Math.cos(s.camPitch), sp = Math.sin(s.camPitch);
  const desired = _v1.set(
    rig.pos.x + Math.sin(angle) * dist * cp,
    2.0 + dist * sp,
    rig.pos.z + Math.cos(angle) * dist * cp
  );
  if (desired.y < 1.7) desired.y = 1.7;
  if (snap || s.snapCam) { s.camPos.copy(desired); s.snapCam = false; }
  else s.camPos.lerp(desired, 1 - Math.exp(-dt * 5.5));
  camera.position.copy(s.camPos);
  const target = _v2.set(
    rig.pos.x + Math.sin(rig.heading) * 2.4,
    1.85 + speedNorm * 0.3,
    rig.pos.z + Math.cos(rig.heading) * 2.4
  );
  camera.lookAt(target);
  if (s.camShake > 0.001) {
    camera.rotation.z += (Math.random() - 0.5) * s.camShake * 0.05;
    camera.rotation.x += (Math.random() - 0.5) * s.camShake * 0.028;
  }
}

function updateTitleCamera(dt, time) {
  const a = time * 0.032 + 0.55;
  camera.position.set(Math.sin(a) * 238, 84 + Math.sin(time * 0.1) * 6, Math.cos(a) * 226 + ISLAND.cz);
  camera.lookAt(-8, 6, ISLAND.cz - 10);
}

function updateResultCamera(dt, time) {
  const a = time * 0.09 + rig.heading + Math.PI * 0.85;
  const R = 15.5;
  camera.position.set(rig.pos.x + Math.sin(a) * R, 6.8 + Math.sin(time * 0.3) * 0.8, rig.pos.z + Math.cos(a) * R);
  camera.lookAt(rig.pos.x, 2.0, rig.pos.z);
}

const garagePanelEl = document.querySelector('.garage-panel');

function updateGarageCamera(dt) {
  if (!previewRig) { camera.position.set(0, 106, -155); camera.lookAt(0, 101.3, -170); return; }
  garageCam.idle += dt;
  if (!garageCam.dragging && garageCam.idle > 1.4) garageCam.yaw += dt * 0.14;
  const w = window.innerWidth, h = window.innerHeight;
  const mobile = w <= 900;
  const landMobile = mobile && w > h && h <= 540;
  const target = _v1.set(0, 101.25, -170);
  // Fit the whole rig into the free area beside (desktop / short landscape) or above (portrait) the build panel.
  const pr = garagePanelEl ? garagePanelEl.getBoundingClientRect() : null;
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  const zoom = garageCam.dist / 14.2;
  let dist, offX = 0, offY = 0;
  if (landMobile) {
    const panelRight = pr ? pr.right : w * 0.64 + 8;
    const freeW = Math.max(120, w - panelRight - 6);
    const fit = clamp(8.7 * h / (2 * tanHalf * freeW * 0.92), 16, 90);
    dist = fit * zoom;
    offX = -((panelRight + w) / 2 - w / 2);
  } else if (mobile) {
    const freeTop = pr ? Math.max(140, pr.top - 4) : h * 0.34;
    const fit = clamp(8.7 * h / (2 * tanHalf * freeTop * 0.72), 16, 90);
    dist = fit * zoom;
    offY = h / 2 - freeTop * 0.55;
  } else {
    const panelRight = pr ? pr.right : w * 0.63;
    const freeW = Math.max(180, w - panelRight - 10);
    const fit = clamp(8.7 * h / (2 * tanHalf * freeW * 0.86), 14, 56);
    dist = fit * zoom;
    offX = -((panelRight + w) / 2 - w / 2);
  }
  const cp = Math.cos(garageCam.pitch), sp = Math.sin(garageCam.pitch);
  camera.position.set(
    target.x + Math.sin(garageCam.yaw) * cp * dist,
    target.y + sp * dist,
    target.z + Math.cos(garageCam.yaw) * cp * dist
  );
  camera.lookAt(target);
  camera.setViewOffset(w, h, offX, offY, w, h);
}

// ---------------------------------------------------------------------------
// HUD + minimap
// ---------------------------------------------------------------------------
function updateAlertUI() {
  const px = rig.pos.x, pz = rig.pos.z;
  let best = null;
  const consider = (prio, dist, data) => {
    if (!best || prio < best.prio || (prio === best.prio && dist < best.dist)) best = { prio, dist, ...data };
  };
  for (const inc of shift.incidents) {
    if (inc.type === 'dino') {
      const d = dinos.find((x) => x.def.id === inc.dinoId);
      if (!d) continue;
      const dist = dist2d(px, pz, d.x, d.z);
      if (d.state === 'loose') {
        consider(0, dist, { icon: 'dino', color: '#ff4b3e', title: 'DINO LOOSE', sub: `${d.def.name} · ${paddockOf(d).name} — tranq, then winch` });
      } else if (d.state === 'tranq') {
        consider(4, dist, { icon: 'sleep', color: '#48d7d0', title: 'DINO SEDATED', sub: `${d.def.name} — hold E beside it to winch home` });
      }
    } else if (inc.type === 'fence') {
      consider(1, dist2d(px, pz, inc.x, inc.z), { icon: 'fence', color: '#ffb02e', title: 'FENCE BREACH', sub: `${inc.name} — hold E at the breach` });
    } else if (inc.type === 'power') {
      consider(2, dist2d(px, pz, inc.x, inc.z), { icon: 'power', color: '#ffe14a', title: 'GRID FAILURE', sub: 'Restart the console at Power Station' });
    } else if (inc.type === 'med') {
      consider(3, dist2d(px, pz, inc.x, inc.z), { icon: 'med', color: '#48d7d0', title: 'GUEST INJURED', sub: `${inc.label} — stabilize with the med bay` });
    }
  }
  const openCount = shift.incidents.filter((i) => i.type !== 'dino').length + dinos.filter((d) => d.state === 'loose').length;

  if (!best) {
    ui.hudAlert.classList.add('idle');
    ui.hudAlert.classList.remove('active');
    ui.hudAlert.style.setProperty('--ac', '#9bb0ab');
    ui.alertIcon.innerHTML = ICONS.idle;
    ui.alertTitle.textContent = 'ALL CLEAR';
    ui.alertCount.textContent = '';
    ui.alertSub.textContent = 'Patrol Isla Nublar — keep the park secure';
    ui.alertDist.textContent = '—';
    return;
  }
  ui.hudAlert.classList.remove('idle');
  ui.hudAlert.classList.add('active');
  ui.hudAlert.style.setProperty('--ac', best.color);
  ui.alertIcon.innerHTML = ICONS[best.icon] || ICONS.idle;
  ui.alertTitle.textContent = best.title;
  ui.alertCount.textContent = openCount > 0 ? `${openCount} OPEN` : '';
  ui.alertSub.textContent = best.sub;
  ui.alertDist.textContent = `${Math.max(0, Math.round(best.dist))}M`;
}

let _miniAcc = 0;
function updateShiftHUD(dt, force = false) {
  if (!ui.ready) return;
  const s = rig.stats;
  ui.hudShift.textContent = pad2(state.shiftNum);

  const tl = Math.max(0, shift.timeLeft);
  const clockTxt = `${pad2(Math.floor(tl / 60))}:${pad2(Math.floor(tl % 60))}`;
  if (ui.hudClock.textContent !== clockTxt) ui.hudClock.textContent = clockTxt;
  ui.hudClock.classList.toggle('low', tl <= 20);

  let phase;
  if (shift.integrity <= 25) phase = 'CODE RED';
  else if (!shift.gridPowered) phase = 'GRID DOWN';
  else if (shift.storm < 0.3) phase = 'STORM WATCH';
  else if (shift.storm < 0.55) phase = 'STORM CELL';
  else if (shift.storm < 0.8) phase = 'HEAVY STORM';
  else phase = 'STORM PEAK';
  ui.hudPhase.textContent = phase;

  const integ = clamp(shift.integrity, 0, 100);
  ui.hudIntegrity.textContent = `${Math.ceil(integ)}%`;
  ui.integrityBar.style.width = `${integ.toFixed(1)}%`;
  ui.integrityBox.classList.toggle('warn', integ < 55 && integ >= 28);
  ui.integrityBox.classList.toggle('danger', integ < 28);

  ui.tSpeed.textContent = String(Math.round(Math.abs(rig.speed) * 3.6));
  ui.tSurface.textContent = rig.onRoad ? 'ON ROAD' : 'OFF-ROAD';
  ui.tSurface.classList.toggle('offroad', !rig.onRoad);

  const fuelPct = clamp(rig.fuel / s.fuelCap, 0, 1) * 100;
  ui.barFuel.style.width = `${fuelPct.toFixed(1)}%`;
  ui.valFuel.textContent = `${Math.ceil(rig.fuel)}L`;
  ui.rowFuel.classList.toggle('warn', fuelPct < 22);

  const batPct = clamp(rig.battery / s.batteryCap, 0, 1) * 100;
  ui.barBattery.style.width = `${batPct.toFixed(1)}%`;
  ui.valBattery.textContent = String(Math.round(rig.battery));
  ui.rowBattery.classList.toggle('warn', batPct < 20);

  const tempPct = clamp((rig.temp - 40) / 100, 0, 1) * 100;
  ui.barTemp.style.width = `${tempPct.toFixed(1)}%`;
  ui.valTemp.textContent = `${Math.round(rig.temp)}°`;
  ui.rowTemp.classList.toggle('hot', rig.temp > 100 && !rig.overheated);
  ui.rowTemp.classList.toggle('warn', rig.overheated);

  const hullPct = clamp(rig.hull / Math.max(1, s.maxHp), 0, 1) * 100;
  ui.barHull.style.width = `${hullPct.toFixed(1)}%`;
  ui.valHull.textContent = String(Math.max(0, Math.ceil(rig.hull)));
  ui.rowHull.classList.toggle('warn', hullPct < 30);

  // chips
  const medActive = shift.incidents.some((i) => i.type === 'med');
  const anyTranq = dinos.some((d) => d.state === 'tranq');
  const winchReady = dinos.some((d) => d.state === 'tranq' && dist2d(rig.pos.x, rig.pos.z, d.x, d.z) < 6.6);
  ui.valDarts.textContent = `${rig.darts}/${s.dartCap}`;
  ui.chipTurret.classList.toggle('active', !!rig.targetDino && rig.darts > 0);
  ui.chipTurret.classList.toggle('warn', rig.darts === 0);
  ui.chipWinch.classList.toggle('active', winchReady || dinos.some((d) => d.state === 'returning'));
  ui.chipMed.classList.toggle('active', medActive);
  ui.chipLights.classList.toggle('on', rig.lights && rig.lightsManual === null);
  ui.chipLights.classList.toggle('active', rig.lightsManual !== null);

  updateAlertUI();

  _miniAcc += dt;
  if (force || _miniAcc >= 0.075) { _miniAcc = 0; drawMinimap(simTime); }
}

function drawMinimap(time) {
  const ctx = ui.minimapCtx;
  if (!ctx) return;
  const W = MM[0], H = MM[1];
  const cx = W / 2, cy = H / 2;
  const sx = W / (ISLAND.rx * 2.14), sz = H / (ISLAND.rz * 2.2);
  const mx = (x) => cx + x * sx;
  const mz = (z) => cy + (z - ISLAND.cz) * sz;

  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0c2229'); bg.addColorStop(1, '#061018');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(120,217,209,0.07)'; ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 56) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 30; y < H; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  // island landmass
  ctx.beginPath();
  ctx.ellipse(cx, cy, ISLAND.rx * sx, ISLAND.rz * sz, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#12332c'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,190,160,0.42)'; ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy, ISLAND.rx * sx * 0.8, ISLAND.rz * sz * 0.8, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(40,86,62,0.35)'; ctx.fill();

  // roads
  ctx.strokeStyle = 'rgba(220,206,160,0.4)'; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const r of ROADS) {
    ctx.beginPath();
    r.pts.forEach(([x, z], i) => { if (i === 0) ctx.moveTo(mx(x), mz(z)); else ctx.lineTo(mx(x), mz(z)); });
    ctx.stroke();
  }

  // paddocks
  for (const p of PADDOCK_DEFS) {
    const pc = world.getPaddock(p.id);
    const breached = !!(pc && pc.breached);
    const powered = pc ? pc.powered : true;
    ctx.beginPath();
    ctx.ellipse(mx(p.x), mz(p.z), p.r * sx, p.r * sz, 0, 0, Math.PI * 2);
    ctx.fillStyle = breached ? 'rgba(255,120,40,0.14)' : 'rgba(142,224,106,0.07)';
    ctx.fill();
    ctx.lineWidth = breached ? 2.6 : 1.8;
    ctx.strokeStyle = breached ? '#ff9640' : powered ? 'rgba(255,196,90,0.62)' : 'rgba(130,140,138,0.38)';
    ctx.stroke();
    if (breached && pc && pc.breachAngle !== undefined) {
      const bx = p.x + Math.cos(pc.breachAngle) * p.r, bz = p.z + Math.sin(pc.breachAngle) * p.r;
      ctx.beginPath(); ctx.arc(mx(bx), mz(bz), 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffb02e'; ctx.fill();
    }
  }

  // buildings
  const rect = (x, z, w, d, fill, stroke) => {
    const x0 = mx(x - w / 2), z0 = mz(z - d / 2), ww = w * sx, dd = d * sz;
    ctx.fillStyle = fill; ctx.fillRect(x0, z0, ww, dd);
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.strokeRect(x0, z0, ww, dd); }
  };
  rect(LOCATIONS.garage.x, LOCATIONS.garage.z, 15, 8.6, 'rgba(226,214,188,0.62)', 'rgba(255,220,170,0.4)');
  rect(LOCATIONS.visitor.x, LOCATIONS.visitor.z + 1.0, 20, 9.5, 'rgba(226,214,188,0.62)', 'rgba(255,220,170,0.4)');
  rect(LOCATIONS.power.x, LOCATIONS.power.z, 13.8, 8.2, 'rgba(226,214,188,0.58)', 'rgba(255,220,170,0.4)');
  // visitor plaza
  ctx.beginPath(); ctx.arc(mx(PLAZA_X), mz(PLAZA_Z), 6.8 * sx, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(200,190,165,0.28)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,170,0.42)'; ctx.lineWidth = 1.4; ctx.stroke();
  // aviary dome
  ctx.beginPath(); ctx.arc(mx(LOCATIONS.aviary.x), mz(LOCATIONS.aviary.z), 10.4 * sx, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(72,215,208,0.12)'; ctx.fill();
  ctx.strokeStyle = 'rgba(114,226,220,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  // helipad
  ctx.beginPath(); ctx.arc(mx(LOCATIONS.helipad.x), mz(LOCATIONS.helipad.z), 4.8 * sx, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(120,160,170,0.22)'; ctx.fill();
  ctx.strokeStyle = 'rgba(160,210,215,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();

  // service point
  ctx.beginPath(); ctx.arc(mx(SERVICE_POINT.x), mz(SERVICE_POINT.z), 4.4, 0, Math.PI * 2);
  ctx.fillStyle = '#9bd46a'; ctx.fill();
  ctx.strokeStyle = 'rgba(155,212,106,0.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(mx(SERVICE_POINT.x), mz(SERVICE_POINT.z), 8 + Math.sin(time * 3) * 1.6, 0, Math.PI * 2); ctx.stroke();

  // contained / sedated dinos
  for (const d of dinos) {
    if (d.state === 'contained') {
      ctx.beginPath(); ctx.arc(mx(d.x), mz(d.z), 2.3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(160,230,140,0.55)'; ctx.fill();
    } else if (d.state === 'tranq') {
      const pulse = 0.5 + 0.5 * Math.sin(time * 5 + d.seed);
      ctx.beginPath(); ctx.arc(mx(d.x), mz(d.z), 5 + pulse * 2.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(72,215,208,0.6)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(mx(d.x), mz(d.z), 3.6, 0, Math.PI * 2);
      ctx.fillStyle = '#48d7d0'; ctx.fill();
    }
  }

  // incidents
  for (const inc of shift.incidents) {
    let ix = inc.x, iz = inc.z, color = '#ffb02e', big = 1;
    if (inc.type === 'dino') {
      const d = dinos.find((x) => x.def.id === inc.dinoId);
      if (!d || d.state !== 'loose') continue;
      ix = d.x; iz = d.z; color = '#ff4b3e'; big = 1.45;
    } else if (inc.type === 'fence') color = '#ffb02e';
    else if (inc.type === 'power') color = '#ffe14a';
    else if (inc.type === 'med') color = '#48d7d0';
    const px = mx(ix), pz = mz(iz);
    const pulse = (time * 0.9 + inc.id * 0.37) % 1;
    ctx.beginPath(); ctx.arc(px, pz, (6 + pulse * 13) * big, 0, Math.PI * 2);
    ctx.strokeStyle = color; ctx.globalAlpha = (1 - pulse) * 0.75; ctx.lineWidth = 2.2; ctx.stroke(); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(px, pz, 5.2 * big, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#07151a'; ctx.stroke();
  }

  // rig arrow
  ctx.save();
  ctx.translate(mx(rig.pos.x), mz(rig.pos.z));
  ctx.rotate(Math.atan2(Math.sin(rig.heading), -Math.cos(rig.heading)));
  ctx.shadowColor = 'rgba(255,255,255,0.85)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(7, 8); ctx.lineTo(0, 4.4); ctx.lineTo(-7, 8); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 1.5; ctx.strokeStyle = '#0a171b'; ctx.stroke();
  ctx.restore();

  // frame corners
  ctx.strokeStyle = 'rgba(255,196,110,0.55)'; ctx.lineWidth = 2.4;
  const L = 14;
  [[8, 8, 1, 1], [W - 8, 8, -1, 1], [8, H - 8, 1, -1], [W - 8, H - 8, -1, -1]].forEach(([x, y, dx, dy]) => {
    ctx.beginPath(); ctx.moveTo(x + dx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * L); ctx.stroke();
  });
}

function clearTransientFX() {
  for (const p of shift.pendingDarts) {
    scene.remove(p.line); p.line.geometry.dispose(); p.line.material.dispose();
  }
  shift.pendingDarts.length = 0;
  for (const t of shift.tracers) {
    scene.remove(t.line); t.line.geometry.dispose(); t.line.material.dispose();
  }
  shift.tracers.length = 0;
  if (ropeLine) ropeLine.visible = false;
}

function finishShift(reason) {
  if (state.mode !== 'shift') return;
  const shiftNum = state.shiftNum;
  const success = reason === 'time';
  const s = rig.stats || state.stats;

  const contract = success ? 650 : 140;
  const integrityBonus = success ? Math.round(clamp(shift.integrity, 0, 100) * 5) : 0;
  const earned = shift.rewards + contract + integrityBonus;
  state.bank += earned;

  const hullPct = Math.round(clamp(rig.hull / Math.max(1, s.maxHp), 0, 1) * 100);
  const resolved = shift.resolved;
  const recovered = shift.recovered || 0;
  const score = clamp(shift.integrity, 0, 100) * 0.62 + Math.min(38, resolved * 4.5) + (success ? 12 : 0);
  const grade = score >= 90 ? 'S' : score >= 78 ? 'A' : score >= 62 ? 'B' : score >= 45 ? 'C' : 'D';
  const gradeColor = { S: '#ffd24a', A: '#8ee06a', B: '#48d7d0', C: '#ffb02e', D: '#ff6a55' }[grade];

  state.mode = 'result';
  state.paused = false;
  state.rigSerial++;
  state.shiftNum++;
  shift.endReason = reason;
  shift.result = { earned, contract, integrityBonus, grade, score, success, hullPct, reason, resolved, recovered };

  const copy = {
    time: { kicker: `SHIFT ${pad2(shiftNum)} REPORT`, title: 'STORM SURVIVED', sub: 'Dawn breaks over Isla Nublar. The park held through the night.' },
    integrity: { kicker: `SHIFT ${pad2(shiftNum)} · INCIDENT REPORT`, title: 'CONTAINMENT LOST', sub: 'The dinosaurs overran the park before the storm passed.' },
    rig: { kicker: `SHIFT ${pad2(shiftNum)} · INCIDENT REPORT`, title: 'RIG DISABLED', sub: 'The response truck is out of action. The rangers fall back on foot.' },
  }[reason] || { kicker: `SHIFT ${pad2(shiftNum)} REPORT`, title: 'SHIFT OVER', sub: 'The night shift has ended.' };

  $('resKicker').textContent = copy.kicker;
  $('resTitle').textContent = copy.title;
  $('resSub').textContent = copy.sub;
  ui.resGrade.style.setProperty('--gc', gradeColor);
  ui.gradeSpan.textContent = grade;

  const stat = (label, value, cls, small) => `<div class="res-stat"><span>${label}</span><strong class="${cls}">${value}</strong><small>${small}</small></div>`;
  const paySub = success
    ? `${money(contract)} contract${integrityBonus ? ` · ${money(integrityBonus)} integrity bonus` : ''}`
    : `${money(contract)} retainer · ${money(shift.rewards)} call bonuses`;
  ui.resStats.innerHTML = [
    stat('PARK INTEGRITY', `${Math.round(clamp(shift.integrity, 0, 100))}%`, shift.integrity >= 70 ? 'good' : shift.integrity >= 40 ? 'amber' : 'bad', 'Shift-end reserve'),
    stat('CALLS RESOLVED', String(resolved), resolved >= 6 ? 'good' : 'amber', `${money(shift.rewards)} in call bonuses`),
    stat('DINOS RECOVERED', String(recovered), recovered > 0 ? 'good' : 'amber', 'Winched back to paddocks'),
    stat('SHIFT PAYOUT', `+${money(earned)}`, 'amber', paySub),
    stat('RIG CONDITION', `${hullPct}%`, hullPct >= 60 ? 'good' : hullPct >= 30 ? 'amber' : 'bad', `Hull ${Math.max(0, Math.round(rig.hull))} / ${s.maxHp}`),
    stat('BANK BALANCE', money(state.bank), 'good', 'Available for rig upgrades'),
  ].join('');
  ui.resPrimary.textContent = success ? 'NEXT SHIFT' : 'REDEPLOY RIG';
  ui.resSecondary.textContent = 'VEHICLE BAY';
  ui.resTertiary.textContent = 'NEW RUN';

  clearTransientFX();
  for (const d of dinos) {
    if (d.state === 'returning') {
      d.state = 'contained';
      d.x = d.returnTo.x; d.z = d.returnTo.z;
      d.group.position.set(d.x, 0, d.z);
      d.lying = false;
    }
  }
  shift.holdKey = null; shift.holdProgress = 0; shift.holdCandidate = null; shift.holdLock = true;

  setBeaconsVisible(false);
  el.actionPrompt.classList.add('hidden');
  el.shotFeedback.classList.remove('show');
  el.pause.classList.add('hidden');
  closeGuideSilent();
  el.hud.classList.add('hidden');
  el.result.classList.remove('hidden');
  document.body.dataset.mode = 'result';
  resetCameraFor('result');
  clearKeys();
  touch.brake = false; touch.act = false; touch.joyX = 0; touch.joyY = 0;
  resetJoystickUI();
  audio.setEngine(false, 0, 0, 0);
  audio.setRain(0);
  if (success) audio.success(); else audio.fail();
  applyOverlay(shift.storm * 0.35, 0, 0);
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
function frame() {
  requestAnimationFrame(frame);
  if (!world || !clock) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  simTime += dt;
  const time = simTime;

  if (state.mode === 'title') {
    updateTitleCamera(dt, time);
    world.update(dt, time, { mode: 'title', storm: 0, focus: { x: 0, z: 0 }, camera, gridPowered: true });
    applyOverlay(0, 0, 0);
    audio.setEngine(false, 0, 0, 0);
    audio.setRain(0);
    if (rig.mesh) rig.mesh.spot.intensity = 0;
  } else if (state.mode === 'garage') {
    updateGarageCamera(dt);
    world.update(dt, time, { mode: 'garage', storm: 0, focus: { x: 0, z: -170 }, camera, gridPowered: true });
    applyOverlay(0, 0, 0);
    if (previewRig) {
      const med = state.layout.includes('M');
      previewRig.strobeMats.forEach((m) => { m.emissiveIntensity = med ? 1.4 + 1.8 * Math.abs(Math.sin(time * 5)) : 1.0; });
      previewRig.fans.forEach((f, i) => { f.rotation.y += dt * 8 * (i % 2 ? -1 : 1); });
    }
    audio.setEngine(false, 0, 0, 0);
    audio.setRain(0);
  } else if (state.mode === 'shift') {
    if (!state.paused) simulateShift(dt, time);
    const storm = shift.storm;
    world.update(state.paused ? 0 : dt, time, {
      mode: 'island', storm,
      focus: { x: rig.pos.x, z: rig.pos.z },
      camera,
      threats: dinos.filter((d) => d.state === 'loose'),
      gridPowered: shift.gridPowered,
    });
    if (!state.paused) applyOverlay(storm * 0.62, (world.env.flash || 0) * 0.75, shift.damageFlash || 0);
  } else if (state.mode === 'result') {
    updateResultCamera(dt, time);
    world.update(dt, time, {
      mode: 'island', storm: shift.storm,
      focus: { x: rig.pos.x, z: rig.pos.z },
      camera, threats: [], gridPowered: shift.gridPowered,
    });
    for (const d of dinos) animateDino(d, 0.05, dt, time);
    applyOverlay(shift.storm * 0.35, (world.env.flash || 0) * 0.5, 0);
    audio.setRain(shift.storm * 0.35);
  }

  renderer.render(scene, camera);
}

// Debug / automation hooks for verification
window.__primal = {
  state, shift, rig, dinos: () => dinos, keys, touch,
  startShift, enterGarage, enterTitle, finishShift, newRun,
  spawnIncident, spawnBreach, spawnPower, spawnMed, fireDart, hitDino,
  simulateShift, updateShiftCamera, updateShiftHUD, getActionCandidate,
  camera, renderer, scene, world: () => world,
};

boot();
