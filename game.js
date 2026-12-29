/* Cluck & Dash — a farm-fresh endless runner. All artwork is drawn live on canvas. */
(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const WORLD_H = 720;
  const H = WORLD_H;
  const GROUND_Y = 602;
  const HORIZON = 526;
  const ROAD_TOP = GROUND_Y - 3;
  const INK = '#2b1a33';
  const INK_SOFT = '#3d2648';
  const CREAM = '#fff2d9';
  const DISPLAY = '"Lilita One", "Arial Black", sans-serif';
  const BODY = '"Outfit", "Trebuchet MS", sans-serif';

  // ---------- Color helpers ----------
  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const mixRgb = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const cssRgb = (c, a) => a === undefined
    ? `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`
    : `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;

  // ---------- Time-of-day palettes ----------
  const PALETTES = [
    {
      name: 'GOLDEN HOUR',
      skyTop: '#3a2b68', skyMid: '#8c4074', skyLow: '#e86d5c', skyHorizon: '#fcc46d',
      sun: '#ffe9a6', sunGlow: '#ffb35e', cloud: '#ffd2b6', cloudShade: '#ce748d',
      ridgeFar: '#8e4a79', ridgeNear: '#633668', fieldEdge: '#532c54', field: '#7c3a58', fieldStripe: '#a8524d',
      road: '#d29158', roadLight: '#f1be80', roadDark: '#9f5a45',
      silhouette: '#3c2048', accent: '#c63f3b', accentLight: '#f6d3a2',
      grass: '#392247', grassLight: '#6b3f5e',
      stars: 0, fireflies: 0, night: 0
    },
    {
      name: 'SUNSET SPRINT',
      skyTop: '#2c2358', skyMid: '#773a72', skyLow: '#da566c', skyHorizon: '#ffa25c',
      sun: '#ffdd98', sunGlow: '#ff8d56', cloud: '#f4a4a2', cloudShade: '#a04f80',
      ridgeFar: '#743e77', ridgeNear: '#4c2c63', fieldEdge: '#3b2554', field: '#5c315b', fieldStripe: '#8b4457',
      road: '#b97553', roadLight: '#dfa070', roadDark: '#8a4d48',
      silhouette: '#2d1b45', accent: '#b93c3f', accentLight: '#f0c391',
      grass: '#2d1d45', grassLight: '#573457',
      stars: 0.3, fireflies: 0.15, night: 0.1
    },
    {
      name: 'BLUE HOUR',
      skyTop: '#172048', skyMid: '#36376f', skyLow: '#7a4b84', skyHorizon: '#d77a7f',
      sun: '#ffd2a1', sunGlow: '#e9868f', cloud: '#a274a8', cloudShade: '#5e477f',
      ridgeFar: '#4a3b75', ridgeNear: '#2f2a5c', fieldEdge: '#252447', field: '#35325f', fieldStripe: '#5c4b7a',
      road: '#765a73', roadLight: '#9e7c89', roadDark: '#4e3e5d',
      silhouette: '#1d1b3e', accent: '#9c3871', accentLight: '#e0b8bf',
      grass: '#1f1d3f', grassLight: '#3b3565',
      stars: 0.75, fireflies: 0.6, night: 0.68
    },
    {
      name: 'NEON NIGHT',
      skyTop: '#0b122c', skyMid: '#172553', skyLow: '#3a3576', skyHorizon: '#985281',
      sun: '#fff0d1', sunGlow: '#c17fa8', cloud: '#514a84', cloudShade: '#2c2a5e',
      ridgeFar: '#2b2e63', ridgeNear: '#1b1e49', fieldEdge: '#131b3a', field: '#1d294d', fieldStripe: '#35416c',
      road: '#3f4d6e', roadLight: '#657698', roadDark: '#26324f',
      silhouette: '#10152f', accent: '#7a2e68', accentLight: '#b7c2db',
      grass: '#121733', grassLight: '#2a3158',
      stars: 1, fireflies: 1, night: 1
    }
  ];
  const PHASE_STOPS = [0, 220, 560, 900];
  const PHASE_BLEND = 42;
  const PAL_KEYS = Object.keys(PALETTES[0]).filter((k) => k !== 'name' && typeof PALETTES[0][k] === 'string');
  const NUM_KEYS = ['stars', 'fireflies', 'night'];
  const PAL_RGB = PALETTES.map((p) => {
    const out = { name: p.name };
    for (const k of PAL_KEYS) out[k] = hexToRgb(p[k]);
    for (const k of NUM_KEYS) out[k] = p[k];
    return out;
  });
  const PHASE_COPY = [
    ['GOLDEN HOUR', 'Fresh off the farm. Hot on your tail.'],
    ['SUNSET SPRINT', 'The sun’s going down. The owner’s speeding up.'],
    ['BLUE HOUR', 'Lights are coming on. Keep those drumsticks moving.'],
    ['NEON NIGHT', 'Midnight delivery. You are not on the menu.']
  ];

  function getPalette(dist) {
    let a = PAL_RGB[0];
    let b = null;
    let t = 0;
    for (let i = 0; i < PHASE_STOPS.length - 1; i++) {
      if (dist >= PHASE_STOPS[i + 1]) {
        a = PAL_RGB[i];
        b = PAL_RGB[i + 1];
        t = smooth((dist - PHASE_STOPS[i + 1]) / PHASE_BLEND);
      }
    }
    const out = { name: a.name };
    for (const k of PAL_KEYS) {
      const c = mixRgb(a[k], b ? b[k] : a[k], t);
      out[k] = cssRgb(c);
      out['_' + k] = c;
    }
    for (const k of NUM_KEYS) out[k] = lerp(a[k], b ? b[k] : a[k], t);
    return out;
  }
  function phaseIndexFor(dist) {
    let idx = 0;
    for (let i = 1; i < PHASE_STOPS.length; i++) if (dist >= PHASE_STOPS[i]) idx = i;
    return idx;
  }

  // ---------- Deterministic decoration seeding ----------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rng = mulberry32(20260214);
  const STARS = Array.from({ length: 150 }, () => ({
    x: rng(), y: Math.pow(rng(), 1.35) * 0.56, size: 0.7 + rng() * 1.7,
    phase: rng() * TAU, speed: 0.6 + rng() * 1.7, bright: 0.55 + rng() * 0.45, sparkle: rng() > 0.87
  }));
  const CLOUDS = Array.from({ length: 7 }, () => ({
    x: rng() * 2500, y: 88 + rng() * 148, s: 0.64 + rng() * 0.7, drift: 0.3 + rng() * 0.45, w: 0.82 + rng() * 0.4
  }));
  const BIRDS = Array.from({ length: 4 }, () => ({
    x: rng() * 1500, y: 128 + rng() * 118, speed: 14 + rng() * 20, phase: rng() * TAU, s: 0.75 + rng() * 0.4
  }));
  const FARM_ITEMS = [
    { x: 130, type: 'trees', s: 1.05 }, { x: 390, type: 'barn', s: 1.0 }, { x: 500, type: 'silo', s: 1.0 },
    { x: 720, type: 'windmill', s: 0.92 }, { x: 960, type: 'trees', s: 0.86 }, { x: 1170, type: 'silo', s: 0.82 },
    { x: 1380, type: 'trees', s: 1.12 }, { x: 1650, type: 'barn', s: 0.82 }, { x: 1960, type: 'windmill', s: 0.72 },
    { x: 2110, type: 'trees', s: 0.78 }
  ];
  const DECOR_ITEMS = Array.from({ length: 17 }, (_, i) => {
    const types = ['corn', 'bush', 'sunflower', 'corn', 'bush'];
    return { x: 40 + i * 100 + rng() * 30, type: types[i % types.length], s: 0.8 + rng() * 0.45 };
  });
  const ROAD_MARKS = Array.from({ length: 62 }, (_, i) => {
    const types = ['pebble', 'dash', 'pebble', 'tuft', 'crack', 'pebble', 'dash'];
    return {
      x: (i / 62) * 1600 + rng() * 18, type: types[i % types.length],
      y: 14 + rng() * 94, s: 0.7 + rng() * 0.75, seed: rng()
    };
  });
  const FG_TUFTS = Array.from({ length: 7 }, (_, i) => ({ x: 80 + i * 280 + rng() * 90, s: 0.8 + rng() * 0.55, seed: Math.floor(rng() * 999) }));
  const FIREFLIES = Array.from({ length: 22 }, () => ({ x: rng(), y: 0.46 + rng() * 0.34, phase: rng() * TAU, speed: 0.5 + rng() * 0.9, s: 1.2 + rng() * 1.2 }));

  // ---------- DOM ----------
  const canvas = $('#game');
  const ctx = canvas.getContext('2d');
  const els = {
    app: $('#app'),
    score: $('#score'), best: $('#best'), corn: $('#corn'), hearts: $('#hearts'),
    hud: $('#hud'), chaseFill: $('#chase-fill'), hitVignette: $('#hit-vignette'),
    startScreen: $('#start-screen'), startBest: $('#start-best'),
    startDino: $('#start-dino'), startDinoLabel: $('#start-dino-label'),
    soundBtn: $('#sound-btn'), pauseBtn: $('#pause-btn'), toast: $('#toast'),
    howModal: $('#how-modal'), pauseScreen: $('#pause-screen'), overScreen: $('#over-screen'),
    overKicker: $('#over-kicker'), overTitle: $('#over-title'), overQuip: $('#over-quip'), overScore: $('#over-score'),
    overDistance: $('#over-distance'), overCorn: $('#over-corn'), overBest: $('#over-best'),
    newBest: $('#new-best'), resumeBtn: $('#resume-btn'), againBtn: $('#again-btn'),
    startBtn: $('#start-btn'), howBtn: $('#how-btn'), howCloseX: $('#how-close-x'), howGotIt: $('#how-got-it'),
    restartBtn: $('#restart-btn'), quitBtn: $('#quit-btn'), homeBtn: $('#home-btn'),
    jumpBtn: $('#btn-jump'), slideBtn: $('#btn-slide')
  };
  const heartEls = Array.from(document.querySelectorAll('.heart'));

  // ---------- Persistence ----------
  function loadBest() {
    try { return Math.max(0, parseInt(localStorage.getItem('cluckDashBest') || '0', 10) || 0); } catch (e) { return 0; }
  }
  function saveBest(v) {
    try { localStorage.setItem('cluckDashBest', String(Math.floor(v))); } catch (e) { /* ignore */ }
  }
  const DINO_KEY = 'cluckDashDino';
  function loadDinoSkin() {
    try { return localStorage.getItem(DINO_KEY) === '1'; } catch (e) { return false; }
  }
  function saveDinoSkin() {
    try { localStorage.setItem(DINO_KEY, '1'); } catch (e) { /* ignore */ }
  }
  let dinoUnlocked = loadDinoSkin();
  let savedMuted = false;
  try { savedMuted = localStorage.getItem('cluckDashMuted') === '1'; } catch (e) { /* ignore */ }

  // ---------- Audio (procedural WebAudio, zero assets) ----------
  const Sound = (() => {
    let actx = null;
    let master = null;
    let muted = savedMuted;
    let musicTimer = null;
    let nextNoteTime = 0;
    let stepIndex = 0;
    let tempoMult = 1;

    function ensure() {
      if (actx) return true;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        actx = new AC();
        master = actx.createGain();
        master.gain.value = muted ? 0 : 0.9;
        master.connect(actx.destination);
      } catch (e) { actx = null; return false; }
      return true;
    }
    function unlock() {
      if (!ensure()) return;
      if (actx.state === 'suspended') actx.resume().catch(() => {});
    }
    function setMuted(v) {
      muted = !!v;
      try { localStorage.setItem('cluckDashMuted', muted ? '1' : '0'); } catch (e) { /* ignore */ }
      if (master && actx) master.gain.setTargetAtTime(muted ? 0 : 0.9, actx.currentTime, 0.02);
    }
    function tone(freq, dur, opts = {}) {
      if (muted || !ensure()) return;
      if (actx.state === 'suspended') actx.resume().catch(() => {});
      const { type = 'sine', vol = 0.06, slideTo = null, delay = 0, at = null } = opts;
      const t0 = at !== null ? at : actx.currentTime + delay;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(master);
      osc.start(t0); osc.stop(t0 + dur + 0.03);
    }
    function noise(dur, vol, delay = 0, freq = 1200, q = 1) {
      if (muted || !ensure()) return;
      if (actx.state === 'suspended') actx.resume().catch(() => {});
      const len = Math.max(1, Math.floor(actx.sampleRate * dur));
      const buf = actx.createBuffer(1, len, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.4);
      const src = actx.createBufferSource();
      src.buffer = buf;
      const filter = actx.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.value = freq; filter.Q.value = q;
      const g = actx.createGain();
      const t0 = actx.currentTime + delay;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter); filter.connect(g); g.connect(master);
      src.start(t0); src.stop(t0 + dur + 0.02);
    }

    // A tiny plucky banjo-ish loop (I–vi–IV–V in G).
    const STEP_DUR = 60 / 116 / 2;
    const BASS_ROOTS = [43, 43, 40, 40, 48, 48, 50, 50];
    const MELODY = [
      74, null, 71, 67, 71, 74, 76, 74,
      76, null, 71, 67, 71, 74, 76, 79,
      76, null, 79, 76, 74, 71, 74, 76,
      74, 71, 69, 71, 74, null, 71, null
    ];
    const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
    function scheduleStep(i, at) {
      const bar = Math.floor(i / 8);
      const beat = i % 8;
      if (beat % 2 === 0) {
        const root = BASS_ROOTS[bar];
        const offsets = [0, 0, 7, 0, 12, 0, 7, 5];
        let semi = offsets[(beat / 2) | 0];
        if (beat === 0 || beat === 4) semi = 0;
        if (beat === 2) semi = 7;
        if (beat === 6) semi = bar === 3 ? 7 : 7;
        tone(midi(root + semi), 0.34, { type: 'triangle', vol: 0.05, at });
        tone(midi(root + semi + 12), 0.16, { type: 'sine', vol: 0.016, at });
      }
      const m = MELODY[i % MELODY.length];
      if (m !== null) {
        tone(midi(m), 0.22, { type: 'triangle', vol: 0.024, at });
        tone(midi(m + 12), 0.11, { type: 'sine', vol: 0.009, at });
      }
    }
    function schedule() {
      if (!actx) return;
      while (nextNoteTime < actx.currentTime + 0.28) {
        scheduleStep(stepIndex, nextNoteTime);
        nextNoteTime += STEP_DUR / tempoMult;
        stepIndex = (stepIndex + 1) % 32;
      }
    }
    function setTempo(v) { tempoMult = clamp(v, 0.75, 1.5); }
    function startMusic() {
      if (!ensure()) return;
      stopMusic();
      stepIndex = 0;
      nextNoteTime = actx.currentTime + 0.08;
      schedule();
      musicTimer = setInterval(schedule, 90);
    }
    function stopMusic() {
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    }

    const sfx = {
      click() { tone(540, 0.06, { type: 'triangle', vol: 0.045 }); },
      jump() { tone(410, 0.15, { type: 'triangle', vol: 0.07, slideTo: 880 }); tone(840, 0.07, { type: 'square', vol: 0.018, delay: 0.035, slideTo: 1150 }); noise(0.11, 0.022, 0, 1700, 0.7); },
      slide() { noise(0.24, 0.05, 0, 650, 0.6); tone(240, 0.2, { type: 'sine', vol: 0.025, slideTo: 150 }); },
      collect() { tone(880, 0.09, { type: 'sine', vol: 0.06 }); tone(1318.5, 0.16, { type: 'sine', vol: 0.05, delay: 0.055 }); },
      hit() { noise(0.24, 0.12, 0, 380, 0.6); tone(175, 0.28, { type: 'sawtooth', vol: 0.06, slideTo: 52 }); tone(720, 0.17, { type: 'triangle', vol: 0.06, slideTo: 250, delay: 0.04 }); },
      caught() { [660, 565, 470, 380, 300].forEach((f, i) => tone(f, 0.22, { type: 'triangle', vol: 0.06, delay: 0.05 + i * 0.12, slideTo: f * 0.82 })); noise(0.42, 0.09, 0.12, 300, 0.5); },
      phase() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, { type: 'triangle', vol: 0.04, delay: i * 0.085 })); },
      heal() { tone(660, 0.12, { type: 'sine', vol: 0.05 }); tone(990, 0.2, { type: 'sine', vol: 0.045, delay: 0.08 }); },
      rush() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.11, { type: 'triangle', vol: 0.05, delay: i * 0.045 }));
        tone(392, 0.34, { type: 'sawtooth', vol: 0.022, slideTo: 1046.5 });
        noise(0.38, 0.04, 0, 2300, 0.7);
      },
      slowDown() {
        [783.99, 659.25, 523.25, 440].forEach((f, i) => tone(f, 0.2, { type: 'triangle', vol: 0.045, delay: i * 0.075 }));
        tone(392, 0.45, { type: 'sine', vol: 0.05, slideTo: 246.9, delay: 0.08 });
      },
      dino() {
        // a tiny celebratory roar + sparkle fanfare
        tone(110, 0.5, { type: 'sawtooth', vol: 0.05 });
        tone(146.8, 0.55, { type: 'sawtooth', vol: 0.035, slideTo: 92 });
        noise(0.55, 0.045, 0.02, 520, 0.7);
        tone(523.25, 0.16, { type: 'triangle', vol: 0.05, delay: 0.18 });
        tone(659.25, 0.16, { type: 'triangle', vol: 0.05, delay: 0.26 });
        tone(783.99, 0.18, { type: 'triangle', vol: 0.055, delay: 0.34 });
        tone(1046.5, 0.34, { type: 'triangle', vol: 0.055, delay: 0.42 });
      }
    };

    return { unlock, setMuted, isMuted: () => muted, startMusic, stopMusic, setTempo, sfx, tone };
  })();

  // ---------- Game state ----------
  const game = {
    state: 'ready',
    time: 0, worldTravel: 6200, lastTime: 0,
    runTime: 0, distance: 0, score: 0, corn: 0, cornBonus: 0, hearts: 3,
    best: loadBest(), startingBest: 0,
    speed: 350, baseSpeed: 350, elapsed: 0,
    speedMode: 'cruise', speedModeTimer: 4, speedFactor: 1, speedTarget: 1,
    lastRush: null, lastSlow: null,
    obstacles: [], corns: [], particles: [], floats: [],
    player: {
      y: 0, vy: 0, onGround: true, sliding: false, slideTimer: 0,
      jumpHeld: false, jumpBuffer: 0, pendingSlide: false
    },
    downHeld: false,
    invincible: 0, shake: 0, hitFlash: 0,
    runPhase: 0, ownerPhase: 0, caughtTimer: 0, catchEase: 0, catchStartGap: 0,
    ownerGap: 240, lunge: 0,
    spawnTimer: 1.3, spawnCount: 0, lastPattern: '', lastPattern2: '',
    phaseShown: 0, newBestAnnounced: false,
    dustTimer: 0, ownerDustTimer: 0, lastHearts: 3,
    overShown: false, newBest: false
  };

  // viewport metrics (refreshed in resize)
  let cssW = 1280, cssH = 720, dpr = 1, W = 1280, S = 1, playerX = 340, baseGap = 214, groundScreenY = 602;
  const scaleFactor = () => S;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(1, rect.width);
    cssH = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.round(cssW * dpr);
    const bh = Math.round(cssH * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    W = H * (cssW / cssH);
    S = clamp(W / 1120, 0.76, 1);
    playerX = W > 820 ? Math.max(190, W * 0.28) : Math.max(104, W * 0.29);
    baseGap = clamp(W * 0.17, 86, 214);
    groundScreenY = GROUND_Y;
  }

  // ---------- Canvas helpers ----------
  function rrect(c, x, y, w, h, r) {
    let tl, tr, br, bl;
    if (Array.isArray(r)) { [tl, tr, br, bl] = r; } else { tl = tr = br = bl = r; }
    const m = Math.min(Math.abs(w), Math.abs(h)) / 2;
    tl = Math.min(tl, m); tr = Math.min(tr, m); br = Math.min(br, m); bl = Math.min(bl, m);
    c.beginPath();
    c.moveTo(x + tl, y);
    c.lineTo(x + w - tr, y); c.quadraticCurveTo(x + w, y, x + w, y + tr);
    c.lineTo(x + w, y + h - br); c.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    c.lineTo(x + bl, y + h); c.quadraticCurveTo(x, y + h, x, y + h - bl);
    c.lineTo(x, y + tl); c.quadraticCurveTo(x, y, x + tl, y);
    c.closePath();
  }
  function paint(c, fill, stroke, lw) {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 3; c.stroke(); }
  }
  function puffsPath(c, circles, fill, outline, lw) {
    if (outline) {
      c.strokeStyle = outline; c.lineWidth = (lw || 4) * 2; c.lineJoin = 'round';
      for (const [x, y, r] of circles) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
    }
    if (fill) {
      c.fillStyle = fill;
      for (const [x, y, r] of circles) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    }
  }
  const rgbA = (c, a) => cssRgb(c, a);
  const mixPal = (p, a, b, t) => cssRgb(mixRgb(p['_' + a], p['_' + b], t));
  const wrapVal = (v, span) => ((v % span) + span) % span;

  function drawWrapped(items, span, offset, pad, cb) {
    for (const it of items) {
      let x = wrapVal(it.x - offset, span) - pad;
      for (; x < W + pad; x += span) {
        if (x + pad < 0) continue;
        cb(x, it);
      }
    }
  }

  // ---------- Sky ----------
  function skyColorAt(p, y) {
    const stops = [[0, p._skyTop], [GROUND_Y * 0.34, p._skyMid], [GROUND_Y * 0.66, p._skyLow], [GROUND_Y, p._skyHorizon]];
    if (y <= 0) return stops[0][1];
    for (let i = 0; i < stops.length - 1; i++) {
      if (y <= stops[i + 1][0]) {
        const t = (y - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
        return mixRgb(stops[i][1], stops[i + 1][1], clamp(t, 0, 1));
      }
    }
    return stops[stops.length - 1][1];
  }

  function drawSky(p) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND_Y + 14);
    g.addColorStop(0, p.skyTop);
    g.addColorStop(0.34, p.skyMid);
    g.addColorStop(0.66, p.skyLow);
    g.addColorStop(1, p.skyHorizon);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function drawStars(p, t) {
    if (p.stars < 0.02) return;
    ctx.save();
    ctx.fillStyle = '#fff4d9';
    for (const s of STARS) {
      const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
      const a = p.stars * s.bright * tw;
      if (a < 0.03) continue;
      const x = s.x * W;
      const y = s.y * GROUND_Y;
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(x, y, s.size, 0, TAU); ctx.fill();
      if (s.sparkle && tw > 0.72) {
        ctx.strokeStyle = '#fff4d9'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x - s.size * 3, y); ctx.lineTo(x + s.size * 3, y);
        ctx.moveTo(x, y - s.size * 3); ctx.lineTo(x, y + s.size * 3);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawSun(p, t) {
    const r = clamp(W * 0.085, 58, 98);
    const cx = W * 0.72;
    const cy = 202;
    // big warm halo
    const halo = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 3.1);
    halo.addColorStop(0, rgbA(p._sunGlow, 0.52));
    halo.addColorStop(0.42, rgbA(p._sunGlow, 0.2));
    halo.addColorStop(1, rgbA(p._sunGlow, 0));
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy, r * 3.1, 0, TAU); ctx.fill();
    // soft concentric rings
    ctx.save();
    ctx.strokeStyle = rgbA(p._sun, 0.12);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, r * 1.28 + Math.sin(t * 0.8) * 2, 0, TAU); ctx.stroke();
    ctx.restore();
    // disc
    ctx.fillStyle = p.sun;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    // moon craters after dark
    if (p.night > 0.03) {
      ctx.save();
      ctx.globalAlpha = p.night;
      ctx.fillStyle = rgbA(mixRgb(p._sun, p._skyMid, 0.38), 0.55);
      ctx.beginPath(); ctx.arc(cx - r * 0.28, cy - r * 0.32, r * 0.17, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + r * 0.26, cy - r * 0.14, r * 0.11, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + r * 0.42, cy - r * 0.48, r * 0.07, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - r * 0.48, cy - r * 0.02, r * 0.06, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // retro sun bands (cut from the lower part of the disc)
    const bands = [
      [0.26, 0.08], [0.44, 0.115], [0.63, 0.145], [0.83, 0.17]
    ];
    for (const [pos, hgt] of bands) {
      const by = cy + r * pos;
      const bh = r * hgt;
      ctx.fillStyle = cssRgb(skyColorAt(p, by + bh * 0.5), 0.97);
      ctx.fillRect(cx - r - 5, by, r * 2 + 10, bh);
    }
  }

  function drawCloud(x, y, s, w, p) {
    const puffs = [[-34, -4, 21], [-2, -18, 27], [30, -7, 21], [52, 3, 14], [-54, 4, 14]];
    const fillCloud = (dy, color) => {
      ctx.fillStyle = color;
      rrect(ctx, -58, -5 + dy, 116 * w, 26, 13); ctx.fill();
      for (const [px, py, pr] of puffs) { ctx.beginPath(); ctx.arc(px, py + dy, pr, 0, TAU); ctx.fill(); }
    };
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    fillCloud(7, p.cloudShade);
    fillCloud(0, p.cloud);
    ctx.save();
    ctx.globalAlpha = 0.17;
    ctx.fillStyle = '#fff7e8';
    ctx.beginPath(); ctx.ellipse(-2, -24, 15, 5, -0.1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(30, -12, 9, 3.2, -0.1, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawClouds(p, t) {
    drawWrapped(CLOUDS, 2500, game.worldTravel * 0.032 + t * 0.0, 150, (x, c) => {
      // gentle individual drift
      const drift = ((t * c.drift * 4) % 60);
      drawCloud(x + drift, c.y, c.s, c.w, p);
    });
  }

  function drawBirds(p, t) {
    const a = lerp(0.72, 0.38, p.night);
    ctx.save();
    ctx.strokeStyle = rgbA(p._silhouette, a);
    ctx.lineCap = 'round';
    for (let i = 0; i < BIRDS.length; i++) {
      const b = BIRDS[i];
      if (p.night > 0.82 && i % 2 === 0) continue;
      const x = wrapVal(b.x + t * b.speed - game.worldTravel * 0.045, 1500) - 60;
      const y = b.y + Math.sin(t * 0.8 + b.phase) * 7;
      const f = Math.sin(t * 5.6 + b.phase) * 4.5;
      ctx.lineWidth = 2.1 * b.s;
      ctx.beginPath();
      ctx.moveTo(x - 9 * b.s, y + f * 0.45);
      ctx.quadraticCurveTo(x - 4 * b.s, y - 3.2 * b.s - f * 0.35, x, y);
      ctx.quadraticCurveTo(x + 4 * b.s, y - 3.2 * b.s - f * 0.35, x + 9 * b.s, y + f * 0.45);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- Distant hills, farm, field ----------
  function ridgeY(wx, base, amp, seed) {
    return base - amp * (0.46 + 0.26 * Math.sin(wx * 0.0037 + seed) + 0.17 * Math.sin(wx * 0.0087 + seed * 1.9) + 0.07 * Math.sin(wx * 0.019 + seed * 2.7));
  }
  function drawRidge(p, par, base, amp, seed, colorKey, rimAlpha) {
    const off = game.worldTravel * par;
    ctx.beginPath();
    ctx.moveTo(-14, GROUND_Y + 30);
    for (let x = -14; x <= W + 20; x += 12) ctx.lineTo(x, ridgeY(x + off, base, amp, seed));
    ctx.lineTo(W + 20, GROUND_Y + 30);
    ctx.closePath();
    ctx.fillStyle = p[colorKey];
    ctx.fill();
    if (rimAlpha > 0) {
      ctx.beginPath();
      for (let x = -14; x <= W + 20; x += 12) {
        const y = ridgeY(x + off, base, amp, seed);
        if (x === -14) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = rgbA(mixRgb(p._sun, p._accentLight, 0.4), rimAlpha);
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  }

  function drawField(p) {
    const top = HORIZON + 8;
    // warm haze where field meets the horizon
    const haze = ctx.createLinearGradient(0, HORIZON - 12, 0, top + 22);
    haze.addColorStop(0, rgbA(p._skyHorizon, 0));
    haze.addColorStop(0.55, rgbA(p._skyHorizon, 0.24));
    haze.addColorStop(1, rgbA(p._skyHorizon, 0));
    ctx.fillStyle = haze;
    ctx.fillRect(0, HORIZON - 12, W, 36);

    const g = ctx.createLinearGradient(0, top, 0, GROUND_Y + 4);
    g.addColorStop(0, p.fieldEdge);
    g.addColorStop(0.42, mixPal(p, 'fieldEdge', 'field', 0.68));
    g.addColorStop(1, p.field);
    ctx.fillStyle = g;
    ctx.fillRect(0, top, W, GROUND_Y - top + 3);

    // rolling crop rows
    ctx.save();
    ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) {
      const yBase = HORIZON + 36 + k * 16.5;
      const scroll = game.worldTravel * (0.24 + k * 0.055) + k * 173;
      ctx.beginPath();
      for (let x = -24; x <= W + 24; x += 24) {
        const wx = x + scroll;
        const y = yBase + Math.sin(wx * 0.017 + k * 1.3) * (3.1 + k * 0.65) + Math.sin(wx * 0.041 + k * 0.8) * 1.2;
        if (x === -24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = rgbA(mixRgb(p._fieldStripe, p._field, k * 0.14), 0.58 - k * 0.075);
      ctx.lineWidth = 4.2 + k * 0.75;
      ctx.stroke();
    }
    ctx.restore();
  }

  const FARM_BASE = HORIZON + 47;

  function farmShadow(p, rx, ry, a) {
    ctx.fillStyle = rgbA(mixRgb(p._silhouette, p._field, 0.25), a === undefined ? 0.28 : a);
    ctx.beginPath(); ctx.ellipse(0, 1, rx, ry, 0, 0, TAU); ctx.fill();
  }

  function drawBarn(p) {
    farmShadow(p, 58, 8, 0.3);
    // cupola + weather vane
    ctx.strokeStyle = p.silhouette; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, -103); ctx.lineTo(11, -110); ctx.lineTo(5, -113); ctx.moveTo(0, -103); ctx.lineTo(-9, -108); ctx.stroke();
    rrect(ctx, -8, -102, 16, 10, 2); paint(ctx, p.silhouette, null);
    ctx.beginPath(); ctx.moveTo(-11, -101); ctx.lineTo(0, -110); ctx.lineTo(11, -101); ctx.closePath(); paint(ctx, p.silhouette, null);
    // main body
    const bg = ctx.createLinearGradient(0, -62, 0, 0);
    bg.addColorStop(0, mixPal(p, 'accent', 'accentLight', 0.12));
    bg.addColorStop(1, mixPal(p, 'accent', 'silhouette', 0.28));
    rrect(ctx, -43, -58, 86, 58, [2, 2, 0, 0]); paint(ctx, bg, null);
    ctx.save(); rrect(ctx, -43, -58, 86, 58, [2, 2, 0, 0]); ctx.clip();
    ctx.fillStyle = rgbA(p._silhouette, 0.2); ctx.fillRect(18, -60, 30, 62);
    ctx.fillStyle = rgbA(p._accentLight, 0.08); ctx.fillRect(-43, -58, 86, 5);
    ctx.restore();
    // gambrel roof
    ctx.beginPath();
    ctx.moveTo(-53, -55); ctx.lineTo(-34, -79); ctx.lineTo(-22, -84); ctx.lineTo(0, -100); ctx.lineTo(22, -84); ctx.lineTo(34, -79); ctx.lineTo(53, -55); ctx.closePath();
    paint(ctx, p.silhouette, null);
    ctx.beginPath(); ctx.moveTo(-34, -79); ctx.lineTo(-22, -84); ctx.lineTo(0, -100); ctx.lineTo(22, -84);
    ctx.strokeStyle = rgbA(mixRgb(p._sun, p._accentLight, 0.6), 0.3); ctx.lineWidth = 2.4; ctx.stroke();
    // hayloft
    rrect(ctx, -11, -82, 22, 21, [10, 10, 2, 2]); paint(ctx, mixPal(p, 'silhouette', 'fieldEdge', 0.25), rgbA(p._accentLight, 0.78), 2);
    ctx.beginPath(); ctx.moveTo(-5, -72); ctx.lineTo(5, -72); ctx.moveTo(0, -76); ctx.lineTo(0, -66);
    ctx.strokeStyle = rgbA(p._accentLight, 0.45); ctx.lineWidth = 1.8; ctx.stroke();
    // doors with cross braces
    ctx.beginPath();
    ctx.moveTo(-17, 0); ctx.lineTo(-17, -28); ctx.quadraticCurveTo(-17, -43, 0, -45); ctx.quadraticCurveTo(17, -43, 17, -28); ctx.lineTo(17, 0); ctx.closePath();
    paint(ctx, mixPal(p, 'silhouette', 'fieldEdge', 0.2), rgbA(p._accentLight, 0.8), 2.2);
    ctx.beginPath(); ctx.moveTo(-12, -33); ctx.lineTo(12, -6); ctx.moveTo(12, -33); ctx.lineTo(-12, -6); ctx.moveTo(0, -41); ctx.lineTo(0, 0);
    ctx.strokeStyle = rgbA(p._accentLight, 0.62); ctx.lineWidth = 1.9; ctx.stroke();
    // glowing windows
    ctx.save();
    ctx.shadowColor = p.sun; ctx.shadowBlur = 5 + p.night * 16;
    ctx.fillStyle = p.sun;
    rrect(ctx, -35, -38, 11, 12, 1.5); ctx.fill();
    rrect(ctx, 24, -38, 11, 12, 1.5); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = rgbA(p._silhouette, 0.8); ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-29.5, -38); ctx.lineTo(-29.5, -26); ctx.moveTo(-35, -32); ctx.lineTo(-24, -32);
    ctx.moveTo(29.5, -38); ctx.lineTo(29.5, -26); ctx.moveTo(24, -32); ctx.lineTo(35, -32);
    ctx.stroke();
    // side lean-to
    rrect(ctx, 44, -38, 20, 38, [2, 2, 0, 0]); paint(ctx, mixPal(p, 'accent', 'silhouette', 0.35), null);
    ctx.beginPath(); ctx.moveTo(41, -38); ctx.lineTo(54, -49); ctx.lineTo(67, -38); ctx.closePath(); paint(ctx, p.silhouette, null);
  }

  function drawSilo(p) {
    farmShadow(p, 25, 6, 0.26);
    const siloCol = mixPal(p, 'accentLight', 'ridgeNear', 0.48);
    const body = () => {
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-14, -68); ctx.quadraticCurveTo(-14, -85, 0, -98); ctx.quadraticCurveTo(14, -85, 14, -68); ctx.lineTo(14, 0); ctx.closePath();
    };
    body(); paint(ctx, siloCol, rgbA(p._silhouette, 0.42), 2);
    ctx.save(); body(); ctx.clip();
    ctx.fillStyle = rgbA(p._silhouette, 0.24); ctx.fillRect(3, -100, 15, 102);
    ctx.fillStyle = rgbA(p._accentLight, 0.3); ctx.fillRect(-11, -100, 4, 102);
    ctx.strokeStyle = rgbA(p._silhouette, 0.3); ctx.lineWidth = 2;
    for (const by of [-58, -42, -26, -10]) { ctx.beginPath(); ctx.moveTo(-16, by); ctx.lineTo(16, by); ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-14, -68); ctx.quadraticCurveTo(-14, -85, 0, -98); ctx.quadraticCurveTo(14, -85, 14, -68);
    ctx.strokeStyle = rgbA(p._silhouette, 0.45); ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -98); ctx.lineTo(0, -108); ctx.strokeStyle = p.silhouette; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -109, 3.2, 0, TAU); paint(ctx, p.accent, null);
  }

  function drawWindmill(p, t, wx) {
    farmShadow(p, 28, 6, 0.24);
    ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(-5.5, -73); ctx.lineTo(5.5, -73); ctx.lineTo(15, 0); ctx.closePath();
    paint(ctx, p.silhouette, null);
    ctx.strokeStyle = rgbA(p._accentLight, 0.22); ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(8, -44); ctx.moveTo(10, -14); ctx.lineTo(-8, -44); ctx.moveTo(-3, -73); ctx.lineTo(5, -14); ctx.stroke();
    // tail vane
    ctx.beginPath(); ctx.moveTo(-4, -76); ctx.lineTo(-27, -84); ctx.lineTo(-35, -78); ctx.lineTo(-27, -70); ctx.lineTo(-4, -71); ctx.closePath();
    paint(ctx, p.accent, rgbA(p._silhouette, 0.5), 1.8);
    // hub housing
    rrect(ctx, -8, -83, 16, 12, [5, 5, 2, 2]); paint(ctx, p.silhouette, null);
    ctx.save();
    ctx.translate(0, -82);
    ctx.rotate(t * 0.82 + wx * 0.008);
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI / 2 + Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(7, -9); ctx.lineTo(6.2, -37); ctx.lineTo(0, -45); ctx.lineTo(-6.2, -37); ctx.lineTo(-7, -9); ctx.closePath();
      paint(ctx, p.silhouette, null);
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -39); ctx.strokeStyle = rgbA(p._accentLight, 0.3); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, TAU); paint(ctx, p.accent, rgbA(p._accentLight, 0.6), 1.8);
    ctx.restore();
  }

  function drawFarmTrees(p) {
    farmShadow(p, 36, 7, 0.26);
    const canopy = mixPal(p, 'silhouette', 'ridgeNear', 0.34);
    ctx.fillStyle = p.silhouette;
    rrect(ctx, -4, -34, 8, 35, 2); ctx.fill();
    rrect(ctx, 22, -24, 6, 25, 2); ctx.fill();
    const circles = [[0, -54, 25], [-19, -38, 18], [18, -41, 20], [7, -72, 16], [-13, -66, 14], [31, -30, 14]];
    ctx.fillStyle = canopy;
    for (const [cx, cy, r] of circles) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); }
    ctx.fillStyle = rgbA(p._accentLight, 0.11);
    ctx.beginPath(); ctx.ellipse(-8, -68, 11, 6, -0.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(19, -43, 8, 4.5, -0.4, 0, TAU); ctx.fill();
  }

  function drawFarm(p, t) {
    drawWrapped(FARM_ITEMS, 2400, game.worldTravel * 0.2, 150, (x, it) => {
      ctx.save();
      ctx.translate(x, FARM_BASE);
      ctx.scale(it.s, it.s);
      if (it.type === 'barn') drawBarn(p);
      else if (it.type === 'silo') drawSilo(p);
      else if (it.type === 'windmill') drawWindmill(p, t, x);
      else drawFarmTrees(p);
      ctx.restore();
    });
  }

  // ---------- Midground crops and fence ----------
  function drawDecorItem(p, it) {
    const dark = p.grass;
    const mid = mixPal(p, 'grass', 'grassLight', 0.55);
    ctx.lineCap = 'round';
    if (it.type === 'corn') {
      for (let i = 0; i < 3; i++) {
        const ox = (i - 1) * 12;
        const h = 22 + ((i * 7 + Math.floor(it.x)) % 9);
        const sway = Math.sin(game.time * 1.6 + it.x * 0.01 + i) * 1.6;
        ctx.strokeStyle = dark; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(ox, 1); ctx.quadraticCurveTo(ox + sway * 0.4, -h * 0.5, ox + sway, -h); ctx.stroke();
        ctx.fillStyle = mid;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(ox + sway * 0.35, -h * (0.42 + (dir > 0 ? 0.18 : 0)));
          ctx.quadraticCurveTo(ox + dir * 10, -h * (0.62 + (dir > 0 ? 0.16 : 0)), ox + dir * 13 + sway, -h * (0.72 + (dir > 0 ? 0.14 : 0)));
          ctx.quadraticCurveTo(ox + dir * 6, -h * 0.5, ox + sway * 0.35, -h * (0.42 + (dir > 0 ? 0.18 : 0)));
          ctx.fill();
        }
        ctx.fillStyle = mixPal(p, 'grassLight', 'accentLight', 0.35);
        ctx.beginPath(); ctx.ellipse(ox + sway, -h - 2, 2.2, 4.6, (i - 1) * 0.35, 0, TAU); ctx.fill();
      }
    } else if (it.type === 'bush') {
      const circles = [[-12, -8, 10], [0, -13, 13], [12, -8, 10], [-4, -5, 9], [7, -5, 8]];
      ctx.fillStyle = dark;
      for (const [cx, cy, r] of circles) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); }
      ctx.fillStyle = rgbA(p._grassLight, 0.55);
      ctx.beginPath(); ctx.ellipse(-3, -17, 8, 4, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(11, -10, 5, 3, -0.2, 0, TAU); ctx.fill();
    } else {
      // sunflowers
      for (let i = 0; i < 2; i++) {
        const ox = (i - 0.5) * 16;
        const h = 26 + i * 7;
        const sway = Math.sin(game.time * 1.4 + it.x * 0.012 + i * 1.4) * 1.8;
        ctx.strokeStyle = dark; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ox, 1); ctx.quadraticCurveTo(ox - sway * 0.4, -h * 0.5, ox + sway, -h); ctx.stroke();
        ctx.fillStyle = mid;
        ctx.beginPath(); ctx.ellipse(ox + 6, -h * 0.48, 6, 2.6, 0.5, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(ox - 6, -h * 0.58, 6, 2.6, -0.5, 0, TAU); ctx.fill();
        const fx = ox + sway, fy = -h - 3;
        ctx.fillStyle = mixPal(p, 'accentLight', 'sun', 0.35);
        for (let k = 0; k < 8; k++) {
          const a = k * TAU / 8;
          ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 5.2, fy + Math.sin(a) * 5.2, 3.4, 2.2, a, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = p.silhouette;
        ctx.beginPath(); ctx.arc(fx, fy, 3.6, 0, TAU); ctx.fill();
      }
    }
  }

  function drawDecor(p) {
    drawWrapped(DECOR_ITEMS, 1700, game.worldTravel * 0.6, 40, (x, it) => {
      ctx.save();
      ctx.translate(x, ROAD_TOP + 1);
      ctx.scale(it.s, it.s);
      drawDecorItem(p, it);
      ctx.restore();
    });
  }

  function drawFence(p) {
    const step = 150;
    const off = (game.worldTravel * 0.72) % step;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgbA(p._silhouette, 0.9);
    for (const ry of [ROAD_TOP - 19, ROAD_TOP - 8]) {
      ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(-12, ry); ctx.lineTo(W + 12, ry); ctx.stroke();
    }
    ctx.strokeStyle = rgbA(p._accentLight, 0.16);
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-12, ROAD_TOP - 20.5); ctx.lineTo(W + 12, ROAD_TOP - 20.5); ctx.stroke();
    for (let x = -off - step; x < W + step; x += step) {
      if (x < -28) continue;
      rrect(ctx, x - 3.6, ROAD_TOP - 27, 7.2, 30, [3, 3, 1, 1]); paint(ctx, p.silhouette, null);
      ctx.fillStyle = rgbA(p._accentLight, 0.22);
      ctx.fillRect(x - 3.1, ROAD_TOP - 25, 1.8, 25);
    }
    ctx.restore();
  }

  // ---------- Road ----------
  function drawRoad(p) {
    const g = ctx.createLinearGradient(0, GROUND_Y, 0, H);
    g.addColorStop(0, p.roadLight);
    g.addColorStop(0.075, p.roadLight);
    g.addColorStop(0.17, p.road);
    g.addColorStop(0.62, p.road);
    g.addColorStop(1, p.roadDark);
    ctx.fillStyle = g;
    ctx.fillRect(0, GROUND_Y - 1, W, H - GROUND_Y + 2);
    ctx.fillStyle = rgbA(p._roadLight, 0.55);
    ctx.fillRect(0, GROUND_Y, W, 2);
    ctx.fillStyle = rgbA(p._silhouette, 0.22);
    ctx.fillRect(0, GROUND_Y + 2, W, 3.5);
  }

  function drawRoadMarks(p) {
    const pebbleCol = mixPal(p, 'roadDark', 'roadLight', 0.28);
    drawWrapped(ROAD_MARKS, 1600, game.worldTravel, 30, (x, m) => {
      const y = GROUND_Y + m.y;
      const s = m.s;
      if (m.type === 'pebble') {
        ctx.fillStyle = rgbA(p._silhouette, 0.2);
        ctx.beginPath(); ctx.ellipse(x + 1.4, y + 2.2 * s, 4.6 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = rgbA(mixRgb(p._roadDark, p._roadLight, 0.35), 0.6);
        ctx.beginPath(); ctx.ellipse(x, y, 4.2 * s, 2.5 * s, m.seed * 0.8 - 0.4, 0, TAU); ctx.fill();
        ctx.fillStyle = rgbA(p._roadLight, 0.45);
        ctx.beginPath(); ctx.ellipse(x - 1.1 * s, y - 0.8 * s, 1.5 * s, 0.7 * s, 0, 0, TAU); ctx.fill();
      } else if (m.type === 'dash') {
        ctx.strokeStyle = rgbA(p._roadLight, 0.23);
        ctx.lineWidth = 3.2 * s; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x - 20 * s, y); ctx.lineTo(x + 20 * s, y); ctx.stroke();
        ctx.strokeStyle = rgbA(p._roadDark, 0.24);
        ctx.lineWidth = 2.6 * s;
        ctx.beginPath(); ctx.moveTo(x - 14 * s, y + 4.5 * s); ctx.lineTo(x + 15 * s, y + 4.5 * s); ctx.stroke();
      } else if (m.type === 'crack') {
        ctx.strokeStyle = rgbA(p._roadDark, 0.38);
        ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 15 * s, y); ctx.lineTo(x - 6 * s, y + 2.5); ctx.lineTo(x, y - 1.5); ctx.lineTo(x + 7 * s, y + 3); ctx.lineTo(x + 15 * s, y + 1);
        ctx.stroke();
      } else {
        // tiny tufts on the road's far edge
        const ty = GROUND_Y + 2;
        ctx.strokeStyle = rgbA(mixRgb(p._grass, p._silhouette, 0.3), 0.9);
        ctx.lineWidth = 2.1; ctx.lineCap = 'round';
        for (let i = -2; i <= 2; i++) {
          const bx = x + i * 4 * s;
          const sway = Math.sin(game.time * 2 + i + m.seed * 6) * 1.5;
          ctx.beginPath(); ctx.moveTo(bx, ty); ctx.quadraticCurveTo(bx + sway * 0.4, ty - 4 * s, bx + sway + i * 0.8, ty - (6.5 + Math.abs(i) * -1.2 + m.seed * 3) * s); ctx.stroke();
        }
      }
    });
  }

  function drawForeground(p, t) {
    drawWrapped(FG_TUFTS, 1900, game.worldTravel * 1.22, 46, (x, f) => {
      ctx.save();
      ctx.translate(x, H + 8);
      ctx.scale(f.s, f.s);
      const col = mixPal(p, 'grass', 'silhouette', 0.35);
      ctx.strokeStyle = col; ctx.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const dx = (i - 3) * 6.2;
        const sway = Math.sin(t * 1.5 + f.seed + i * 1.3) * 3.4;
        const hgt = 20 + ((i * 17 + f.seed) % 20);
        ctx.lineWidth = 4.6 - (i % 3) * 0.6;
        ctx.beginPath(); ctx.moveTo(dx, 6); ctx.quadraticCurveTo(dx + sway * 0.4, -hgt * 0.55, dx + sway, -hgt); ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawFireflies(p, t) {
    if (p.fireflies < 0.03) return;
    ctx.save();
    for (const f of FIREFLIES) {
      const a = p.fireflies * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2.1 + f.phase * 2.3)));
      if (a < 0.03) continue;
      const x = wrapVal(f.x * W + Math.sin(t * 0.35 + f.phase) * 38 + t * 5, W + 40) - 20;
      const y = f.y * H + Math.sin(t * 0.72 + f.phase * 1.9) * 13;
      const radius = f.s * (1 + 0.25 * Math.sin(t * 1.3 + f.phase));
      const gl = ctx.createRadialGradient(x, y, 0, x, y, radius * 5.5);
      gl.addColorStop(0, rgbA([255, 236, 150], a * 0.5));
      gl.addColorStop(1, rgbA([255, 236, 150], 0));
      ctx.fillStyle = gl;
      ctx.beginPath(); ctx.arc(x, y, radius * 5.5, 0, TAU); ctx.fill();
      ctx.fillStyle = rgbA([255, 247, 196], a);
      ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // ---------- Collectible corn ----------
  function drawCornCol(x, y, t, seed, s) {
    const bob = Math.sin(t * 3.2 + seed * 7.3) * 4;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(s || 1, s || 1);
    const gl = ctx.createRadialGradient(0, 2, 2, 0, 2, 31);
    gl.addColorStop(0, 'rgba(255,220,110,.38)');
    gl.addColorStop(1, 'rgba(255,220,110,0)');
    ctx.fillStyle = gl;
    ctx.beginPath(); ctx.arc(0, 2, 31, 0, TAU); ctx.fill();
    ctx.rotate(-0.38 + Math.sin(t * 2.1 + seed * 4.1) * 0.07);
    // back husk
    ctx.beginPath(); ctx.moveTo(-2, 9); ctx.quadraticCurveTo(-18, 12, -17, 26); ctx.quadraticCurveTo(-5, 22, 3, 12); ctx.closePath();
    paint(ctx, '#4d9d5d', INK, 3.2);
    // cob
    const g = ctx.createLinearGradient(-9, 0, 10, 0);
    g.addColorStop(0, '#ffe68d'); g.addColorStop(0.45, '#ffc83d'); g.addColorStop(1, '#efa021');
    rrect(ctx, -10, -22, 20, 40, [10, 10, 9, 9]); paint(ctx, g, INK, 3.5);
    ctx.save(); rrect(ctx, -10, -22, 20, 40, [10, 10, 9, 9]); ctx.clip();
    ctx.strokeStyle = 'rgba(182,104,18,.52)'; ctx.lineWidth = 1.6;
    for (let row = 0; row < 6; row++) {
      const yy = -16 + row * 6.6;
      ctx.beginPath();
      for (let col = 0; col < 5; col++) {
        const xx = -10 + col * 4.6;
        const y2 = yy + (col % 2 ? 2.6 : 0) + Math.sin(xx * 0.35 + row) * 0.8;
        if (col === 0) ctx.moveTo(xx, y2); else ctx.lineTo(xx, y2);
      }
      ctx.stroke();
    }
    ctx.beginPath();
    for (let xx = -5; xx <= 6; xx += 4.8) { ctx.moveTo(xx, -24); ctx.lineTo(xx, 20); }
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.36)';
    ctx.beginPath(); ctx.ellipse(-4.5, -11, 2.5, 7, -0.15, 0, TAU); ctx.fill();
    ctx.restore();
    // front husk
    ctx.beginPath(); ctx.moveTo(4, 9); ctx.quadraticCurveTo(17, 7, 18, 21); ctx.quadraticCurveTo(8, 21, 2, 12); ctx.closePath();
    paint(ctx, '#6dc175', INK, 3.2);
    ctx.fillStyle = 'rgba(255,255,255,.82)';
    ctx.beginPath(); ctx.arc(2.5, -17.5, 1.7, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // ---------- The chicken ----------
  function strokeLimbs(pts, outerColor, outerW, innerColor, innerW) {
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = outerColor; ctx.lineWidth = outerW;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
    ctx.strokeStyle = innerColor; ctx.lineWidth = innerW;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
  }

  function drawChickenLeg(phase, far, air, sliding, bobY, vy) {
    const p = phase + (far ? Math.PI : 0);
    let stride, lift, bend;
    if (sliding) {
      // both feet slide out in front
      stride = 14 + Math.sin(phase * 2 + (far ? 0.9 : 0)) * 2.2 + (far ? -3 : 0);
      lift = 0.5;
      bend = 1.5;
    } else if (air) {
      // tucked front leg + trailing back leg while rising; both reach down to land
      const fall = clamp(-(vy || 0) / 900, 0, 1);
      stride = far ? lerp(-14, -7, fall) : lerp(9, 15, fall);
      lift = far ? lerp(10, 6, fall) : lerp(18, 9, fall);
      bend = far ? 7 : 6;
    } else {
      const c = Math.cos(p), s = Math.sin(p);
      stride = c * 18;
      lift = Math.max(0, s) * 15;
      bend = 3 + Math.max(0, s) * 6;
    }
    const hx = far ? -7 : 5;
    const hy = bobY - 33;
    const fx = hx + stride;
    const fy = -lift;
    // Hock joint sits behind the leg line — bird legs bend backwards.
    const kx = hx + (fx - hx) * 0.42 - bend;
    const ky = hy + (fy - hy) * 0.5 + (air || sliding ? 0 : 1.5);
    const inner = far ? '#d97a22' : '#f59a36';
    const outline = far ? '#241531' : INK;
    strokeLimbs([[hx, hy], [kx, ky], [fx, fy]], outline, far ? 8 : 8.6, inner, far ? 3.8 : 4.4);

    // Three-toed foot: toes dangle while the leg is lifted and flatten on the ground.
    const tilt = sliding ? -0.05 : clamp(lift * 0.03, 0, 0.55) + (air ? 0.1 : 0);
    const toes = [[13.5, 0.4, 4.2], [10, 5.4, 3.7], [-8.5, 1.8, 3.3]];
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(tilt);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = outline;
    for (const [dx, dy, w] of toes) {
      ctx.lineWidth = w + 3.6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, dy); ctx.stroke();
    }
    ctx.strokeStyle = inner;
    for (const [dx, dy, w] of toes) {
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, dy); ctx.stroke();
    }
    ctx.restore();
  }

  function drawChickenLocal(o) {
    const ph = o.phase;
    const air = o.air && !o.sliding;
    const bobY = (air || o.sliding) ? 0 : -Math.abs(Math.sin(ph)) * 3.4;
    const startled = !!o.startled;

    // tail feathers
    ctx.save();
    ctx.translate(-25, bobY - 65);
    const tailCols = ['#f5d5a1', '#ffe7c0', '#fff4e0'];
    const tailAng = [-2.64, -2.2, -1.76];
    for (let i = 0; i < 3; i++) {
      const a = tailAng[i] + Math.sin(ph * 0.9 + i * 0.7) * 0.06 + (air ? -0.1 : 0);
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 7); ctx.bezierCurveTo(-13, 6, -16, -20, 0, -38); ctx.bezierCurveTo(16, -20, 13, 6, 0, 7); ctx.closePath();
      paint(ctx, tailCols[i], INK, 4.4);
      ctx.strokeStyle = 'rgba(190,148,96,.5)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -26); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // legs
    drawChickenLeg(ph, true, air, o.sliding, bobY, o.vy || 0);
    drawChickenLeg(ph, false, air, o.sliding, bobY, o.vy || 0);

    // body
    ctx.save();
    ctx.translate(2, bobY - 58);
    const tilt = air ? clamp(o.vy / 1500, -0.2, 0.24) + 0.02 : 0.045 * Math.sin(ph);
    ctx.rotate(o.sliding ? 0 : tilt);
    ctx.beginPath(); ctx.ellipse(0, 0, 39, 34, 0, 0, TAU);
    const bg = ctx.createLinearGradient(0, -34, 0, 34);
    bg.addColorStop(0, '#fffdf5'); bg.addColorStop(0.55, '#fff5e2'); bg.addColorStop(1, '#f2d5a7');
    paint(ctx, bg, INK, 4.6);
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, 39, 34, 0, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(212,164,104,.28)';
    ctx.beginPath(); ctx.ellipse(6, 31, 34, 15, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.36)';
    ctx.beginPath(); ctx.ellipse(-9, -13, 19, 10, -0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(196,154,102,.55)'; ctx.lineWidth = 2.3; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const ax = -25 + i * 6, ay = -6 + i * 11;
      ctx.beginPath(); ctx.arc(ax, ay, 8, -0.5, 0.75); ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    // wing
    ctx.save();
    ctx.translate(1, bobY - 62);
    let wingAng;
    if (o.sliding) wingAng = -0.16;
    else if (startled) wingAng = 1.05 + Math.sin(o.t * 26) * 0.35;
    else if (air) wingAng = 0.95 + Math.sin(o.t * 26) * 0.48;
    else wingAng = 0.08 + Math.sin(ph) * 0.18;
    ctx.rotate(wingAng);
    ctx.beginPath();
    ctx.moveTo(8, 2); ctx.bezierCurveTo(-2, -13, -29, -13, -38, -3); ctx.bezierCurveTo(-30, 11, -6, 14, 8, 5); ctx.closePath();
    paint(ctx, '#f8ddb1', INK, 4.3);
    ctx.strokeStyle = 'rgba(196,152,96,.72)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-3, 1); ctx.quadraticCurveTo(-13, -3, -23, -4); ctx.moveTo(-7, 5); ctx.quadraticCurveTo(-17, 5, -26, 3); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.34)';
    ctx.beginPath(); ctx.ellipse(-15, -6, 11, 3.4, 0.12, 0, TAU); ctx.fill();
    ctx.restore();

    // teal bandana tails (always streaming behind in the wind)
    ctx.save();
    ctx.translate(-3, bobY - 80);
    for (let k = 0; k < 2; k++) {
      const len = k === 0 ? 33 : 27;
      const offY = k === 0 ? -2 : 5;
      const wy = Math.sin(ph * 1.15 + k * 0.9 + (o.t || 0) * 2.5) * 4.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-len * 0.45, -9 + offY + wy, -len, -4 + offY + wy * 1.5);
      ctx.quadraticCurveTo(-len * 0.55, 7 + offY + wy * 0.7, 0, 8);
      ctx.closePath();
      paint(ctx, k === 0 ? '#2fa194' : '#23877d', INK, 3.6);
    }
    ctx.restore();

    // neck band + knot
    ctx.save();
    ctx.translate(13, bobY - 79);
    ctx.rotate(-0.3);
    rrect(ctx, -18, -6.5, 36, 13, 6.5); paint(ctx, '#2fa194', INK, 3.6);
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-11, -2.5); ctx.lineTo(6, -2.5); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(-1, bobY - 80, 5.8, 0, TAU); paint(ctx, '#2fa194', INK, 3.4);

    // head
    ctx.save();
    ctx.translate(29, bobY - 93 + (air ? -1 : 0));
    ctx.rotate(0.045 * Math.sin(ph) + (air ? -0.1 : 0) + (startled ? -0.09 : 0));
    // wattle
    ctx.save(); ctx.translate(13, 17); ctx.rotate(0.14);
    ctx.beginPath(); ctx.ellipse(0, 0, 6.4, 11.5, 0, 0, TAU); paint(ctx, '#e54a36', INK, 3.6);
    ctx.restore();
    // comb
    puffsPath(ctx, [[-11, -20, 8], [-1, -28, 10], [10, -22, 8.5]], '#e9503b', INK, 4.2);
    // cheeks + head base
    ctx.beginPath(); ctx.ellipse(0, 0, 23, 22, 0, 0, TAU);
    const hg = ctx.createLinearGradient(0, -22, 0, 22);
    hg.addColorStop(0, '#fffef7'); hg.addColorStop(0.65, '#fdf2dd'); hg.addColorStop(1, '#f4dcb8');
    paint(ctx, hg, INK, 4.5);
    ctx.fillStyle = 'rgba(255,125,108,.4)';
    ctx.beginPath(); ctx.ellipse(3, 8.5, 6.2, 4, 0, 0, TAU); ctx.fill();
    // beak (lower opens when spooked)
    const open = startled ? 0.38 : (air ? clamp(-o.vy / 3800, 0, 0.12) : 0.02);
    ctx.save();
    ctx.translate(19, 7); ctx.rotate(open);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(11, 0.5, 20, 5); ctx.quadraticCurveTo(10, 11, -2, 7); ctx.closePath();
    paint(ctx, '#ee8b1c', INK, 3.8);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(18, -4); ctx.quadraticCurveTo(35, -5.2, 47, 2); ctx.quadraticCurveTo(37, 7.2, 19, 6.6); ctx.closePath();
    paint(ctx, '#ffb130', INK, 4.2);
    ctx.strokeStyle = 'rgba(196,104,20,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(27, 2, 2.2, 1.1, 0.2, 0, TAU); ctx.fillStyle = 'rgba(196,104,20,.5)'; ctx.fill();
    // eye
    if (startled) {
      ctx.beginPath(); ctx.arc(8, -5, 6.6, 0, TAU); paint(ctx, '#fffcf2', INK, 2.8);
      ctx.beginPath(); ctx.arc(9.6, -5, 2.5, 0, TAU); paint(ctx, INK, null);
      ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(1.5, -14.5); ctx.quadraticCurveTo(8, -17, 14.5, -14.5); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(9, -5, 4.8, 0, TAU); paint(ctx, INK, null);
      ctx.fillStyle = '#fffdf4';
      ctx.beginPath(); ctx.arc(10.7, -6.8, 1.65, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3.7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0.5, -14); ctx.lineTo(16, -9); ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- The dino skin (unlocked at 1,000,000 m) ----------
  function drawDinoLeg(phase, far, air, sliding, bobY, vy) {
    const p = phase + (far ? Math.PI : 0);
    let stride, lift, bend;
    if (sliding) {
      stride = 16 + Math.sin(phase * 2 + (far ? 0.9 : 0)) * 2.4 + (far ? -3 : 0);
      lift = 0.5;
      bend = 2;
    } else if (air) {
      const fall = clamp(-(vy || 0) / 900, 0, 1);
      stride = far ? lerp(-15, -8, fall) : lerp(10, 17, fall);
      lift = far ? lerp(11, 7, fall) : lerp(20, 10, fall);
      bend = far ? 8 : 7;
    } else {
      const c = Math.cos(p), s = Math.sin(p);
      stride = c * 20;
      lift = Math.max(0, s) * 16;
      bend = 3 + Math.max(0, s) * 6;
    }
    const hx = far ? -8 : 5;
    const hy = bobY - 38;
    const fx = hx + stride;
    const fy = -lift;
    const kx = hx + (fx - hx) * 0.42 - bend;
    const ky = hy + (fy - hy) * 0.5 + (air || sliding ? 0 : 1.5);
    const inner = far ? '#3e9354' : '#5bba67';
    const outline = far ? '#221630' : INK;

    // chunky thigh
    ctx.save();
    ctx.beginPath(); ctx.ellipse(hx + 1, hy + 6, 11.5, 13.5, -0.2, 0, TAU);
    paint(ctx, inner, outline, far ? 3.8 : 4.3);
    ctx.restore();
    // shin + hock (bird-style backwards bend)
    strokeLimbs([[hx, hy + 3], [kx, ky], [fx, fy]], outline, far ? 10.4 : 11.2, inner, far ? 5 : 5.8);

    // three-toed clawed foot
    const tilt = sliding ? -0.05 : clamp(lift * 0.03, 0, 0.52) + (air ? 0.09 : 0);
    const toes = [[15.5, 0.6, 5.4], [11.5, 6, 4.8], [-8, 2.8, 4.2]];
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(tilt);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = outline;
    for (const [dx, dy, w] of toes) {
      ctx.lineWidth = w + 3.6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, dy); ctx.stroke();
    }
    ctx.strokeStyle = inner;
    for (const [dx, dy, w] of toes) {
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, dy); ctx.stroke();
    }
    // ivory claw tips
    for (const [dx, dy] of toes) {
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      ctx.beginPath();
      ctx.moveTo(dx - nx * 2.5, dy - ny * 2.5);
      ctx.lineTo(dx + ux * 6.4 + nx * 0.4, dy + uy * 6.4 + ny * 0.4);
      ctx.lineTo(dx + nx * 2.5, dy + ny * 2.5);
      ctx.closePath();
      paint(ctx, '#fff1cf', outline, 2.4);
    }
    ctx.restore();
  }

  function drawDinoPlate(x, y, ang, w, h) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(-w / 2, 5);
    ctx.quadraticCurveTo(-w * 0.34, -h * 0.42, 0, -h);
    ctx.quadraticCurveTo(w * 0.36, -h * 0.48, w / 2, 5);
    ctx.closePath();
    paint(ctx, '#ffc247', INK, 3.8);
    ctx.beginPath();
    ctx.moveTo(-w * 0.14, -h * 0.32);
    ctx.quadraticCurveTo(0, -h * 0.68, w * 0.14, -h * 0.36);
    ctx.strokeStyle = 'rgba(255, 243, 196, .75)'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }

  function drawDinoLocal(o) {
    const ph = o.phase;
    const air = o.air && !o.sliding;
    const sliding = !!o.sliding;
    const bobY = (air || sliding) ? 0 : -Math.abs(Math.sin(ph)) * 3.6;
    const startled = !!o.startled;
    const baseY = bobY - 58;
    const sway = Math.sin(ph * 1.05 + (o.t || 0) * 2.1) * 5.5;

    // tail plates (bases get hidden under the tail)
    drawDinoPlate(-43, baseY - 19 + sway * 0.25, -0.86, 13, 12);
    drawDinoPlate(-59, baseY - 11 + sway * 0.6, -0.98, 11, 10);

    // tail
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-18, baseY - 22);
    ctx.quadraticCurveTo(-46, baseY - 27 + sway * 0.35, -80, baseY - 3 + sway);
    ctx.quadraticCurveTo(-52, baseY + 11 + sway * 0.4, -22, baseY + 20);
    ctx.closePath();
    const tg = ctx.createLinearGradient(0, baseY - 28, 0, baseY + 22);
    tg.addColorStop(0, '#83d97a'); tg.addColorStop(1, '#479f5a');
    paint(ctx, tg, INK, 4.4);
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(248, 231, 182, .85)';
    ctx.beginPath(); ctx.ellipse(-42, baseY + 17 + sway * 0.3, 35, 11, -0.17, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.restore();

    // back plates (bases hidden under the body)
    drawDinoPlate(-24, baseY - 20, -0.74, 15, 14);
    drawDinoPlate(-9, baseY - 30, -0.32, 17, 16);
    drawDinoPlate(7, baseY - 32, 0.02, 17, 16);
    drawDinoPlate(22, baseY - 26, 0.42, 14, 12);

    // legs
    drawDinoLeg(ph, true, air, sliding, bobY, o.vy || 0);
    drawDinoLeg(ph, false, air, sliding, bobY, o.vy || 0);

    // body
    ctx.save();
    ctx.translate(0, baseY);
    const tilt = air ? clamp((o.vy || 0) / 1600, -0.16, 0.18) + 0.02 : 0.05 * Math.sin(ph);
    ctx.rotate(sliding ? 0 : tilt);
    ctx.beginPath(); ctx.ellipse(0, 0, 37, 31, 0, 0, TAU);
    const bg = ctx.createLinearGradient(0, -33, 0, 33);
    bg.addColorStop(0, '#8ade7e'); bg.addColorStop(0.55, '#5fbd69'); bg.addColorStop(1, '#429d59');
    paint(ctx, bg, INK, 4.6);
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, 37, 31, 0, 0, TAU); ctx.clip();
    // cream belly
    ctx.fillStyle = '#f8e7b6';
    ctx.beginPath(); ctx.ellipse(11, 23, 24, 19, -0.12, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(212, 176, 106, .55)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-3, 14); ctx.quadraticCurveTo(8, 21, 24, 17); ctx.stroke();
    // darker back bands
    ctx.strokeStyle = 'rgba(47, 122, 70, .38)'; ctx.lineWidth = 4.6;
    ctx.beginPath(); ctx.moveTo(-21, -17); ctx.quadraticCurveTo(-13, -9, -10, 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, -22); ctx.quadraticCurveTo(2, -13, 4, -3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(11, -21); ctx.quadraticCurveTo(17, -14, 19, -6); ctx.stroke();
    // soft highlight
    ctx.fillStyle = 'rgba(255,255,255,.26)';
    ctx.beginPath(); ctx.ellipse(-11, -16, 15, 7, -0.25, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.restore();

    // neck
    ctx.save();
    ctx.beginPath(); ctx.ellipse(22, bobY - 84, 16, 17, -0.25, 0, TAU);
    const ng = ctx.createLinearGradient(0, bobY - 102, 0, bobY - 68);
    ng.addColorStop(0, '#7fd676'); ng.addColorStop(1, '#4aa85c');
    paint(ctx, ng, INK, 4.5);
    ctx.restore();

    // teal bandana tails streaming behind
    ctx.save();
    ctx.translate(8, bobY - 84);
    for (let k = 0; k < 2; k++) {
      const len = k === 0 ? 34 : 28;
      const offY = k === 0 ? -2 : 5;
      const wy = Math.sin(ph * 1.15 + k * 0.9 + (o.t || 0) * 2.5) * 4.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-len * 0.45, -9 + offY + wy, -len, -4 + offY + wy * 1.5);
      ctx.quadraticCurveTo(-len * 0.55, 7 + offY + wy * 0.7, 0, 8);
      ctx.closePath();
      paint(ctx, k === 0 ? '#2fa194' : '#23877d', INK, 3.6);
    }
    ctx.restore();

    // bandana band + knot
    ctx.save();
    ctx.translate(19, bobY - 85);
    ctx.rotate(-0.5);
    rrect(ctx, -20, -6.5, 40, 13, 6.5); paint(ctx, '#2fa194', INK, 3.6);
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, -2.5); ctx.lineTo(8, -2.5); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(5, bobY - 85, 5.8, 0, TAU); paint(ctx, '#2fa194', INK, 3.4);

    // tiny arms
    ctx.save();
    ctx.translate(22, baseY - 4);
    let armAng;
    if (sliding) armAng = 0.55;
    else if (startled) armAng = -1.0 + Math.sin((o.t || 0) * 26) * 0.28;
    else if (air) armAng = -0.85 + Math.sin((o.t || 0) * 24) * 0.2;
    else armAng = 0.12 + Math.sin(ph * 2) * 0.22;
    ctx.rotate(armAng);
    strokeLimbs([[0, 0], [9, 6], [17, 3]], INK, 9.2, '#5fbd69', 4.2);
    ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(16, 2); ctx.lineTo(22, 1); ctx.moveTo(16, 4); ctx.lineTo(21, 6); ctx.stroke();
    ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(16, 2); ctx.lineTo(22, 1); ctx.moveTo(16, 4); ctx.lineTo(21, 6); ctx.stroke();
    ctx.restore();

    // head
    ctx.save();
    ctx.translate(33, bobY - 98 + (air ? -1 : 0));
    ctx.rotate(0.045 * Math.sin(ph) + (air ? -0.08 : 0) + (startled ? -0.08 : 0));
    const jawOpen = startled ? 0.42 : (air ? clamp(-(o.vy || 0) / 4200, 0, 0.16) : 0.03);

    // lower jaw + mouth interior
    ctx.save();
    ctx.translate(-10, 6);
    ctx.rotate(jawOpen);
    ctx.beginPath(); rrect(ctx, 2, -12, 47, 14, 6);
    paint(ctx, '#7a2135', INK, 3.2);
    ctx.fillStyle = '#e85d6a';
    ctx.beginPath(); ctx.ellipse(28, -2, 13, 4.2, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); rrect(ctx, 0, -2, 53, 16, [5, 13, 9, 7]);
    const jg = ctx.createLinearGradient(0, -2, 0, 16);
    jg.addColorStop(0, '#6cc670'); jg.addColorStop(1, '#469f5a');
    paint(ctx, jg, INK, 4.2);
    ctx.restore();

    // upper head
    ctx.beginPath(); rrect(ctx, -22, -27, 64, 36, [17, 18, 11, 14]);
    const hg = ctx.createLinearGradient(0, -27, 0, 10);
    hg.addColorStop(0, '#8fe083'); hg.addColorStop(0.6, '#63c06c'); hg.addColorStop(1, '#4aa75d');
    paint(ctx, hg, INK, 4.5);
    // snout shading + cheek
    ctx.save();
    ctx.beginPath(); rrect(ctx, -22, -27, 64, 36, [17, 18, 11, 14]); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.24)';
    ctx.beginPath(); ctx.ellipse(8, -21, 19, 5, -0.08, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255, 128, 108, .34)';
    ctx.beginPath(); ctx.ellipse(6, 1, 7.4, 4.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
    // nostril
    ctx.fillStyle = 'rgba(28, 58, 34, .82)';
    ctx.beginPath(); ctx.ellipse(33, -13, 2.9, 2.2, -0.2, 0, TAU); ctx.fill();
    // brow
    ctx.strokeStyle = INK; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    const browY = startled ? -22 : -21;
    ctx.beginPath(); ctx.moveTo(1, browY + 1); ctx.quadraticCurveTo(9, browY - 3, 19, browY + 1.5); ctx.stroke();
    // eye
    if (startled) {
      ctx.beginPath(); ctx.arc(12, -10, 7.8, 0, TAU); paint(ctx, '#fffcf2', INK, 3);
      ctx.beginPath(); ctx.arc(13.6, -10, 2.8, 0, TAU); paint(ctx, INK, null);
    } else {
      ctx.beginPath(); ctx.arc(12, -9, 7.2, 0, TAU); paint(ctx, '#fffdf4', INK, 3);
      ctx.beginPath(); ctx.arc(14, -9, 4, 0, TAU); paint(ctx, INK, null);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(15.2, -10.6, 1.5, 0, TAU); ctx.fill();
    }
    // upper teeth peeking over the lip
    for (const [tx, tw, th] of [[15, 4.4, 6.5], [24.5, 5, 7.6], [34, 4.4, 6.5]]) {
      ctx.beginPath();
      ctx.moveTo(tx - tw / 2, 8.4); ctx.lineTo(tx, 8.4 + th); ctx.lineTo(tx + tw / 2, 8.4); ctx.closePath();
      paint(ctx, '#fff6e0', INK, 2.2);
    }
    ctx.restore();
  }

  function drawChickenAt(x, feetY, o) {
    ctx.save();
    ctx.translate(x, feetY);
    if (o.sliding) {
      ctx.translate(-7, 4);
      ctx.rotate(0.11);
      ctx.scale(S * 1.13, S * 0.5);
    } else {
      ctx.scale(S, S);
    }
    if (dinoUnlocked) drawDinoLocal(o);
    else drawChickenLocal(o);
    ctx.restore();
  }

  // ---------- The KFC owner ----------
  function drawOwnerBucket(wTop, h) {
    // anchored at the rim center
    const wBot = wTop * 0.76;
    ctx.save();
    // wire handle
    ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-wTop / 2 + 2, 2); ctx.quadraticCurveTo(0, -wTop * 0.62, wTop / 2 - 2, 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,242,217,.55)'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-wTop / 2 + 3, 1); ctx.quadraticCurveTo(0, -wTop * 0.6, wTop / 2 - 3, 1); ctx.stroke();
    const bucketPath = () => {
      ctx.beginPath();
      ctx.moveTo(-wTop / 2, 0); ctx.lineTo(wTop / 2, 0); ctx.lineTo(wBot / 2, h);
      ctx.quadraticCurveTo(0, h + 3.5, -wBot / 2, h); ctx.closePath();
    };
    bucketPath(); ctx.fillStyle = '#d43b2d'; ctx.fill();
    ctx.save(); bucketPath(); ctx.clip();
    for (let i = 0; i < 5; i++) {
      if (i % 2 === 1) continue;
      ctx.fillStyle = i % 4 === 0 ? '#d43b2d' : '#f9ecd8';
      ctx.fillRect(-wTop / 2 + (i * wTop) / 5, -2, wTop / 5 + 1, h + 8);
    }
    // stripe tones: red, cream, red, cream, red
    ctx.fillStyle = '#d43b2d';
    ctx.fillRect(-wTop / 2, -2, wTop * 0.16, h + 8);
    ctx.fillStyle = '#f9ecd8';
    ctx.fillRect(-wTop / 2 + wTop * 0.16, -2, wTop * 0.17, h + 8);
    ctx.fillStyle = '#d43b2d';
    ctx.fillRect(-wTop / 2 + wTop * 0.33, -2, wTop * 0.34, h + 8);
    ctx.fillStyle = '#f9ecd8';
    ctx.fillRect(-wTop / 2 + wTop * 0.67, -2, wTop * 0.17, h + 8);
    ctx.fillStyle = '#d43b2d';
    ctx.fillRect(-wTop / 2 + wTop * 0.84, -2, wTop * 0.17, h + 8);
    ctx.fillStyle = 'rgba(94,22,34,.16)';
    ctx.fillRect(wTop * 0.16, -2, wTop * 0.34, h + 8);
    // oval label
    ctx.beginPath(); ctx.ellipse(0, h * 0.57, wTop * 0.36, h * 0.255, 0, 0, TAU);
    paint(ctx, '#fff4e3', INK, 2);
    ctx.fillStyle = '#c9342a';
    ctx.font = `400 ${Math.round(wTop * 0.34)}px ${DISPLAY}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('KFC', 0, h * 0.58);
    ctx.restore();
    bucketPath(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    // rolled rim
    rrect(ctx, -wTop / 2 - 3, -4.5, wTop + 6, 9.5, 4.7); paint(ctx, '#fff4e2', INK, 3.8);
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-wTop / 2 + 4, -2); ctx.lineTo(wTop / 2 - 3, -2); ctx.stroke();
    ctx.restore();
  }

  function drawOwnerHand(x, y, ang, spread) {
    const skin = '#f2b38b';
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const fingers = [
      [7.5, -5.4, 17.5 + spread * 3, -7.2 - spread * 2.6],
      [8.5, -0.4, 19.5 + spread * 3.2, -0.6],
      [7.5, 4.6, 17 + spread * 2.6, 5.2 + spread * 1.6]
    ];
    for (const [x0, y0, x1, y1] of fingers) {
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2 - 2 - spread * 3;
      ctx.strokeStyle = INK; ctx.lineWidth = 9.6;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
      ctx.strokeStyle = skin; ctx.lineWidth = 4.8;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
    }
    // thumb
    ctx.strokeStyle = INK; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(4, -10 - spread * 4, 11, -9 - spread * 4); ctx.stroke();
    ctx.strokeStyle = skin; ctx.lineWidth = 5.2;
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(4, -10 - spread * 4, 11, -9 - spread * 4); ctx.stroke();
    // palm
    ctx.beginPath(); ctx.ellipse(2, 0, 9.8, 9.2, 0, 0, TAU);
    paint(ctx, skin, INK, 3.6);
    ctx.fillStyle = 'rgba(255,255,255,.17)';
    ctx.beginPath(); ctx.ellipse(0, -3, 4.6, 3, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawSweatDrop(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(-0.55);
    ctx.fillStyle = '#c5edf6';
    ctx.strokeStyle = 'rgba(43,26,51,.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.9);
    ctx.quadraticCurveTo(s * 0.3, -s * 0.5, s, 0.1);
    ctx.arc(0, 0, s, 0, Math.PI);
    ctx.quadraticCurveTo(-s * 0.9, -s * 0.4, 0, -s * 1.9);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawOwnerLeg(p, far, up) {
    const hipX = far ? -8 : 4;
    const hipY = -66 + up * 0.35;
    const stride = Math.cos(p) * 25;
    const lift = Math.max(0, Math.sin(p)) * 20;
    const fx = hipX + stride;
    const fy = -lift;
    const kx = (hipX + fx) / 2 + 12 + lift * 0.15;
    const ky = (hipY + fy) / 2 - 1;
    strokeLimbs([[hipX, hipY], [kx, ky], [fx, fy]], INK, 22, far ? '#221c38' : '#3b3160', 15);
    ctx.save();
    ctx.translate(fx + 4, fy - 5);
    ctx.rotate(clamp(stride * 0.006, -0.18, 0.18) + lift * 0.008);
    rrect(ctx, -10, -6.6, 27, 12.6, 6.3);
    paint(ctx, far ? '#5a3923' : '#7c4e2f', INK, 3.5);
    // sole + polish highlight
    ctx.strokeStyle = far ? '#d8bd93' : '#f3dcb6'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-5.5, 4.4); ctx.lineTo(12.5, 4.4); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,242,217,.32)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-4, -3.4); ctx.lineTo(8, -3.4); ctx.stroke();
    ctx.restore();
  }

  function drawOwnerLocal(o) {
    const ph = o.phase;
    const up = -Math.abs(Math.sin(ph)) * 3.2;
    const danger = o.danger || 0;
    const reach = o.reach || 0;
    const caught = o.caught || 0;

    // speed streaks trailing behind
    ctx.save();
    ctx.strokeStyle = `rgba(255,242,217,${0.2 + danger * 0.16})`;
    ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const yy = -132 + i * 30 + Math.sin(ph * 2 + i) * 3;
      const sx = -44 - (i % 2) * 7 - Math.sin(ph + i * 2) * 4;
      const len = 22 + (Math.sin(o.t * 8 + i * 2.4) * 0.5 + 0.5) * 18;
      ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx - len, yy + 5); ctx.stroke();
    }
    ctx.restore();

    // back arm carrying the bucket
    ctx.save();
    const sw1 = Math.sin(ph + Math.PI) * 7;
    const e1x = -34, e1y = up - 96 + sw1, h1x = -31 + Math.sin(ph) * 3, h1y = up - 72 + sw1;
    strokeLimbs([[-14, up - 114], [e1x, e1y], [h1x, h1y]], INK, 21, '#f8f0e4', 13.5);
    ctx.save();
    ctx.translate(h1x, h1y);
    ctx.rotate(0.1 + Math.sin(ph + 0.6) * 0.17 + caught * 0.25);
    ctx.save(); ctx.translate(0, 13);
    drawOwnerBucket(42, 46);
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 8.6, 0, TAU); paint(ctx, '#f2b38b', INK, 3.6);
    ctx.restore();
    ctx.restore();

    // legs
    drawOwnerLeg(ph + Math.PI, true, up);
    drawOwnerLeg(ph, false, up);

    // torso, apron, tie, reaching arm, head live in bobbed space
    ctx.save();
    ctx.translate(0, up);

    const torso = () => rrect(ctx, -25, -131, 52, 75, [24, 24, 15, 15]);
    torso();
    const tg = ctx.createLinearGradient(-25, -131, 25, -56);
    tg.addColorStop(0, '#fffdf7'); tg.addColorStop(0.55, '#fbf2e6'); tg.addColorStop(1, '#e6d8e2');
    paint(ctx, tg, INK, 4.6);
    ctx.save();
    torso(); ctx.clip();
    ctx.fillStyle = 'rgba(116,86,142,.16)'; ctx.fillRect(-27, -133, 14, 82);
    ctx.strokeStyle = 'rgba(79,56,92,.32)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6, -129); ctx.quadraticCurveTo(-1, -117, -8, -103); ctx.stroke();
    // red apron panel
    ctx.beginPath(); ctx.moveTo(1, -128); ctx.lineTo(28, -128); ctx.lineTo(30, -57); ctx.lineTo(-5, -57); ctx.lineTo(-9, -94); ctx.closePath();
    paint(ctx, '#cd3a2d', null);
    ctx.strokeStyle = 'rgba(255,242,217,.52)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, -122); ctx.lineTo(-4, -94); ctx.lineTo(1, -64); ctx.lineTo(24, -64); ctx.stroke();
    ctx.fillStyle = '#fff2d9';
    ctx.font = `400 14px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('KFC', 12, -90);
    // double-breasted buttons
    ctx.fillStyle = INK;
    for (const by of [-114, -97, -80]) { ctx.beginPath(); ctx.arc(-14, by, 2.4, 0, TAU); ctx.fill(); }
    ctx.restore();
    torso(); ctx.strokeStyle = INK; ctx.lineWidth = 4.6; ctx.stroke();

    // bolo tie
    ctx.strokeStyle = INK; ctx.lineWidth = 2.7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-8, -131); ctx.lineTo(7, -112); ctx.lineTo(25, -131); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7, -112); ctx.lineTo(3, -97); ctx.moveTo(7, -112); ctx.lineTo(11, -97); ctx.stroke();
    ctx.beginPath(); ctx.arc(7, -112, 4.8, 0, TAU); paint(ctx, '#1e1728', INK, 2.2);
    ctx.fillStyle = '#ffd568';
    ctx.beginPath(); ctx.arc(3, -97, 2.1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(11, -97, 2.1, 0, TAU); ctx.fill();

    // reaching arm
    const sw = Math.sin(ph) * 9;
    const shx = 17, shy = -116;
    const ex = 41, ey = -109 + sw * 0.42 - danger * 2;
    const hx = 67 + reach * 14, hy = -112 - reach * 9 + sw * 0.42 - caught * 4;
    strokeLimbs([[shx, shy], [ex, ey], [hx, hy]], INK, 21.5, '#fcf5eb', 13.8);
    ctx.strokeStyle = 'rgba(79,56,92,.36)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx - 7, hy - 5); ctx.lineTo(hx - 5, hy + 6); ctx.stroke();
    drawOwnerHand(hx, hy, -0.1 - reach * 0.14 + sw * 0.02 + caught * 0.1, 0.32 + reach * 0.68);

    // head
    ctx.save();
    ctx.translate(10, -149 + Math.sin(ph * 2) * 1.5 - caught * 2);
    ctx.rotate(0.06 + reach * 0.045 + caught * 0.05);
    // white hair behind the face
    puffsPath(ctx, [[-14, -9, 12], [-21, 3, 10], [-10, -19, 12], [3, -24, 12], [16, -22, 11]], '#fff9ee', INK, 4.0);
    // ear
    ctx.beginPath(); ctx.arc(-18, 4, 6.5, 0, TAU); paint(ctx, '#efae86', INK, 3.2);
    ctx.beginPath(); ctx.arc(-18, 4, 2.8, -0.6, 1.8); ctx.strokeStyle = 'rgba(120,62,48,.65)'; ctx.lineWidth = 2; ctx.stroke();
    // face
    ctx.beginPath(); ctx.ellipse(2, 3, 20.5, 21, 0, 0, TAU);
    const fg = ctx.createLinearGradient(0, -18, 0, 24);
    fg.addColorStop(0, '#f8c29b'); fg.addColorStop(1, '#e7a07a');
    paint(ctx, fg, INK, 4.6);
    // mouth + teeth
    ctx.beginPath(); ctx.ellipse(14, 14, 6.3, 4.3 + caught * 2.2, 0.08, 0, TAU); paint(ctx, '#4a1c2a', INK, 2.4);
    rrect(ctx, 10, 10.2, 8.4, 2.9, 1.2); paint(ctx, '#fff9ec', null);
    // moustache
    puffsPath(ctx, [[11, 9.6, 4.8], [18.6, 9.6, 5.5]], '#fffaf0', INK, 3.2);
    // goatee
    ctx.beginPath();
    ctx.moveTo(11.4, 19.6); ctx.quadraticCurveTo(16, 17.4, 21.7, 19);
    ctx.quadraticCurveTo(22.6, 27.5, 16.5, 35.5); ctx.quadraticCurveTo(10.8, 28, 11.4, 19.6); ctx.closePath();
    paint(ctx, '#fffaf0', INK, 3.6);
    // nose
    ctx.beginPath(); ctx.ellipse(22.4, 5.2, 6.8, 6.1, 0.15, 0, TAU); paint(ctx, '#f7bd96', INK, 3.6);
    ctx.fillStyle = 'rgba(255,255,255,.3)';
    ctx.beginPath(); ctx.ellipse(21.2, 2.6, 2.8, 1.5, -0.3, 0, TAU); ctx.fill();
    // front hair curls
    puffsPath(ctx, [[-3, -18.5, 6.3], [8, -21.5, 6.4]], '#fffaf0', INK, 3.4);
    // glasses lenses
    const lenses = [[2, -2.6, 7.7], [17.6, -2.6, 7.3]];
    for (const [lx, ly, lr] of lenses) {
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU);
      ctx.fillStyle = 'rgba(255,253,244,.34)'; ctx.fill();
    }
    // pupils
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(4.3, -2.4, 2.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(19.2, -2.4, 2.3, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath(); ctx.arc(5.2, -3.3, 0.8, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(20.1, -3.3, 0.8, 0, TAU); ctx.fill();
    // frames
    ctx.strokeStyle = INK; ctx.lineWidth = 3.6;
    for (const [lx, ly, lr] of lenses) { ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.stroke(); }
    ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(9.7, -2.6); ctx.lineTo(10.3, -2.6); ctx.moveTo(-5.7, -2.6); ctx.lineTo(-18, -3.4); ctx.stroke();
    // determined white brows
    ctx.lineCap = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = 8.4;
    ctx.beginPath(); ctx.moveTo(-6, -12.6); ctx.lineTo(6.6, -8.8); ctx.moveTo(11.6, -8.8); ctx.lineTo(24, -12.6); ctx.stroke();
    ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(-6, -12.6); ctx.lineTo(6.6, -8.8); ctx.moveTo(11.6, -8.8); ctx.lineTo(24, -12.6); ctx.stroke();
    ctx.restore();

    // flying sweat drops
    for (let i = 0; i < 3; i++) {
      const q = (o.t * 1.35 + i * 0.37) % 1;
      const sx = 10 - 27 - q * 31 - i * 3;
      const sy = -164 + i * 10 + Math.sin(q * 6 + i * 2) * 6 + q * 7;
      drawSweatDrop(sx, sy, 4.3 - i * 0.5, (1 - q) * (0.35 + danger * 0.35 + reach * 0.3 + caught * 0.3));
    }
    ctx.restore(); // head
    ctx.restore(); // up
  }

  function drawOwnerAt(x, feetY, o) {
    ctx.save();
    ctx.translate(x, feetY);
    ctx.scale(S, S);
    drawOwnerLocal(o);
    ctx.restore();
  }

  // ---------- Obstacles ----------
  const OB_DEFS = {
    hay: { w: 82, h: 58, hl: -34, hr: 34, ht: -54, hb: -4, clear: 62 },
    crate: { w: 68, h: 98, hl: -30, hr: 30, ht: -92, hb: -4, clear: 100 },
    cone: { w: 46, h: 64, hl: -15, hr: 17, ht: -57, hb: -4, clear: 64 },
    drone: { w: 86, h: 108, hl: -26, hr: 28, ht: -186, hb: -86, clear: 70 }
  };
  const OS = () => clamp(W / 1050, 0.84, 1);

  function obstacleBox(o) {
    const d = OB_DEFS[o.type];
    return { l: o.x + d.hl, r: o.x + d.hr, t: GROUND_Y + d.ht, b: GROUND_Y + d.hb };
  }

  function drawHay(o, t) {
    ctx.fillStyle = 'rgba(22,10,32,.27)';
    ctx.beginPath(); ctx.ellipse(0, 3, 45, 8, 0, 0, TAU); ctx.fill();
    // loose straws
    ctx.strokeStyle = '#b8792d'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    const sw = Math.sin(t * 3 + o.seed * 9) * 2;
    ctx.beginPath();
    ctx.moveTo(-33, -53); ctx.quadraticCurveTo(-45, -62, -48 + sw, -69);
    ctx.moveTo(26, -55); ctx.quadraticCurveTo(38, -66, 45 + sw, -66);
    ctx.moveTo(37, -20); ctx.quadraticCurveTo(48, -20, 52, -27);
    ctx.stroke();
    ctx.strokeStyle = '#f3c558'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-33, -54); ctx.quadraticCurveTo(-42, -61, -46 + sw, -68);
    ctx.moveTo(27, -55); ctx.quadraticCurveTo(38, -65, 44 + sw, -65);
    ctx.stroke();
    // bale
    const g = ctx.createLinearGradient(0, -60, 0, -2);
    g.addColorStop(0, '#f9d269'); g.addColorStop(0.55, '#edb446'); g.addColorStop(1, '#d4912f');
    rrect(ctx, -40, -58, 80, 54, [15, 15, 11, 11]);
    paint(ctx, g, INK, 4.6);
    ctx.save(); rrect(ctx, -40, -58, 80, 54, [15, 15, 11, 11]); ctx.clip();
    ctx.strokeStyle = 'rgba(160,96,29,.42)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const yy = -47 + i * 9.5;
      ctx.beginPath(); ctx.moveTo(-38, yy); ctx.quadraticCurveTo(-10, yy - 4 + (i % 2) * 5, 20, yy + 1); ctx.quadraticCurveTo(32, yy + 3, 39, yy - 2); ctx.stroke();
    }
    // twine
    for (const bx of [-18, 17]) {
      ctx.fillStyle = '#8d5a3a'; ctx.fillRect(bx - 3.2, -60, 6.4, 60);
      ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(bx - 2.2, -58, 1.6, 56);
      ctx.fillStyle = 'rgba(43,26,51,.28)'; ctx.fillRect(bx + 1.2, -58, 1.4, 56);
    }
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    ctx.beginPath(); ctx.ellipse(-17, -49, 19, 4.4, -0.12, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-29, -47); ctx.quadraticCurveTo(-22, -52, -12, -52); ctx.stroke();
  }

  function woodBox(x, y, w, h, r) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#dd9f5e'); g.addColorStop(0.6, '#c58649'); g.addColorStop(1, '#ad6f3d');
    rrect(ctx, x, y, w, h, r);
    paint(ctx, g, INK, 4.5);
  }

  function drawCrate(o, t) {
    ctx.fillStyle = 'rgba(22,10,32,.27)';
    ctx.beginPath(); ctx.ellipse(0, 3, 42, 8, 0, 0, TAU); ctx.fill();
    // bottom crate
    woodBox(-34, -55, 68, 52, 7);
    ctx.save(); rrect(ctx, -34, -55, 68, 52, 7); ctx.clip();
    ctx.strokeStyle = 'rgba(112,65,32,.48)'; ctx.lineWidth = 2.4;
    for (const yy of [-40, -26, -12]) { ctx.beginPath(); ctx.moveTo(-35, yy); ctx.lineTo(35, yy); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-33, -54, 64, 4);
    ctx.fillStyle = 'rgba(48,24,48,.16)'; ctx.fillRect(22, -56, 13, 55);
    ctx.restore();
    // diagonal brace
    ctx.strokeStyle = 'rgba(106,62,31,.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-29, -9); ctx.lineTo(29, -50); ctx.stroke();
    // nails
    ctx.fillStyle = 'rgba(55,34,45,.7)';
    for (const [nx, ny] of [[-27, -50], [27, -50], [-27, -8], [27, -8]]) { ctx.beginPath(); ctx.arc(nx, ny, 2, 0, TAU); ctx.fill(); }
    // stencilled KFC
    ctx.save();
    ctx.translate(0, -28); ctx.rotate(-0.045);
    ctx.font = `400 25px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(43,26,51,.22)'; ctx.fillText('KFC', 1.5, 2);
    ctx.fillStyle = '#b8312b'; ctx.fillText('KFC', 0, 0);
    ctx.strokeStyle = 'rgba(184,49,43,.8)'; ctx.lineWidth = 2;
    ctx.strokeRect(-31, -13.5, 62, 27);
    ctx.restore();
    // top crate (slightly tilted)
    ctx.save();
    ctx.translate(-2, -55); ctx.rotate(-0.055);
    woodBox(-25, -44, 50, 44, 6);
    ctx.save(); rrect(ctx, -25, -44, 50, 44, 6); ctx.clip();
    ctx.strokeStyle = 'rgba(112,65,32,.48)'; ctx.lineWidth = 2.2;
    for (const yy of [-30, -16]) { ctx.beginPath(); ctx.moveTo(-27, yy); ctx.lineTo(27, yy); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-24, -43, 46, 4);
    ctx.restore();
    ctx.strokeStyle = 'rgba(106,62,31,.55)'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-20, -7); ctx.lineTo(20, -38); ctx.stroke();
    ctx.fillStyle = 'rgba(55,34,45,.7)';
    for (const [nx, ny] of [[-20, -39], [20, -39], [-20, -8], [20, -8]]) { ctx.beginPath(); ctx.arc(nx, ny, 1.8, 0, TAU); ctx.fill(); }
    ctx.save();
    ctx.translate(0, -22); ctx.rotate(-0.055);
    ctx.font = `800 9px ${BODY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#8e382c'; ctx.fillText('FRAGILE', 0, 0);
    ctx.restore();
    ctx.restore();
  }

  function drawCone(o, t) {
    ctx.fillStyle = 'rgba(22,10,32,.25)';
    ctx.beginPath(); ctx.ellipse(1, 3, 27, 6.5, 0, 0, TAU); ctx.fill();
    rrect(ctx, -23, -10, 46, 10, 4.5); paint(ctx, '#35243f', INK, 4);
    const cg = ctx.createLinearGradient(-15, 0, 16, 0);
    cg.addColorStop(0, '#ffad56'); cg.addColorStop(0.5, '#ff8b35'); cg.addColorStop(1, '#e36f22');
    const conePath = () => {
      ctx.beginPath();
      ctx.moveTo(-15, -9); ctx.lineTo(-6.5, -58); ctx.quadraticCurveTo(0, -66, 6.5, -58); ctx.lineTo(15, -9); ctx.closePath();
    };
    conePath(); paint(ctx, cg, INK, 4.4);
    ctx.save(); conePath(); ctx.clip();
    ctx.fillStyle = '#fff2d9'; ctx.fillRect(-24, -43, 48, 12);
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(-6, -32, 3, 20, 0.1, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(88,32,20,.16)'; ctx.beginPath(); ctx.ellipse(10, -26, 5, 24, 0.08, 0, TAU); ctx.fill();
    ctx.restore();
    conePath(); ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-9, -16); ctx.lineTo(-3.5, -53); ctx.stroke();
  }

  function drawDrone(o, t) {
    const bob = Math.sin(t * 5.2 + o.seed * 8) * 4;
    // ground shadow
    ctx.fillStyle = 'rgba(22,10,32,.22)';
    ctx.beginPath(); ctx.ellipse(4, 3, 34, 6.5, 0, 0, TAU); ctx.fill();
    ctx.save();
    ctx.translate(0, bob);
    // arms and rotors
    for (const side of [-1, 1]) {
      const rx = side * 37;
      strokeLimbs([[side * 20, -169], [side * 30, -176], [rx, -180]], INK, 7, '#e9d7ba', 3);
      // spinning blur disc
      ctx.fillStyle = 'rgba(43,26,51,.16)';
      ctx.beginPath(); ctx.ellipse(rx, -185, 28, 5.8, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,242,217,.24)';
      ctx.beginPath(); ctx.ellipse(rx - 3, -186.2, 17, 2.1, 0, 0, TAU); ctx.fill();
      // blade bar + hub
      rrect(ctx, rx - 26, -187.5, 52, 5, 2.5); paint(ctx, 'rgba(32,20,46,.94)', null);
      rrect(ctx, rx - 6.5, -191, 13, 10, 3.5); paint(ctx, '#d8432f', INK, 3.2);
    }
    // blinking beacon
    const blink = 0.5 + 0.5 * Math.sin(t * 9 + o.seed * 6);
    ctx.fillStyle = `rgba(255,90,70,${0.55 + blink * 0.45})`;
    ctx.beginPath(); ctx.arc(0, -180, 4.5 + blink * 1.2, 0, TAU); ctx.fill();
    // body
    const bg = ctx.createLinearGradient(0, -175, 0, -147);
    bg.addColorStop(0, '#f4644c'); bg.addColorStop(1, '#c7322a');
    rrect(ctx, -27, -175, 54, 27, 12); paint(ctx, bg, INK, 4.5);
    // cream stripe panel
    rrect(ctx, -15, -170, 19, 16, 5); paint(ctx, '#fff2d9', INK, 2.6);
    ctx.fillStyle = '#c9342a';
    for (let i = 0; i < 3; i++) ctx.fillRect(-11 + i * 5, -168, 2.6, 12);
    // camera eye
    ctx.beginPath(); ctx.arc(17, -160, 6.4, 0, TAU); paint(ctx, '#243049', INK, 3);
    ctx.beginPath(); ctx.arc(18.6, -162, 2.1, 0, TAU); ctx.fillStyle = '#a9edff'; ctx.fill();
    // little vents
    ctx.strokeStyle = 'rgba(43,26,51,.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-19, -153.5); ctx.lineTo(-6, -153.5); ctx.stroke();
    // cables holding the bucket
    ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-11, -149); ctx.lineTo(-10, -124); ctx.moveTo(11, -149); ctx.lineTo(13, -124); ctx.stroke();
    // dangling KFC bucket
    ctx.save();
    ctx.translate(1.5, -124);
    ctx.rotate(Math.sin(t * 2.8 + o.seed * 7) * 0.07);
    drawOwnerBucket(42, 37);
    ctx.restore();
    ctx.restore();
  }

  function drawObstacle(o, t) {
    ctx.save();
    ctx.translate(o.x, GROUND_Y);
    const s = OS();
    ctx.scale(s, s);
    if (o.type === 'hay') drawHay(o, t);
    else if (o.type === 'crate') drawCrate(o, t);
    else if (o.type === 'cone') drawCone(o, t);
    else drawDrone(o, t);
    ctx.restore();
  }

  // ---------- Particles & floating text ----------
  const FEATHER_COLS = ['#fff8ec', '#ffe7c4', '#f7d7a3', '#ffd5c8', '#fff2d9'];

  function addDust(x, y, n, color, force) {
    const f = force || 1;
    for (let i = 0; i < n; i++) {
      const max = rand(0.34, 0.7);
      game.particles.push({
        type: 'dust', kind: 'dust', x: x + rand(-9, 9), y: y + rand(-4, 3),
        vx: rand(-95, -24) * f, vy: rand(-48, -6) * f, drag: 1.1, gravity: -8,
        size: rand(4.5, 9.5), grow: rand(13, 24), life: max, max,
        color: color || 'rgb(255,234,200)'
      });
    }
  }

  function addFeathers(x, y, n) {
    for (let i = 0; i < n; i++) {
      const max = rand(0.65, 1.15);
      game.particles.push({
        type: 'feather', kind: 'front', x: x + rand(-22, 22), y: y + rand(-32, 22),
        vx: rand(-170, 15), vy: rand(-260, -40), gravity: 390, drag: 1.6,
        rot: rand(0, TAU), vr: rand(-8, 8), life: max, max,
        size: rand(5, 8.5), color: pick(FEATHER_COLS)
      });
    }
  }
  function addHitBurst(x, y, n) {
    if (dinoUnlocked) {
      // dinosaurs shed scales and sparks instead of feathers
      addSparks(x, y, n, '#9be88a');
      addSparks(x, y, Math.ceil(n * 0.5), '#ffd568');
      addDust(x, y + 26, 4, 'rgb(196, 236, 170)', 1.1);
    } else {
      addFeathers(x, y, n);
    }
  }

  function addSparks(x, y, n, color) {
    for (let i = 0; i < n; i++) {
      const max = rand(0.3, 0.65);
      game.particles.push({
        type: 'spark', kind: 'front', x, y,
        vx: rand(-200, 200), vy: rand(-250, -10), gravity: 240, drag: 2.2,
        rot: rand(0, TAU), vr: rand(-9, 9), life: max, max,
        size: rand(3.2, 6), color: color || pick(['#ffd35a', '#fff0a8', '#ffb03b'])
      });
    }
  }

  function addRing(x, y, color) {
    game.particles.push({
      type: 'ring', kind: 'front', x, y, life: 0.34, max: 0.34, size: 12, grow: 150,
      color: color || '#fff2d9'
    });
  }

  function addDebris(o) {
    const x = o.x, y = GROUND_Y - 30;
    const push = (shape, colors, count, spread) => {
      for (let i = 0; i < count; i++) {
        const max = rand(0.5, 0.95);
        game.particles.push({
          type: 'debris', kind: 'front', shape, x: x + rand(-14, 14), y: y + rand(-30, 6),
          vx: rand(-210, 190) * spread, vy: rand(-360, -80), gravity: 1300, drag: 0.25,
          rot: rand(0, TAU), vr: rand(-11, 11), life: max, max,
          size: rand(4.5, 9), color: pick(colors)
        });
      }
    };
    if (o.type === 'hay') { push('straw', ['#f3c252', '#e0a43a', '#b97c2c'], 16, 1.1); addDust(x, GROUND_Y - 12, 5, 'rgb(243,214,150)', 1.1); }
    else if (o.type === 'crate') { push('wood', ['#d0945a', '#b37542', '#e2aa6c'], 13, 1.0); addDust(x, GROUND_Y - 12, 4, 'rgb(226,196,160)', 1); }
    else if (o.type === 'cone') { push('orange', ['#ff9a42', '#e67324', '#fff2d9'], 11, 0.95); addDust(x, GROUND_Y - 10, 3, 'rgb(255,214,180)', 0.9); }
    else { push('metal', ['#e9d7ba', '#d8432f', '#fff2d9', '#6b778c'], 10, 1.05); addSparks(x, y - 20, 12, '#ffd35a'); }
  }

  function addFloat(text, x, y, color, size) {
    game.floats.push({ x, y, vy: -58, life: 0.95, max: 0.95, text, color: color || '#ffd35a', size: size || 27 });
  }

  function updateParticles(dt) {
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const q = game.particles[i];
      q.life -= dt;
      if (q.life <= 0) { game.particles.splice(i, 1); continue; }
      if (q.vx !== undefined) q.x += q.vx * dt;
      if (q.vy !== undefined) q.y += q.vy * dt;
      if (q.gravity) q.vy += q.gravity * dt;
      if (q.drag) { q.vx *= Math.exp(-q.drag * dt); if (q.type !== 'dust') q.vy *= Math.exp(-q.drag * 0.3 * dt); }
      if (q.vr) q.rot += q.vr * dt;
      if (q.type === 'dust') q.size += q.grow * dt;
    }
    for (let i = game.floats.length - 1; i >= 0; i--) {
      const f = game.floats[i];
      f.life -= dt;
      if (f.life <= 0) { game.floats.splice(i, 1); continue; }
      f.y += f.vy * dt;
      f.vy *= Math.exp(-2.2 * dt);
    }
  }

  function drawDustLayer() {
    for (const q of game.particles) {
      if (q.type !== 'dust') continue;
      const k = q.life / q.max;
      ctx.save();
      ctx.globalAlpha = Math.pow(k, 0.85) * 0.6;
      ctx.fillStyle = q.color;
      ctx.beginPath(); ctx.arc(q.x, q.y, q.size, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  function drawSpeedLines() {
    if (game.state !== 'playing') return;
    const f = clamp((game.speedFactor - 1) / 0.42, 0, 1);
    if (f <= 0.02) return;
    const span = W + 560;
    ctx.save();
    ctx.lineCap = 'round';
    for (const l of SPEED_LINES) {
      const x = W + 300 - ((game.time * l.speed + l.offset) % span);
      const len = l.len * (0.65 + 0.55 * f);
      ctx.strokeStyle = `rgba(255,248,228,${(f * l.alpha * 0.5).toFixed(3)})`;
      ctx.lineWidth = l.thick;
      ctx.beginPath();
      ctx.moveTo(x, l.y);
      ctx.lineTo(x + len, l.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFrontParticles() {
    for (const q of game.particles) {
      if (q.type === 'dust') continue;
      const k = clamp(q.life / q.max, 0, 1);
      if (q.type === 'feather') {
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 2.2);
        ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        const s = q.size;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(s * 0.7, -s * 0.9, s * 2.1, -s * 0.85, s * 2.5, 0);
        ctx.bezierCurveTo(s * 2.1, s * 0.85, s * 0.7, s * 0.9, 0, 0);
        ctx.closePath();
        paint(ctx, q.color, INK, 2.1);
        ctx.strokeStyle = 'rgba(43,26,51,.34)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(s * 0.25, 0); ctx.lineTo(s * 2.2, 0); ctx.stroke();
        ctx.restore();
      } else if (q.type === 'spark') {
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.fillStyle = q.color;
        const s = q.size * (0.4 + k * 0.6);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * TAU;
          const rr = i % 2 === 0 ? s : s * 0.32;
          if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill();
        ctx.restore();
      } else if (q.type === 'debris') {
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 2.4);
        ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        const s = q.size;
        if (q.shape === 'straw') {
          ctx.strokeStyle = q.color; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, -s * 0.45, s, 0); ctx.stroke();
        } else if (q.shape === 'wood') {
          rrect(ctx, -s, -s * 0.42, s * 2, s * 0.84, 2.5); paint(ctx, q.color, INK, 2.2);
          ctx.strokeStyle = 'rgba(72,40,24,.45)'; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(-s * 0.5, 0); ctx.lineTo(s * 0.5, 0); ctx.stroke();
        } else if (q.shape === 'orange') {
          ctx.beginPath(); ctx.moveTo(-s, s * 0.6); ctx.lineTo(0, -s * 0.85); ctx.lineTo(s, s * 0.6); ctx.closePath();
          paint(ctx, q.color, INK, 2.2);
        } else {
          ctx.beginPath(); ctx.arc(0, 0, s * 0.7, 0, TAU); paint(ctx, q.color, INK, 2.2);
          ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(-s * 0.2, -s * 0.2, s * 0.22, 0, TAU); ctx.fill();
        }
        ctx.restore();
      } else if (q.type === 'ring') {
        const t = 1 - k;
        ctx.save();
        ctx.globalAlpha = k * 0.75;
        ctx.strokeStyle = q.color; ctx.lineWidth = 5.5 * k + 1;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.size + t * q.grow, 0, TAU); ctx.stroke();
        ctx.restore();
      }
    }
  }

  function drawFloats() {
    for (const f of game.floats) {
      const k = clamp(f.life / f.max, 0, 1);
      const pop = 1 + 0.22 * Math.sin(Math.min(1, (1 - k) * 4) * Math.PI);
      ctx.save();
      ctx.globalAlpha = Math.min(1, k * 3.2);
      ctx.translate(f.x, f.y);
      ctx.scale(pop, pop);
      ctx.font = `400 ${f.size}px ${DISPLAY}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeText(f.text, 0, 0);
      ctx.fillStyle = f.color; ctx.fillText(f.text, 0, 0);
      ctx.restore();
    }
  }

  // ========================================================================
  // Scene composition
  // ========================================================================
  function currentCloseness() {
    return clamp(1 - (game.ownerGap - 30) / (baseGap * 1.05), 0.05, 1);
  }

  function drawCollectibles() {
    for (const c of game.corns) {
      if (c.taken) continue;
      drawCornCol(c.x, GROUND_Y - c.y, game.time, c.seed, c.s || 1);
    }
  }

  function drawScene() {
    const sx = canvas.width / W;
    const sy = canvas.height / H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);

    const p = getPalette(game.distance);
    ctx.save();
    if (game.shake > 0.05) {
      const sh = Math.min(game.shake, 24);
      ctx.translate(rand(-1, 1) * sh, rand(-1, 1) * sh * 0.7);
    }

    drawSky(p);
    drawStars(p, game.time);
    drawSun(p, game.time);
    drawClouds(p, game.time);
    drawBirds(p, game.time);
    drawRidge(p, 0.07, HORIZON + 20, 74, 1.7, 'ridgeFar', 0.1);
    drawRidge(p, 0.13, HORIZON + 32, 56, 4.2, 'ridgeNear', 0.07);
    drawField(p);
    drawFarm(p, game.time);
    drawDecor(p);
    drawFence(p);
    drawRoad(p);
    drawRoadMarks(p);
    drawDustLayer();
    drawSpeedLines();

    // grounding shadows beneath the two runners
    const pState = game.player;
    const feetY = GROUND_Y - pState.y;
    const airK = clamp(pState.y / 300, 0, 0.55);
    ctx.fillStyle = 'rgba(22,10,32,.24)';
    ctx.beginPath();
    ctx.ellipse(playerX + 2, GROUND_Y + 5, 34 * S * (1 - airK), 7.5 * S * (1 - airK * 0.5), 0, 0, TAU);
    ctx.fill();
    if (playerX - game.ownerGap > -90) {
      ctx.beginPath();
      ctx.ellipse(playerX - game.ownerGap, GROUND_Y + 9, 38 * S, 8 * S, 0, 0, TAU);
      ctx.fill();
    }

    drawCollectibles();
    for (const o of game.obstacles) {
      if (!o.dead) drawObstacle(o, game.time);
    }

    const closeness = currentCloseness();
    const ownerO = {
      phase: game.ownerPhase,
      t: game.time,
      danger: closeness,
      reach: clamp(clamp((closeness - 0.22) * 1.15, 0, 1) + game.catchEase * 0.45, 0, 1),
      caught: game.catchEase
    };
    drawOwnerAt(playerX - game.ownerGap, GROUND_Y + 4, ownerO);

    const startled = game.state === 'caught' || game.state === 'over';
    const chickenO = {
      phase: game.runPhase,
      t: game.time,
      air: !pState.onGround,
      sliding: pState.sliding,
      vy: pState.vy,
      startled
    };
    if (game.invincible > 0 && game.state === 'playing') {
      const blink = 0.45 + 0.55 * Math.abs(Math.sin(game.invincible * 22));
      ctx.save();
      ctx.globalAlpha = blink;
      drawChickenAt(playerX, feetY, chickenO);
      ctx.restore();
    } else {
      drawChickenAt(playerX, feetY, chickenO);
    }

    drawFrontParticles();
    drawFloats();
    drawForeground(p, game.time);
    drawFireflies(p, game.time);
    ctx.restore();

    if (game.hitFlash > 0.01) {
      ctx.fillStyle = `rgba(226, 56, 44, ${(game.hitFlash * 0.26).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // ========================================================================
  // Tuning & gameplay constants
  // ========================================================================
  const GRAVITY = 2950;
  const JUMP_VEL = 1160;
  const PX_PER_M = 16;
  const BASE_SPEED = 350;
  const MAX_SPEED = 860;
  const SLIDE_MIN_TIME = 0.42;
  const SLIDE_MAX_TIME = 1.55;
  const DINO_DISTANCE = 1000000;
  const scrollFactor = () => clamp(W / 1050, 0.62, 1);
  // Random speed surges: cruise → rush (faster) → slow (brief dip) → cruise.
  const SPEED_EVENT = {
    firstMin: 3.0, firstMax: 5.2,
    cruiseMin: 4.2, cruiseMax: 8.0,
    rushFactorMin: 1.32, rushFactorMax: 1.5,
    rushMin: 2.4, rushMax: 4.2,
    slowFactorMin: 0.8, slowFactorMax: 0.9,
    slowMin: 1.2, slowMax: 2.2,
    riseRate: 0.8, fallRate: 0.7
  };
  const SPEED_LINES = Array.from({ length: 24 }, () => ({
    y: 26 + rng() * 522, len: 70 + rng() * 130, speed: 1150 + rng() * 950,
    thick: 1.4 + rng() * 2.2, alpha: 0.35 + rng() * 0.65, offset: rng() * 2200
  }));

  // ========================================================================
  // UI helpers
  // ========================================================================
  let toastTimeout = null;
  let howOpen = false;
  let howReturnFocus = null;

  function fmtScore(n) {
    const s = String(Math.max(0, Math.floor(n || 0)));
    return s.padStart(6, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function fmtInt(n) {
    return String(Math.max(0, Math.floor(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }
  function showToast(title, sub, tone, holdMs) {
    els.toast.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = title;
    els.toast.appendChild(strong);
    if (sub) {
      const span = document.createElement('span');
      span.textContent = sub;
      els.toast.appendChild(span);
    }
    if (tone) els.toast.dataset.tone = tone; else delete els.toast.dataset.tone;
    els.toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => els.toast.classList.remove('show'), holdMs || 2600);
  }
  function hideToast() {
    clearTimeout(toastTimeout);
    els.toast.classList.remove('show');
  }
  function pulseVignette() {
    els.hitVignette.classList.remove('pulse');
    void els.hitVignette.offsetWidth;
    els.hitVignette.classList.add('pulse');
  }
  function updateHearts(popIndex) {
    for (let i = 0; i < heartEls.length; i++) {
      const h = heartEls[i];
      h.classList.toggle('is-empty', i >= game.hearts);
      if (popIndex === i) {
        h.classList.remove('pop');
        void h.offsetWidth;
        h.classList.add('pop');
      } else if (popIndex === null) {
        h.classList.remove('pop');
      }
    }
    els.hearts.setAttribute('aria-label', `${game.hearts} of ${heartEls.length} hearts left`);
  }
  function updateHud() {
    setText(els.score, fmtScore(game.score));
    setText(els.corn, String(game.corn));
    setText(els.best, fmtScore(Math.max(game.best, game.score)));
    const close = currentCloseness();
    els.chaseFill.style.width = Math.round(clamp(close, 0.05, 1) * 100) + '%';
    els.hud.dataset.danger = (close > 0.68 || game.hearts <= 1) ? 'high' : '';
  }
  function updateBestChips() {
    const b = fmtScore(game.best);
    setText(els.best, b);
    setText(els.startBest, b);
    setText(els.overBest, fmtScore(Math.max(game.best, game.score)));
  }
  function syncSoundUi() {
    const muted = Sound.isMuted();
    document.body.dataset.muted = muted ? 'true' : 'false';
    els.soundBtn.setAttribute('aria-pressed', String(!muted));
    els.soundBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  }
  function syncDinoUi() {
    document.body.dataset.dino = dinoUnlocked ? 'true' : 'false';
    if (els.startDino) {
      els.startDino.classList.toggle('is-unlocked', dinoUnlocked);
      setText(els.startDinoLabel, dinoUnlocked ? 'Dino skin unlocked!' : 'Dino skin at 1,000,000 m');
    }
    canvas.setAttribute('aria-label', dinoUnlocked
      ? 'Cluck and Dash game. A dinosaur runs along a farm road while a KFC owner chases behind.'
      : 'Cluck and Dash game. A chicken runs along a farm road while a KFC owner chases behind.');
  }
  function unlockDinoSkin() {
    if (dinoUnlocked) return false;
    dinoUnlocked = true;
    saveDinoSkin();
    syncDinoUi();
    const p = game.player;
    const cy = GROUND_Y - p.y - 62 * S;
    showToast('DINO SKIN UNLOCKED!', '1,000,000 m — Cluck is a dinosaur now!', 'dino', 4200);
    Sound.sfx.dino();
    addRing(playerX, cy, '#9be88a');
    addRing(playerX, cy, '#ffd568');
    addSparks(playerX, cy, 26, '#9be88a');
    addSparks(playerX, cy, 12, '#ffd568');
    addFloat('ROAR!', playerX + 10, cy - 88, '#9be88a', 38);
    game.shake = Math.max(game.shake, 12);
    return true;
  }

  // ========================================================================
  // Spawning
  // ========================================================================
  function addObstacle(type, x) {
    const o = { type, x, seed: Math.random(), dead: false };
    game.obstacles.push(o);
    game.spawnCount += 1;
    return o;
  }
  function addCorn(x, y, s) {
    game.corns.push({ x, y, seed: Math.random(), s: s || 1, taken: false });
  }
  function addJumpArc(cx) {
    const apex = (JUMP_VEL * JUMP_VEL) / (2 * GRAVITY) + 46;
    const spd = Math.max(120, game.speed);
    const span = clamp(spd * 0.26, 62, 150);
    const halfT = span / spd;
    const n = 5;
    for (let i = 0; i < n; i++) {
      const t = (i / (n - 1)) * 2 - 1;
      const y = apex - 0.5 * GRAVITY * Math.pow(t * halfT, 2);
      addCorn(cx + t * span, Math.max(70, y), 0.94);
    }
  }
  function addCornLine(cx, width, count, y) {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      addCorn(cx + (t - 0.5) * width, y, 0.92);
    }
  }
  function spawnPattern() {
    const d = game.distance;
    const spd = game.speed;
    const diff = clamp(d / 1000, 0, 1);
    const x0 = W + 120;
    const pickGround = () => {
      const r = Math.random();
      if (d > 110 && r < 0.3) return 'crate';
      if (r < 0.66) return 'hay';
      return 'cone';
    };
    const droneUnlocked = game.spawnCount >= 1 && d > 38;
    let pattern = 'ground';
    const r = Math.random();
    if (droneUnlocked) {
      if (r < 0.3) pattern = 'ground';
      else if (r < 0.52) pattern = 'drone';
      else if (r < 0.7 && d > 70) pattern = 'ground-drone';
      else if (r < 0.86 && d > 140) pattern = 'double-ground';
      else pattern = 'drone';
    }
    if (pattern === 'drone' && game.lastPattern === 'drone' && game.lastPattern2 === 'drone') {
      pattern = 'ground';
    }
    let lastX = x0 + 42;

    if (pattern === 'ground') {
      const type = pickGround();
      addObstacle(type, x0);
      addJumpArc(x0);
      lastX = x0 + 42;
    } else if (pattern === 'drone') {
      addObstacle('drone', x0);
      addCornLine(x0, 112, 4, 30);
      lastX = x0 + 46;
    } else if (pattern === 'ground-drone') {
      const type = pickGround();
      addObstacle(type, x0);
      addJumpArc(x0);
      const gx = x0 + spd * rand(1.12, 1.3);
      addObstacle('drone', gx);
      addCornLine(gx, 112, 4, 30);
      lastX = gx + 46;
    } else {
      const type = pickGround();
      addObstacle(type, x0);
      addJumpArc(x0);
      const gx = x0 + spd * rand(1.12, 1.26);
      const type2 = Math.random() < 0.5 ? 'hay' : 'cone';
      addObstacle(type2, gx);
      addJumpArc(gx);
      lastX = gx + 42;
    }

    game.lastPattern2 = game.lastPattern;
    game.lastPattern = pattern;

    const gapPx = spd * lerp(1.18, 0.86, diff) * rand(0.95, 1.22);
    const spanPx = lastX - x0;
    game.spawnTimer = (spanPx + gapPx) / spd;
  }

  function moveWorld(px) {
    game.worldTravel += px;
    for (let i = game.obstacles.length - 1; i >= 0; i--) {
      const o = game.obstacles[i];
      o.x -= px;
      if (o.x < -220) game.obstacles.splice(i, 1);
    }
    for (let i = game.corns.length - 1; i >= 0; i--) {
      const c = game.corns[i];
      c.x -= px;
      if (c.x < -80 || c.taken) game.corns.splice(i, 1);
    }
  }

  // ========================================================================
  // Player actions & collisions
  // ========================================================================
  function doJump() {
    const p = game.player;
    p.sliding = false;
    p.slideTimer = 0;
    p.pendingSlide = false;
    p.onGround = false;
    p.vy = JUMP_VEL;
    p.jumpHeld = true;
    addDust(playerX - 4, GROUND_Y - 2, 4, 'rgb(255,234,200)', 0.9);
    Sound.sfx.jump();
  }
  function pressJump() {
    if (game.state !== 'playing') return;
    const p = game.player;
    p.jumpHeld = true;
    if (p.onGround) {
      p.jumpBuffer = 0;
      doJump();
    } else {
      p.jumpBuffer = 0.14;
    }
  }
  function releaseJump() {
    game.player.jumpHeld = false;
  }
  function startSlide() {
    const p = game.player;
    if (p.sliding || !p.onGround) return;
    p.sliding = true;
    p.slideTimer = 0;
    p.jumpBuffer = 0;
    p.jumpHeld = false;
    addDust(playerX + 8 * S, GROUND_Y - 4, 7, 'rgb(255,226,186)', 1.3);
    Sound.sfx.slide();
  }
  function endSlide() {
    const p = game.player;
    if (!p.sliding) return;
    p.sliding = false;
    p.slideTimer = 0;
  }
  function pressDown() {
    if (game.state !== 'playing') return;
    const p = game.player;
    game.downHeld = true;
    if (p.onGround) {
      if (!p.sliding) startSlide();
    } else {
      p.pendingSlide = true;
      if (p.vy > 120) p.vy *= 0.6;
    }
  }
  function releaseDown() {
    game.downHeld = false;
  }
  function releaseInputs() {
    game.player.jumpHeld = false;
    game.player.pendingSlide = false;
    game.downHeld = false;
    els.jumpBtn.classList.remove('is-active');
    els.slideBtn.classList.remove('is-active');
  }

  function playerBox() {
    const p = game.player;
    const feet = GROUND_Y - p.y;
    if (p.sliding) {
      const h = 46 * S;
      return { l: playerX - 27 * S, r: playerX + 30 * S, t: feet - h, b: feet - 3 * S };
    }
    const h = 104 * S;
    return { l: playerX - 18 * S, r: playerX + 24 * S, t: feet - h, b: feet - 3 * S };
  }
  function obstacleHitBox(o) {
    const d = OB_DEFS[o.type];
    const s = OS();
    return {
      l: o.x + d.hl * s,
      r: o.x + d.hr * s,
      t: GROUND_Y + d.ht * s,
      b: GROUND_Y + d.hb * s
    };
  }
  function checkCollisions() {
    if (game.invincible > 0 || game.state !== 'playing') return;
    const pb = playerBox();
    for (const o of game.obstacles) {
      if (o.dead) continue;
      const ob = obstacleHitBox(o);
      if (pb.r > ob.l && pb.l < ob.r && pb.b > ob.t && pb.t < ob.b) {
        hitObstacle(o);
        return;
      }
    }
  }
  function checkCornPickup() {
    const p = game.player;
    const cy = GROUND_Y - p.y - (p.sliding ? 26 * S : 54 * S);
    const rx = 44 + (p.sliding ? 6 : 0);
    const ry = 54;
    for (const c of game.corns) {
      if (c.taken) continue;
      const cx = c.x;
      const cyCorn = GROUND_Y - c.y;
      if (Math.abs(cx - playerX) < rx && Math.abs(cyCorn - cy) < ry) {
        c.taken = true;
        game.corn += 1;
        game.cornBonus += 35;
        addFloat('+35', cx, cyCorn - 26, '#ffd568', 24);
        addRing(cx, cyCorn, '#ffd568');
        addSparks(cx, cyCorn, 6, '#ffd35a');
        Sound.sfx.collect();
        updateHud();
      }
    }
  }

  function hitObstacle(o) {
    const p = game.player;
    o.dead = true;
    addDebris(o);
    addHitBurst(playerX + rand(-6, 10), GROUND_Y - p.y - 62 * S, 13);
    game.hearts = Math.max(0, game.hearts - 1);
    updateHearts(game.hearts);
    pulseVignette();
    game.invincible = 1.55;
    game.shake = 18;
    game.hitFlash = 1;
    game.lunge = 46;
    Sound.sfx.hit();
    if (game.hearts > 0) {
      addFloat('-1 ♥', playerX + 12, GROUND_Y - p.y - 140, '#ff8f78', 30);
      if (game.hearts === 2) {
        showToast('OUCH! 2 FEATHERS LEFT', 'The owner just closed the gap. Keep hopping!', 'danger');
      } else {
        showToast('ONE FEATHER LEFT!', 'One more hit and you are extra crispy.', 'danger');
      }
      updateHud();
    } else {
      addFloat('CAUGHT!', playerX + 10, GROUND_Y - p.y - 140, '#ff8f78', 34);
      triggerCaught();
    }
  }

  function triggerCaught() {
    const p = game.player;
    game.hearts = 0;
    updateHearts(0);
    p.sliding = false;
    p.slideTimer = 0;
    p.jumpHeld = false;
    p.pendingSlide = false;
    game.downHeld = false;
    game.catchStartGap = game.ownerGap;
    game.caughtTimer = 0;
    game.catchEase = 0;
    game.overShown = false;
    game.shake = 24;
    game.hitFlash = 1;
    addHitBurst(playerX, GROUND_Y - p.y - 66 * S, 22);
    releaseInputs();
    hideToast();
    Sound.stopMusic();
    Sound.sfx.caught();
    setBodyState('caught');
  }

  // ========================================================================
  // Update loop
  // ========================================================================
  function setBodyState(s) {
    game.state = s;
    document.body.dataset.state = s;
  }

  function resetRun() {
    game.runTime = 0;
    game.distance = 0;
    game.score = 0;
    game.corn = 0;
    game.cornBonus = 0;
    game.hearts = 3;
    game.startingBest = game.best;
    game.newBest = false;
    game.newBestAnnounced = false;
    game.overShown = false;
    game.phaseShown = 0;
    game.obstacles.length = 0;
    game.corns.length = 0;
    game.particles.length = 0;
    game.floats.length = 0;
    const p = game.player;
    p.y = 0; p.vy = 0; p.onGround = true; p.sliding = false; p.slideTimer = 0;
    p.jumpHeld = false; p.jumpBuffer = 0; p.pendingSlide = false;
    game.downHeld = false;
    game.invincible = 0;
    game.shake = 0;
    game.hitFlash = 0;
    game.runPhase = 0;
    game.ownerPhase = 0;
    game.caughtTimer = 0;
    game.catchEase = 0;
    game.catchStartGap = baseGap;
    game.ownerGap = baseGap + 36;
    game.lunge = 0;
    game.speedMode = 'cruise';
    game.speedModeTimer = rand(SPEED_EVENT.firstMin, SPEED_EVENT.firstMax);
    game.speedFactor = 1;
    game.speedTarget = 1;
    game.lastRush = null;
    game.lastSlow = null;
    document.body.dataset.speed = 'cruise';
    Sound.setTempo(1);
    game.baseSpeed = BASE_SPEED * scrollFactor();
    game.speed = BASE_SPEED * scrollFactor();
    game.elapsed = 0;
    game.spawnTimer = 0.85;
    game.spawnCount = 0;
    game.lastPattern = '';
    game.lastPattern2 = '';
    game.dustTimer = 0;
    game.ownerDustTimer = 0;
    game.lastHearts = 3;
    updateHearts(null);
    updateHud();
  }

  function updateReady(dt) {
    game.distance = 0;
    game.worldTravel += 140 * dt;
    const p = game.player;
    p.y = 0; p.vy = 0; p.onGround = true; p.sliding = false; p.jumpHeld = false;
    game.runPhase += dt * 8.2;
    game.ownerPhase += dt * 9.6;
    game.ownerGap = baseGap + 26 + Math.sin(game.time * 0.9) * 10;
    game.invincible = 0;
    game.shake = 0;
    game.hitFlash = 0;
    game.lunge = 0;
    game.catchEase = 0;
  }

  // ---------- Random speed surges: cruise → rush → slow → cruise ----------
  function startSpeedRush(opts) {
    const o = opts || {};
    const factor = o.factor != null ? o.factor : rand(SPEED_EVENT.rushFactorMin, SPEED_EVENT.rushFactorMax);
    const duration = o.duration != null ? o.duration : rand(SPEED_EVENT.rushMin, SPEED_EVENT.rushMax);
    game.speedMode = 'rush';
    game.speedModeTimer = duration;
    game.speedTarget = factor;
    game.lastRush = { factor, duration };
    document.body.dataset.speed = 'rush';
    const p = game.player;
    showToast('SPEED RUSH!', 'A wild tailwind! Hold on to your feathers.', 'rush', clamp(duration * 1000, 1700, 3200));
    Sound.sfx.rush();
    addRing(playerX - 10, GROUND_Y - p.y - 58, '#ffd568');
    addSparks(playerX - 22, GROUND_Y - p.y - 54, 12, '#ffd568');
  }

  function startSlowDown(opts) {
    const o = opts || {};
    const factor = o.factor != null ? o.factor : rand(SPEED_EVENT.slowFactorMin, SPEED_EVENT.slowFactorMax);
    const duration = o.duration != null ? o.duration : rand(SPEED_EVENT.slowMin, SPEED_EVENT.slowMax);
    game.speedMode = 'slow';
    game.speedModeTimer = duration;
    game.speedTarget = factor;
    game.lastSlow = { factor, duration };
    document.body.dataset.speed = 'slow';
    showToast('SLOWING DOWN', 'Catch your breath — the road eases off.', 'slow', clamp(duration * 1000, 1500, 2300));
    Sound.sfx.slowDown();
  }

  function updateSpeedMode(dt) {
    game.speedModeTimer -= dt;
    if (game.speedMode === 'cruise') {
      if (game.speedModeTimer <= 0) startSpeedRush();
    } else if (game.speedMode === 'rush') {
      if (game.speedModeTimer <= 0) startSlowDown();
    } else if (game.speedMode === 'slow') {
      if (game.speedModeTimer <= 0) {
        game.speedMode = 'cruise';
        game.speedModeTimer = rand(SPEED_EVENT.cruiseMin, SPEED_EVENT.cruiseMax);
        game.speedTarget = 1;
        document.body.dataset.speed = 'cruise';
      }
    }
    // Ease the multiplier toward its target: quick burst, gentler release.
    const rate = game.speedTarget > game.speedFactor ? SPEED_EVENT.riseRate : SPEED_EVENT.fallRate;
    const step = rate * dt;
    if (game.speedFactor < game.speedTarget) game.speedFactor = Math.min(game.speedTarget, game.speedFactor + step);
    else if (game.speedFactor > game.speedTarget) game.speedFactor = Math.max(game.speedTarget, game.speedFactor - step);
  }

  function updatePlaying(dt) {
    const p = game.player;
    game.runTime += dt;
    game.elapsed += dt;

    updateSpeedMode(dt);
    const diff = clamp(game.distance / 1000, 0, 1);
    const baseSpeed = Math.min(MAX_SPEED, BASE_SPEED + game.distance * 0.34) * scrollFactor();
    game.baseSpeed = baseSpeed;
    game.speed = baseSpeed * game.speedFactor;
    Sound.setTempo(1 + (game.speedFactor - 1) * 0.72);
    const travel = game.speed * dt;
    moveWorld(travel);
    game.distance += travel / PX_PER_M;
    game.score = Math.floor(game.distance * 10) + game.cornBonus;

    // Secret dino skin — unlocks the moment the run reaches 1,000,000 m
    if (!dinoUnlocked && game.distance >= DINO_DISTANCE) unlockDinoSkin();

    // Time-of-day phases
    const ph = phaseIndexFor(game.distance);
    if (ph > game.phaseShown) {
      game.phaseShown = ph;
      const copy = PHASE_COPY[ph];
      showToast(copy[0], copy[1], ph >= 2 ? 'night' : '');
      Sound.sfx.phase();
      addRing(playerX, GROUND_Y - p.y - 60, ph >= 2 ? '#8ce6d6' : '#ffd568');
      addSparks(playerX, GROUND_Y - p.y - 60, 10, ph >= 2 ? '#8ce6d6' : '#ffd568');
    }

    // Personal best announcement
    if (!game.newBestAnnounced && game.startingBest > 0 && game.score > game.startingBest) {
      game.newBestAnnounced = true;
      showToast('NEW BEST!', `You beat ${fmtScore(game.startingBest)} — keep flying!`, '');
      Sound.sfx.heal();
    }

    // Player physics
    if (p.jumpBuffer > 0) p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);
    if (!p.onGround) {
      let g = GRAVITY;
      if (!p.jumpHeld && p.vy > 0) g = GRAVITY * 2.15;
      if (game.downHeld) g += 2400;
      p.vy -= g * dt;
      p.y += p.vy * dt;
      game.runPhase += dt * 4.4;
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        p.onGround = true;
        addDust(playerX - 6, GROUND_Y - 2, 5, 'rgb(255,234,200)', 0.95);
        if (game.downHeld || p.pendingSlide) {
          p.pendingSlide = false;
          p.jumpBuffer = 0;
          startSlide();
        } else if (p.jumpBuffer > 0) {
          p.jumpBuffer = 0;
          doJump();
        }
      }
    } else if (p.sliding) {
      p.slideTimer += dt;
      game.runPhase += dt * 2;
      game.dustTimer -= dt;
      if (game.dustTimer <= 0) {
        game.dustTimer = 0.045;
        addDust(playerX + 16 * S, GROUND_Y - 3, 2, 'rgb(255,232,195)', 1.25);
      }
      if (p.slideTimer > SLIDE_MAX_TIME || (p.slideTimer > SLIDE_MIN_TIME && !game.downHeld)) {
        endSlide();
      }
    } else {
      game.runPhase += dt * (8.4 + (game.speed - BASE_SPEED * scrollFactor()) / 85);
      game.dustTimer -= dt;
      if (game.dustTimer <= 0) {
        game.dustTimer = 0.11;
        addDust(playerX - 22 * S, GROUND_Y - 2, 1, 'rgb(255,234,200)', 0.7);
      }
    }

    // Timers
    if (game.invincible > 0) game.invincible = Math.max(0, game.invincible - dt);
    if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 42);
    if (game.hitFlash > 0) game.hitFlash = Math.max(0, game.hitFlash - dt * 2.6);
    if (game.lunge > 0) game.lunge = Math.max(0, game.lunge - dt * 48);

    // Owner chase position
    const perHeart = Math.min(42, baseGap * 0.22);
    let targetGap = baseGap - (3 - game.hearts) * perHeart - diff * 14 - game.lunge;
    targetGap = Math.max(40, targetGap);
    game.ownerGap += (targetGap - game.ownerGap) * Math.min(1, dt * 3.2);
    const close = currentCloseness();
    game.ownerPhase += dt * (10.2 + diff * 2.4 + close * 2.2);
    game.ownerDustTimer -= dt;
    if (game.ownerDustTimer <= 0) {
      game.ownerDustTimer = 0.14;
      if (playerX - game.ownerGap > -60) {
        addDust(playerX - game.ownerGap - 16 * S, GROUND_Y + 2, 1, 'rgb(240,205,160)', 0.7);
      }
    }

    // Spawning
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) spawnPattern();

    // Interactions
    checkCollisions();
    if (game.state === 'playing') checkCornPickup();
    updateParticles(dt);
    updateHud();
  }

  function updateCaught(dt) {
    const p = game.player;
    game.caughtTimer += dt;
    const rush = smooth(clamp(game.caughtTimer / 0.5, 0, 1));
    game.catchEase = rush;
    game.ownerGap = lerp(game.catchStartGap, 34, rush);
    const slow = Math.pow(1 - clamp(game.caughtTimer / 0.6, 0, 1), 1.7);
    const travel = game.speed * slow * dt;
    if (travel > 0.01) moveWorld(travel);
    if (!p.onGround) {
      p.vy -= GRAVITY * dt;
      p.y += p.vy * dt;
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        p.onGround = true;
      }
    }
    game.runPhase += dt * 3.5 * (1 - rush);
    game.ownerPhase += dt * (14 + rush * 8);
    if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 38);
    if (game.hitFlash > 0) game.hitFlash = Math.max(0, game.hitFlash - dt * 2.2);
    if (game.invincible > 0) game.invincible = Math.max(0, game.invincible - dt);
    updateParticles(dt);
    updateHud();
    if (game.caughtTimer >= 1.05 && !game.overShown) {
      game.overShown = true;
      showGameOver();
    }
  }

  function updateOver(dt) {
    if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 36);
    if (game.hitFlash > 0) game.hitFlash = Math.max(0, game.hitFlash - dt * 2.4);
    updateParticles(dt);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    let dt = (now - game.lastTime) / 1000;
    if (!isFinite(dt) || dt <= 0) dt = 1 / 60;
    game.lastTime = now;
    dt = Math.min(dt, 0.05);

    if (game.state !== 'paused') game.time += dt;
    switch (game.state) {
      case 'ready': updateReady(dt); break;
      case 'playing': updatePlaying(dt); break;
      case 'caught': updateCaught(dt); break;
      case 'over': updateOver(dt); break;
      default: break;
    }
    drawScene();
  }

  // ========================================================================
  // Game flow
  // ========================================================================
  function startGame() {
    Sound.unlock();
    Sound.sfx.click();
    els.startScreen.hidden = true;
    els.overScreen.hidden = true;
    els.pauseScreen.hidden = true;
    els.howModal.hidden = true;
    howOpen = false;
    hideToast();
    resetRun();
    setBodyState('playing');
    Sound.stopMusic();
    Sound.startMusic();
    if (document.activeElement && document.activeElement !== document.body && document.activeElement.blur) {
      document.activeElement.blur();
    }
    try { canvas.focus({ preventScroll: true }); } catch (e) { try { canvas.focus(); } catch (e2) {} }
  }

  function pauseGame() {
    if (game.state !== 'playing') return;
    releaseInputs();
    game.player.jumpHeld = false;
    setBodyState('paused');
    els.pauseScreen.hidden = false;
    Sound.stopMusic();
    Sound.sfx.click();
    try { els.resumeBtn.focus({ preventScroll: true }); } catch (e) {}
  }

  function resumeGame() {
    if (game.state !== 'paused') return;
    els.pauseScreen.hidden = true;
    setBodyState('playing');
    Sound.unlock();
    Sound.sfx.click();
    Sound.startMusic();
    try { canvas.focus({ preventScroll: true }); } catch (e) {}
  }

  function toMenu() {
    Sound.stopMusic();
    Sound.sfx.click();
    els.pauseScreen.hidden = true;
    els.overScreen.hidden = true;
    els.howModal.hidden = true;
    howOpen = false;
    els.startScreen.hidden = false;
    hideToast();
    releaseInputs();
    resetRun();
    setBodyState('ready');
    updateBestChips();
    syncDinoUi();
    try { els.startBtn.focus({ preventScroll: true }); } catch (e) {}
  }

  function showGameOver() {
    releaseInputs();
    Sound.stopMusic();
    setBodyState('over');
    els.pauseScreen.hidden = true;
    const scoreInt = Math.floor(game.score);
    game.newBest = scoreInt > game.startingBest;
    if (scoreInt > game.best) {
      game.best = scoreInt;
      saveBest(game.best);
    }
    const distInt = Math.floor(game.distance);
    const distStr = fmtInt(distInt);
    setText(els.overScore, fmtScore(scoreInt));
    setText(els.overDistance, distStr + ' m');
    setText(els.overCorn, String(game.corn));
    setText(els.overBest, fmtScore(game.best));
    els.overScreen.classList.toggle('big-scores', scoreInt >= 1000000 || distInt >= 100000);
    els.newBest.hidden = !game.newBest;
    let kicker = 'ORDER UP!';
    let quip = dinoUnlocked
      ? 'Even a dinosaur could not outrun the fryer. Better luck next time!'
      : 'The KFC owner had you plated in record time.';
    if (game.newBest) {
      kicker = 'NEW PERSONAL BEST!';
      quip = distInt > 500
        ? 'A record run — the owner will be sweating over this one for days.'
        : 'A fresh personal best. The owner is furious, and hungry.';
    } else if (distInt >= 600) {
      kicker = 'SO CLOSE!';
      quip = 'You led the owner on a merry chase. Almost made it to the next county.';
    } else if (game.corn >= 12) {
      kicker = 'GOLDEN HARVEST!';
      quip = 'Plenty of corn for the road — but the owner still caught up in the end.';
    } else if (distInt < 80) {
      kicker = 'WELL SEASONED!';
      quip = 'That was fast. The fryer was still warming up.';
    }
    setText(els.overKicker, kicker);
    setText(els.overQuip, quip);
    updateBestChips();
    els.overScreen.hidden = false;
    try { els.againBtn.focus({ preventScroll: true }); } catch (e) {}
  }

  function openHow() {
    Sound.unlock();
    Sound.sfx.click();
    howOpen = true;
    howReturnFocus = document.activeElement;
    els.howModal.hidden = false;
    try { els.howCloseX.focus({ preventScroll: true }); } catch (e) {}
  }
  function closeHow() {
    if (!howOpen) return;
    howOpen = false;
    els.howModal.hidden = true;
    Sound.sfx.click();
    const target = (howReturnFocus && document.contains(howReturnFocus)) ? howReturnFocus : els.howBtn;
    try { target.focus({ preventScroll: true }); } catch (e) {}
  }

  // ========================================================================
  // Input & events
  // ========================================================================
  function bindHold(btn, onDown, onUp) {
    let activeId = null;
    btn.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      Sound.unlock();
      activeId = e.pointerId;
      btn.classList.add('is-active');
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}
      onDown();
    });
    const upFn = (e) => {
      if (activeId !== null && e.pointerId !== undefined && e.pointerId !== activeId) return;
      activeId = null;
      btn.classList.remove('is-active');
      onUp();
    };
    btn.addEventListener('pointerup', upFn);
    btn.addEventListener('pointercancel', upFn);
    btn.addEventListener('lostpointercapture', upFn);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function init() {
    resize();
    game.best = loadBest();
    syncSoundUi();
    syncDinoUi();
    resetRun();
    setBodyState('ready');
    // Older browsers without `overflow: clip` could still programmatically scroll #app.
    els.app.addEventListener('scroll', () => {
      if (els.app.scrollLeft || els.app.scrollTop) { els.app.scrollLeft = 0; els.app.scrollTop = 0; }
    }, { passive: true });
    els.startScreen.hidden = false;
    els.pauseScreen.hidden = true;
    els.overScreen.hidden = true;
    els.howModal.hidden = true;
    updateBestChips();

    // Buttons
    els.startBtn.addEventListener('click', startGame);
    els.againBtn.addEventListener('click', startGame);
    els.restartBtn.addEventListener('click', startGame);
    els.resumeBtn.addEventListener('click', resumeGame);
    els.pauseBtn.addEventListener('click', pauseGame);
    els.quitBtn.addEventListener('click', toMenu);
    els.homeBtn.addEventListener('click', toMenu);
    els.howBtn.addEventListener('click', openHow);
    els.howCloseX.addEventListener('click', closeHow);
    els.howGotIt.addEventListener('click', closeHow);
    const howBackdrop = els.howModal.querySelector('[data-close="how"]');
    if (howBackdrop) howBackdrop.addEventListener('click', closeHow);
    els.soundBtn.addEventListener('click', () => {
      Sound.unlock();
      const next = !Sound.isMuted();
      Sound.setMuted(next);
      syncSoundUi();
      if (!next) Sound.sfx.click();
    });

    // Touch controls
    bindHold(els.jumpBtn, pressJump, releaseJump);
    bindHold(els.slideBtn, pressDown, releaseDown);

    // Keyboard
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      const targetTag = e.target && e.target.tagName;
      if (howOpen) {
        if (code === 'Escape') { e.preventDefault(); closeHow(); }
        return;
      }
      const jumpKey = code === 'Space' || code === 'ArrowUp' || code === 'KeyW';
      const downKey = code === 'ArrowDown' || code === 'KeyS';

      if (game.state === 'playing') {
        if (jumpKey) {
          e.preventDefault();
          if (!e.repeat) pressJump();
          return;
        }
        if (downKey) {
          e.preventDefault();
          if (!e.repeat) pressDown();
          return;
        }
        if (code === 'KeyP' || code === 'Escape') {
          e.preventDefault();
          if (!e.repeat) pauseGame();
          return;
        }
        return;
      }
      if (game.state === 'paused') {
        if (code === 'KeyP' || code === 'Escape') {
          e.preventDefault();
          if (!e.repeat) resumeGame();
        }
        return;
      }
      if (game.state === 'caught') {
        if (jumpKey || downKey) e.preventDefault();
        return;
      }
      if (game.state === 'over') {
        if (code === 'KeyR') {
          e.preventDefault();
          if (!e.repeat) startGame();
          return;
        }
        if (code === 'Enter' && targetTag !== 'BUTTON') {
          e.preventDefault();
          if (!e.repeat) startGame();
          return;
        }
        if (jumpKey && targetTag !== 'BUTTON') e.preventDefault();
        return;
      }
      if (game.state === 'ready') {
        if (jumpKey || code === 'Enter') {
          if (targetTag === 'BUTTON') return;
          e.preventDefault();
          if (!e.repeat) startGame();
        }
      }
    });
    window.addEventListener('keyup', (e) => {
      if (game.state !== 'playing') return;
      const code = e.code;
      if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
        e.preventDefault();
        releaseJump();
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        e.preventDefault();
        releaseDown();
      }
    });

    // Window / viewport / visibility
    window.addEventListener('resize', resize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
    window.addEventListener('orientationchange', () => setTimeout(resize, 120));
    window.addEventListener('blur', releaseInputs);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        releaseInputs();
        if (game.state === 'playing') pauseGame();
      }
    });

    if (new URLSearchParams(location.search).has('debug')) {
      window.__cluckDash = {
        snapshot: () => ({
          state: game.state, distance: game.distance, score: game.score, corn: game.corn,
          hearts: game.hearts, speed: game.speed, baseSpeed: game.baseSpeed,
          speedMode: game.speedMode, speedFactor: game.speedFactor, speedTarget: game.speedTarget,
          speedModeTimer: game.speedModeTimer, lastRush: game.lastRush, lastSlow: game.lastSlow,
          W, S, playerX, baseGap, ownerGap: game.ownerGap,
          playerY: game.player.y, sliding: game.player.sliding, onGround: game.player.onGround,
          dino: dinoUnlocked, dinoDistance: DINO_DISTANCE,
          obstacles: game.obstacles.map((o) => ({ type: o.type, x: o.x, dead: o.dead })),
          corns: game.corns.map((c) => ({ x: c.x, y: c.y, taken: c.taken }))
        }),
        spawn: (type, x) => addObstacle(type, x),
        rush: (opts) => startSpeedRush(opts),
        slowDown: (opts) => startSlowDown(opts),
        setSpeedTimer: (t) => { game.speedModeTimer = t; },
        addCorn: (x, y) => addCorn(x, y, 1),
        setHearts: (n) => { game.hearts = Math.max(0, Math.min(3, n)); updateHearts(null); updateHud(); },
        setDistance: (d) => { game.distance = Math.max(0, d); },
        setInvincible: (n) => { game.invincible = Math.max(0, n); },
        clearStuff: () => { game.obstacles.length = 0; game.corns.length = 0; game.spawnTimer = 3; },
        unlockDino: () => unlockDinoSkin(),
        resetDino: () => {
          dinoUnlocked = false;
          try { localStorage.removeItem(DINO_KEY); } catch (e) { /* ignore */ }
          syncDinoUi();
        },
        start: startGame, pause: pauseGame, resume: resumeGame, menu: toMenu
      };
    }

    game.lastTime = performance.now();
    requestAnimationFrame(frame);
  }

  init();
})();
