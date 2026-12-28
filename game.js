/* ==========================================================================
   DINO RUN — Endless Desert Arcade
   A dependency-free canvas endless runner. Art is drawn at a low logical
   resolution (around 240–600 × 270–520) and scaled with nearest-neighbour.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  DOM
   * ------------------------------------------------------------------ */
  const $ = (sel) => document.querySelector(sel);
  const stage = $('#stage');
  const canvas = $('#game');
  let ctx = canvas.getContext('2d', { alpha: false });

  const el = {
    app: $('.app'),
    hud: $('#hud'),
    hudScore: $('.hud-score'),
    hudMode: $('.hud-mode'),
    score: $('#scoreValue'),
    best: $('#bestValue'),
    bestTop: $('#bestTop'),
    mode: $('#modeValue'),
    startScreen: $('#startScreen'),
    pauseScreen: $('#pauseScreen'),
    overScreen: $('#overScreen'),
    finalScore: $('#finalScore'),
    finalBest: $('#finalBest'),
    finalEggs: $('#finalEggs'),
    finalDistance: $('#finalDistance'),
    newBestFlag: $('#newBestFlag'),
    endingScreen: $('#endingScreen'),
    endingBanner: $('#endingBanner'),
    endingScore: $('#endingScore'),
    endingBest: $('#endingBest'),
    endingEggs: $('#endingEggs'),
    endingDistance: $('#endingDistance'),
    endingAgainBtn: $('#endingAgainBtn'),
    endingDenBtn: $('#endingDenBtn'),
    endingMenuBtn: $('#endingMenuBtn'),
    startBtn: $('#startBtn'),
    resumeBtn: $('#resumeBtn'),
    restartPauseBtn: $('#restartFromPauseBtn'),
    againBtn: $('#againBtn'),
    menuBtn: $('#menuBtn'),
    overDenBtn: $('#overDenBtn'),
    overUnlockBtn: $('#overUnlockBtn'),
    overUnlockKicker: $('#overUnlockKicker'),
    overUnlockName: $('#overUnlockName'),
    customizeBtn: $('#customizeBtn'),
    customizeSwatch: $('#customizeSwatch'),
    customizeCount: $('#customizeCount'),
    startMeta: $('#startMeta'),
    denScreen: $('#denScreen'),
    denCloseBtn: $('#denCloseBtn'),
    denGrid: $('#denGrid'),
    denBest: $('#denBest'),
    denNext: $('#denNext'),
    denBar: $('#denBar'),
    denBarFill: $('#denBarFill'),
    denTabDinoCount: $('#denTabDinoCount'),
    denTabColorCount: $('#denTabColorCount'),
    denTabChaserCount: $('#denTabChaserCount'),
    denTabs: Array.from(document.querySelectorAll('.den-tab')),
    unlockToast: $('#unlockToast'),
    unlockToastKicker: $('#unlockToastKicker'),
    unlockToastName: $('#unlockToastName'),
    soundBtn: $('#soundBtn'),
    pauseBtn: $('#pauseBtn'),
    jumpBtn: $('#jumpBtn'),
    duckBtn: $('#duckBtn'),
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ *
   *  Constants & tuning
   * ------------------------------------------------------------------ */
  const TAU = Math.PI * 2;
  const GROUND_H = 30;
  const CELL = 2;
  const CYCLE_DIST = 6200;          // run distance (logical px) per day/night flip
  const SCORE_PER_PX = 0.1;
  const EGG_POINTS = 25;
  const SPEED_START = 166;
  const SPEED_MAX = 352;
  const SPEED_RAMP = 52;            // seconds-ish (exp curve)
  const JUMP_V = 420;
  const GRAV_HOLD = 1040;
  const GRAV_FALL = 1720;
  const GRAV_FAST = 2950;
  const BIRD_AT = 10;               // seconds before the first pterodactyl
  const STORE_KEY = 'dino-run-best-v1';
  const SOUND_KEY = 'dino-run-sound-v1';
  const DIST_KEY = 'dino-run-distance-v1';
  const SKIN_KEY = 'dino-run-skin-v1';
  const DYE_KEY = 'dino-run-dye-v1';
  const CHASER_KEY = 'dino-run-chaser-v1';
  const JUNGLE_KEY = 'dino-run-jungle-v1';
  const UNLOCK_STEP = 10000;        // metres of best run between dino unlocks
  const JUNGLE_ENDING_M = 1000000000; // metres: the hidden jungle ending
  const HUNTER_GAP = 96;            // logical px between the dino and the ranger
  const STEP = 1 / 60;

  /* ------------------------------------------------------------------ *
   *  Palettes (day / golden hour  →  night)
   * ------------------------------------------------------------------ */
  const DAY = {
    sky: ['#2e1b52', '#482465', '#6d2f6d', '#983a68', '#c64a62', '#e96552', '#fb8c52', '#ffb968'],
    sun: '#fff0b5', sunShade: '#ffd583', sunGlow: '#ffcf7a', crater: '#e8b760',
    star: '#fff6d8',
    cloud: '#ffe0bd', cloudShade: '#f2a688', cloudHi: '#fff3dc',
    far: '#a34477', farHi: '#d2667f', farShade: '#7f316e',
    mid: '#6e2d6c', midHi: '#9a427d', midShade: '#542460',
    near: '#42205d', nearHi: '#5f2d70', nearShade: '#301647',
    groundLine: '#5e2c59', groundTop: '#ffd183', groundHi: '#ffe2a6', ground: '#efad5c', groundDark: '#d98f4c', groundDeep: '#bd763e',
    dino: '#251841', dinoHi: '#3d2a6f', dinoShade: '#170f2d', eye: '#fff5df', pupil: '#251841',
    scarf: '#ff5b4d', scarfHi: '#ff8b6d', scarfShade: '#d63847',
    cactus: '#1f6f63', cactusHi: '#33987d', cactusShade: '#134c4f', bloom: '#ff6558', bloomCore: '#ffd45c',
    bird: '#ffe0b2', birdHi: '#fff8e8', beak: '#ff5b4d', birdEye: '#2a1740', birdPupil: '#2a1740',
    egg: '#ffd45c', eggHi: '#fff3b8', eggShade: '#e59a3f',
    dust: '#ffe2a8', shimmer: '#fff2c9',
    skin: '#f4b183', skinHi: '#ffd6a6', skinShade: '#c97955',
    hat: '#f0c36a', hatHi: '#ffe4a3', hatShade: '#b9823f',
    shirt: '#2f9c92', shirtHi: '#5fd2bd', shirtShade: '#1e6b6a',
    pants: '#8a573f', pantsHi: '#b07850', pantsShade: '#5a3530',
    boot: '#2c1c38', bootHi: '#55406a',
    belt: '#4a2c2a', beltBuckle: '#ffd45c', stache: '#6b3a2e', hunterEye: '#2a1740',
    netPole: '#a8623a', netPoleHi: '#e8a567', netRim: '#ffd45c', netRimHi: '#fff2b0',
    netMesh: '#8fe6d8', netMeshHi: '#e8fff8', netMeshShade: '#4fb8ad',
  };
  const NIGHT = {
    sky: ['#070a24', '#0c0f33', '#131641', '#1c1b53', '#272168', '#392a79', '#533685', '#74438b'],
    sun: '#f7f2df', sunShade: '#d5d2ec', sunGlow: '#a7a8e0', crater: '#c4c2e2',
    star: '#fff7dc',
    cloud: '#7d6aa5', cloudShade: '#5b4a88', cloudHi: '#a591c5',
    far: '#3f2d72', farHi: '#624795', farShade: '#2d215b',
    mid: '#281d57', midHi: '#3f2e77', midShade: '#1c1444',
    near: '#171339', nearHi: '#272055', nearShade: '#0f0c2c',
    groundLine: '#0e0c2b', groundTop: '#65549a', groundHi: '#8a78bb', ground: '#45377a', groundDark: '#332863', groundDeep: '#251d50',
    dino: '#f6ecdc', dinoHi: '#ffffff', dinoShade: '#d3c3e2', eye: '#1b163f', pupil: '#f6ecdc',
    scarf: '#ff6b5d', scarfHi: '#ff9d86', scarfShade: '#d94351',
    cactus: '#1b3b5e', cactusHi: '#2f5e83', cactusShade: '#112744', bloom: '#ff7f91', bloomCore: '#ffe08a',
    bird: '#ece2f8', birdHi: '#ffffff', beak: '#ffd27a', birdEye: '#1b163f', birdPupil: '#ece2f8',
    egg: '#ffe27c', eggHi: '#fff8cf', eggShade: '#e7a855',
    dust: '#a495d0', shimmer: '#fff3c4',
    skin: '#ffd4ae', skinHi: '#fff0dc', skinShade: '#c9998c',
    hat: '#e9cf98', hatHi: '#fff2c8', hatShade: '#a58d6c',
    shirt: '#48bdb4', shirtHi: '#9bf0de', shirtShade: '#2a7f85',
    pants: '#b593b0', pantsHi: '#d8b8ce', pantsShade: '#806689',
    boot: '#7d6796', bootHi: '#b3a0c8',
    belt: '#8a6f96', beltBuckle: '#ffe27c', stache: '#7b5f8c', hunterEye: '#1b163f',
    netPole: '#e0a878', netPoleHi: '#ffe2b8', netRim: '#ffe27c', netRimHi: '#fffad2',
    netMesh: '#7fe3e0', netMeshHi: '#efffff', netMeshShade: '#4fb8bd',
  };

  // Lush palette for the secret 1,000,000,000 m jungle ending. Built on top of
  // DAY so the equipped dino and chaser keep their palettes inside the scene.
  const JUNGLE_LOOK = {
    sky: ['#0d3340', '#134b55', '#1b6464', '#28816e', '#459f70', '#74bc70', '#acd97c', '#e9f1a0'],
    sun: '#fff4c4', sunShade: '#ffe391', sunGlow: '#fff0a6',
    far: '#2a7a6d', farHi: '#4da184', farShade: '#1b5158',
    mid: '#195350', midHi: '#35866a', midShade: '#0f373c',
    near: '#0c2d30', nearHi: '#1f5f52', nearShade: '#061d22',
    groundLine: '#0a2628', groundTop: '#8ed460', groundHi: '#cbf28c', ground: '#4da651', groundDark: '#307b44', groundDeep: '#184c35',
    dust: '#d8efb0', shimmer: '#fff3b0',
    leaf: '#8fd15a', leafHi: '#d2f58c', leafShade: '#3f9146',
    canopy: '#1f6b3f', canopyHi: '#56ad55', canopyMid: '#32874b', canopyShade: '#124a37', canopyDeep: '#0a2f2c',
    trunk: '#5f3c2c', trunkHi: '#936038', trunkShade: '#3b2420', trunkDark: '#23141a',
    vine: '#2f7a3f', vineHi: '#80c860', vineShade: '#184b37',
    rock: '#55746a', rockHi: '#86a58e', rockShade: '#314b45', rockDark: '#1a2d2d',
    portal: '#061b20', portalDeep: '#0b2c2f', portalMid: '#1b6150', portalGlow: '#c9ff86', portalGold: '#ffe37a',
    firefly: '#fff3a0', fireflyGlow: '#dcff9a',
    flower: '#ff6f93', flowerCore: '#ffe27a', flowerBlue: '#82cfff',
  };

  /* ------------------------------------------------------------------ *
   *  Dino roster — 10 species × 10 colourways = 100 different dinos,
   *  one new look unlocking every 10,000 m of best distance.
   *  Palettes are mixed from day → night exactly like the world palette.
   *  Gear is pixel art in body-cell coordinates, drawn behind or in front
   *  of the shared dino body so every skin keeps the same hitbox & size.
   * ------------------------------------------------------------------ */
  function dayPalette(dino, dinoHi, dinoShade, scarf, scarfHi, scarfShade, gear, gearHi, gearShade, accent, accentHi) {
    return { dino, dinoHi, dinoShade, eye: '#fff5df', pupil: '#251841', scarf, scarfHi, scarfShade, gear, gearHi, gearShade, accent, accentHi };
  }
  function nightPalette(dino, dinoHi, dinoShade, scarf, scarfHi, scarfShade, gear, gearHi, gearShade, accent, accentHi) {
    return { dino, dinoHi, dinoShade, eye: '#1b163f', pupil: '#f6ecdc', scarf, scarfHi, scarfShade, gear, gearHi, gearShade, accent, accentHi };
  }

  /* ---- Colour helpers (needed while building the roster) ---- */
  const rgbCache = new Map();
  function rgbOf(hex) {
    let v = rgbCache.get(hex);
    if (!v) {
      const n = parseInt(hex.slice(1), 16);
      v = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      rgbCache.set(hex, v);
    }
    return v;
  }
  function mixColor(a, b, t) {
    const A = rgbOf(a), B = rgbOf(b);
    return `rgb(${Math.round(A[0] + (B[0] - A[0]) * t)},${Math.round(A[1] + (B[1] - A[1]) * t)},${Math.round(A[2] + (B[2] - A[2]) * t)})`;
  }
  function shiftColor(hex, hueShift, satMul, lightAdd) {
    let [r, g, b] = rgbOf(hex);
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l0 = (max + min) / 2;
    const d = max - min;
    if (d > 1e-6) {
      s = l0 > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    h = (h + hueShift / 360) % 1;
    if (h < 0) h += 1;
    s = Math.max(0, Math.min(1, s * satMul));
    const l = Math.max(0.04, Math.min(0.96, l0 + lightAdd));
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    let rr, gg, bb;
    if (s < 1e-6) {
      rr = gg = bb = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      rr = hue2rgb(p, q, h + 1 / 3);
      gg = hue2rgb(p, q, h);
      bb = hue2rgb(p, q, h - 1 / 3);
    }
    const toHex = (v) => ('0' + Math.round(v * 255).toString(16)).slice(-2);
    return '#' + toHex(rr) + toHex(gg) + toHex(bb);
  }

  // Stegosaurus plates: a row of rounded diamonds riding the back.
  function makePlate(c, top) {
    return [
      [c, top, '+'],
      [c - 1, top + 1, 'G'], [c, top + 1, '+'], [c + 1, top + 1, 'G'],
      [c - 2, top + 2, '-'], [c - 1, top + 2, 'G'], [c, top + 2, '+'], [c + 1, top + 2, 'G'], [c + 2, top + 2, '-'],
      [c - 2, top + 3, '-'], [c - 1, top + 3, 'G'], [c, top + 3, 'G'], [c + 1, top + 3, 'G'], [c + 2, top + 3, '-'],
      [c - 1, top + 4, '-'], [c, top + 4, '-'], [c + 1, top + 4, '-'],
    ];
  }
  // Dragon dorsal fins: swept triangular flames with a hot tip.
  function makeFin(c, top) {
    return [
      [c, top, 'A'],
      [c, top + 1, '+'], [c + 1, top + 1, 'G'],
      [c, top + 2, 'G'], [c + 1, top + 2, 'G'], [c + 2, top + 2, '-'],
      [c, top + 3, 'G'], [c + 1, top + 3, 'G'], [c + 2, top + 3, 'G'], [c + 3, top + 3, '-'],
      [c, top + 4, '-'], [c + 1, top + 4, 'G'], [c + 2, top + 4, 'G'], [c + 3, top + 4, 'G'], [c + 4, top + 4, '-'],
    ];
  }
  // Titan back spikes: armoured triangular ridges with bright tips.
  function makeSpike(c, top) {
    return [
      [c, top, 'A'],
      [c, top + 1, '+'], [c + 1, top + 1, 'G'],
      [c - 1, top + 2, '-'], [c, top + 2, 'G'], [c + 1, top + 2, '+'], [c + 2, top + 2, '-'],
      [c - 1, top + 3, '-'], [c, top + 3, 'G'], [c + 1, top + 3, 'G'], [c + 2, top + 3, '-'],
    ];
  }

  const RAPTOR_CREST_ROWS = [
    '..+..+....',
    '.+G.+G.+..',
    '.+GG+GG+G.',
    '..+GGGGG+.',
    '...++GGG+.',
    '....-GGG..',
    '.....--...',
  ];
  const FRILL_ROWS = [
    '......+++++++++.....',
    '.....++GGGGGGG++....',
    '....+GGGGGGGGaaGGG+...',
    '...++GGGGGGGGGGGGG+-..',
    '...+GaaGGGGGGGGGG-..',
    '..+GGaaGGGGGGGGGGG-.',
    '..+GGGGGGGGGGGGGGG-.',
    '..+GGGGGGGGGGGGGGG-.',
    '..+aaGGGGGGGGGGGGG-.',
    '..+AaGGGGGGGGGGGGG-.',
    '..++GGGGGGGGGGGGG--.',
    '...+GGGGGGGGGGGGG-..',
    '...++GGGGGGGGGGG--..',
    '....++GGGGGGGGG--...',
    '......--GGGGG--.....',
    '........-----.......',
  ];
  const SAIL_ROWS = [
    '.......+++.....',
    '.....+++++++...',
    '....+GGGGGGGG..',
    '...+GGGGGGGGGG.',
    '..GGaGGaGGaGGG.',
    '.GGGaGGaGGaGGGG',
    'GGGGaGGaGGaGGGG',
    'G-GGaGGaGGaGGGG',
    'G-GGaGGaGGaGG-.',
    'G-GGaGGaGGaGG-.',
    '.GGGaGGaGGaG-..',
    '..GGaGGaGGa-...',
    '...--------....',
    '....------.....',
    '.....----......',
  ];
  const CROWN_ROWS = ['G...G...G', 'G+..G..+G', 'G+++G+++G', 'GGGGGGGGG', 'GaGaGaGaG'];
  const CRYSTAL_S = ['..+..', '.+G+.', '+GGG+', '+G-G+', '.+G-.', '..--.'];
  const CRYSTAL_M = ['..++..', '.+GG+.', '.+GG+.', '+GGGG+', '+GG-G+', '.GGG-+', '.+GG-.', '..--..'];
  const CRYSTAL_L = ['...++..', '..+GG+.', '..+GG+.', '+GGGG+', '.+GGGG+', '+GG-GG+', '+GG-G-+', '.+GGG-.', '..+G-..', '...--..'];
  const DRAGON_HORNS = ['.+...+......', '.+G..+G.....', '..+G..+G....', '...+G..+G...', '....GG..GG..'];
  // Wisp moth wings and antennae.
  const WISP_WING_ROWS = [
    '....+++....',
    '..++GGG+...',
    '.+GGaaGG+..',
    '+GGaGGGGG+.',
    '+GGGGGGGG+.',
    '.+GGGGGG-..',
    '..+GGGG-...',
    '...++--....',
  ];
  const WISP_ANT_ROWS = [
    '.+.......+..',
    '+G+.....+G+.',
    '..+G+..+G+..',
    '...+G++G+...',
  ];

  const DINO_FAMILIES = [
    {
      id: 'classic', name: 'Classic',
      day: dayPalette('#251841', '#3d2a6f', '#170f2d', '#ff5b4d', '#ff8b6d', '#d63847', '#ffd45c', '#fff2b0', '#c8903a', '#ff9f45', '#ffe08a'),
      night: nightPalette('#f6ecdc', '#ffffff', '#d3c3e2', '#ff6b5d', '#ff9d86', '#d94351', '#ffe27c', '#fffad2', '#d6ac52', '#ffb07a', '#ffe8c0'),
    },
    {
      id: 'raptor', name: 'Raptor',
      day: dayPalette('#2f8f5b', '#6ad895', '#1b5a49', '#ffd45c', '#fff0a8', '#d0942f', '#ffd45c', '#fff5c2', '#c68b2e', '#ff9f45', '#ffe08a'),
      night: nightPalette('#9fe6b4', '#e2ffe9', '#69b68f', '#ffe27c', '#fff6cf', '#d6a84e', '#ffe27c', '#fff6cf', '#d6a84e', '#ffb07a', '#ffe8c0'),
      gear: {
        stand: {
          back: [{ cells: [[2, 7, '+'], [3, 7, 'G'], [1, 8, 'G'], [2, 8, '+'], [3, 8, 'G'], [0, 9, 'G'], [1, 9, 'G'], [2, 9, '+']] }],
          front: [{ rows: RAPTOR_CREST_ROWS, ox: 8, oy: -4 }],
        },
        duck: {
          back: [{ cells: [[0, 4, '+'], [1, 4, 'G'], [0, 5, 'G'], [1, 5, '+'], [2, 5, 'G'], [1, 6, 'G']] }],
          front: [{ rows: RAPTOR_CREST_ROWS, ox: 12, oy: -4 }],
        },
      },
    },
    {
      id: 'stego', name: 'Spike',
      day: dayPalette('#c96a2e', '#f2a14b', '#8a3f2a', '#3fb7c9', '#8fe6ef', '#237e9c', '#2f9c92', '#7fe0c8', '#1b606a', '#ffe27c', '#fff6cf'),
      night: nightPalette('#ffc984', '#ffe7bd', '#c9915f', '#7fdcf0', '#c8f6ff', '#3f96b8', '#6fd8c8', '#c4f8ec', '#3c9a94', '#ffe9a8', '#fff8d8'),
      gear: {
        stand: { back: [{ cells: [...makePlate(2, 5), ...makePlate(6, 4), ...makePlate(10, 1)] }] },
        duck: { back: [{ cells: [...makePlate(3, 3), ...makePlate(7, 2), ...makePlate(11, 0)] }] },
      },
    },
    {
      id: 'trix', name: 'Trix',
      day: dayPalette('#c2417a', '#f272a4', '#822b63', '#ffd45c', '#fff0a8', '#d0942f', '#ffe0a8', '#fff6dc', '#c9925c', '#ff8a5c', '#ffd0b0'),
      night: nightPalette('#ff9cc4', '#ffd9e8', '#c76c9e', '#ffe27c', '#fff6cf', '#d6a84e', '#ffe9c4', '#fff8e8', '#cfaa7c', '#ff9a80', '#ffe0d2'),
      gear: {
        stand: {
          back: [{ rows: FRILL_ROWS, ox: 4, oy: -4 }],
          front: [{ cells: [[19, 0, '-'], [20, -1, 'G'], [21, -2, '+'], [21, -3, 'A'], [23, 2, '-'], [24, 1, 'G'], [24, 0, 'A']] }],
        },
        duck: {
          back: [{ rows: FRILL_ROWS, ox: 7, oy: -4 }],
          front: [{ cells: [[22, 0, '-'], [23, -1, 'G'], [24, -2, '+'], [24, -3, 'A'], [26, 1, '-'], [27, 0, 'G'], [27, -1, 'A']] }],
        },
      },
    },
    {
      id: 'spino', name: 'Riptide',
      day: dayPalette('#3b7fd4', '#7cc0f5', '#27518f', '#fff1c9', '#ffffff', '#d9b987', '#e8564f', '#ff9b76', '#a8323f', '#ffe27c', '#fff6cf'),
      night: nightPalette('#93cdf7', '#d9f0ff', '#6598cf', '#fff0cf', '#ffffff', '#d9b987', '#ff8f7e', '#ffc7ad', '#c95b5e', '#ffe6b0', '#fffbe8'),
      gear: {
        stand: { back: [{ rows: SAIL_ROWS, ox: 1, oy: -3 }] },
        duck: { back: [{ rows: SAIL_ROWS, ox: 2, oy: -3 }] },
      },
    },
    {
      id: 'midas', name: 'Midas',
      day: dayPalette('#e08a24', '#ffc45c', '#a3541c', '#ff4f6a', '#ff9aae', '#c22f52', '#ffe680', '#fffbe0', '#cfa23a', '#ff6b5d', '#ffb09a'),
      night: nightPalette('#ffcf73', '#fff0b8', '#c9943f', '#ff7f96', '#ffc0cc', '#c94a67', '#fff0a0', '#fffce8', '#d9b45a', '#ff8f8f', '#ffd2d2'),
      gear: {
        stand: { front: [{ rows: CROWN_ROWS, ox: 13, oy: -4 }] },
        duck: { front: [{ rows: CROWN_ROWS, ox: 16, oy: -4 }] },
      },
    },
    {
      id: 'frost', name: 'Frost',
      day: dayPalette('#4fb7cf', '#b7f4fb', '#2b7596', '#7b4bd6', '#b793ff', '#53309e', '#d7f7ff', '#ffffff', '#7fb8dc', '#3aa6d8', '#a8ecff'),
      night: nightPalette('#c6efff', '#ffffff', '#8ec8e6', '#b69cff', '#e2d6ff', '#7d63d6', '#e3faff', '#ffffff', '#8fc7e8', '#8bd8ff', '#e6fbff'),
      gear: {
        stand: {
          back: [{ rows: CRYSTAL_S, ox: 0, oy: 4 }, { rows: CRYSTAL_M, ox: 3, oy: 2 }, { rows: CRYSTAL_L, ox: 7, oy: -2 }],
          front: [{ cells: [[23, 2, '-'], [24, 1, 'G'], [24, 0, '+']] }],
        },
        duck: {
          back: [{ rows: CRYSTAL_S, ox: 2, oy: 3 }, { rows: CRYSTAL_M, ox: 6, oy: 1 }, { rows: CRYSTAL_L, ox: 10, oy: -2 }],
          front: [{ cells: [[26, 1, '-'], [27, 0, 'G'], [27, -1, '+']] }],
        },
      },
    },
    {
      id: 'blaze', name: 'Blaze',
      day: dayPalette('#c52b4c', '#ff6b6b', '#7c1739', '#b8f26d', '#e8ffc0', '#6cae45', '#ffe066', '#fff6c2', '#cf9a35', '#ff9f45', '#ffd7a0'),
      night: nightPalette('#ff9d9d', '#ffe0d6', '#c86a7e', '#c9ff8a', '#f0ffd2', '#8cc75f', '#ffe58a', '#fff9d6', '#d1a653', '#ffbe8c', '#ffe3c8'),
      gear: {
        stand: {
          back: [{ cells: [...makeFin(0, 5), ...makeFin(5, 3), ...makeFin(10, 0)] }],
          front: [{ rows: DRAGON_HORNS, ox: 12, oy: -4 }],
        },
        duck: {
          back: [{ cells: [...makeFin(1, 4), ...makeFin(5, 2), ...makeFin(9, 0)] }],
          front: [{ rows: DRAGON_HORNS, ox: 16, oy: -4 }],
        },
      },
    },
    {
      id: 'titan', name: 'Titan',
      day: dayPalette('#7a5b3a', '#c79a5b', '#4a3324', '#ffcf4a', '#fff0a8', '#c58a2a', '#8e99a8', '#cfd8e3', '#5d6775', '#ff7a4d', '#ffc09a'),
      night: nightPalette('#d8b98a', '#f6e0b8', '#a88760', '#ffe27c', '#fff6cf', '#d6a84e', '#cdd8e8', '#ffffff', '#8d9bb0', '#ff9f7a', '#ffe0c8'),
      gear: {
        stand: {
          back: [{ cells: [...makeSpike(2, 7), ...makeSpike(6, 4), ...makeSpike(10, 1)] }],
          front: [{ cells: [[23, 4, '+'], [24, 3, 'G'], [25, 2, 'A'], [24, 4, '-'], [25, 3, 'G']] }],
        },
        duck: {
          back: [{ cells: [...makeSpike(3, 4), ...makeSpike(7, 2), ...makeSpike(11, 0)] }],
          front: [{ cells: [[25, 2, '+'], [26, 1, 'G'], [27, 0, 'A'], [26, 2, '-'], [27, 1, 'G']] }],
        },
      },
    },
    {
      id: 'wisp', name: 'Wisp',
      day: dayPalette('#6a4bd0', '#a88bff', '#3e2a94', '#8ff0e0', '#dcfff8', '#4cb8b0', '#e7d9ff', '#ffffff', '#b29ce0', '#ffd45c', '#fff2b0'),
      night: nightPalette('#c9b8ff', '#f1eaff', '#8f7bd8', '#aef7ee', '#ffffff', '#6cd0c8', '#f1e8ff', '#ffffff', '#c4b2ee', '#ffe27c', '#fff6d8'),
      gear: {
        stand: {
          back: [{ rows: WISP_WING_ROWS, ox: 1, oy: 2 }],
          front: [{ rows: WISP_ANT_ROWS, ox: 12, oy: -3 }],
        },
        duck: {
          back: [{ rows: WISP_WING_ROWS, ox: 2, oy: 2 }],
          front: [{ rows: WISP_ANT_ROWS, ox: 16, oy: -3 }],
        },
      },
    },
  ];

  // 10 colourways per species: original palette + 9 hue/key variations.
  const COLORWAYS = [
    { id: 'base', name: '', h: 0, s: 1, l: 0 },
    { id: 'dusk', name: 'Dusk', h: 34, s: 0.92, l: -0.035 },
    { id: 'mint', name: 'Mint', h: 138, s: 0.82, l: 0.045 },
    { id: 'ember', name: 'Ember', h: -68, s: 1.18, l: 0.015 },
    { id: 'cobalt', name: 'Cobalt', h: 198, s: 1.05, l: 0.01 },
    { id: 'rose', name: 'Rose', h: -115, s: 0.92, l: 0.055 },
    { id: 'amber', name: 'Amber', h: 56, s: 1.12, l: 0.045 },
    { id: 'violet', name: 'Violet', h: 255, s: 1.05, l: 0.025 },
    { id: 'jade', name: 'Jade', h: 96, s: 0.9, l: 0.0 },
    { id: 'onyx', name: 'Onyx', h: 12, s: 0.18, l: -0.075 },
  ];

  function shiftedPalette(pal, cw) {
    if (!cw || cw.id === 'base') return pal;
    const out = {};
    for (const key of Object.keys(pal)) {
      out[key] = (key === 'eye' || key === 'pupil') ? pal[key] : shiftColor(pal[key], cw.h, cw.s, cw.l);
    }
    return out;
  }

  // Build the 100-strong roster in unlock order: species cycle every 10 tiers,
  // so tiers 0–9 are the ten original species and 10–99 are their colourways.
  const SKINS = [];
  for (let v = 0; v < COLORWAYS.length; v++) {
    const cw = COLORWAYS[v];
    for (let f = 0; f < DINO_FAMILIES.length; f++) {
      const fam = DINO_FAMILIES[f];
      const tier = v * DINO_FAMILIES.length + f;
      SKINS.push({
        id: v === 0 ? fam.id : fam.id + '-' + cw.id,
        name: v === 0 ? fam.name : fam.name + ' ' + cw.name,
        family: fam.id,
        colorway: cw.id,
        unlock: tier * UNLOCK_STEP,
        day: shiftedPalette(fam.day, cw),
        night: shiftedPalette(fam.night, cw),
        gear: fam.gear,
      });
    }
  }

  /* ---- 10 additional colour coats (plus Original), one per 10k tier ---- */
  const DYES = [
    { id: 'original', name: 'Original', unlock: 0, day: null, night: null },
    {
      id: 'sunset', name: 'Sunset', unlock: UNLOCK_STEP,
      day: dayPalette('#b8324f', '#ff6b6b', '#741d3d', '#ffb703', '#ffe08a', '#d98b12', '#ff7b54', '#ffb38a', '#c04a32', '#ffe066', '#fff5c2'),
      night: nightPalette('#ff9a8a', '#ffd0c2', '#d46a74', '#ffe27c', '#fff6cf', '#d6a84e', '#ffab7a', '#ffd7b8', '#d97752', '#fff0a0', '#fffbe0'),
    },
    {
      id: 'lagoon', name: 'Lagoon', unlock: UNLOCK_STEP * 2,
      day: dayPalette('#1f7a8c', '#5fd6d0', '#10505f', '#ffd166', '#fff0b3', '#d99a3a', '#f4a261', '#ffd0a0', '#c46a3f', '#8ff0e0', '#dcfff8'),
      night: nightPalette('#8fe3dd', '#d6fffb', '#5cb3b8', '#ffe27c', '#fff6cf', '#d6a84e', '#ffd0a0', '#fff0d8', '#d99a70', '#c8fff8', '#ffffff'),
    },
    {
      id: 'toxic', name: 'Toxic', unlock: UNLOCK_STEP * 3,
      day: dayPalette('#4f8f1f', '#a6e04a', '#2f5d14', '#e8ff3f', '#f6ff9a', '#a6c22e', '#ff7a2f', '#ffb36b', '#c24a1f', '#f6ff5c', '#ffffff'),
      night: nightPalette('#b7e86a', '#e8ffa8', '#7ab347', '#f4ff8a', '#feffd0', '#c0d64a', '#ffb36b', '#ffd9a8', '#d67a3a', '#f8ffb0', '#ffffff'),
    },
    {
      id: 'royal', name: 'Royal', unlock: UNLOCK_STEP * 4,
      day: dayPalette('#3a3fb8', '#7c86ff', '#222670', '#ffd45c', '#fff0a8', '#c8902f', '#c9a2ff', '#ead6ff', '#8a63c9', '#ff7a9c', '#ffc0d0'),
      night: nightPalette('#a8a8ff', '#e3e3ff', '#7474cf', '#ffe27c', '#fff6cf', '#d6a84e', '#e3d0ff', '#ffffff', '#ae93e0', '#ffa8c0', '#ffe0e8'),
    },
    {
      id: 'midnight', name: 'Midnight', unlock: UNLOCK_STEP * 5,
      day: dayPalette('#1c2a55', '#4c66b8', '#101a3a', '#8ff0e0', '#dcfff8', '#4cb8b0', '#c0cde8', '#eef3ff', '#7c8db8', '#ffd45c', '#fff2b0'),
      night: nightPalette('#b8c8ff', '#edf2ff', '#7f93cf', '#aef7ee', '#ffffff', '#6cd0c8', '#e8efff', '#ffffff', '#a8b8e0', '#ffe27c', '#fff6d8'),
    },
    {
      id: 'bubblegum', name: 'Bubblegum', unlock: UNLOCK_STEP * 6,
      day: dayPalette('#d6458f', '#ff8cc6', '#8f2461', '#8ff0e0', '#dcfff8', '#4cb8b0', '#ffe0f0', '#ffffff', '#d9a8c4', '#ffd45c', '#fff2b0'),
      night: nightPalette('#ffa8d6', '#ffd9ef', '#cf6c9f', '#aef7ee', '#ffffff', '#6cd0c8', '#fff0f8', '#ffffff', '#e3b8d0', '#ffe27c', '#fff6d8'),
    },
    {
      id: 'copper', name: 'Copper', unlock: UNLOCK_STEP * 7,
      day: dayPalette('#9c5a2a', '#e09a55', '#5f3417', '#2fa39a', '#8ff0e0', '#1c6b6a', '#c9d6c2', '#eef8e8', '#7f997c', '#ffd45c', '#fff2b0'),
      night: nightPalette('#ecc08a', '#ffdfb5', '#b88658', '#8ff0e0', '#dcfff8', '#4cb8b0', '#e8f2e2', '#ffffff', '#a6bea0', '#ffe27c', '#fff6d8'),
    },
    {
      id: 'glacier', name: 'Glacier', unlock: UNLOCK_STEP * 8,
      day: dayPalette('#4a8fc9', '#a6e0ff', '#28618f', '#ffffff', '#ffffff', '#b8d9ec', '#e8f8ff', '#ffffff', '#9cc7e0', '#aef7ee', '#ffffff'),
      night: nightPalette('#b0e0ff', '#f0fbff', '#78b0d9', '#ffffff', '#ffffff', '#b8d9ec', '#f4fcff', '#ffffff', '#b0d6ea', '#d0fbff', '#ffffff'),
    },
    {
      id: 'magma', name: 'Magma', unlock: UNLOCK_STEP * 9,
      day: dayPalette('#8f2a1f', '#ff7a3f', '#54130f', '#ffd45c', '#fff0a8', '#c8902f', '#3a2a33', '#6b4c5e', '#221820', '#ffb03a', '#ffe08a'),
      night: nightPalette('#ff9a5c', '#ffd0a0', '#cf5e36', '#ffe27c', '#fff6cf', '#d6a84e', '#7a5c6e', '#b08aa0', '#4f3a4a', '#ffd070', '#fff2c0'),
    },
    {
      id: 'meadow', name: 'Meadow', unlock: UNLOCK_STEP * 10,
      day: dayPalette('#4f9c3f', '#9cdf6b', '#2e6629', '#ff8fa3', '#ffd0d8', '#cf5d78', '#e8f0b8', '#ffffff', '#a8b87c', '#ffe066', '#fff5c2'),
      night: nightPalette('#b8e88a', '#e3ffc0', '#7fb85c', '#ffa8ba', '#ffe0e6', '#d97a92', '#f2f8d8', '#ffffff', '#becf9c', '#fff0a0', '#fffbe0'),
    },
  ];

  /* ---- 10 additional chasers (plus the original Ranger), one per tier ---- */
  const CHASER_SHIFT_KEYS = [
    'hat', 'hatHi', 'hatShade', 'shirt', 'shirtHi', 'shirtShade',
    'pants', 'pantsHi', 'pantsShade', 'boot', 'bootHi', 'belt', 'stache',
    'netPole', 'netPoleHi', 'netMesh', 'netMeshHi', 'netMeshShade',
  ];
  function chaserLook(base, theme, overrides) {
    const out = {};
    for (let i = 0; i < CHASER_SHIFT_KEYS.length; i++) {
      const key = CHASER_SHIFT_KEYS[i];
      out[key] = shiftColor(base[key], theme.h, theme.s, theme.l);
    }
    if (overrides) Object.assign(out, overrides);
    return out;
  }
  // Pixel overlays anchored to the 20 × 23-cell ranger sprite.
  const HUNTER_ACCESSORIES = {
    backpack: {
      back: [
        [4, 11, 3, 5, 'pants'], [4, 11, 3, 1, 'pantsHi'], [5, 12, 1, 3, 'pantsShade'],
        [4, 15, 3, 1, 'boot'], [7, 12, 1, 3, 'pantsShade'], [5, 13, 1, 1, 'beltBuckle'],
      ],
    },
    cape: {
      back: [
        [3, 12, 5, 1, 'shirtShade'], [2, 13, 5, 3, 'shirtShade'], [1, 16, 4, 4, 'shirtShade'],
        [2, 20, 3, 2, 'shirtShade'], [3, 12, 4, 1, 'shirt'], [2, 13, 4, 3, 'shirt'],
        [1, 16, 3, 4, 'shirt'], [2, 20, 2, 2, 'shirt'], [2, 17, 1, 2, 'shirtHi'],
      ],
    },
    bandana: {
      front: [
        [10, 9, 5, 1, 'shirtHi'], [8, 10, 8, 1, 'shirt'], [7, 11, 3, 2, 'shirt'],
        [6, 12, 2, 1, 'shirtShade'], [11, 10, 4, 1, 'shirtHi'], [10, 11, 3, 1, 'shirtHi'],
      ],
    },
    goggles: {
      front: [
        [9, 3, 6, 1, 'boot'], [9, 4, 2, 2, 'netMeshHi'], [12, 4, 2, 2, 'netMeshHi'],
        [11, 4, 1, 1, 'boot'], [8, 3, 1, 2, 'boot'], [14, 3, 1, 2, 'boot'],
      ],
    },
    headlamp: {
      front: [
        [10, 2, 4, 1, 'belt'], [14, 2, 2, 2, 'netRim'], [14, 2, 1, 1, 'netRimHi'], [9, 2, 1, 2, 'belt'],
      ],
    },
    badge: {
      front: [
        [11, 12, 2, 2, 'netRim'], [11, 12, 1, 1, 'netRimHi'], [12, 13, 1, 1, 'netRim'],
      ],
    },
    shoulder: {
      front: [
        [5, 11, 3, 2, 'belt'], [5, 11, 3, 1, 'beltBuckle'], [13, 11, 3, 2, 'belt'], [13, 11, 3, 1, 'beltBuckle'],
      ],
    },
    scarf: {
      front: [
        [8, 10, 5, 2, 'shirtHi'], [8, 10, 5, 1, 'shirtHi'], [8, 11, 5, 1, 'shirt'],
        [6, 11, 3, 3, 'shirt'], [6, 13, 2, 1, 'shirtShade'], [5, 12, 1, 2, 'shirtShade'],
      ],
    },
    horns: {
      front: [
        [7, 2, 1, 2, 'hatHi'], [6, 1, 1, 2, 'hat'], [15, 2, 1, 2, 'hatHi'],
        [16, 1, 1, 2, 'hat'], [6, 1, 1, 1, 'netRim'],
      ],
    },
  };

  const CHASER_DEFS = [
    { id: 'ranger', name: 'Ranger', unlock: 0, gear: [] },
    {
      id: 'scout', name: 'Scout', unlock: UNLOCK_STEP,
      theme: { h: 105, s: 1.06, l: 0.04 }, gear: ['scarf', 'backpack'],
    },
    {
      id: 'bandit', name: 'Bandit', unlock: UNLOCK_STEP * 2,
      theme: { h: -42, s: 0.95, l: -0.075 }, gear: ['bandana', 'cape'],
    },
    {
      id: 'warden', name: 'Warden', unlock: UNLOCK_STEP * 3,
      theme: { h: 205, s: 1.1, l: -0.015 }, gear: ['badge', 'shoulder'],
    },
    {
      id: 'dune', name: 'Dune', unlock: UNLOCK_STEP * 4,
      theme: { h: 24, s: 1.16, l: 0.07 }, gear: ['bandana', 'backpack'],
    },
    {
      id: 'nomad', name: 'Nomad', unlock: UNLOCK_STEP * 5,
      theme: { h: -130, s: 1.02, l: 0.02 }, gear: ['scarf', 'horns'],
    },
    {
      id: 'frost', name: 'Frost', unlock: UNLOCK_STEP * 6,
      theme: { h: 178, s: 0.72, l: 0.16 }, gear: ['goggles', 'shoulder'],
    },
    {
      id: 'ember', name: 'Ember', unlock: UNLOCK_STEP * 7,
      theme: { h: -84, s: 1.24, l: 0.01 }, gear: ['headlamp', 'cape'],
    },
    {
      id: 'jade', name: 'Jade', unlock: UNLOCK_STEP * 8,
      theme: { h: 92, s: 0.92, l: 0.03 }, gear: ['badge', 'scarf'],
    },
    {
      id: 'violet', name: 'Violet', unlock: UNLOCK_STEP * 9,
      theme: { h: 230, s: 1.14, l: 0.04 }, gear: ['goggles', 'horns'],
    },
    {
      id: 'specter', name: 'Specter', unlock: UNLOCK_STEP * 10,
      theme: { h: 198, s: 0.24, l: 0.27 }, gear: ['headlamp', 'cape'],
      day: { skin: '#dfe9ff', skinHi: '#ffffff', skinShade: '#aebde0' },
      night: { skin: '#f2f6ff', skinHi: '#ffffff', skinShade: '#c4d0ee' },
    },
  ];
  const CHASERS = CHASER_DEFS.map((def) => ({
    id: def.id,
    name: def.name,
    unlock: def.unlock,
    gear: def.gear,
    day: def.theme ? chaserLook(DAY, def.theme, def.day) : null,
    night: def.theme ? chaserLook(NIGHT, def.theme, def.night) : null,
  }));

  function mixPalette(t) {
    if (t <= 0.0005) return DAY;
    if (t >= 0.9995) return NIGHT;
    const out = {};
    for (const key of Object.keys(DAY)) {
      const a = DAY[key], b = NIGHT[key];
      out[key] = Array.isArray(a) ? a.map((c, i) => mixColor(c, b[i], t)) : mixColor(a, b, t);
    }
    return out;
  }
  function getSkin(id) {
    for (let i = 0; i < SKINS.length; i++) if (SKINS[i].id === id) return SKINS[i];
    return SKINS[0];
  }
  function getDye(id) {
    for (let i = 0; i < DYES.length; i++) if (DYES[i].id === id) return DYES[i];
    return DYES[0];
  }
  function getChaser(id) {
    for (let i = 0; i < CHASERS.length; i++) if (CHASERS[i].id === id) return CHASERS[i];
    return CHASERS[0];
  }
  function currentSkin() {
    return getSkin(currentSkinId);
  }
  function currentDye() {
    return getDye(currentDyeId);
  }
  function currentChaser() {
    return getChaser(currentChaserId);
  }
  // Copy the mixed world palette and layer the equipped dino, colour coat and
  // chaser outfit on top, blending each from day → night with the world.
  function skinPalette(base, qNight) {
    const P = Object.assign({}, base);
    const layer = (pal) => {
      if (!pal || !pal.day) return;
      for (const key of Object.keys(pal.day)) {
        P[key] = mixColor(pal.day[key], pal.night ? pal.night[key] : pal.day[key], qNight);
      }
    };
    layer(currentSkin());
    layer(currentDye());
    layer(currentChaser());
    return P;
  }
  // Day palette used by the den cards (no night blending).
  function dayPaletteFor(skin, dye) {
    const P = Object.assign({}, skin.day);
    if (dye && dye.day) Object.assign(P, dye.day);
    return P;
  }
  function chaserDayPalette(chaser) {
    const P = Object.assign({}, DAY);
    if (chaser && chaser.day) Object.assign(P, chaser.day);
    return P;
  }
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  function pad5(n) {
    return String(Math.max(0, Math.floor(n))).padStart(5, '0');
  }
  function setBestChip(value) {
    const text = pad5(value);
    el.bestTop.textContent = text;
    el.bestTop.parentElement.classList.toggle('is-long', text.length > 6);
    return text;
  }
  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  /* ------------------------------------------------------------------ *
   *  Pixel sprites (strings → cached draw routines)
   *  # main   + highlight   - shade   o eye white   n nostril / dark
   *  b beak   y bright accent
   * ------------------------------------------------------------------ */
  const DINO_BODY = [
    '.............+++++++++..',
    '............+++++++++++.',
    '............####oo######',
    '............####oo####n#',
    '............############',
    '...........##########...',
    '..........#############.',
    '.........##########.....',
    '........+++#########....',
    '..++++++#############...',
    '+++++#################..',
    '..###############+++##..',
    '....##################..',
    '.....################...',
    '......##############....',
    '.......############.....',
    '.......###########......',
    '........#########.......',
    '........########........',
  ];

  const DUCK_BODY = [
    '................++++++++..',
    '...............++++++++++.',
    '...............###oo######',
    '...............###oo#####n',
    '..............############',
    '.............#########....',
    '....+++++++++#########....',
    '..++++##################..',
    '.++####################...',
    '..###################.....',
  ];

  // Dino legs: [row, col, cols, colorKey]; drawn in 2px cells below DINO_BODY (rows 19–23).
  const DINO_LEGS = {
    idle: [
      [19, 9, 4, '#'], [19, 15, 4, '#'], [20, 9, 4, '#'], [20, 15, 4, '#'],
      [21, 9, 4, '#'], [21, 15, 4, '#'], [22, 9, 4, '#'], [22, 15, 4, '#'],
      [23, 7, 6, '#'], [23, 14, 6, '#'],
    ],
    runA: [
      [19, 9, 4, '#'], [19, 15, 4, '#'], [20, 9, 4, '#'], [20, 15, 4, '#'],
      [21, 9, 4, '#'], [21, 16, 4, '#'], [22, 8, 4, '+'], [22, 17, 4, '#'],
      [23, 7, 6, '#'],
    ],
    runB: [
      [19, 9, 4, '#'], [19, 15, 4, '#'], [20, 8, 4, '#'], [20, 15, 4, '#'],
      [21, 8, 4, '#'], [21, 15, 4, '#'], [22, 7, 4, '#'], [22, 14, 5, '+'],
      [23, 13, 7, '#'],
    ],
    jump: [
      [19, 9, 4, '#'], [19, 15, 4, '#'], [20, 8, 4, '#'], [20, 16, 4, '#'],
      [21, 7, 4, '#'], [21, 17, 4, '#'], [22, 6, 4, '+'], [22, 18, 4, '+'],
    ],
  };

  // Duck legs below DUCK_BODY (rows 10–13)
  const DUCK_LEGS = {
    runA: [
      [10, 5, 4, '#'], [10, 14, 4, '#'], [11, 5, 4, '#'], [11, 14, 4, '#'],
      [12, 5, 4, '#'], [12, 16, 4, '#'], [13, 4, 5, '#'],
    ],
    runB: [
      [10, 5, 4, '#'], [10, 14, 4, '#'], [11, 4, 4, '#'], [11, 14, 4, '#'],
      [12, 3, 4, '#'], [12, 14, 4, '#'], [13, 13, 7, '#'],
    ],
  };

  const CACTUS_SMALL = [
    '....+##....',
    '....+##....',
    '....+##....',
    '....+##..##',
    '....+##..##',
    '##..+##..##',
    '##..+##..##',
    '##..+######',
    '##..+######',
    '######-..##',
    '######-....',
    '....+##....',
    '....+##....',
    '....+##....',
    '....+##....',
    '...#####...',
  ];
  const CACTUS_BIG = [
    '......++......',
    '.....+###.....',
    '.....+##-.....',
    '.....+##-.....',
    '.....+##-..##-',
    '.....+##-..##-',
    '.....+##-..##-',
    '.....+##-..##-',
    '##-..+##-..##-',
    '##-..+##-..##-',
    '##-..+########',
    '##-..+########',
    '##-..+##-.....',
    '#########-....',
    '#########-....',
    '.....+##-.....',
    '.....+##-.....',
    '.....+##-.....',
    '.....+##-.....',
    '.....+##-.....',
    '.....+##-.....',
    '....######....',
    '....######....',
  ];
  const BIRD_FRAMES = [
    [
      '.........+++......',
      '........++++++....',
      '.......++++++++...',
      '.......+++++++....',
      '....##..++++++....',
      '...##+#..++++.....',
      '..b###o###+###....',
      '..bb###+#######...',
      '...b##########++..',
      '....##########....',
      '.....########.....',
      '......######......',
    ],
    [
      '..................',
      '....##............',
      '...##+#...........',
      '..b###o###........',
      '..bb###+#######...',
      '...b##########++..',
      '....#########.....',
      '.....+#######.....',
      '......+++++++.....',
      '.......++++++.....',
      '........+++++.....',
      '.........+++......',
    ],
  ];

  // Ranger chasing the dino with a net. Rows 0–16 are shared head/torso;
  // rows 17–22 swap per pose. 20 × 23 cells → 40 × 46 logical px.
  const HUNTER_TOP = [
    '........++HH++......',
    '.......+HHHHHH+.....',
    '.......+HHHHHH+.....',
    '......+HHHHHHHH+....',
    '..++++HHHHHHHHHH++..',
    '..----------------..',
    '........sSSSSS......',
    '........sSSSSkS.....',
    '........sSEESSk.....',
    '........sSSMMMM.....',
    '.......sSSSSSs......',
    '......-bBBBBBb-.....',
    '.....+bBBBBBBBb+....',
    '.....+bBBBBBBBb+....',
    '.....dBBBBBBBBd.....',
    '.....dBBBBBBBBd.....',
    '.....dDDDDDDGDd.....',
  ];
  const HUNTER_LEGS = {
    idle: [
      '......PPPPPPPP......',
      '......pPPPpPPP......',
      '.....qPPP..qPPP.....',
      '.....qPPP..qPPP.....',
      '.....OPPO..OPPO.....',
      '....oOOOO..oOOOO....',
    ],
    runA: [
      '......PPPPPPPP......',
      '.....qPPP..pPPPP....',
      '....qPPP....pPPPP...',
      '...qPPP......pPPO...',
      '..oOOO.......pOOo...',
      '............oOOOO...',
    ],
    runB: [
      '......PPPPPPPP......',
      '.....qPPPP.pPPP.....',
      '....qPPPP...pPPPP...',
      '...qPPPP.....pPPO...',
      '..oOPPP......oOOo...',
      '..oOOOO.............',
    ],
    jump: [
      '......PPPPPPPP......',
      '.....qPPP..pPPP.....',
      '....qPPP....pPPPP...',
      '...qPPP......pPPPO..',
      '..oOOO........pOOO..',
      '..oOOO.......oOOOo..',
    ],
  };
  const HUNTER_ROWS = {};
  for (const k of Object.keys(HUNTER_LEGS)) HUNTER_ROWS[k] = HUNTER_TOP.concat(HUNTER_LEGS[k]);

  // Cached parsed sprites: arrays of [x, y, w, h, key]
  const spriteCache = new Map();
  function parseSprite(name, rows, paletteMap) {
    let s = spriteCache.get(name);
    if (s) return s;
    s = [];
    for (let r = 0; r < rows.length; r++) {
      let c = 0;
      while (c < rows[r].length) {
        const ch = rows[r][c];
        if (ch === '.') { c++; continue; }
        let e = c + 1;
        while (e < rows[r].length && rows[r][e] === ch) e++;
        s.push([c * CELL, r * CELL, (e - c) * CELL, CELL, paletteMap[ch] || '#']);
        c = e;
      }
    }
    spriteCache.set(name, s);
    return s;
  }
  function drawParsed(sprite, x, y, palette, palMap, alpha) {
    if (alpha !== undefined) ctx.globalAlpha *= alpha;
    for (let i = 0; i < sprite.length; i++) {
      const p = sprite[i];
      ctx.fillStyle = palette[palMap[p[4]] || p[4]];
      ctx.fillRect(x + p[0], y + p[1], p[2], p[3]);
    }
    if (alpha !== undefined) ctx.globalAlpha /= alpha;
  }

  const DINO_MAP = { '#': 'dino', '+': 'dinoHi', '-': 'dinoShade', 'o': 'eye', 'n': 'dinoShade', 'y': 'egg' };
  const DUCK_MAP = DINO_MAP;
  const CACTUS_MAP = { '#': 'cactus', '+': 'cactusHi', '-': 'cactusShade', 'o': 'bloomCore' };
  const BIRD_MAP = { '#': 'bird', '+': 'birdHi', 'o': 'birdEye', 'b': 'beak', 'y': 'beak' };
  const HUNTER_MAP = {
    'H': 'hat', '+': 'hatHi', '-': 'hatShade',
    'S': 'skin', 'k': 'skinHi', 's': 'skinShade', 'E': 'hunterEye', 'M': 'stache',
    'B': 'shirt', 'b': 'shirtHi', 'd': 'shirtShade',
    'D': 'belt', 'G': 'beltBuckle',
    'P': 'pants', 'p': 'pantsShade', 'q': 'pantsHi',
    'O': 'boot', 'o': 'bootHi',
  };

  // The ranger's chase hop is purely visual: high enough to clear big cacti
  // and low/mid pterodactyls without ever touching collision logic.
  const HOP_H = 90;
  const HOP_G = 1400;
  const HOP_V = Math.sqrt(2 * HOP_G * HOP_H);
  const HOP_T = HOP_V / HOP_G;     // seconds from take-off to apex

  /* ------------------------------------------------------------------ *
   *  Audio: tiny synthesized chiptune SFX (Web Audio, no files)
   * ------------------------------------------------------------------ */
  let audioCtx = null;
  let soundOn = true;
  try { soundOn = localStorage.getItem(SOUND_KEY) !== 'off'; } catch (_) { /* storage disabled */ }

  function ensureAudio() {
    if (!soundOn) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { audioCtx = new AC(); } catch (_) { return null; }
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }
  function tone(freq, dur, opts = {}) {
    const ac = ensureAudio();
    if (!ac) return;
    const { type = 'square', gain = 0.055, slideTo = null, delay = 0, attack = 0.004 } = opts;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }
  function noiseBurst(dur = 0.16, gain = 0.09, delay = 0) {
    const ac = ensureAudio();
    if (!ac) return;
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    const g = ac.createGain();
    const filt = ac.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(1400, ac.currentTime + delay);
    filt.frequency.exponentialRampToValueAtTime(240, ac.currentTime + delay + dur);
    g.gain.setValueAtTime(gain, ac.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + dur);
    src.buffer = buf;
    src.connect(filt).connect(g).connect(ac.destination);
    src.start(ac.currentTime + delay);
  }
  const sfx = {
    jump() { tone(300, 0.13, { slideTo: 560, gain: 0.05 }); },
    land() { tone(140, 0.05, { type: 'triangle', gain: 0.04, slideTo: 80 }); },
    duck() { tone(250, 0.07, { type: 'triangle', slideTo: 170, gain: 0.04 }); },
    egg() {
      tone(880, 0.08, { type: 'square', gain: 0.045 });
      tone(1174.7, 0.08, { type: 'square', gain: 0.045, delay: 0.07 });
      tone(1568, 0.14, { type: 'triangle', gain: 0.055, delay: 0.14 });
    },
    milestone() {
      tone(659.3, 0.07, { type: 'square', gain: 0.035 });
      tone(880, 0.1, { type: 'square', gain: 0.04, delay: 0.07 });
    },
    hit() {
      noiseBurst(0.24, 0.11);
      tone(210, 0.22, { type: 'square', gain: 0.06, slideTo: 55 });
      tone(330, 0.35, { type: 'sawtooth', gain: 0.035, slideTo: 60, delay: 0.05 });
    },
    start() {
      [392, 523.3, 659.3, 784].forEach((f, i) => tone(f, 0.12, { type: 'square', gain: 0.042, delay: i * 0.07 }));
    },
    pause() { tone(440, 0.08, { type: 'triangle', gain: 0.04, slideTo: 330 }); },
    resume() { tone(330, 0.08, { type: 'triangle', gain: 0.04, slideTo: 460 }); },
    newBest() {
      [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, 0.16, { type: 'square', gain: 0.04, delay: 0.25 + i * 0.09 }));
    },
    unlock() {
      [523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.13, { type: 'square', gain: 0.038, delay: i * 0.075 }));
    },
    select() {
      tone(523.3, 0.07, { type: 'triangle', gain: 0.045 });
      tone(784, 0.1, { type: 'triangle', gain: 0.04, delay: 0.055 });
    },
    deny() {
      tone(170, 0.09, { type: 'square', gain: 0.03, slideTo: 120 });
    },
    discover() {
      [261.6, 392, 523.3].forEach((f, i) => tone(f, 0.5, { type: 'triangle', gain: 0.04, delay: i * 0.12 }));
      [1046.5, 1318.5, 1568].forEach((f, i) => tone(f, 0.16, { type: 'triangle', gain: 0.03, delay: 0.3 + i * 0.09 }));
    },
    jungle() {
      [392, 523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => {
        tone(f, 0.3, { type: 'triangle', gain: 0.046, delay: i * 0.1 });
        tone(f * 2, 0.18, { type: 'square', gain: 0.014, delay: i * 0.1 + 0.02 });
      });
    },
  };
  /* ------------------------------------------------------------------ *
   *  Game state
   * ------------------------------------------------------------------ */
  let state = 'menu';                 // menu | playing | paused | over | ending
  let W = 480, H = 270, groundY = 240, scale = 1;
  let runnerX = 72;
  let baseRunnerX = 72;

  let animT = 0;                      // unscaled animation clock (pauses with game)
  let sceneScroll = 0;                // parallax + ground scroll (logical px)
  let runDistance = 0;
  let runTime = 0;
  let stateT = 0;                     // seconds in current state
  let speed = SPEED_START;
  let bonusScore = 0;
  let eggCount = 0;
  let milestone = 0;
  let best = 0;
  let newBest = false;
  let startScoreAt = 0;
  let bestDistance = 0;              // best run distance in metres (drives dino unlocks)
  let currentSkinId = 'classic';
  let currentDyeId = 'original';
  let currentChaserId = 'ranger';
  let denOpen = false;
  let denTab = 'dinos';
  let denReturnFocus = null;
  let newUnlocksThisRun = [];
  let newDyesThisRun = [];
  let newChasersThisRun = [];
  let unlockToastT = 0;
  let lastPersistedDistance = 0;
  let jungleFound = false;            // special ending reached at 1,000,000,000 m
  let endingShown = false;
  let endingScroll = 0;
  let endingSpeed = 170;
  let endingDustT = 0;
  let endingHunterDustT = 0;
  let endingLeafT = 0;
  let endingBurstDone = false;
  const denItems = new Map();

  let obstacles = [];
  let eggs = [];
  let particles = [];
  let floaters = [];
  let stars = [];
  let clouds = [];
  let dustTimer = 0;
  let spawnTimer = 1.25;
  let eggTimer = 3.6;
  let eggCooldown = 0;
  let obstacleCount = 0;
  let lastObstacleKind = '';

  let night = 0;                      // 0 = day, 1 = night
  let nightTarget = 0;
  let shake = 0;
  let flash = 0;
  let flashColor = '255,246,227';
  let menuCacti = [];

  const dino = {
    alt: 0, vy: 0, grounded: true, ducking: false, runPhase: 0, blinkT: 2.4, blinking: 0,
    dead: false, deadT: 0, wasAir: false, landDustT: 0,
  };
  // The net-carrying ranger running just behind the dino. Decorative only:
  // no hitbox, no score effect — it chases, hops hazards and celebrates a wipeout.
  const hunter = {
    alt: 0, vy: 0, grounded: true, runPhase: 0, dustT: 0.3,
    blinkT: 2.1, blinking: 0,
  };
  const input = { jumpHeld: false, keyDown: false, touchDown: false, pointerDown: false, down: false, duckKey: false, duckTouch: false, duckPointer: false };
  let jumpBuffer = 0;
  let activePointer = null;           // pointer id controlling a stage swipe/jump
  let swipeStartY = 0;
  let swipeDucked = false;

  try { best = parseInt(localStorage.getItem(STORE_KEY) || '0', 10) || 0; } catch (_) { best = 0; }
  try { bestDistance = Math.max(0, Math.floor(parseInt(localStorage.getItem(DIST_KEY) || '0', 10) || 0)); } catch (_) { bestDistance = 0; }
  lastPersistedDistance = bestDistance;
  try { jungleFound = localStorage.getItem(JUNGLE_KEY) === '1'; } catch (_) { jungleFound = false; }
  try {
    const savedSkin = localStorage.getItem(SKIN_KEY);
    if (savedSkin && getSkin(savedSkin).id === savedSkin) currentSkinId = savedSkin;
  } catch (_) { /* storage disabled */ }
  try {
    const savedDye = localStorage.getItem(DYE_KEY);
    if (savedDye && getDye(savedDye).id === savedDye) currentDyeId = savedDye;
  } catch (_) { /* storage disabled */ }
  try {
    const savedChaser = localStorage.getItem(CHASER_KEY);
    if (savedChaser && getChaser(savedChaser).id === savedChaser) currentChaserId = savedChaser;
  } catch (_) { /* storage disabled */ }
  if (!isSkinUnlocked(currentSkinId)) currentSkinId = 'classic';
  if (!isDyeUnlocked(currentDyeId)) currentDyeId = 'original';
  if (!isChaserUnlocked(currentChaserId)) currentChaserId = 'ranger';

  function unlockedCount(atMeters = bestDistance) {
    let n = 0;
    for (let i = 0; i < SKINS.length; i++) if (SKINS[i].unlock <= atMeters) n++;
    return n;
  }
  function unlockedDyeCount(atMeters = bestDistance) {
    let n = 0;
    for (let i = 0; i < DYES.length; i++) if (DYES[i].unlock <= atMeters) n++;
    return n;
  }
  function unlockedChaserCount(atMeters = bestDistance) {
    let n = 0;
    for (let i = 0; i < CHASERS.length; i++) if (CHASERS[i].unlock <= atMeters) n++;
    return n;
  }
  function isSkinUnlocked(id, atMeters = bestDistance) {
    const s = getSkin(id);
    return s.id === id && s.unlock <= atMeters;
  }
  function isDyeUnlocked(id, atMeters = bestDistance) {
    const d = getDye(id);
    return d.id === id && d.unlock <= atMeters;
  }
  function isChaserUnlocked(id, atMeters = bestDistance) {
    const c = getChaser(id);
    return c.id === id && c.unlock <= atMeters;
  }
  function nextSkinUnlock(atMeters = bestDistance) {
    for (let i = 0; i < SKINS.length; i++) if (SKINS[i].unlock > atMeters) return SKINS[i];
    return null;
  }
  function distanceMeters() {
    return Math.floor(runDistance * 0.5);
  }
  function persistProgress() {
    try { localStorage.setItem(DIST_KEY, String(Math.max(0, Math.floor(bestDistance)))); } catch (_) { /* ignore */ }
  }
  function persistSkin() {
    try { localStorage.setItem(SKIN_KEY, currentSkinId); } catch (_) { /* ignore */ }
  }
  function persistDye() {
    try { localStorage.setItem(DYE_KEY, currentDyeId); } catch (_) { /* ignore */ }
  }
  function persistChaser() {
    try { localStorage.setItem(CHASER_KEY, currentChaserId); } catch (_) { /* ignore */ }
  }
  function persistJungle() {
    try { localStorage.setItem(JUNGLE_KEY, '1'); } catch (_) { /* ignore */ }
  }

  /* ------------------------------------------------------------------ *
   *  Canvas sizing: keeps pixel art crisp at any stage aspect ratio
   * ------------------------------------------------------------------ */
  function resize() {
    const box = stage.getBoundingClientRect();
    const cw = Math.max(240, box.width);
    const ch = Math.max(220, box.height);
    // In landscape, fit a 270-unit-tall scene. In portrait, keep at least
    // ~260 units across so the runner, the chasing ranger and oncoming hazards
    // all have room to breathe, and grow the sky.
    const minLogicalW = clamp(cw / 2.2, 300, 400);
    scale = Math.min(ch / 270, cw / minLogicalW);
    const nw = Math.max(200, Math.floor(cw / scale));
    const nh = Math.max(200, Math.floor(ch / scale));
    if (nw === W && nh === H && canvas.width === nw && canvas.height === nh) return;
    W = nw; H = nh;
    groundY = H - GROUND_H;
    // The runner sits comfortably forward of the chasing ranger on every
    // stage size; on narrow phones it still leaves a clear air gap while
    // keeping enough runway for oncoming hazards.
    baseRunnerX = Math.round(clamp(W * 0.26, 78, 190));
    runnerX = baseRunnerX;
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;
    if (skyLayer) { skyKey = ''; }
    mesaKey = '';
    groundKey = '';
    initSkyProps();
    buildMenuCacti();
  }

  function initSkyProps() {
    stars = [];
    const count = Math.round(clamp((W * groundY) / 2600, 30, 78));
    for (let i = 0; i < count; i++) {
      const big = hash(i * 7.3 + 4) > 0.82;
      stars.push({
        x: Math.floor(hash(i * 3.17 + 1) * W),
        y: Math.floor(hash(i * 5.31 + 2) * Math.max(60, groundY - 86)),
        s: big ? 2 : 1,
        ph: hash(i * 9.1 + 6) * TAU,
        sp: 1.1 + hash(i * 1.7 + 8) * 2.4,
        big,
      });
    }
    clouds = [
      { fx: 0.10, fy: 0.21, s: 0.92, kind: 0, speed: 1.8, drift: 0.11 },
      { fx: 0.56, fy: 0.34, s: 0.62, kind: 1, speed: 1.1, drift: 0.08 },
      { fx: 0.83, fy: 0.12, s: 0.76, kind: 0, speed: 1.5, drift: 0.14 },
      { fx: 0.34, fy: 0.47, s: 0.5, kind: 1, speed: 0.8, drift: 0.06 },
    ];
  }

  function buildMenuCacti() {
    // A few static desert plants framing the title scene (not obstacles).
    menuCacti = [
      { kind: 'big', n: 1, frac: 0.88, flower: true },
      { kind: 'small', n: 2, frac: 0.955, flower: false },
      { kind: 'small', n: 1, frac: 0.82, flower: true },
    ];
  }

  /* ------------------------------------------------------------------ *
   *  Sky, sun/moon, stars, clouds, mesas, ground
   * ------------------------------------------------------------------ */
  function skyBandColor(P, y) {
    const i = clamp(Math.floor((y / groundY) * P.sky.length), 0, P.sky.length - 1);
    return P.sky[i];
  }

  function fillCirclePx(cx, cy, r, color, alpha = 1) {
    const prev = ctx.globalAlpha;
    if (alpha !== 1) ctx.globalAlpha = prev * alpha;
    ctx.fillStyle = color;
    const R = Math.round(r);
    for (let dy = -R; dy <= R; dy++) {
      const span = Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy)));
      if (span > 0) ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2, 1);
    }
    ctx.globalAlpha = prev;
  }

  function drawSky(P) {
    const n = P.sky.length;
    for (let i = 0; i < n; i++) {
      const y0 = Math.floor((i * groundY) / n);
      const y1 = Math.floor(((i + 1) * groundY) / n);
      ctx.fillStyle = P.sky[i];
      ctx.fillRect(0, y0, W, y1 - y0 + 1);
    }
    // Checkerboard dithering across band seams.
    for (let i = 1; i < n; i++) {
      const yb = Math.floor((i * groundY) / n);
      ctx.fillStyle = P.sky[i];
      for (let x = 0; x < W; x += 4) {
        ctx.fillRect(x + ((yb & 1) ? 0 : 2), yb - 2, 2, 2);
      }
      ctx.fillStyle = P.sky[i - 1];
      for (let x = 0; x < W; x += 4) {
        ctx.fillRect(x + ((yb & 1) ? 2 : 0), yb, 2, 1);
      }
    }
  }

  function drawStars(P) {
    if (night < 0.02) return;
    ctx.fillStyle = P.star;
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const tw = 0.55 + 0.45 * Math.sin(animT * st.sp + st.ph);
      const a = night * (0.3 + 0.7 * tw);
      if (a < 0.04) continue;
      ctx.globalAlpha = a;
      ctx.fillRect(st.x, st.y, st.s, st.s);
      if (st.big && tw > 0.3) {
        ctx.globalAlpha = a * 0.7;
        ctx.fillRect(st.x - 2, st.y + (st.s === 2 ? 0 : 0), 1, 1);
        ctx.fillRect(st.x + st.s + 1, st.y, 1, 1);
        ctx.fillRect(st.x, st.y - 2, st.s === 2 ? 1 : 1, 1);
        ctx.fillRect(st.x, st.y + st.s + 1, 1, 1);
      }
    }
    ctx.globalAlpha = 1;

    // A single lazy shooting star every few seconds at night.
    if (night > 0.55) {
      const cyc = animT % 6.5;
      if (cyc > 1.2 && cyc < 1.85) {
        const t = (cyc - 1.2) / 0.65;
        const sx = W * (0.18 + 0.42 * t);
        const sy = H * 0.08 + t * H * 0.13;
        ctx.globalAlpha = night * Math.sin(t * Math.PI) * 0.9;
        ctx.fillStyle = P.star;
        for (let k = 0; k < 6; k++) ctx.fillRect(Math.round(sx - k * 3), Math.round(sy - k * 1.4), k === 0 ? 3 : 2, 1);
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawOrb(P) {
    const r = 36;
    const sx = Math.round(W * 0.74);
    const sy = Math.round(groundY - (H > 340 ? 155 : 140));
    // Soft pixel halo
    fillCirclePx(sx, sy, r + 16, P.sunGlow, 0.10);
    fillCirclePx(sx, sy, r + 8, P.sunGlow, 0.16);
    fillCirclePx(sx, sy, r, P.sunShade);
    fillCirclePx(sx, sy, r - 3, P.sun);

    // Retro horizontal cut-out stripes.
    const stripes = [[0.31, 2], [0.56, 3], [0.83, 4]];
    for (const [f, h] of stripes) {
      const yy = Math.round(sy + r * f);
      ctx.fillStyle = skyBandColor(P, yy);
      ctx.fillRect(sx - r - 2, yy, r * 2 + 4, h);
    }

    // Moon craters fade in at night.
    if (night > 0.03) {
      ctx.globalAlpha = night;
      fillCirclePx(sx - 12, sy - 12, 6, P.crater);
      fillCirclePx(sx + 10, sy - 3, 8, P.crater);
      fillCirclePx(sx - 6, sy + 8, 5, P.crater);
      fillCirclePx(sx + 17, sy + 18, 4, P.crater);
      fillCirclePx(sx - 11, sy - 13, 2, P.sun);
      ctx.globalAlpha = 1;
    }
  }

  function drawCloudShape(cx, cy, s, P, kind, alpha = 1) {
    ctx.globalAlpha = alpha;
    const R = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(cx + x * s), Math.round(cy + y * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)));
    };
    if (kind === 0) {
      R(-30, 11, 10, 2, P.cloudShade);
      R(-28, 8, 56, 5, P.cloudShade);
      R(22, 11, 12, 2, P.cloudShade);
      R(-24, 4, 46, 5, P.cloud);
      R(-17, 0, 14, 5, P.cloud);
      R(-7, -4, 17, 9, P.cloud);
      R(8, 1, 14, 5, P.cloud);
      R(-23, 4, 18, 2, P.cloudHi);
      R(-6, -4, 10, 2, P.cloudHi);
    } else {
      R(-21, 8, 42, 3, P.cloudShade);
      R(-17, 3, 34, 5, P.cloud);
      R(-10, -1, 12, 5, P.cloud);
      R(0, -4, 12, 8, P.cloud);
      R(10, 1, 11, 5, P.cloud);
      R(-14, 3, 11, 2, P.cloudHi);
      R(1, -4, 6, 2, P.cloudHi);
    }
    ctx.globalAlpha = 1;
  }

  function drawClouds(P) {
    for (const c of clouds) {
      const span = W + 120;
      let x = (W * c.fx - sceneScroll * c.drift - animT * c.speed) % span;
      if (x < 0) x += span;
      x -= 60;
      const y = Math.round(groundY * c.fy - 8);
      // Clouds near the horizon catch a touch more shade at night.
      drawCloudShape(Math.round(x), y, c.s, P, c.kind, 0.94);
    }
  }

  /* ---- Mesas (stepped pixel buttes) ---- */
  const MESA_LAYERS = [
    {
      par: 0.06, period: 500, base: -3, seed: 11,
      shapes: [[16, 118, 52], [164, 64, 30], [252, 150, 58], [430, 44, 26]],
      cols: ['far', 'farHi', 'farShade'],
    },
    {
      par: 0.14, period: 560, base: 0, seed: 29,
      shapes: [[28, 92, 36], [150, 134, 46], [320, 66, 26], [418, 86, 38], [515, 36, 20]],
      cols: ['mid', 'midHi', 'midShade'],
    },
    {
      par: 0.25, period: 640, base: 3, seed: 47,
      shapes: [[42, 74, 24], [218, 112, 32], [400, 58, 18], [492, 98, 34], [596, 34, 16]],
      cols: ['near', 'nearHi', 'nearShade'],
    },
  ];

  function drawMesa(x, baseY, w, h, main, hi, shade, seed) {
    const tiers = [[0.24, 0.76, 1], [0.14, 0.86, 0.8], [0.05, 0.95, 0.58], [0, 1, 0.36]];
    for (let t = 0; t < tiers.length; t++) {
      const [a, b, hh] = tiers[t];
      const tx = Math.round(x + w * a);
      const tw = Math.max(3, Math.round(w * (b - a)));
      const ty = Math.round(baseY - h * hh);
      const th = Math.round(baseY - ty);
      ctx.fillStyle = main;
      ctx.fillRect(tx, ty, tw, th);
      // Sunlit rim (sun sits to the right)
      ctx.fillStyle = hi;
      ctx.fillRect(tx, ty, tw, 2);
      ctx.fillRect(tx + tw - 2, ty + 2, 2, Math.min(th - 2, 4 + Math.round(h * 0.08)));
      ctx.fillRect(tx + tw - 6, ty, 3, 1);
      // Shaded cliff face on the left
      ctx.fillStyle = shade;
      ctx.fillRect(tx, ty + 2, 2, Math.max(0, th - 2));
      // A couple of vertical facets for texture
      if (tw > 34) {
        const fx = tx + Math.round(tw * (0.32 + hash(seed + t * 7.1) * 0.3));
        const fy = ty + 5 + Math.round(hash(seed + t * 3.3 + 1) * th * 0.28);
        const fh = Math.round(clamp(hash(seed + t * 5.7 + 2) * 0.35 + 0.12, 0.1, 0.5) * th);
        ctx.fillStyle = shade;
        ctx.fillRect(fx, fy, 2, fh);
        ctx.fillStyle = hi;
        ctx.fillRect(fx + 2, ty + 2, 2, Math.min(th - 2, fh * 0.7 + 3));
      }
    }
  }

  let mesaTiles = [];
  let mesaKey = '';

  function getMesaTiles(P, qNight) {
    const key = W + 'x' + H + ':' + qNight;
    if (mesaKey === key) return mesaTiles;
    const mainCtx = ctx;
    mesaTiles = MESA_LAYERS.map((L) => {
      const tile = document.createElement('canvas');
      tile.width = L.period;
      tile.height = H;
      const tc = tile.getContext('2d');
      ctx = tc;
      ctx.imageSmoothingEnabled = false;
      const main = P[L.cols[0]], hi = P[L.cols[1]], shade = P[L.cols[2]];
      for (let s = 0; s < L.shapes.length; s++) {
        const [sx, sw, sh] = L.shapes[s];
        drawMesa(sx, groundY + L.base, sw, sh, main, hi, shade, L.seed + s * 13.7);
      }
      return { canvas: tile, period: L.period, par: L.par };
    });
    ctx = mainCtx;
    mesaKey = key;
    return mesaTiles;
  }

  function drawMesas(P, qNight) {
    const tiles = getMesaTiles(P, qNight);
    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      const off = ((Math.floor(sceneScroll * t.par) % t.period) + t.period) % t.period;
      for (let x = -off; x < W; x += t.period) ctx.drawImage(t.canvas, x, 0);
    }
  }

  let groundLayer = null, groundCtx = null, groundKey = '';

  function drawGroundBase(P) {
    const y = groundY;
    // Horizon line + sunlit crust
    ctx.fillStyle = P.groundLine; ctx.fillRect(0, y, W, 1);
    ctx.fillStyle = P.groundTop; ctx.fillRect(0, y + 1, W, 4);
    ctx.fillStyle = P.groundHi; ctx.fillRect(0, y + 1, W, 1);
    ctx.fillStyle = P.ground; ctx.fillRect(0, y + 5, W, 8);
    ctx.fillStyle = P.groundDark; ctx.fillRect(0, y + 13, W, 8);
    ctx.fillStyle = P.groundDeep; ctx.fillRect(0, y + 21, W, H - y - 21);
    // Soft pixel dither seams
    ctx.fillStyle = P.groundTop;
    for (let x = 0; x < W; x += 4) ctx.fillRect(x + 1, y + 5, 2, 1);
    ctx.fillStyle = P.ground;
    for (let x = 0; x < W; x += 4) ctx.fillRect(x + ((y & 1) ? 0 : 2), y + 13, 2, 1);
    ctx.fillStyle = P.groundDark;
    for (let x = 0; x < W; x += 4) ctx.fillRect(x + ((y & 1) ? 2 : 0), y + 21, 2, 1);
  }

  function getGroundLayer(P, qNight) {
    const key = W + 'x' + H + ':' + qNight;
    if (groundLayer && groundKey === key) return groundLayer;
    if (!groundLayer) {
      groundLayer = document.createElement('canvas');
      groundCtx = groundLayer.getContext('2d');
    }
    if (groundLayer.width !== W || groundLayer.height !== H) { groundLayer.width = W; groundLayer.height = H; }
    const mainCtx = ctx;
    ctx = groundCtx;
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false;
    drawGroundBase(P);
    ctx = mainCtx;
    groundKey = key;
    return groundLayer;
  }

  function drawGround(P, qNight) {
    const y = groundY;
    ctx.drawImage(getGroundLayer(P, qNight), 0, 0);

    // Scrolling pebbles, ridges & speckles (deterministic, no allocations)
    const spacing = 31;
    const startIdx = Math.floor(sceneScroll / spacing);
    const off = sceneScroll - startIdx * spacing;
    const count = Math.ceil(W / spacing) + 3;
    for (let i = -1; i < count; i++) {
      const idx = startIdx + i;
      const r1 = hash(idx * 1.37 + 5.1);
      const r2 = hash(idx * 2.71 + 9.4);
      const r3 = hash(idx * 4.13 + 2.2);
      const x = Math.round(i * spacing - off + r1 * 15);
      if (x < -8 || x > W + 8) continue;
      if (r2 < 0.28) {
        // pebble
        const py = y + 8 + Math.floor(r3 * 13);
        ctx.fillStyle = P.groundDeep;
        ctx.fillRect(x, py + 1, 4, 2);
        ctx.fillStyle = P.groundHi;
        ctx.fillRect(x + 1, py, 2, 1);
      } else if (r2 < 0.64) {
        // wind ridge
        const py = y + 7 + Math.floor(r3 * 12);
        ctx.fillStyle = P.groundDeep;
        ctx.fillRect(x, py, 6, 1);
        ctx.fillRect(x + 6, py + 1, 3, 1);
        ctx.fillStyle = P.groundHi;
        ctx.fillRect(x + 1, py - 1, 4, 1);
      } else if (r2 < 0.82) {
        // double grit
        ctx.fillStyle = P.groundDark;
        ctx.fillRect(x, y + 10 + Math.floor(r3 * 8), 2, 1);
        ctx.fillRect(x + 5, y + 12 + Math.floor(r3 * 6), 1, 1);
      }
      // sparse sand sparkle
      if (r3 > 0.72) {
        ctx.fillStyle = P.groundHi;
        ctx.fillRect(x + 8, y + 3 + Math.floor(r1 * 3), 2, 1);
      }
    }

    // An occasional tiny desert tuft hugging the horizon (clearly background).
    const tuftSpacing = 113;
    const ti = Math.floor(sceneScroll / tuftSpacing);
    const toff = sceneScroll - ti * tuftSpacing;
    for (let i = -1; i < Math.ceil(W / tuftSpacing) + 2; i++) {
      const idx = ti + i;
      if (hash(idx * 3.7 + 12) < 0.35) continue;
      const x = Math.round(i * tuftSpacing - toff + hash(idx * 1.9 + 3) * 60);
      if (x < -6 || x > W + 6) continue;
      ctx.fillStyle = P.cactusShade;
      ctx.fillRect(x, y - 2, 2, 2);
      ctx.fillRect(x + 2, y - 1, 1, 1);
      ctx.fillRect(x - 2, y - 1, 2, 1);
      ctx.fillStyle = P.groundTop;
      ctx.fillRect(x - 3, y, 9, 1);
    }
  }
  /* ------------------------------------------------------------------ *
   *  Entity sprites & in-world drawing
   * ------------------------------------------------------------------ */
  function drawCellRects(rects, x, y, P) {
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      ctx.fillStyle = P[r[3] === '+' ? 'dinoHi' : r[3] === '-' ? 'dinoShade' : 'dino'];
      ctx.fillRect(x + r[1] * CELL, y + r[0] * CELL, r[2] * CELL, CELL);
    }
  }

  // Crisp single-pixel helpers for the ranger's procedural net and arms.
  function fillPx(x, y, w, h, color, alpha) {
    if (alpha !== undefined) {
      const prev = ctx.globalAlpha;
      ctx.globalAlpha = prev * alpha;
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
      ctx.globalAlpha = prev;
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
    }
  }
  function fillPxLine(x0, y0, x1, y1, color, alpha, thick) {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      fillPx(x0 + (x1 - x0) * t - thick / 2, y0 + (y1 - y0) * t - thick / 2, thick, thick, color, alpha);
    }
  }

  function drawFlower(cx, cy, P) {
    ctx.fillStyle = P.cactusHi;
    ctx.fillRect(cx - 1, cy - 2, 2, 3);
    ctx.fillStyle = P.bloom;
    ctx.fillRect(cx - 4, cy - 5, 3, 3);
    ctx.fillRect(cx + 1, cy - 5, 3, 3);
    ctx.fillRect(cx - 2, cy - 7, 4, 3);
    ctx.fillStyle = P.bloomCore;
    ctx.fillRect(cx - 1, cy - 5, 2, 2);
  }

  function drawCactusSprite(kind, x, baseY, flower, P) {
    const rows = kind === 'big' ? CACTUS_BIG : CACTUS_SMALL;
    const name = kind === 'big' ? 'cactusBig' : 'cactusSmall';
    const h = rows.length * CELL;
    const top = baseY - h;
    drawParsed(parseSprite(name, rows, CACTUS_MAP), Math.round(x), top, P, CACTUS_MAP);
    if (flower) drawFlower(Math.round(x) + (kind === 'big' ? 14 : 10), top - 1, P);
  }

  /* ------------------------------------------------------------------ *
   *  Shared dino renderer (game canvas + Dino den previews)
   * ------------------------------------------------------------------ */
  const GEAR_MAP = { 'G': 'gear', '+': 'gearHi', '-': 'gearShade', 'a': 'accent', 'A': 'accentHi', 's': 'scarfShade', 'S': 'scarf', 'd': 'scarfHi' };
  const gearCache = new Map();

  // Flatten a skin's gear pixel art into [x, y, w, h, paletteKey] rects in px.
  function getGearRects(skin, layer, duck) {
    const key = skin.id + ':' + layer + (duck ? ':d' : ':s');
    let rects = gearCache.get(key);
    if (rects) return rects;
    rects = [];
    const pack = skin.gear && skin.gear[duck ? 'duck' : 'stand'];
    const items = pack && pack[layer];
    if (items) {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.rows) {
          const ox = it.ox || 0, oy = it.oy || 0;
          for (let r = 0; r < it.rows.length; r++) {
            const row = it.rows[r];
            for (let c = 0; c < row.length; c++) {
              const ch = row[c];
              if (ch === '.' || ch === ' ') continue;
              rects.push([(ox + c) * CELL, (oy + r) * CELL, CELL, CELL, GEAR_MAP[ch] || ch]);
            }
          }
        }
        if (it.cells) {
          for (let j = 0; j < it.cells.length; j++) {
            const cell = it.cells[j];
            rects.push([cell[0] * CELL, cell[1] * CELL, CELL, CELL, GEAR_MAP[cell[2]] || cell[2]]);
          }
        }
      }
    }
    gearCache.set(key, rects);
    return rects;
  }

  function drawGearOn(target, skin, layer, duck, x, top, P) {
    const rects = getGearRects(skin, layer, duck);
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      target.fillStyle = P[r[4]];
      target.fillRect(x + r[0], top + r[1], r[2], r[3]);
    }
  }

  function drawSpriteOn(target, name, rows, map, x, y, P) {
    const sprite = parseSprite(name, rows, map);
    for (let i = 0; i < sprite.length; i++) {
      const p = sprite[i];
      target.fillStyle = P[p[4]] || P.dino;
      target.fillRect(x + p[0], y + p[1], p[2], p[3]);
    }
  }

  function drawLegsOn(target, rects, x, top, P) {
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      target.fillStyle = P[r[3] === '+' ? 'dinoHi' : r[3] === '-' ? 'dinoShade' : 'dino'];
      target.fillRect(x + r[1] * CELL, top + r[0] * CELL, r[2] * CELL, CELL);
    }
  }

  function drawDeadEyeOn(target, x, top, colCell, rowCell, P) {
    // A classic X eye in a 4×4 pixel block at the sprite's eye position
    const ex = x + colCell * CELL, ey = top + rowCell * CELL;
    target.fillStyle = P.eye;
    target.fillRect(ex, ey, 4, 4);
    target.fillStyle = P.pupil;
    target.fillRect(ex, ey, 1, 1);
    target.fillRect(ex + 3, ey, 1, 1);
    target.fillRect(ex + 1, ey + 1, 2, 2);
    target.fillRect(ex, ey + 3, 1, 1);
    target.fillRect(ex + 3, ey + 3, 1, 1);
  }

  // Draws the dino body, legs, gear and face (scarf is layered separately so
  // it can flutter). `top` is the top of the standing body / ducking body.
  function drawCharacterOn(target, skin, x, top, P, opts) {
    opts = opts || {};
    const duck = !!opts.duck;
    const pose = opts.pose || 'idle';
    const dead = !!opts.dead;
    const blink = !!opts.blink;

    if (duck) {
      drawGearOn(target, skin, 'back', true, x, top, P);
      drawSpriteOn(target, 'duckBody', DUCK_BODY, DUCK_MAP, x, top, P);
      const legKey = pose === 'duckB' ? 'runB' : 'runA';
      drawLegsOn(target, DUCK_LEGS[legKey], x, top, P);
      drawGearOn(target, skin, 'front', true, x, top, P);
      // Eye pupil (duck eye block sits at col 18, row 2)
      if (dead) drawDeadEyeOn(target, x, top, 18, 2, P);
      else if (blink) { target.fillStyle = P.dino; target.fillRect(x + 36, top + 4, 4, 4); }
      else { target.fillStyle = P.pupil; target.fillRect(x + 38, top + 6, 2, 2); }
      // Re-draw nostril after eye overlay
      target.fillStyle = P.dinoShade; target.fillRect(x + 50, top + 6, 2, 2);
      return;
    }

    drawGearOn(target, skin, 'back', false, x, top, P);
    drawSpriteOn(target, 'dinoBody', DINO_BODY, DINO_MAP, x, top, P);
    let legKey = 'idle';
    if (pose === 'runA' || pose === 'runB') legKey = pose;
    else if (pose === 'jump') legKey = 'jump';
    drawLegsOn(target, DINO_LEGS[legKey], x, top, P);
    drawGearOn(target, skin, 'front', false, x, top, P);

    if (dead) {
      drawDeadEyeOn(target, x, top, 16, 2, P);
      // Re-apply nostril edge
      target.fillStyle = P.dinoShade; target.fillRect(x + 44, top + 6, 2, 2);
    } else if (blink) {
      target.fillStyle = P.dino;
      target.fillRect(x + 32, top + 4, 4, 4);
    } else {
      target.fillStyle = P.pupil;
      target.fillRect(x + 34, top + 6, 2, 2);
    }
  }

  function drawScarfOn(target, P, ax, ay, droop, flutter, time) {
    // Knot at the back of the neck
    target.fillStyle = P.scarfShade;
    target.fillRect(ax, ay, 6, 5);
    target.fillStyle = P.scarf;
    target.fillRect(ax, ay, 5, 4);
    target.fillStyle = P.scarfHi;
    target.fillRect(ax, ay, 4, 1);
    // Two fluttering tails streaming behind
    const t = time * (8.5 + flutter * 4.5);
    for (let tail = 0; tail < 2; tail++) {
      const len = tail === 0 ? 5 : 3;
      for (let i = 0; i < len; i++) {
        const wave = Math.sin(t - i * 1.15 + tail * 1.7) * (0.8 + flutter * 1.6) * (0.35 + i * 0.22);
        const sx = ax - 3 - i * 4 - tail * 1;
        const sy = ay + 0.5 + tail * 3 + i * (0.35 + droop) + wave;
        target.fillStyle = i === 0 ? P.scarf : (i % 2 === 0 ? P.scarf : P.scarfShade);
        target.fillRect(Math.round(sx), Math.round(sy), 4, i + tail > 4 ? 2 : 3);
        if (i === 0) {
          target.fillStyle = P.scarfHi;
          target.fillRect(Math.round(sx), Math.round(sy), 3, 1);
        }
      }
    }
  }

  function drawScarf(P, ax, ay, droop, flutter) {
    drawScarfOn(ctx, P, ax, ay, droop, flutter, animT);
  }

  function drawDino(P) {
    const x = runnerX;
    const alt = Math.round(dino.alt);
    const pose = dinoPose();
    const ducking = pose === 'duckA' || pose === 'duckB';
    const top = groundY - alt - (ducking ? 28 : 48);
    drawCharacterOn(ctx, currentSkin(), x, top, P, { duck: ducking, pose, dead: dino.dead, blink: dino.blinking > 0 });
    drawScarf(
      P,
      x + (ducking ? 23 : 18),
      top + (ducking ? 5 : 12),
      ducking ? (dino.dead ? 0.55 : 0.32) : (dino.dead ? 0.7 : (dino.grounded ? 0.16 : 0.42)),
      ducking ? (dino.grounded ? 0.25 : 0.85) : (dino.grounded && state === 'playing' ? 0.9 : 0.3)
    );
  }

  // Dino den portrait canvases (same 2px cell grid as the game).
  const PREVIEW_W = 64, PREVIEW_H = 60, PREVIEW_X = 6, PREVIEW_Y = 8;
  const CHASER_PREVIEW_W = 80, CHASER_PREVIEW_H = 60;
  const SILHOUETTE_PALETTE = {
    dino: '#2b2142', dinoHi: '#3b2e59', dinoShade: '#211936', eye: '#2b2142', pupil: '#211936',
    scarf: '#3a2c57', scarfHi: '#4a3a6c', scarfShade: '#2a2044',
    gear: '#3a2c57', gearHi: '#4a3a6c', gearShade: '#2a2044', accent: '#4a3a6c', accentHi: '#5a4a7e',
  };
  // Silhouette palette for locked chasers: every hunter key gets a dim tone.
  const HUNTER_SILHOUETTE = (() => {
    const P = {};
    for (const key of Object.keys(DAY)) P[key] = '#33284f';
    Object.assign(P, {
      hat: '#3a2c57', hatHi: '#4a3a6c', hatShade: '#2a2044',
      shirt: '#3a2c57', shirtHi: '#4a3a6c', shirtShade: '#2a2044',
      pants: '#2f2448', pantsHi: '#3a2c57', pantsShade: '#241b3b',
      boot: '#241b3b', bootHi: '#3a2c57', belt: '#241b3b', beltBuckle: '#4a3a6c',
      stache: '#2a2044', hunterEye: '#2a2044', skin: '#3a2c57', skinHi: '#4a3a6c', skinShade: '#2a2044',
      netRim: '#4a3a6c', netRimHi: '#5a4a7e', netPole: '#3a2c57', netPoleHi: '#4a3a6c',
      netMesh: '#3a2c57', netMeshHi: '#4a3a6c', netMeshShade: '#2a2044',
    });
    return P;
  })();

  function paintPreviewFloor(c, width, unlocked) {
    c.fillStyle = unlocked ? '#efad5c' : '#a99ab6';
    c.fillRect(0, 52, width, 8);
    c.fillStyle = unlocked ? '#ffd183' : '#c8bcd2';
    c.fillRect(0, 52, width, 2);
    c.fillStyle = unlocked ? '#d98f4c' : '#8d7e9e';
    c.fillRect(0, 58, width, 2);
  }

  function drawDenPreview(skin, canvas, unlocked, dye) {
    const c = canvas.getContext('2d');
    if (!c) return;
    c.clearRect(0, 0, PREVIEW_W, PREVIEW_H);
    c.imageSmoothingEnabled = false;
    // Two-tone desert floor under the feet so the portrait reads as a scene.
    paintPreviewFloor(c, PREVIEW_W, unlocked);
    const P = unlocked ? dayPaletteFor(skin, dye) : SILHOUETTE_PALETTE;
    drawCharacterOn(c, skin, PREVIEW_X, PREVIEW_Y, P, { pose: 'idle' });
    drawScarfOn(c, P, PREVIEW_X + 18, PREVIEW_Y + 12, 0.28, 0.5, 0);
  }

  function drawChaserPreview(chaser, canvas, unlocked) {
    const c = canvas.getContext('2d');
    if (!c) return;
    c.clearRect(0, 0, CHASER_PREVIEW_W, CHASER_PREVIEW_H);
    c.imageSmoothingEnabled = false;
    paintPreviewFloor(c, CHASER_PREVIEW_W, unlocked);
    const P = unlocked ? chaserDayPalette(chaser) : HUNTER_SILHOUETTE;
    const x = 4, top = 6;
    // Hunter drawing helpers use the module-level ctx; swap it briefly.
    const prev = ctx;
    ctx = c;
    try {
      drawHunterAccessory(x, top, 'back', P, chaser);
      drawHunterBackArm(x, top, 'idle', P);
      drawParsed(parseSprite('hunter_idle', HUNTER_ROWS.idle, HUNTER_MAP), x, top, P, HUNTER_MAP);
      drawHunterAccessory(x, top, 'front', P, chaser);
      drawHunterNet(x, top, -22, P);
    } finally {
      ctx = prev;
    }
  }

  function dinoPose() {
    if (dino.dead) return 'idle';
    if (dino.grounded && dino.ducking) return Math.floor(dino.runPhase) % 2 === 0 ? 'duckA' : 'duckB';
    if (!dino.grounded) {
      if (dino.vy < -180) return 'idle';
      return 'jump';
    }
    if (state === 'playing') return Math.floor(dino.runPhase) % 2 === 0 ? 'runA' : 'runB';
    return 'idle';
  }

  function drawShadow() {
    const alt = Math.max(0, dino.alt);
    const shrink = clamp(1 - alt / 150, 0.3, 1);
    const w = Math.round(34 * shrink);
    const x = Math.round(runnerX + 25 - w / 2);
    ctx.fillStyle = `rgba(23,12,40,${(0.22 * shrink).toFixed(3)})`;
    ctx.fillRect(x, groundY + 2, w, 2);
    ctx.fillRect(x + 4, groundY + 4, Math.max(2, w - 8), 1);
  }

  /* ------------------------------------------------------------------ *
   *  The ranger chasing the dino with a net (decorative, never a hazard)
   * ------------------------------------------------------------------ */
  function hunterDrawX() {
    // Keep a generous gap between the ranger and the dino. On very narrow
    // stages the ranger tucks against the left edge and the dino sits at
    // baseRunnerX (>= 62), still leaving clear air between the two sprites.
    let x = Math.max(2, runnerX - HUNTER_GAP);
    if (state === 'over') {
      // Skid up behind the fallen dino to gloat, but keep a clear air gap on
      // every stage size (narrow phones barely move; desktop closes in a bit).
      const e = smooth(clamp(stateT / 0.3, 0, 1));
      const gloatGap = Math.max(72, HUNTER_GAP - 24);
      x = Math.min(x + 24 * e, runnerX - gloatGap);
    }
    return Math.round(x);
  }

  function hunterPose() {
    const running = state === 'playing' || (state === 'over' && stateT < 0.18);
    if (!hunter.grounded) return 'jump';
    if (running) return Math.floor(hunter.runPhase) % 2 === 0 ? 'runA' : 'runB';
    return 'idle';
  }

  function hunterNetAngle(pose) {
    // On narrow stages the ranger sits closer to the dino, so tilt the net
    // higher so the hoop still reaches toward the dino instead of hiding
    // behind the ranger's body.
    const gap = runnerX - hunterDrawX();
    const tight = clamp((HUNTER_GAP - gap) / 24, 0, 1);
    if (state === 'over') {
      if (stateT < 0.2) return -30 - tight * 16 + Math.sin(stateT * 24) * 4;
      const t = stateT - 0.2;
      return -56 - tight * 10 + Math.sin(t * 15) * 5 * Math.exp(-t * 1.5);
    }
    if (state === 'menu' || state === 'paused') return -16 - tight * 32 + Math.sin(animT * 1.7) * 3;
    if (pose === 'jump') return -46 - tight * 24 + Math.sin(hunter.runPhase * 0.9) * 5;
    return -18 - tight * 30 + Math.sin(hunter.runPhase * Math.PI) * (7 - tight * 3);
  }

  function drawHunterBackArm(x, top, pose, P) {
    let cfg;
    if (pose === 'jump') cfg = [5, 28, 3.5, 25.5];
    else if (pose === 'runA') cfg = [6.5, 29.5, 5.5, 33.5];
    else cfg = [8.5, 31, 8, 35.5];
    const x0 = x + 12, y0 = top + 26;
    const ex = x + cfg[0], ey = top + cfg[1];
    const hx = x + cfg[2], hy = top + cfg[3];
    fillPxLine(x0, y0, ex, ey, P.shirt, 1, 4);
    fillPxLine(x0, y0 - 1.2, ex, ey - 1.2, P.shirtHi, 1, 1.2);
    fillPx(hx - 2, hy - 2, 4, 4, P.skin);
    fillPx(hx - 2, hy - 2, 2.5, 1.5, P.skinHi);
  }

  function drawHunterNet(x, top, angleDeg, P) {
    const hx = 33, hy = 27;                 // gripping hand, relative to sprite origin
    const a = angleDeg * Math.PI / 180;
    const dx = Math.cos(a), dy = Math.sin(a);
    const R = 9, L = 25;
    const cx = x + hx + dx * (L + R), cy = top + hy + dy * (L + R);   // hoop centre
    const bx = cx - dx * 15, by = cy - dy * 5 + 10;                   // mesh bag tip
    // Soft mesh bag: tapering pixel circles from the hoop to the tip.
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const mx = cx + (bx - cx) * t, my = cy + (by - cy) * t;
      fillCirclePx(mx, my, R * (1 - t * 0.84), P.netMesh, 0.24);
    }
    // Mesh strings fan from the rim to the bag tip.
    const fan = [[-0.55, 0.85], [0, 0.95], [0.55, 0.85], [-0.25, 0.9]];
    for (let i = 0; i < fan.length; i++) {
      const sx0 = fan[i][0] * R, sy0 = fan[i][1] * R;
      const mx = cx + sx0 * 0.6 + (bx - cx) * 0.55, my = cy + sy0 * 0.9 + (by - cy) * 0.55;
      fillPxLine(cx + sx0, cy + sy0, mx, my, P.netMeshHi, 0.85, 1);
      fillPxLine(mx, my, bx + fan[i][0] * 1.5, by + fan[i][1] * 1.5, P.netMeshShade, 0.95, 1);
    }
    // Golden rim.
    const ir = R - 2.2;
    for (let yy = -R; yy <= R; yy++) {
      for (let xx = -R; xx <= R; xx++) {
        const d2 = xx * xx + yy * yy;
        if (d2 <= R * R && d2 > ir * ir) {
          fillPx(cx + xx, cy + yy, 1, 1, (xx + yy < -R * 0.5) ? P.netRimHi : P.netRim);
        }
      }
    }
    // Pole from the hand up to the hoop edge, then the gripping arm.
    const ex = cx - dx * R, ey = cy - dy * R;
    const px0 = x + hx - dx * 3, py0 = top + hy - dy * 3;
    fillPxLine(px0, py0, ex, ey, P.netPole, 1, 2.2);
    fillPxLine(px0, py0 - 0.6, ex, ey - 0.6, P.netPoleHi, 1, 0.9);
    const handX = x + hx, handY = top + hy;
    fillPxLine(x + 30, top + 25, handX - 1, handY, P.shirt, 1, 4);
    fillPxLine(x + 30, top + 24, handX - 2, handY - 1.2, P.shirtHi, 1, 1.2);
    fillPx(handX - 2.5, handY - 2.5, 5, 5, P.skin);
    fillPx(handX - 1.5, handY - 2.5, 3, 2, P.skinHi);
  }

  function drawHunterAccessory(x, top, layer, P, chaser) {
    if (!chaser || !chaser.gear || !chaser.gear.length) return;
    for (let i = 0; i < chaser.gear.length; i++) {
      const acc = HUNTER_ACCESSORIES[chaser.gear[i]];
      const cells = acc && acc[layer];
      if (!cells) continue;
      for (let j = 0; j < cells.length; j++) {
        const c = cells[j];
        fillPx(x + c[0] * CELL, top + c[1] * CELL, c[2] * CELL, c[3] * CELL, P[c[4]] || P.shirt);
      }
    }
  }

  function drawHunter(P) {
    const x = hunterDrawX();
    const pose = hunterPose();
    const top = groundY - Math.round(hunter.alt) - 46;
    const chaser = currentChaser();
    drawHunterAccessory(x, top, 'back', P, chaser);
    drawHunterBackArm(x, top, pose, P);
    drawParsed(parseSprite('hunter_' + pose, HUNTER_ROWS[pose], HUNTER_MAP), x, top, P, HUNTER_MAP);
    drawHunterAccessory(x, top, 'front', P, chaser);
    if (hunter.blinking > 0 && pose !== 'jump') fillPx(x + 20, top + 16, 4, 2, P.skin);
  }

  // The net is a separate layer drawn in front of the dino so the hoop and
  // mesh stay readable even when the ranger is tucked close on phones.
  function drawHunterNetLayer(P) {
    const pose = hunterPose();
    const top = groundY - Math.round(hunter.alt) - 46;
    drawHunterNet(hunterDrawX(), top, hunterNetAngle(pose), P);
  }

  function drawHunterShadow() {
    const alt = Math.max(0, hunter.alt);
    const shrink = clamp(1 - alt / 150, 0.32, 1);
    const w = Math.round(28 * shrink);
    const x = Math.round(hunterDrawX() + 20 - w / 2);
    ctx.fillStyle = `rgba(23,12,40,${(0.2 * shrink).toFixed(3)})`;
    ctx.fillRect(x, groundY + 3, w, 2);
    ctx.fillRect(x + 4, groundY + 5, Math.max(2, w - 8), 1);
  }

  function drawObstacle(ob, P) {
    if (ob.kind === 'bird') {
      const frame = Math.floor(animT * 9 + ob.phase) % 2;
      const rows = BIRD_FRAMES[frame];
      const map = BIRD_MAP;
      const name = frame === 0 ? 'birdA' : 'birdB';
      const bob = Math.round(Math.sin(animT * 5 + ob.phase * 2) * 1.2);
      drawParsed(parseSprite(name, rows, map), Math.round(ob.x), Math.round(groundY - ob.alt - 24 + bob), P, map);
      return;
    }
    const ox = Math.round(ob.x);
    if (ob.kind === 'small') {
      for (let i = 0; i < ob.count; i++) {
        drawCactusSprite('small', ox + i * ob.stride, groundY, Boolean(ob.flowers & (1 << i)), P);
      }
    } else {
      for (let i = 0; i < ob.count; i++) {
        drawCactusSprite('big', ox + i * ob.stride, groundY, Boolean(ob.flowers & (1 << i)), P);
      }
    }
  }

  function drawEgg(e, P) {
    const x = Math.round(e.x);
    const y = Math.round(e.y + Math.sin(animT * 4.2 + e.ph) * 1.6);
    const pulse = 0.5 + 0.5 * Math.sin(animT * 6 + e.ph);
    fillCirclePx(x, y, 10, P.egg, 0.13 + pulse * 0.07);
    fillCirclePx(x, y, 7, P.eggHi, 0.12);
    // Pixel egg rows: widths 4,6,8,10,10,10,10,10,8,6,4
    const widths = [4, 6, 8, 10, 10, 10, 10, 10, 8, 6, 4];
    for (let i = 0; i < widths.length; i++) {
      const w = widths[i];
      const rx = x - w / 2;
      const ry = y - 6 + i;
      ctx.fillStyle = i === 0 || i === 1 ? P.eggHi : (i >= 9 ? P.eggShade : P.egg);
      ctx.fillRect(rx, ry, w, 1);
      if (i >= 2 && i <= 5) {
        ctx.fillStyle = P.eggHi;
        ctx.fillRect(rx, ry, 2, 1);
      }
      if (i >= 5 && i <= 8) {
        ctx.fillStyle = P.eggShade;
        ctx.fillRect(x + w / 2 - 2, ry, 2, 1);
      }
    }
    // Sparkle
    const s = pulse > 0.55;
    ctx.fillStyle = P.eggHi;
    ctx.fillRect(x - 7, y - 6, 2, 2);
    if (s) {
      ctx.fillRect(x + 5, y - 8, 1, 3);
      ctx.fillRect(x + 4, y - 7, 3, 1);
    }
    ctx.fillRect(x - 2, y - 4, 1, 2);
  }

  function drawMenuCacti(P) {
    const bigX = Math.round(W * 0.885);
    drawCactusSprite('big', Math.min(bigX, W - 32), groundY, true, P);
    const smallX = Math.round(W * 0.655);
    drawCactusSprite('small', smallX, groundY, false, P);
    drawCactusSprite('small', smallX + 25, groundY, true, P);
  }

  /* ------------------------------------------------------------------ *
   *  Particles & floating score text
   * ------------------------------------------------------------------ */
  function addParticle(p) {
    if (particles.length > 160) particles.shift();
    particles.push(p);
  }
  function burstDust(x, y, n, opts = {}) {
    const { spread = 22, up = 26, ck = 'dust', size = 2, life = 0.45, back = 16 } = opts;
    for (let i = 0; i < n; i++) {
      addParticle({
        x: x + rand(-6, 6), y: y + rand(-2, 2),
        vx: -speed * 0.12 - rand(0, back) + rand(-spread * 0.4, spread * 0.4),
        vy: -rand(4, up), g: 55,
        life: rand(life * 0.65, life), max: life,
        size: Math.random() < 0.35 ? size + 1 : size,
        ck, shape: 'square',
      });
    }
  }
  function burstEgg(x, y, P) {
    const cols = ['egg', 'eggHi', 'shimmer', 'egg', 'scarf'];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU + rand(-0.2, 0.2);
      const sp = rand(35, 90);
      addParticle({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, g: 150,
        life: rand(0.3, 0.6), max: 0.6, size: Math.random() < 0.3 ? 3 : 2,
        ck: cols[i % cols.length], shape: 'spark',
      });
    }
  }
  function burstCrash(P) {
    const cols = ['dino', 'dinoHi', 'cactus', 'cactusHi', 'scarf', 'dust', 'dust', 'cactus'];
    const cx = runnerX + 24, cy = groundY - 26 - dino.alt;
    for (let i = 0; i < 26; i++) {
      const a = rand(-Math.PI, 0);
      const sp = rand(40, 180);
      addParticle({
        x: cx + rand(-12, 12), y: cy + rand(-14, 14),
        vx: Math.cos(a) * sp * 0.8 - speed * 0.08, vy: Math.sin(a) * sp, g: 330,
        life: rand(0.45, 0.95), max: 0.95, size: Math.random() < 0.35 ? 4 : 3,
        ck: cols[(Math.random() * cols.length) | 0], shape: 'debris',
      });
    }
    for (let i = 0; i < 8; i++) {
      addParticle({
        x: cx + rand(-14, 14), y: groundY - rand(0, 6),
        vx: rand(-80, 70), vy: -rand(10, 55), g: 90,
        life: rand(0.4, 0.8), max: 0.8, size: 3, ck: 'dust', shape: 'square',
      });
    }
  }
  function addFloater(x, y, text, ck = 'egg', life = 0.75) {
    floaters.push({ x, y, text, ck, life, max: life });
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.g * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y -= 22 * dt;
      f.life -= dt;
      if (f.life <= 0) floaters.splice(i, 1);
    }
  }

  function drawParticles(P) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const a = clamp(p.life / p.max, 0, 1);
      ctx.globalAlpha = a < 0.35 ? a / 0.35 : 1;
      ctx.fillStyle = P[p.ck] || P.dust;
      const px = Math.round(p.x), py = Math.round(p.y);
      if (p.shape === 'leaf') {
        ctx.fillRect(px, py, p.size + 1, 2);
        ctx.fillRect(px + 1, py - 1, Math.max(1, p.size - 1), 1);
        ctx.fillRect(px + (p.size > 1 ? 1 : 0), py + 2, Math.max(1, p.size - 1), 1);
      } else {
        ctx.fillRect(px, py, p.size, p.shape === 'spark' ? 1 + Math.round(p.size * 0.4) : p.size);
        if (p.shape === 'spark' && p.size > 2) {
          ctx.fillRect(px + 2, py - 2, 1, 5);
        }
      }
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < floaters.length; i++) {
      const f = floaters[i];
      const a = clamp(f.life / f.max, 0, 1);
      ctx.globalAlpha = Math.min(1, a * 2);
      ctx.font = '700 9px Silkscreen, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(24,13,46,.8)';
      ctx.fillText(f.text, Math.round(f.x) + 1, Math.round(f.y) + 1);
      ctx.fillStyle = P[f.ck] || P.egg;
      ctx.fillText(f.text, Math.round(f.x), Math.round(f.y));
    }
    ctx.globalAlpha = 1;
  }
  /* ------------------------------------------------------------------ *
   *  Physics, spawning, scoring & collisions
   * ------------------------------------------------------------------ */
  function getScore() {
    if (state === 'menu') return 0;
    return Math.floor(runDistance * SCORE_PER_PX) + bonusScore;
  }
  function difficulty() {
    return clamp((speed - SPEED_START) / (SPEED_MAX - SPEED_START), 0, 1);
  }

  function dinoBox() {
    const bottom = groundY - dino.alt;
    if (dino.grounded && dino.ducking) return { x: runnerX + 7, y: bottom - 25, w: 46, h: 24 };
    return { x: runnerX + 11, y: bottom - 43, w: 28, h: 39 };
  }

  function obstacleBoxes(ob) {
    const boxes = [];
    if (ob.kind === 'bird') {
      boxes.push({ x: ob.x + 5, y: groundY - ob.alt - 24 + 4, w: 28, h: 16 });
    } else if (ob.kind === 'small') {
      for (let i = 0; i < ob.count; i++) {
        boxes.push({ x: ob.x + i * ob.stride + 4, y: groundY - 32 + 4, w: 14, h: 28 });
      }
    } else {
      for (let i = 0; i < ob.count; i++) {
        boxes.push({ x: ob.x + i * ob.stride + 4, y: groundY - 46 + 4, w: 20, h: 42 });
      }
    }
    return boxes;
  }

  function checkObstacleHit(box) {
    for (let i = 0; i < obstacles.length; i++) {
      const ob = obstacles[i];
      if (ob.x > box.x + box.w + 4 || ob.x + ob.w < box.x - 4) continue;
      const boxes = obstacleBoxes(ob);
      for (let j = 0; j < boxes.length; j++) {
        const b = boxes[j];
        if (box.x < b.x + b.w && box.x + box.w > b.x && box.y < b.y + b.h && box.y + box.h > b.y) return true;
      }
    }
    return false;
  }

  function spawnObstacle() {
    obstacleCount++;
    const d = difficulty();
    let kind;
    if (obstacleCount === 1) {
      kind = 'small';
    } else if (obstacleCount === 2) {
      kind = 'small';
    } else {
      const birdChance = runTime > BIRD_AT ? lerp(0.16, 0.30, d) : 0;
      if (Math.random() < birdChance) kind = 'bird';
      else kind = Math.random() < lerp(0.24, 0.44, d) ? 'big' : 'small';
    }

    let ob;
    if (kind === 'bird') {
      // Low (jump), mid (duck or full jump), high (stay grounded)
      const alt = pick([4, 4, 4, 32, 32, 32, 74, 74, 32]);
      ob = { kind: 'bird', x: W + 26, w: 38, h: 24, alt, phase: Math.random() * 2 };
    } else if (kind === 'small') {
      let count = 1;
      const r = Math.random();
      if (obstacleCount > 2) {
        if (r < lerp(0.12, 0.30, d)) count = 3;
        else if (r < lerp(0.32, 0.58, d)) count = 2;
      } else if (r < 0.25) {
        count = 2;
      }
      let flowers = 0;
      for (let i = 0; i < count; i++) if (Math.random() < 0.36) flowers |= 1 << i;
      ob = { kind: 'small', x: W + 26, w: 22 + (count - 1) * 28, h: 32, count, stride: 28, flowers };
    } else {
      let count = 1;
      if (obstacleCount > 3 && Math.random() < lerp(0.10, 0.28, d)) count = 2;
      let flowers = 0;
      for (let i = 0; i < count; i++) if (Math.random() < 0.30) flowers |= 1 << i;
      ob = { kind: 'big', x: W + 26, w: 28 + (count - 1) * 36, h: 46, count, stride: 36, flowers };
    }
    obstacles.push(ob);
    lastObstacleKind = kind;

    const baseGap = lerp(1.56, 1.04, d);
    const jitter = lerp(0.64, 0.40, d);
    spawnTimer = baseGap + Math.random() * jitter;
    if (ob.kind !== 'bird' && ob.count > 1) spawnTimer += 0.10;
  }

  function trySpawnEggArc() {
    // Eggs only appear in a calm stretch: no obstacle ahead of the dino and
    // no new hazard entering from the right in the next moment.
    if (spawnTimer < 1.04) return false;
    for (let i = 0; i < obstacles.length; i++) {
      if (obstacles[i].x + obstacles[i].w > runnerX + 8) return false;
    }
    const spacing = Math.max(10, Math.round(speed * 0.13));
    const heights = [64, 96, 108, 96, 62];
    const startX = W + 24;
    for (let i = 0; i < heights.length; i++) {
      eggs.push({ x: startX + i * spacing, y: groundY - heights[i], ph: i * 0.7 });
    }
    return true;
  }

  function collectEgg(egg, index) {
    eggs.splice(index, 1);
    eggCount++;
    bonusScore += EGG_POINTS;
    burstEgg(egg.x, egg.y, null);
    addFloater(egg.x, egg.y - 10, '+' + EGG_POINTS, 'egg', 0.72);
    flash = Math.max(flash, 0.14);
    flashColor = '255,246,214';
    sfx.egg();
    bumpScoreHud();
  }

  function bumpScoreHud() {
    el.hudScore.classList.remove('is-bumped');
    void el.hudScore.offsetWidth;
    el.hudScore.classList.add('is-bumped');
  }

  function updateBlink(dt) {
    if (dino.blinking > 0) {
      dino.blinking -= dt;
    } else {
      dino.blinkT -= dt;
      if (dino.blinkT <= 0) {
        dino.blinking = 0.11;
        dino.blinkT = rand(2.2, 4.8);
      }
    }
  }

  function resetHunter() {
    hunter.alt = 0;
    hunter.vy = 0;
    hunter.grounded = true;
    hunter.runPhase = 0;
    hunter.dustT = 0.24;
    hunter.blinkT = rand(2.2, 4.4);
    hunter.blinking = 0;
  }

  function updateHunterBlink(dt) {
    if (hunter.blinking > 0) hunter.blinking -= dt;
    else {
      hunter.blinkT -= dt;
      if (hunter.blinkT <= 0) {
        hunter.blinking = 0.1;
        hunter.blinkT = rand(2.4, 5.2);
      }
    }
  }

  function moveHunter(dt) {
    if (hunter.grounded) return;
    hunter.vy -= HOP_G * dt;
    hunter.alt += hunter.vy * dt;
    if (hunter.alt <= 0 && hunter.vy < 0) {
      hunter.alt = 0;
      hunter.vy = 0;
      hunter.grounded = true;
      const hx = hunterDrawX() + 20;
      for (let i = 0; i < 4; i++) {
        addParticle({
          x: hx + rand(-9, 9), y: groundY + 1, vx: -speed * 0.16 - rand(0, 14), vy: -rand(6, 24),
          g: 30, life: rand(0.24, 0.44), max: 0.44, size: 2, ck: 'dust', shape: 'square',
        });
      }
    }
  }

  // Visual-only chaser AI: hops the same hazards the dino dodges, timed so
  // each hazard crosses the ranger near the top of his leap.
  function updateHunter(dt) {
    updateHunterBlink(dt);
    const hx = hunterDrawX();
    const center = hx + 20;

    if (hunter.grounded) {
      const reach = speed * HOP_T;
      for (let i = 0; i < obstacles.length; i++) {
        const ob = obstacles[i];
        if (ob.x + ob.w < center - 12) continue;          // already behind the ranger
        if (ob.kind === 'bird' && ob.alt >= 60) continue; // high birds pass overhead
        if (ob.x <= center + reach - ob.w / 2) {
          hunter.grounded = false;
          hunter.vy = HOP_V;
          hunter.alt = 0.01;
          burstDust(hx + 12, groundY - 1, 3, { spread: 14, up: 14, life: 0.3, back: 8 });
          break;
        }
      }
    }
    moveHunter(dt);

    hunter.runPhase += dt * (9.5 + speed * 0.03);

    // Pattering dust behind the ranger's boots while he is on the ground.
    if (hunter.grounded && state === 'playing') {
      hunter.dustT -= dt;
      if (hunter.dustT <= 0) {
        hunter.dustT = clamp(0.17 - speed * 0.00012, 0.115, 0.17);
        addParticle({
          x: hx + 10 + rand(-2, 2), y: groundY - 1, vx: -speed * 0.22 - rand(0, 10), vy: -rand(3, 13),
          g: 26, life: rand(0.2, 0.34), max: 0.34, size: 2, ck: 'dust', shape: 'square',
        });
      }
    } else {
      hunter.dustT = Math.min(hunter.dustT, 0.06);
    }
  }

  function doJump() {
    dino.grounded = false;
    dino.ducking = false;
    dino.vy = JUMP_V;
    dino.alt = 0.01;
    jumpBuffer = 0;
    sfx.jump();
    burstDust(runnerX + 20, groundY - 1, 4, { spread: 16, up: 20, life: 0.34, back: 10 });
  }

  function landDino() {
    dino.alt = 0;
    dino.vy = 0;
    dino.grounded = true;
    burstDust(runnerX + 24, groundY - 1, 6, { spread: 20, up: 18, life: 0.4, back: 6 });
    sfx.land();
    if (jumpBuffer > 0 && input.jumpHeld) doJump();
  }

  function updateDino(dt) {
    updateBlink(dt);
    const wantDuck = input.down;

    if (dino.grounded) {
      dino.alt = 0;
      dino.vy = 0;
      dino.ducking = wantDuck;
      const cadence = 8.5 + speed * 0.028;
      dino.runPhase += dt * cadence;
      if (jumpBuffer > 0 && input.jumpHeld) doJump();
      return;
    }

    dino.ducking = false;
    const fastFall = wantDuck && dino.vy <= 0;
    let g;
    if (dino.vy > 0) {
      if (wantDuck) g = GRAV_FALL;
      else g = input.jumpHeld ? GRAV_HOLD : GRAV_FALL;
    } else {
      g = fastFall ? GRAV_FAST : GRAV_FALL;
    }
    dino.vy -= g * dt;
    dino.alt += dino.vy * dt;
    if (dino.alt <= 0 && dino.vy < 0) landDino();
  }

  function updateNight() {
    const raw = runDistance / CYCLE_DIST;
    const idx = Math.floor(raw);
    const frac = raw - idx;
    if (idx === 0) { night = 0; return; }
    const target = idx % 2;          // 0 = heading to day, 1 = heading to night
    const from = target === 1 ? 0 : 1;
    const span = 0.13;               // first 13% of a cycle is the sky transition
    if (frac < span) night = lerp(from, target, smooth(frac / span));
    else night = target;
    if (night < 0.004) night = 0;
    if (night > 0.996) night = 1;
  }

  function stepPlaying(dt) {
    if (state !== 'playing') return;
    stateT += dt;
    runTime += dt;
    speed = SPEED_START + (SPEED_MAX - SPEED_START) * (1 - Math.exp(-runTime / SPEED_RAMP));
    const dx = speed * dt;
    runDistance += dx;
    sceneScroll += dx;
    updateNight();
    checkDistanceUnlocks();
    // 1,000,000,000 m: the desert gives way to the hidden jungle ending.
    if (distanceMeters() >= JUNGLE_ENDING_M) {
      triggerJungleEnding();
      return;
    }

    jumpBuffer = Math.max(0, jumpBuffer - dt);
    updateDino(dt);
    if (state !== 'playing') return;

    // Foot dust while sprinting
    if (dino.grounded && !dino.ducking) {
      dustTimer -= dt;
      if (dustTimer <= 0) {
        dustTimer = 0.115;
        addParticle({
          x: runnerX + 7 + rand(-1, 2), y: groundY - 1, vx: -speed * 0.26 - rand(0, 10), vy: -rand(4, 16),
          g: 26, life: rand(0.24, 0.42), max: 0.42, size: Math.random() < 0.3 ? 3 : 2, ck: 'dust', shape: 'square',
        });
      }
    } else {
      dustTimer = Math.min(dustTimer, 0.05);
    }

    // Spawns
    spawnTimer -= dt;
    if (spawnTimer <= 0) spawnObstacle();

    // Move obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const ob = obstacles[i];
      ob.x -= dx;
      if (ob.x + ob.w < -14) obstacles.splice(i, 1);
    }

    // The ranger chases from behind; purely visual, never collides.
    updateHunter(dt);

    // Golden egg arcs
    eggCooldown -= dt;
    if (eggCooldown <= 0) {
      if (trySpawnEggArc()) eggCooldown = rand(5.4, 8.6) - difficulty() * 1.4;
      else eggCooldown = 0.4;
    }
    for (let i = eggs.length - 1; i >= 0; i--) {
      const e = eggs[i];
      e.x -= dx;
      if (e.x < -16) eggs.splice(i, 1);
    }

    // Egg pickups
    const box = dinoBox();
    for (let i = eggs.length - 1; i >= 0; i--) {
      const e = eggs[i];
      if (e.x + 6 > box.x && e.x - 6 < box.x + box.w && e.y + 8 > box.y && e.y - 8 < box.y + box.h) {
        collectEgg(e, i);
      }
    }

    // Hazard collision
    const boxNow = dinoBox();
    if (checkObstacleHit(boxNow)) {
      triggerCrash();
      return;
    }

    // Milestone blips every 100 points
    const sc = getScore();
    const ms = Math.floor(sc / 100);
    if (ms > milestone) {
      milestone = ms;
      sfx.milestone();
      bumpScoreHud();
    }

    updateParticles(dt);
    shake = Math.max(0, shake - dt * 24);
    flash = Math.max(0, flash - dt * 2.4);
    if (unlockToastT > 0) {
      unlockToastT -= dt;
      if (unlockToastT <= 0) hideUnlockToast();
    }
  }

  function triggerCrash() {
    if (state !== 'playing') return;
    hideUnlockToast();
    flushProgress();
    const finalScore = getScore();
    newBest = finalScore > best;
    if (newBest) {
      best = finalScore;
      try { localStorage.setItem(STORE_KEY, String(best)); } catch (_) { /* ignore */ }
    }
    state = 'over';
    stateT = 0;
    overShown = false;
    stopInputs();
    dino.dead = true;
    dino.deadT = 0;
    dino.ducking = false;
    if (dino.alt <= 0.5) {
      dino.alt = 0;
      dino.vy = 0;
      dino.grounded = true;
    } else {
      dino.vy = Math.min(dino.vy, 50);
      dino.grounded = false;
    }
    shake = prefersReduced ? 0 : 5;
    flash = 0.55;
    flashColor = '255,236,205';
    burstCrash();
    burstDust(Math.max(8, hunterDrawX() + 14), groundY - 1, 5, { spread: 18, up: 16, life: 0.36, back: 10 });
    sfx.hit();
    if (newBest) sfx.newBest();
    syncHeader();
  }

  function showEndingBanner() {
    el.endingBanner.classList.remove('hidden');
    el.endingBanner.classList.remove('is-on');
    void el.endingBanner.offsetWidth;
    el.endingBanner.classList.add('is-on');
    el.endingBanner.setAttribute('aria-hidden', 'false');
  }

  function hideEndingBanner() {
    el.endingBanner.classList.remove('is-on');
    el.endingBanner.classList.add('hidden');
    el.endingBanner.setAttribute('aria-hidden', 'true');
  }

  function triggerJungleEnding() {
    if (state !== 'playing') return;
    hideUnlockToast();
    flushProgress();
    const finalScore = getScore();
    newBest = finalScore > best;
    if (newBest) {
      best = finalScore;
      try { localStorage.setItem(STORE_KEY, String(best)); } catch (_) { /* ignore */ }
    }
    if (!jungleFound) {
      jungleFound = true;
      persistJungle();
    }
    state = 'ending';
    stateT = 0;
    endingShown = false;
    endingScroll = 0;
    endingSpeed = 170;
    endingDustT = 0.08;
    endingHunterDustT = 0.1;
    endingLeafT = 0;
    endingBurstDone = false;
    stopInputs();
    blurActive();
    dino.alt = 0; dino.vy = 0; dino.grounded = true; dino.ducking = false;
    dino.dead = false; dino.deadT = 0;
    obstacles = [];
    eggs = [];
    floaters = [];
    particles = [];
    shake = 0;
    flash = prefersReduced ? 0.55 : 0.95;
    flashColor = '232,255,180';
    el.hud.classList.remove('is-visible');
    el.hud.setAttribute('aria-hidden', 'true');
    el.pauseScreen.classList.add('hidden');
    el.pauseScreen.setAttribute('aria-hidden', 'true');
    el.overScreen.classList.add('hidden');
    el.overScreen.setAttribute('aria-hidden', 'true');
    el.endingScreen.classList.add('hidden');
    el.endingScreen.setAttribute('aria-hidden', 'true');
    el.startScreen.classList.add('is-leaving');
    el.startScreen.setAttribute('aria-hidden', 'true');
    el.best.textContent = pad5(best);
    setBestChip(best);
    // A few celebratory leaves ride the opening flash.
    if (!prefersReduced) {
      for (let i = 0; i < 18; i++) {
        addParticle({
          x: rand(0, W), y: rand(-10, groundY * 0.4), vx: rand(-40, 10), vy: rand(10, 40), g: 12,
          life: rand(1.2, 2.6), max: 2.6, size: Math.random() < 0.4 ? 3 : 2,
          ck: pick(['leaf', 'leafHi', 'leafShade', 'canopyHi']), shape: 'leaf',
        });
      }
    }
    showEndingBanner();
    updateStartMeta();
    syncHeader();
    sfx.discover();
    lastTime = performance.now();
  }

  function updateOver(dt) {
    stateT += dt;
    dino.deadT += dt;
    updateHunterBlink(dt);
    moveHunter(dt);
    hunter.runPhase += dt * (9.5 + speed * 0.03);
    if (dino.alt > 0) {
      dino.vy -= 1900 * dt;
      dino.alt += dino.vy * dt;
      if (dino.alt <= 0) {
        dino.alt = 0;
        dino.vy = 0;
        dino.grounded = true;
        burstDust(runnerX + 24, groundY - 1, 8, { spread: 20, up: 22, life: 0.48, back: 4 });
      }
    }
    updateParticles(dt);
    shake = Math.max(0, shake - dt * 26);
    flash = Math.max(0, flash - dt * 2.4);
    if (!overShown && stateT >= 0.52) showOverCard();
  }

  function updateMenu(dt) {
    stateT += dt;
    updateBlink(dt);
    sceneScroll += dt * 14;
    speed = SPEED_START;
    dino.alt = 0;
    dino.vy = 0;
    dino.grounded = true;
    dino.ducking = false;
    dino.dead = false;
    hunter.alt = 0;
    hunter.vy = 0;
    hunter.grounded = true;
    updateHunterBlink(dt);
    shake = 0;
    flash = 0;
    if (night > 0) night = Math.max(0, night - dt * 4);
    updateParticles(dt);
  }

  /* ------------------------------------------------------------------ *
   *  Special ending: 1,000,000,000 m — the dino runs into a jungle
   * ------------------------------------------------------------------ */
  function endingCardTime() {
    return prefersReduced ? 1.7 : 3.6;
  }

  function endingPortal(t) {
    const T = endingCardTime();
    const grow = smooth(clamp(t / (T * 0.17), 0, 1));
    const gateX = Math.round(clamp(W * 0.68, 60, W - 58));
    const halfW = Math.round(clamp(W * 0.085, 24, 44) * (0.6 + 0.4 * grow));
    const height = Math.round(clamp(H * 0.44, 100, 172) * (0.45 + 0.55 * grow));
    return { gateX, halfW, height, grow };
  }

  function updateEnding(dt) {
    stateT += dt;
    const T = endingCardTime();
    const enterStart = T * 0.14;
    const enterEnd = T * 0.79;
    const targetSpeed = stateT < enterEnd + T * 0.03
      ? lerp(175, 330, smooth(clamp(stateT / enterEnd, 0, 1)))
      : 30;
    endingSpeed += (targetSpeed - endingSpeed) * Math.min(1, dt * 4.5);
    endingScroll += endingSpeed * dt;

    const gate = endingPortal(stateT);
    const u = clamp((stateT - enterStart) / Math.max(0.001, enterEnd - enterStart), 0, 1);
    const dinoX = lerp(runnerX, gate.gateX - 24, smooth(u));

    // Leafy dust at the dino's heels while it sprints for the jungle gate.
    if (u > 0 && u < 0.97) {
      endingDustT -= dt;
      if (endingDustT <= 0) {
        endingDustT = 0.065;
        const ck = Math.random() < 0.35 ? 'leafHi' : (Math.random() < 0.5 ? 'leaf' : 'dust');
        addParticle({
          x: dinoX + 8 + rand(-3, 3), y: groundY - 2 + rand(-2, 2),
          vx: -endingSpeed * 0.22 - rand(0, 22), vy: -rand(6, 30), g: 46,
          life: rand(0.32, 0.62), max: 0.62, size: Math.random() < 0.3 ? 3 : 2,
          ck, shape: Math.random() < 0.55 ? 'leaf' : 'square',
        });
      }
    }

    // The ranger's boots kick up a little dust before he gives up the chase.
    if (stateT < enterStart + (enterEnd - enterStart) * 0.5) {
      endingHunterDustT -= dt;
      if (endingHunterDustT <= 0) {
        endingHunterDustT = 0.1;
        const hx = Math.max(2, runnerX - HUNTER_GAP);
        addParticle({
          x: hx + 12 + rand(-2, 2), y: groundY - 1, vx: -endingSpeed * 0.12 - rand(0, 10),
          vy: -rand(4, 18), g: 40, life: rand(0.25, 0.45), max: 0.45, size: 2, ck: 'dust', shape: 'square',
        });
      }
    }

    // Ambient jungle leaves drifting across the scene.
    endingLeafT -= dt;
    if (endingLeafT <= 0 && !prefersReduced) {
      endingLeafT = rand(0.07, 0.18);
      addParticle({
        x: rand(-10, W + 10), y: rand(-16, groundY * 0.45),
        vx: -endingSpeed * rand(0.08, 0.24) - rand(4, 18), vy: rand(8, 30), g: 10,
        life: rand(1.6, 3.0), max: 3.0, size: Math.random() < 0.35 ? 3 : 2,
        ck: pick(['leaf', 'leafHi', 'leafShade', 'canopyHi']), shape: 'leaf',
      });
    }

    // A burst of leaves and light as the dino disappears through the arch.
    if (!endingBurstDone && stateT >= enterEnd - 0.03) {
      endingBurstDone = true;
      burstEndingLeaves(gate.gateX, groundY - gate.height * 0.45);
      flash = Math.max(flash, prefersReduced ? 0.35 : 0.6);
      flashColor = '224,255,170';
    }

    updateParticles(dt);
    flash = Math.max(0, flash - dt * (prefersReduced ? 3 : 2.2));
    if (!endingShown && stateT >= T) showEndingCard();
  }

  /* ------------------------------------------------------------------ *
   *  UI state, overlays & HUD
   * ------------------------------------------------------------------ */
  let lastTime = 0;
  let overShown = false;
  let shownScore = -1, shownBest = -1, shownMode = '';

  function blurActive() {
    const a = document.activeElement;
    if (a && a !== document.body && typeof a.blur === 'function') a.blur();
  }

  function stopInputs() {
    input.keyDown = false;
    input.touchDown = false;
    input.pointerDown = false;
    input.jumpHeld = false;
    input.duckKey = false;
    input.duckTouch = false;
    input.duckPointer = false;
    input.down = false;
    jumpBuffer = 0;
    activePointer = null;
    swipeDucked = false;
    el.jumpBtn.classList.remove('is-pressed');
    el.duckBtn.classList.remove('is-pressed');
  }

  function updateHud(force = false) {
    if (state === 'menu' || state === 'ending') return;
    const sc = getScore();
    if (force || sc !== shownScore) {
      el.score.textContent = pad5(sc);
      shownScore = sc;
    }
    const hi = Math.max(best, sc);
    if (force || hi !== shownBest) {
      el.best.textContent = pad5(hi);
      setBestChip(hi);
      shownBest = hi;
    }
    const raw = runDistance / CYCLE_DIST;
    const idx = Math.floor(raw);
    const isNight = night >= 0.5;
    const label = isNight
      ? 'Night ' + String(Math.max(1, Math.ceil(idx / 2))).padStart(2, '0')
      : 'Day ' + String(Math.floor(idx / 2) + 1).padStart(2, '0');
    const key = label + (isNight ? 'n' : 'd');
    if (force || key !== shownMode) {
      el.mode.textContent = label;
      el.hudMode.classList.toggle('is-night', isNight);
      shownMode = key;
    }
  }

  function syncHeader() {
    const canPause = (state === 'playing' || state === 'paused') && !denOpen;
    const paused = state === 'paused';
    el.pauseBtn.disabled = !canPause;
    el.pauseBtn.querySelector('.ico-pause').classList.toggle('is-on', !paused);
    el.pauseBtn.querySelector('.ico-play').classList.toggle('is-on', paused);
    el.pauseBtn.setAttribute('aria-label', paused ? 'Resume game' : 'Pause game');
    el.pauseBtn.title = paused ? 'Resume (P)' : 'Pause (P)';

    el.app.dataset.state = state;
    const dockOn = (state === 'menu' || state === 'playing') && !denOpen;
    el.jumpBtn.disabled = !dockOn;
    el.duckBtn.disabled = !dockOn;
    if (!dockOn) {
      el.jumpBtn.classList.remove('is-pressed');
      el.duckBtn.classList.remove('is-pressed');
    }
  }

  function syncSoundUI() {
    el.soundBtn.querySelector('.ico-sound-on').classList.toggle('is-on', soundOn);
    el.soundBtn.querySelector('.ico-sound-off').classList.toggle('is-on', !soundOn);
    el.soundBtn.setAttribute('aria-pressed', String(!soundOn));
    el.soundBtn.setAttribute('aria-label', soundOn ? 'Mute sound' : 'Unmute sound');
    el.soundBtn.title = soundOn ? 'Mute (M)' : 'Unmute (M)';
  }

  function toggleSound() {
    soundOn = !soundOn;
    try { localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off'); } catch (_) { /* ignore */ }
    syncSoundUI();
    if (soundOn) {
      sfx.resume();
      tone(523.3, 0.08, { type: 'square', gain: 0.035, delay: 0.07 });
    }
  }

  /* ---- Dino den, unlocks & persistence of the chosen runner ---- */
  function fmtMeters(m) {
    return Math.floor(m).toLocaleString('en-US');
  }

  function updateStartMeta() {
    const skin = currentSkin();
    const swatch = dayPaletteFor(skin, currentDye());
    el.customizeSwatch.style.background = swatch.dino;
    el.customizeSwatch.style.boxShadow = 'inset 0 5px 0 ' + swatch.dinoHi + ', inset 0 -5px 0 ' + swatch.scarf;
    el.customizeCount.textContent = unlockedCount() + '/' + SKINS.length;
    el.customizeBtn.title = 'Dino den — ' + skin.name + ', ' + currentDye().name + ' color, ' + currentChaser().name + ' chaser equipped. New unlocks every 10,000 m.';
    const next = nextSkinUnlock();
    el.startMeta.textContent = next
      ? 'Next: ' + next.name + ' at ' + fmtMeters(next.unlock) + ' m'
      : jungleFound
        ? 'Jungle ending found! 1,000,000,000 m'
        : 'Next: Jungle ending at 1,000,000,000 m';
    el.startMeta.classList.toggle('is-jungle', !next && jungleFound);
  }

  const LOCK_SVG = '<svg viewBox="0 0 14 16" width="18" height="20" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M4 7V4h1V2h4v2h1v3h2v7H2V7zm2 0h2V4H6z"/></svg>';

  function denSwatches(kind, item) {
    if (kind === 'dinos') return [item.day.dino, item.day.scarf, item.day.gear];
    if (kind === 'colors') {
      const p = item.day || currentSkin().day;
      return [p.dino, p.scarf, p.gear];
    }
    const p = chaserDayPalette(item);
    return [p.hat, p.shirt, p.netRim];
  }

  function buildDenTab(tab) {
    el.denGrid.innerHTML = '';
    el.denGrid.className = 'den-grid den-grid--' + tab;
    el.denGrid.setAttribute('aria-labelledby', tab === 'dinos' ? 'denTabDinos' : tab === 'colors' ? 'denTabColors' : 'denTabChasers');
    denItems.clear();
    const list = tab === 'dinos' ? SKINS : tab === 'colors' ? DYES : CHASERS;
    const canvasW = tab === 'chasers' ? CHASER_PREVIEW_W : PREVIEW_W;
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const sw = denSwatches(tab, item);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'den-item';
      btn.dataset.kind = tab;
      btn.dataset.id = item.id;
      if (tab === 'dinos') btn.dataset.skin = item.id;
      btn.innerHTML =
        '<span class="den-preview">' +
          '<canvas class="den-canvas" width="' + canvasW + '" height="' + PREVIEW_H + '" aria-hidden="true"></canvas>' +
          '<span class="den-lock">' + LOCK_SVG + '</span>' +
          '<span class="den-new" aria-hidden="true">New</span>' +
        '</span>' +
        '<span class="den-meta">' +
          '<span class="den-name-row">' +
            '<strong class="den-name">' + item.name + '</strong>' +
            '<span class="den-swatches" aria-hidden="true">' +
              '<i style="background:' + sw[0] + '"></i>' +
              '<i style="background:' + sw[1] + '"></i>' +
              '<i style="background:' + sw[2] + '"></i>' +
            '</span>' +
          '</span>' +
          '<span class="den-status"></span>' +
        '</span>' +
        '<span class="den-check" aria-hidden="true">✓</span>';
      btn.addEventListener('click', () => onDenPick(tab, item.id));
      el.denGrid.appendChild(btn);
      denItems.set(tab + ':' + item.id, {
        kind: tab,
        item,
        btn,
        canvas: btn.querySelector('.den-canvas'),
        status: btn.querySelector('.den-status'),
        previewKey: '',
      });
    }
  }

  function buildDen() {
    buildDenTab(denTab);
    syncDen();
  }

  function setDenTab(tab) {
    if (tab !== 'dinos' && tab !== 'colors' && tab !== 'chasers') return;
    denTab = tab;
    for (let i = 0; i < el.denTabs.length; i++) {
      const t = el.denTabs[i];
      const active = t.dataset.denTab === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    }
    buildDenTab(tab);
    syncDen();
  }

  function syncDen() {
    el.denTabDinoCount.textContent = unlockedCount() + '/' + SKINS.length;
    el.denTabColorCount.textContent = unlockedDyeCount() + '/' + DYES.length;
    el.denTabChaserCount.textContent = unlockedChaserCount() + '/' + CHASERS.length;
    for (let i = 0; i < el.denTabs.length; i++) {
      const t = el.denTabs[i];
      const active = t.dataset.denTab === denTab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    }

    const next = nextSkinUnlock();
    el.denBest.textContent = fmtMeters(bestDistance) + ' m';
    let pct = 1;
    if (next) {
      let prev = 0;
      for (let i = 0; i < SKINS.length; i++) if (SKINS[i].unlock < next.unlock) prev = SKINS[i].unlock;
      pct = clamp((bestDistance - prev) / Math.max(1, next.unlock - prev), 0, 1);
      el.denNext.textContent = 'Next: ' + next.name + ' at ' + fmtMeters(next.unlock) + ' m';
    } else {
      el.denNext.textContent = 'All ' + SKINS.length + ' dinos unlocked!';
    }
    el.denBarFill.style.width = (pct * 100).toFixed(1) + '%';
    el.denBar.setAttribute('aria-valuenow', String(Math.round(pct * 100)));
    el.denBar.setAttribute('aria-valuetext', next
      ? fmtMeters(bestDistance) + ' of ' + fmtMeters(next.unlock) + ' m to ' + next.name
      : 'All dinos unlocked');

    const activeDye = currentDye();
    denItems.forEach((entry) => {
      const { kind, item } = entry;
      const unlocked = kind === 'dinos' ? isSkinUnlocked(item.id)
        : kind === 'colors' ? isDyeUnlocked(item.id)
        : isChaserUnlocked(item.id);
      const currentId = kind === 'dinos' ? currentSkinId : kind === 'colors' ? currentDyeId : currentChaserId;
      const selected = unlocked && item.id === currentId;
      const newList = kind === 'dinos' ? newUnlocksThisRun : kind === 'colors' ? newDyesThisRun : newChasersThisRun;
      const isNew = unlocked && newList.indexOf(item) !== -1;
      const noun = kind === 'dinos' ? 'dino' : kind === 'colors' ? 'color' : 'chaser';
      entry.btn.classList.toggle('is-selected', selected);
      entry.btn.classList.toggle('is-locked', !unlocked);
      entry.btn.classList.toggle('is-new', isNew);
      entry.btn.classList.remove('is-denied');
      entry.btn.setAttribute('aria-pressed', String(selected));
      entry.btn.setAttribute('aria-disabled', String(!unlocked));
      entry.btn.setAttribute('aria-label', unlocked
        ? item.name + (selected ? ', equipped' : ', equip')
        : item.name + ', ' + noun + ' locked until ' + fmtMeters(item.unlock) + ' m');
      entry.btn.title = unlocked
        ? (selected ? item.name + ' is equipped' : 'Equip ' + item.name)
        : 'Reach ' + fmtMeters(item.unlock) + ' m in a run to unlock ' + item.name;
      entry.status.textContent = selected ? 'Equipped' : unlocked ? 'Equip' : fmtMeters(item.unlock) + ' m';

      let previewKey;
      if (kind === 'dinos') previewKey = (unlocked ? 'u' : 'l') + ':' + activeDye.id;
      else if (kind === 'colors') previewKey = (unlocked ? 'u' : 'l') + ':' + currentSkinId + ':' + (item.day ? item.id : 'orig');
      else previewKey = unlocked ? 'u' : 'l';
      if (entry.previewKey !== previewKey) {
        if (kind === 'dinos') drawDenPreview(item, entry.canvas, unlocked, activeDye);
        else if (kind === 'colors') drawDenPreview(currentSkin(), entry.canvas, unlocked, item);
        else drawChaserPreview(item, entry.canvas, unlocked);
        entry.previewKey = previewKey;
      }
    });
    updateStartMeta();
  }

  function onDenPick(kind, id) {
    const item = kind === 'dinos' ? getSkin(id) : kind === 'colors' ? getDye(id) : getChaser(id);
    if (!item || item.id !== id) return;
    const unlocked = kind === 'dinos' ? isSkinUnlocked(id)
      : kind === 'colors' ? isDyeUnlocked(id)
      : isChaserUnlocked(id);
    const entry = denItems.get(kind + ':' + id);
    const label = kind === 'dinos' ? item.name : item.name + ' ' + (kind === 'colors' ? 'color' : 'chaser');
    if (!unlocked) {
      if (entry) {
        entry.btn.classList.remove('is-denied');
        void entry.btn.offsetWidth;
        entry.btn.classList.add('is-denied');
      }
      el.denNext.textContent = label + ' unlocks at ' + fmtMeters(item.unlock) + ' m';
      sfx.deny();
      return;
    }
    let changed = false;
    if (kind === 'dinos' && currentSkinId !== id) { currentSkinId = id; persistSkin(); changed = true; }
    else if (kind === 'colors' && currentDyeId !== id) { currentDyeId = id; persistDye(); changed = true; }
    else if (kind === 'chasers' && currentChaserId !== id) { currentChaserId = id; persistChaser(); changed = true; }
    if (!changed) return;
    sfx.select();
    syncDen();
  }

  function trapDenFocus(e) {
    const nodes = Array.from(el.denScreen.querySelectorAll('button:not([disabled])')).filter((n) => n.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !el.denScreen.contains(active))) {
      e.preventDefault();
      try { last.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
    } else if (!e.shiftKey && (active === last || !el.denScreen.contains(active))) {
      e.preventDefault();
      try { first.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
    }
  }

  function showDen(trigger, tab) {
    if (state === 'playing' || state === 'paused') return;
    denReturnFocus = trigger || document.activeElement;
    denOpen = true;
    el.app.dataset.den = '1';
    el.denScreen.classList.remove('hidden');
    el.denScreen.setAttribute('aria-hidden', 'false');
    if (tab && tab !== denTab) setDenTab(tab);
    else {
      buildDenTab(denTab);
      syncDen();
    }
    syncHeader();
    const currentId = denTab === 'dinos' ? currentSkinId : denTab === 'colors' ? currentDyeId : currentChaserId;
    const entry = denItems.get(denTab + ':' + currentId);
    const target = (entry && entry.btn) || el.denCloseBtn;
    try { target.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
  }

  function hideDen(restoreFocus = true) {
    if (!denOpen) return;
    denOpen = false;
    el.denScreen.classList.add('hidden');
    el.denScreen.setAttribute('aria-hidden', 'true');
    delete el.app.dataset.den;
    syncHeader();
    const target = denReturnFocus;
    denReturnFocus = null;
    if (restoreFocus && target && document.contains(target)) {
      try { target.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
    }
  }

  function unlockNames() {
    const names = [];
    for (let i = 0; i < newUnlocksThisRun.length; i++) names.push(newUnlocksThisRun[i].name);
    for (let i = 0; i < newDyesThisRun.length; i++) names.push(newDyesThisRun[i].name + ' color');
    for (let i = 0; i < newChasersThisRun.length; i++) names.push(newChasersThisRun[i].name + ' chaser');
    return names;
  }

  function unlockKicker() {
    const kinds = (newUnlocksThisRun.length ? 1 : 0) + (newDyesThisRun.length ? 1 : 0) + (newChasersThisRun.length ? 1 : 0);
    if (kinds > 1) return 'New unlocks';
    if (newUnlocksThisRun.length) return 'New dino unlocked';
    if (newDyesThisRun.length) return 'New color unlocked';
    return 'New chaser unlocked';
  }

  function showUnlockToast() {
    const names = unlockNames();
    el.unlockToastKicker.textContent = unlockKicker();
    el.unlockToastName.textContent = names.length > 2
      ? names[0] + ' + ' + (names.length - 1) + ' more'
      : names.join(' + ');
    el.unlockToast.classList.remove('is-on');
    void el.unlockToast.offsetWidth;
    el.unlockToast.classList.add('is-on');
    el.unlockToast.setAttribute('aria-hidden', 'false');
    unlockToastT = 3.6;
    sfx.unlock();
  }

  function hideUnlockToast() {
    unlockToastT = 0;
    el.unlockToast.classList.remove('is-on');
    el.unlockToast.setAttribute('aria-hidden', 'true');
  }

  // Called every simulation step: a new best distance may cross a 10,000 m tier.
  function checkDistanceUnlocks() {
    const dist = distanceMeters();
    if (dist <= bestDistance) return;
    const oldBest = bestDistance;
    bestDistance = dist;
    const newly = [];
    const newDyes = [];
    const newChasers = [];
    for (let i = 0; i < SKINS.length; i++) {
      if (SKINS[i].unlock > oldBest && SKINS[i].unlock <= dist) {
        newly.push(SKINS[i]);
        newUnlocksThisRun.push(SKINS[i]);
      }
    }
    for (let i = 0; i < DYES.length; i++) {
      if (DYES[i].unlock > oldBest && DYES[i].unlock <= dist) {
        newDyes.push(DYES[i]);
        newDyesThisRun.push(DYES[i]);
      }
    }
    for (let i = 0; i < CHASERS.length; i++) {
      if (CHASERS[i].unlock > oldBest && CHASERS[i].unlock <= dist) {
        newChasers.push(CHASERS[i]);
        newChasersThisRun.push(CHASERS[i]);
      }
    }
    if (newly.length || newDyes.length || newChasers.length) {
      showUnlockToast();
      updateStartMeta();
    }
    // Tiers persist immediately; ordinary best-distance progress is saved in
    // coarse steps, on crash / menu, and whenever the page is hidden.
    if (newly.length || newDyes.length || newChasers.length || dist - lastPersistedDistance >= 100) {
      lastPersistedDistance = dist;
      persistProgress();
    }
  }

  function flushProgress() {
    if (bestDistance > lastPersistedDistance) {
      lastPersistedDistance = bestDistance;
      persistProgress();
    }
  }

  function startGame() {
    // Reset run
    hideDen(false);
    hideUnlockToast();
    newUnlocksThisRun = [];
    newDyesThisRun = [];
    newChasersThisRun = [];
    state = 'playing';
    stateT = 0;
    runTime = 0;
    runDistance = 0;
    sceneScroll = 0;
    speed = SPEED_START;
    bonusScore = 0;
    eggCount = 0;
    milestone = 0;
    newBest = false;
    overShown = false;
    endingShown = false;
    endingBurstDone = false;
    endingScroll = 0;
    endingSpeed = 170;
    night = 0;
    shake = 0;
    flash = 0;
    obstacles = [];
    eggs = [];
    particles = [];
    floaters = [];
    spawnTimer = 1.25;
    eggCooldown = 3.8;
    obstacleCount = 0;
    lastObstacleKind = '';
    dustTimer = 0;
    runnerX = baseRunnerX;
    dino.alt = 0; dino.vy = 0; dino.grounded = true; dino.ducking = false;
    dino.runPhase = 0; dino.blinkT = 1.8; dino.blinking = 0; dino.dead = false; dino.deadT = 0;
    resetHunter();
    stopInputs();
    blurActive();

    el.startScreen.classList.add('is-leaving');
    el.startScreen.setAttribute('aria-hidden', 'true');
    el.pauseScreen.classList.add('hidden');
    el.pauseScreen.setAttribute('aria-hidden', 'true');
    el.overScreen.classList.add('hidden');
    el.newBestFlag.classList.add('hidden');
    el.overScreen.setAttribute('aria-hidden', 'true');
    el.endingScreen.classList.add('hidden');
    el.endingScreen.setAttribute('aria-hidden', 'true');
    hideEndingBanner();
    el.hud.classList.add('is-visible');
    el.hud.setAttribute('aria-hidden', 'false');

    shownScore = -1; shownBest = -1; shownMode = '';
    syncHeader();
    updateHud(true);
    ensureAudio();
    sfx.start();
    lastTime = performance.now();
  }

  function showOverCard() {
    overShown = true;
    const sc = getScore();
    el.finalScore.textContent = pad5(sc);
    el.finalBest.textContent = pad5(best);
    el.finalEggs.textContent = String(eggCount);
    el.finalDistance.textContent = Math.floor(runDistance * 0.5).toLocaleString('en-US') + ' m';
    el.newBestFlag.classList.toggle('hidden', !newBest);
    const names = unlockNames();
    if (names.length) {
      el.overUnlockKicker.textContent = unlockKicker();
      el.overUnlockName.textContent = names.length > 2
        ? names[0] + ' + ' + (names.length - 1) + ' more'
        : names.join(' + ');
      el.overUnlockBtn.classList.remove('hidden');
    } else {
      el.overUnlockBtn.classList.add('hidden');
    }
    el.overScreen.classList.remove('hidden');
    el.overScreen.setAttribute('aria-hidden', 'false');
    syncHeader();
    try { el.againBtn.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
  }

  function showEndingCard() {
    if (endingShown) return;
    endingShown = true;
    hideEndingBanner();
    const sc = getScore();
    el.endingScore.textContent = pad5(sc);
    el.endingBest.textContent = pad5(best);
    el.endingEggs.textContent = String(eggCount);
    el.endingDistance.textContent = fmtMeters(Math.max(JUNGLE_ENDING_M, distanceMeters())) + ' m';
    el.endingScreen.classList.remove('hidden');
    el.endingScreen.setAttribute('aria-hidden', 'false');
    syncHeader();
    try { el.endingAgainBtn.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
    sfx.jungle();
  }

  function advanceEnding() {
    if (state !== 'ending' || endingShown) return;
    stateT = Math.max(stateT, endingCardTime());
    showEndingCard();
  }

  function handleEndingAction() {
    if (state !== 'ending') return;
    if (!endingShown) { advanceEnding(); return; }
    if (stateT > endingCardTime() + 0.35) startGame();
  }

  function goMenu() {
    hideDen(false);
    hideUnlockToast();
    flushProgress();
    newUnlocksThisRun = [];
    newDyesThisRun = [];
    newChasersThisRun = [];
    updateStartMeta();
    state = 'menu';
    stateT = 0;
    overShown = false;
    endingShown = false;
    endingBurstDone = false;
    stopInputs();
    blurActive();
    obstacles = [];
    eggs = [];
    particles = [];
    floaters = [];
    runDistance = 0;
    runTime = 0;
    bonusScore = 0;
    eggCount = 0;
    milestone = 0;
    newBest = false;
    speed = SPEED_START;
    night = 0;
    shake = 0;
    flash = 0;
    sceneScroll = 0;
    runnerX = baseRunnerX;
    dino.alt = 0; dino.vy = 0; dino.grounded = true; dino.ducking = false; dino.dead = false;
    resetHunter();
    shownScore = -1; shownBest = -1; shownMode = '';
    el.pauseScreen.classList.add('hidden');
    el.overScreen.classList.add('hidden');
    el.overScreen.setAttribute('aria-hidden', 'true');
    el.endingScreen.classList.add('hidden');
    el.endingScreen.setAttribute('aria-hidden', 'true');
    hideEndingBanner();
    el.startScreen.classList.remove('is-leaving');
    el.startScreen.removeAttribute('aria-hidden');
    el.hud.classList.remove('is-visible');
    el.hud.setAttribute('aria-hidden', 'true');
    syncHeader();
    updateHud(true);
    lastTime = performance.now();
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    stateT = 0;
    stopInputs();
    jumpBuffer = 0;
    el.pauseScreen.classList.remove('hidden');
    el.pauseScreen.setAttribute('aria-hidden', 'false');
    syncHeader();
    sfx.pause();
    try { el.resumeBtn.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
  }

  function resumeGame() {
    if (state !== 'paused') return;
    state = 'playing';
    stateT = 0;
    blurActive();
    el.pauseScreen.classList.add('hidden');
    el.pauseScreen.setAttribute('aria-hidden', 'true');
    syncHeader();
    sfx.resume();
    lastTime = performance.now();
  }

  /* ------------------------------------------------------------------ *
   *  Input helpers
   * ------------------------------------------------------------------ */
  function syncJumpHold(press) {
    const held = input.keyDown || input.touchDown || input.pointerDown;
    if (held && !input.jumpHeld) {
      input.jumpHeld = true;
      if (press) pressJump();
    } else if (!held && input.jumpHeld) {
      input.jumpHeld = false;
    }
  }

  function syncDuck(pressed) {
    const was = input.down;
    input.down = input.duckKey || input.duckTouch || input.duckPointer;
    if (state === 'playing' && input.down && !was) {
      if (pressed !== false && dino.grounded) {
        sfx.duck();
        burstDust(runnerX + 20, groundY - 1, 3, { spread: 12, up: 12, life: 0.28, back: 8 });
      }
    }
  }

  function pressJump() {
    if (denOpen) return;
    if (state === 'menu') { startGame(); return; }
    if (state === 'ending') { handleEndingAction(); return; }
    if (state === 'over') { if (stateT > 0.55) startGame(); return; }
    if (state !== 'playing') return;
    if (dino.grounded) {
      doJump();
    } else {
      jumpBuffer = 0.14;
    }
  }

  function trialRestart() {
    if (state === 'playing' || state === 'paused' || state === 'ending' || (state === 'over' && stateT > 0.25)) {
      startGame();
    }
  }

  /* ------------------------------------------------------------------ *
   *  Rendering
   * ------------------------------------------------------------------ */
  let skyLayer = null, skyCtx = null, skyKey = '';

  function buildSkyLayer(P, qNight) {
    const key = W + 'x' + H + ':' + qNight;
    if (skyLayer && skyKey === key) return skyLayer;
    if (!skyLayer) {
      skyLayer = document.createElement('canvas');
      skyCtx = skyLayer.getContext('2d', { alpha: false });
    }
    if (skyLayer.width !== W || skyLayer.height !== H) { skyLayer.width = W; skyLayer.height = H; }
    const mainCtx = ctx;
    ctx = skyCtx;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;
    drawSky(P);
    drawOrb(P);
    ctx = mainCtx;
    skyKey = key;
    return skyLayer;
  }

  function render() {
    if (state === 'ending') {
      renderEnding();
      return;
    }
    const qNight = Math.round(night * 40) / 40;
    const P = skinPalette(mixPalette(qNight), qNight);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = false;

    let sx = 0, sy = 0;
    if (shake > 0.15 && !prefersReduced) {
      sx = Math.round((Math.random() * 2 - 1) * shake);
      sy = Math.round((Math.random() * 2 - 1) * shake);
    }
    ctx.save();
    if (sx || sy) ctx.translate(sx, sy);

    // Sky + sun/moon are cached to an offscreen layer; it only re-renders when
    // the lighting steps (40 steps across a day/night transition).
    ctx.drawImage(buildSkyLayer(P, qNight), 0, 0);
    drawStars(P);
    drawClouds(P);
    drawMesas(P, qNight);
    drawGround(P, qNight);

    if (state === 'menu') drawMenuCacti(P);

    // The ranger sits in a midground layer behind eggs, hazards and the dino
    // so gameplay pickups and obstacles always stay readable. His net is
    // added after the dino (see drawHunterNetLayer) to keep the hoop visible.
    drawHunterShadow();
    drawHunter(P);

    for (let i = 0; i < eggs.length; i++) drawEgg(eggs[i], P);
    for (let i = 0; i < obstacles.length; i++) drawObstacle(obstacles[i], P);

    drawShadow();
    drawDino(P);
    drawHunterNetLayer(P);
    drawParticles(P);
    ctx.restore();

    if (flash > 0.005) {
      ctx.fillStyle = `rgba(${flashColor},${Math.min(0.34, flash * 0.55).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ------------------------------------------------------------------ *
   *  1,000,000,000 m jungle ending — canvas scene
   * ------------------------------------------------------------------ */
  function junglePalette() {
    return skinPalette(Object.assign({}, DAY, JUNGLE_LOOK), 0);
  }

  function archHalfAt(dy, halfW, height) {
    const archH = Math.min(height, halfW);
    if (archH <= 0) return 0;
    if (dy > height - archH) {
      const tt = clamp((dy - (height - archH) + 0.5) / archH, 0, 1);
      return halfW * Math.sqrt(Math.max(0, 1 - tt * tt));
    }
    return halfW;
  }

  function fillArchPx(cx, baseY, halfW, height, color) {
    if (halfW < 1 || height < 1) return;
    ctx.fillStyle = color;
    const rows = Math.ceil(height);
    for (let dy = 0; dy < rows; dy++) {
      const half = archHalfAt(Math.min(dy + 0.5, height - 0.01), halfW, height);
      if (half < 0.5) continue;
      const w = Math.max(1, Math.round(half * 2));
      ctx.fillRect(Math.round(cx - half), Math.round(baseY - dy - 1), w, 1);
    }
  }

  function drawVine(x, y0, len, cols, seed, t, sway) {
    for (let i = 0; i < len; i += 3) {
      const wave = Math.sin(t * 1.5 + seed + i * 0.13) * (sway ? 3.5 : 2) * (i / Math.max(1, len));
      const px = Math.round(x + wave);
      const py = Math.round(y0 + i);
      ctx.fillStyle = cols.vineShade;
      ctx.fillRect(px, py, 2, 3);
      ctx.fillStyle = cols.vine;
      ctx.fillRect(px, py, 1, 3);
      if (i % 12 === 6) {
        const side = (i % 24 === 6) ? 1 : -1;
        ctx.fillStyle = cols.vineHi;
        ctx.fillRect(px + (side > 0 ? 2 : -4), py + 1, 4, 2);
        ctx.fillStyle = cols.vine;
        ctx.fillRect(px + (side > 0 ? 1 : -3), py, 2, 2);
      }
    }
  }

  function drawJungleBackdrop(P, t) {
    drawSky(P);
    const prevNight = night;
    night = 0; // the jungle ending always has a clear sun, never the moon
    drawOrb(P);
    night = prevNight;
    // Soft diagonal sun shafts through the canopy.
    const sx = Math.round(W * 0.74);
    const sy = Math.round(groundY - (H > 340 ? 155 : 140));
    ctx.globalAlpha = 0.055;
    ctx.fillStyle = P.sun;
    for (let i = 0; i < 5; i++) {
      const x0 = sx - 130 + i * 28 + Math.sin(t * 0.3 + i * 1.7) * 7;
      for (let k = 0; k < 10; k++) {
        const yy = Math.round(40 + k * Math.max(14, groundY * 0.068));
        if (yy >= groundY) break;
        ctx.fillRect(Math.round(x0 + k * 15), yy, 7 + k * 2, Math.max(5, Math.round(groundY * 0.036)));
      }
    }
    ctx.globalAlpha = 1;
    // Warm-green horizon haze behind the treeline.
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = P.sky[P.sky.length - 1];
    ctx.fillRect(0, groundY - 54, W, 54);
    ctx.globalAlpha = 1;
  }

  function drawJungleFarLayer(P, t) {
    // Distant rounded hills, then a slow layer of far treetops.
    const hr = clamp(groundY * 0.32, 62, 118);
    const hillPar = 0.05;
    const hillSp = 200;
    const hsc = endingScroll * hillPar;
    const hBase = Math.floor(hsc / hillSp);
    const hOff = hsc - hBase * hillSp;
    for (let n = -1; n <= Math.ceil(W / hillSp) + 1; n++) {
      const idx = hBase + n;
      const x = n * hillSp - hOff;
      fillCirclePx(Math.round(x + 62), groundY + 8, hr, P.farShade);
      fillCirclePx(Math.round(x + 146), groundY + 14, hr * 0.76, P.farShade);
      if (hash(idx * 2.3 + 1) > 0.4) {
        fillCirclePx(Math.round(x + 54), groundY + 2, hr * 0.72, P.far);
      }
    }

    const par = 0.14;
    const sp = 56;
    const sc = endingScroll * par;
    const base = Math.floor(sc / sp);
    const off = sc - base * sp;
    for (let n = -1; n <= Math.ceil(W / sp) + 1; n++) {
      const idx = base + n;
      const x = Math.round(n * sp - off + hash(idx * 1.7 + 3) * 26);
      const h = clamp(groundY * (0.22 + hash(idx * 2.3 + 7) * 0.22), 48, 168);
      const r = 15 + hash(idx * 3.1 + 5) * 9;
      ctx.fillStyle = P.farShade;
      ctx.fillRect(x - 2, Math.round(groundY - h), 4, Math.ceil(h));
      fillCirclePx(x, groundY - h, r, P.farShade);
      fillCirclePx(x - r * 0.6, groundY - h + 5, r * 0.7, P.farShade);
      fillCirclePx(x + r * 0.62, groundY - h + 4, r * 0.7, P.farShade);
      fillCirclePx(x - 1, groundY - h - 2, r * 0.8, P.far);
      fillCirclePx(x - r * 0.42, groundY - h - 5, r * 0.42, P.farHi);
      fillCirclePx(x + r * 0.3, groundY - h + 1, r * 0.4, P.far);
    }
  }

  function drawJungleTree(x, baseY, h, tw, r, P, cols, seed, t, vines) {
    const topY = baseY - h;
    // Trunk with highlight, roots and a couple of bark knots.
    ctx.fillStyle = cols.trunkShade;
    ctx.fillRect(x - Math.floor(tw / 2), topY, tw, h);
    ctx.fillStyle = cols.trunk;
    ctx.fillRect(x - Math.floor(tw / 2) + 1, topY, Math.max(2, tw - 2), h);
    ctx.fillStyle = cols.trunkHi;
    ctx.fillRect(x - Math.floor(tw / 2) + 1, topY, Math.max(1, Math.floor(tw * 0.32)), h);
    ctx.fillStyle = cols.trunkShade;
    ctx.fillRect(x - Math.floor(tw / 2) - 4, baseY - 4, tw + 8, 4);
    ctx.fillStyle = cols.trunk;
    ctx.fillRect(x - Math.floor(tw / 2) - 2, baseY - 7, tw + 4, 4);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = cols.trunkShade;
      ctx.fillRect(
        x - 2 + Math.floor(hash(seed + i * 1.7) * 4),
        topY + 12 + Math.floor(hash(seed + i * 3.1) * Math.max(6, h - 30)),
        2, 4
      );
    }
    ctx.fillStyle = cols.trunk;
    ctx.fillRect(x - Math.floor(tw / 2) - 11, topY + Math.round(h * 0.24), 13, 3);
    ctx.fillRect(x + Math.floor(tw / 2) - 2, topY + Math.round(h * 0.34), 13, 3);

    // Layered canopy puffs.
    fillCirclePx(x, topY, r, cols.leafShade);
    fillCirclePx(x - r * 0.62, topY + 7, r * 0.72, cols.leafShade);
    fillCirclePx(x + r * 0.64, topY + 5, r * 0.74, cols.leafShade);
    fillCirclePx(x - r * 0.05, topY - r * 0.28, r * 0.88, cols.leaf);
    fillCirclePx(x - r * 0.62, topY + 3, r * 0.62, cols.leaf);
    fillCirclePx(x + r * 0.6, topY + 1, r * 0.62, cols.leaf);
    fillCirclePx(x - r * 0.38, topY - r * 0.35, r * 0.42, cols.leafHi);
    fillCirclePx(x + r * 0.18, topY - r * 0.45, r * 0.3, cols.leafHi);

    // Chunky square leaf clumps break up the round silhouette.
    for (let i = 0; i < 10; i++) {
      const ang = hash(seed * 1.9 + i * 2.3) * TAU;
      const rad = r * (0.78 + hash(seed + i * 4.1) * 0.34);
      const lx = Math.round(x + Math.cos(ang) * rad);
      const ly = Math.round(topY + Math.sin(ang) * rad * 0.78);
      const s = i % 4 === 0 ? 5 : 4;
      ctx.fillStyle = i % 3 === 0 ? cols.leafHi : cols.leafShade;
      ctx.fillRect(lx, ly, s, 3);
      if (i % 2 === 0) ctx.fillRect(lx + 1, ly - 2, Math.max(2, s - 2), 2);
    }

    if (vines) {
      const count = 2 + (Math.floor(seed) & 1);
      for (let v = 0; v < count; v++) {
        const vx = x + Math.round((hash(seed + v * 5.3) - 0.5) * r * 1.4);
        const len = Math.round(22 + hash(seed + v * 7.1 + 2) * 42);
        drawVine(vx, topY + r * 0.4, len, { vine: cols.vine, vineHi: cols.vineHi, vineShade: cols.vineShade }, seed + v * 3.7, t, false);
      }
    }
  }

  function drawJungleMidLayer(P, t) {
    const par = 0.34;
    const sp = 112;
    const sc = endingScroll * par;
    const base = Math.floor(sc / sp);
    const off = sc - base * sp;
    const cols = {
      trunk: P.trunk, trunkHi: P.trunkHi, trunkShade: P.trunkShade,
      leaf: P.mid, leafHi: P.midHi, leafShade: P.midShade,
      vine: P.vine, vineHi: P.vineHi, vineShade: P.vineShade,
    };
    for (let n = -1; n <= Math.ceil(W / sp) + 1; n++) {
      const idx = base + n;
      const x = Math.round(n * sp - off + hash(idx * 2.1 + 11) * 44 - 14);
      if (x < -90 || x > W + 90) continue;
      const h = Math.round(clamp(groundY * (0.4 + hash(idx * 3.3 + 2) * 0.24), 92, 300));
      const tw = 8 + Math.floor(hash(idx * 5.1 + 4) * 5);
      const r = clamp(h * 0.27 + 3, 24, 58);
      drawJungleTree(x, groundY, h, tw, r, P, cols, idx, t, true);
    }
  }

  function drawJungleGround(P, t) {
    const y = groundY;
    ctx.fillStyle = P.groundDeep;
    ctx.fillRect(0, y + 20, W, H - y - 20);
    ctx.fillStyle = P.groundDark;
    ctx.fillRect(0, y + 10, W, 10);
    ctx.fillStyle = P.ground;
    ctx.fillRect(0, y + 4, W, 10);
    ctx.fillStyle = P.groundTop;
    ctx.fillRect(0, y + 1, W, 4);
    ctx.fillStyle = P.groundHi;
    ctx.fillRect(0, y + 1, W, 1);
    ctx.fillStyle = P.groundLine;
    ctx.fillRect(0, y, W, 1);
    ctx.fillStyle = P.groundDark;
    for (let x = 0; x < W; x += 6) ctx.fillRect(x + ((y & 1) ? 0 : 3), y + 11, 3, 1);
    ctx.fillStyle = P.groundDeep;
    for (let x = 0; x < W; x += 8) ctx.fillRect(x + ((y & 1) ? 4 : 0), y + 19, 4, 1);

    const sp = 24;
    const sc = endingScroll;
    const base = Math.floor(sc / sp);
    const off = sc - base * sp;
    for (let n = -1; n <= Math.ceil(W / sp) + 2; n++) {
      const idx = base + n;
      const x = Math.round(n * sp - off + hash(idx * 1.9 + 2) * 12);
      if (x < -8 || x > W + 8) continue;
      const r = hash(idx * 2.7 + 5);
      ctx.fillStyle = P.groundTop;
      ctx.fillRect(x, y - 2, 2, 2);
      if (r > 0.45) {
        ctx.fillStyle = P.groundHi;
        ctx.fillRect(x + 2, y - 3, 1, 2);
        ctx.fillRect(x - 1, y - 1, 1, 1);
      }
      if (r > 0.7) {
        const fy = y + 3 + Math.floor(hash(idx * 3.1 + 7) * 13);
        ctx.fillStyle = P.groundDark;
        ctx.fillRect(x + 2, fy, 1, 5);
        ctx.fillStyle = (idx % 3 === 0) ? P.flowerBlue : P.flower;
        ctx.fillRect(x, fy - 2, 5, 3);
        ctx.fillStyle = P.flowerCore;
        ctx.fillRect(x + 2, fy - 1, 1, 1);
      }
      if (hash(idx * 5.7 + 4) > 0.5) {
        ctx.fillStyle = P.groundHi;
        ctx.fillRect(x + 8, y + 7 + Math.floor(hash(idx * 7.1) * 11), 2, 1);
      }
      if (hash(idx * 9.3 + 1) > 0.58) {
        ctx.fillStyle = P.groundDeep;
        ctx.fillRect(x + 13, y + 14 + Math.floor(hash(idx * 11.7) * 8), 3, 1);
      }
    }
  }

  function drawJungleBushes(P, t) {
    const par = 0.92;
    const sp = 84;
    const sc = endingScroll * par;
    const base = Math.floor(sc / sp);
    const off = sc - base * sp;
    const scale = clamp(groundY / 240, 0.8, 1.35);
    for (let n = -1; n <= Math.ceil(W / sp) + 1; n++) {
      const idx = base + n;
      if (hash(idx * 2.9 + 6) < 0.22) continue;
      const x = Math.round(n * sp - off + hash(idx * 1.3 + 8) * 30);
      if (x < -40 || x > W + 40) continue;
      const s = (0.7 + hash(idx * 4.1 + 2) * 0.7) * scale;
      const bw = 20 * s, bh = 12 * s;
      fillCirclePx(x, groundY - Math.round(bh * 0.4), bh, P.canopyShade);
      fillCirclePx(x - bw * 0.5, groundY - Math.round(bh * 0.3), bh * 0.72, P.canopyShade);
      fillCirclePx(x + bw * 0.5, groundY - Math.round(bh * 0.25), bh * 0.72, P.canopyShade);
      fillCirclePx(x - 2, groundY - Math.round(bh * 0.55), bh * 0.78, P.canopyMid);
      fillCirclePx(x - bw * 0.42, groundY - Math.round(bh * 0.42), bh * 0.5, P.canopy);
      fillCirclePx(x + bw * 0.4, groundY - Math.round(bh * 0.36), bh * 0.5, P.canopy);
      fillCirclePx(x - bw * 0.25, groundY - Math.round(bh * 0.65), bh * 0.35, P.canopyHi);
      if (idx % 3 === 0) {
        const fx = Math.round(x + bw * 0.2), fy = Math.round(groundY - bh * 0.6);
        ctx.fillStyle = P.flower;
        ctx.fillRect(fx, fy, 3, 3);
        ctx.fillStyle = P.flowerCore;
        ctx.fillRect(fx + 1, fy + 1, 1, 1);
      }
    }
  }

  function drawJunglePortal(P, cx, baseY, halfW, height, t) {
    if (height <= 4 || halfW <= 2) return;
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.1);
    fillCirclePx(cx, baseY - height * 0.52, halfW * 2.15, P.portalGlow, 0.05);
    fillCirclePx(cx, baseY - height * 0.52, halfW * 1.7, P.portalGlow, 0.07 + 0.03 * pulse);

    const rim = Math.max(8, Math.round(halfW * 0.34));
    const outerW = halfW + rim;
    const outerH = height + rim;
    // Thick ancient stone arch with a dark outline.
    fillArchPx(cx, baseY, outerW + 2, outerH + 2, P.trunkDark);
    fillArchPx(cx, baseY, outerW, outerH, P.rockShade);
    fillArchPx(cx, baseY, outerW - 2, outerH - 1, P.rock);
    fillArchPx(cx, baseY, outerW - 5, outerH - 3, P.trunk);

    const rows = Math.ceil(outerH);
    for (let dy = 0; dy < rows; dy++) {
      const y = Math.round(baseY - dy - 1);
      const ho = archHalfAt(Math.min(dy + 0.5, outerH - 0.01), outerW, outerH);
      if (ho < 1.5) continue;
      ctx.fillStyle = P.rockHi;
      ctx.fillRect(Math.round(cx - ho) + 1, y, 2, 1);
      ctx.fillStyle = P.trunkShade;
      ctx.fillRect(Math.round(cx + ho) - 3, y, 2, 1);
      if (dy % 9 === 4) {
        ctx.fillStyle = P.rockDark;
        const seg = 4 + Math.floor(hash(dy * 1.7 + 2.3) * 3);
        ctx.fillRect(Math.round(cx - ho) + 3, y, seg * 2, 1);
        ctx.fillRect(Math.round(cx + ho) - 3 - seg * 2, y, seg * 2, 1);
      }
      if ((dy * 7 + 3) % 23 < 3 && ho > rim + 2) {
        const side = ((dy >> 3) & 1) ? -1 : 1;
        const mx = Math.round(cx + side * (ho - rim * 0.45)) - 2;
        ctx.fillStyle = P.vine;
        ctx.fillRect(mx, y, 4, 2);
        if (dy % 2 === 0) {
          ctx.fillStyle = P.vineHi;
          ctx.fillRect(mx + 1, y, 2, 1);
        }
      }
    }

    // Glowing rings framing the doorway.
    fillArchPx(cx, baseY, halfW + 4, height + 4, P.trunkDark);
    fillArchPx(cx, baseY, halfW + 2, height + 2, P.portalGold);
    fillArchPx(cx, baseY, halfW, height, P.portalGlow);
    fillArchPx(cx, baseY, halfW - 3, height - 3, P.portalMid);
    fillArchPx(cx, baseY, halfW - 6, height - 6, P.portalDeep);
    const innerW = Math.max(2, halfW - 9);
    const innerH = Math.max(2, height - 9);
    fillArchPx(cx, baseY, innerW, innerH, P.portal);

    if (innerW > 5 && innerH > 10) {
      const cy = baseY - innerH * 0.42;
      fillCirclePx(cx, cy, innerW * 0.95, P.portalMid, 0.28 + 0.06 * pulse);
      fillCirclePx(cx, cy, innerW * 0.55, P.portalGlow, 0.10 + 0.05 * pulse);
      for (let k = 0; k < 3; k++) {
        const bw = Math.max(1, Math.round(innerW * (0.9 - k * 0.24)));
        ctx.globalAlpha = 0.26 - k * 0.06 + 0.04 * pulse;
        ctx.fillStyle = P.portalGlow;
        ctx.fillRect(cx - bw, Math.round(baseY - 3 - k * 4), bw * 2, 2);
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 7; i++) {
        const a = t * (0.6 + hash(i * 3.1 + 1) * 0.7) + hash(i * 5.7 + 2) * TAU;
        const rr = Math.max(2, innerW - 12) * (0.35 + hash(i * 2.3) * 0.5);
        const px = Math.round(cx + Math.cos(a) * rr);
        const py = Math.round(cy + Math.sin(a * 1.3) * Math.max(2, innerH * 0.26));
        const tw = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(t * 3 + i)), 2);
        ctx.globalAlpha = tw;
        ctx.fillStyle = i % 2 ? P.firefly : P.portalGlow;
        ctx.fillRect(px, py, 2, 2);
        ctx.globalAlpha = 1;
      }
    }

    // Glowing runes set into the stone rim.
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const dy = height * (0.16 + Math.floor(i / 2) * 0.22);
      const ho = archHalfAt(Math.min(dy, outerH - 0.01), outerW, outerH);
      const rx = Math.round(cx + side * (ho - rim * 0.55)) - 1;
      const ry = Math.round(baseY - dy) - 2;
      ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 3 + i * 1.4);
      ctx.fillStyle = P.portalGold;
      ctx.fillRect(rx, ry, 3, 3);
      ctx.fillStyle = P.portalGlow;
      ctx.fillRect(rx + 1, ry + 1, 1, 1);
      ctx.globalAlpha = 1;
    }

    // Vines and moss draped over the arch.
    const vc = { vine: P.vine, vineHi: P.vineHi, vineShade: P.vineShade };
    drawVine(Math.round(cx - outerW * 0.66), Math.round(baseY - outerH * 0.6), Math.round(outerH * 0.36), vc, 11.3, t, true);
    drawVine(Math.round(cx + outerW * 0.58), Math.round(baseY - outerH * 0.72), Math.round(outerH * 0.3), vc, 23.1, t, true);
    fillCirclePx(cx - outerW * 0.68, baseY - outerH * 0.76, 10, P.canopyShade);
    fillCirclePx(cx - outerW * 0.68, baseY - outerH * 0.78, 8, P.canopy);
    fillCirclePx(cx - outerW * 0.74, baseY - outerH * 0.82, 4, P.canopyHi);
    fillCirclePx(cx + outerW * 0.64, baseY - outerH * 0.8, 11, P.canopyShade);
    fillCirclePx(cx + outerW * 0.64, baseY - outerH * 0.82, 9, P.canopy);
    fillCirclePx(cx + outerW * 0.58, baseY - outerH * 0.86, 4, P.canopyHi);

    // Golden keystone at the apex.
    const ky = Math.round(baseY - outerH - 2);
    ctx.fillStyle = P.portalGold;
    ctx.fillRect(cx - 4, ky - 1, 8, 4);
    ctx.fillRect(cx - 2, ky - 4, 4, 10);
    ctx.fillStyle = P.portalGlow;
    ctx.fillRect(cx - 1, ky - 2, 2, 6);
    ctx.fillRect(cx - 3, ky, 6, 2);
  }

  function drawLeafMass(cx, cy, r, P, seed, t) {
    const sway = Math.sin(t * 1.3 + seed) * 1.5;
    const x = cx + sway;
    const y = cy;
    fillCirclePx(x, y, r, P.canopyShade);
    fillCirclePx(x - r * 0.62, y + r * 0.22, r * 0.72, P.canopyShade);
    fillCirclePx(x + r * 0.64, y + r * 0.2, r * 0.74, P.canopyShade);
    fillCirclePx(x - r * 0.04, y - r * 0.18, r * 0.84, P.canopy);
    fillCirclePx(x - r * 0.55, y + r * 0.06, r * 0.6, P.canopy);
    fillCirclePx(x + r * 0.52, y + r * 0.04, r * 0.62, P.canopy);
    fillCirclePx(x - r * 0.32, y - r * 0.34, r * 0.4, P.canopyHi);
    fillCirclePx(x + r * 0.22, y - r * 0.36, r * 0.3, P.canopyHi);
    for (let i = 0; i < 8; i++) {
      const ang = hash(seed * 3.1 + i * 1.7) * Math.PI;
      const rad = r * (0.86 + hash(seed + i * 2.9) * 0.25);
      const lx = Math.round(x + Math.cos(ang) * rad - 3);
      const ly = Math.round(y + Math.sin(ang) * rad * 0.78);
      ctx.fillStyle = i % 3 === 0 ? P.canopyHi : (i % 2 ? P.canopy : P.canopyShade);
      ctx.fillRect(lx, ly, 6, 3);
      ctx.fillRect(lx + 1, ly + 3, 4, 2);
    }
  }

  function drawJungleForeground(P, t) {
    const r = clamp(W * 0.065, 18, 38);
    const sway = Math.sin(t * 1.2) * 2;
    // Framing canopy in the top corners.
    drawLeafMass(-4 + sway * 0.3, 4, r * 1.15, P, 1.3, t);
    drawLeafMass(W * 0.07 + sway * 0.5, -r * 0.15, r * 0.9, P, 4.1, t);
    drawLeafMass(W * 0.16 + sway * 0.7, -r * 0.55, r * 0.72, P, 7.7, t);
    drawLeafMass(W + 4 - sway * 0.3, 5, r * 1.2, P, 2.9, t);
    drawLeafMass(W * 0.93 - sway * 0.5, -r * 0.12, r * 0.94, P, 6.3, t);
    drawLeafMass(W * 0.84 - sway * 0.7, -r * 0.55, r * 0.74, P, 9.1, t);

    const vc = { vine: P.vine, vineHi: P.vineHi, vineShade: P.vineShade };
    const vLen = clamp(H * 0.16, 30, 72);
    drawVine(Math.round(W * 0.055), 4, vLen, vc, 5.1, t, true);
    drawVine(Math.round(W * 0.115), 2, Math.round(vLen * 0.72), vc, 9.7, t, true);
    drawVine(Math.round(W * 0.885), 2, Math.round(vLen * 0.74), vc, 14.3, t, true);
    drawVine(Math.round(W * 0.945), 4, vLen, vc, 18.9, t, true);

    // Little fern tufts in the bottom corners.
    const fr = clamp(W * 0.035, 10, 18);
    fillCirclePx(0, H - 2, fr * 1.2, P.canopyShade);
    fillCirclePx(fr * 0.45, H - fr * 0.55, fr, P.canopy);
    fillCirclePx(fr * 0.3, H - fr * 0.8, fr * 0.45, P.canopyHi);
    fillCirclePx(W, H - 2, fr * 1.2, P.canopyShade);
    fillCirclePx(W - fr * 0.45, H - fr * 0.55, fr, P.canopy);
    fillCirclePx(W - fr * 0.3, H - fr * 0.8, fr * 0.45, P.canopyHi);
  }

  function drawFireflies(P, t, gateX) {
    for (let i = 0; i < 18; i++) {
      const s1 = i * 3.7 + 1.3;
      const homeX = i < 9 ? gateX + (hash(s1) - 0.5) * 90 : hash(s1 + 2.1) * W;
      const baseYy = groundY - 14 - hash(s1 + 4.3) * clamp(groundY * 0.62, 90, 260);
      const x = homeX + Math.sin(t * (0.7 + hash(s1 + 1.1) * 0.9) + i * 2.1) * (8 + hash(s1 + 6.7) * 20);
      const y = baseYy + Math.cos(t * (0.6 + hash(s1 + 3.4) * 0.8) + i * 1.3) * 8;
      const blink = 0.25 + 0.75 * Math.pow(Math.abs(Math.sin(t * (1.3 + hash(s1 + 5.2) * 1.4) + i)), 2);
      const px = Math.round(x), py = Math.round(y);
      fillCirclePx(px, py, 5, P.fireflyGlow, 0.10 * blink);
      fillCirclePx(px, py, 2, P.fireflyGlow, 0.25 * blink);
      ctx.globalAlpha = blink;
      ctx.fillStyle = P.firefly;
      ctx.fillRect(px, py, 2, 2);
      ctx.globalAlpha = 1;
    }
  }

  function burstEndingLeaves(x, y) {
    const cols = ['leaf', 'leafHi', 'leafShade', 'portalGlow', 'firefly', 'canopyHi'];
    const n = prefersReduced ? 10 : 26;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + rand(-0.3, 0.3);
      const sp = rand(35, 150);
      addParticle({
        x: x + rand(-14, 14), y: y + rand(-18, 18),
        vx: Math.cos(a) * sp * 0.9, vy: Math.sin(a) * sp - 20, g: 120,
        life: rand(0.5, 1.1), max: 1.1, size: Math.random() < 0.4 ? 3 : 2,
        ck: cols[i % cols.length], shape: Math.random() < 0.6 ? 'leaf' : 'spark',
      });
    }
  }

  function renderEnding() {
    const P = junglePalette();
    const t = stateT;
    const T = endingCardTime();
    const gate = endingPortal(t);
    const enterStart = T * 0.14;
    const enterEnd = T * 0.79;
    const u = clamp((t - enterStart) / Math.max(0.001, enterEnd - enterStart), 0, 1);
    const dinoX = Math.round(lerp(runnerX, gate.gateX - 24, smooth(u)));
    const dinoFade = 1 - smooth(clamp((u - 0.86) / 0.14, 0, 1));
    const dinoGone = t >= enterEnd || dinoFade <= 0.02;
    const hx0 = Math.max(2, runnerX - HUNTER_GAP);
    const hMoveEnd = enterStart + (enterEnd - enterStart) * 0.5;
    const hTarget = Math.min(hx0 + 18, Math.max(6, gate.gateX - 24 - 74));
    const hunterX = Math.round(lerp(hx0, hTarget, smooth(clamp((t - enterStart) / Math.max(0.001, hMoveEnd - enterStart), 0, 1))));
    const hunterMoving = t < hMoveEnd;
    const hPose = hunterMoving ? (Math.floor(t * 11) % 2 === 0 ? 'runA' : 'runB') : 'idle';

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = false;

    drawJungleBackdrop(P, t);
    drawJungleFarLayer(P, t);
    drawJungleMidLayer(P, t);
    drawJungleGround(P, t);
    drawJungleBushes(P, t);
    drawJunglePortal(P, gate.gateX, groundY, gate.halfW, gate.height, t);

    // Ground shadows.
    if (hunterX > -52 && hunterX < W + 12) {
      ctx.fillStyle = 'rgba(6,24,24,.22)';
      ctx.fillRect(hunterX + 8, groundY + 2, 26, 2);
      ctx.fillRect(hunterX + 12, groundY + 4, 16, 1);
    }
    if (!dinoGone) {
      ctx.fillStyle = 'rgba(6,24,24,' + (0.22 * dinoFade).toFixed(3) + ')';
      ctx.fillRect(dinoX + 9, groundY + 2, 30, 2);
      ctx.fillRect(dinoX + 13, groundY + 4, 20, 1);
    }

    // The ranger tries to keep up, then stops and watches from the left.
    if (hunterX > -54 && hunterX < W + 12) {
      const top = groundY - 46;
      const chaser = currentChaser();
      drawHunterAccessory(hunterX, top, 'back', P, chaser);
      drawHunterBackArm(hunterX, top, hPose, P);
      drawParsed(parseSprite('hunter_' + hPose, HUNTER_ROWS[hPose], HUNTER_MAP), hunterX, top, P, HUNTER_MAP);
      drawHunterAccessory(hunterX, top, 'front', P, chaser);
      drawHunterNet(hunterX, top, hunterMoving ? -22 - Math.sin(t * 11) * 5 : -8 + Math.sin(animT * 2) * 2, P);
    }

    // The dino sprints for the glowing arch and vanishes into the jungle.
    if (!dinoGone) {
      const pose = Math.floor(t * 12) % 2 === 0 ? 'runA' : 'runB';
      const top = groundY - 48;
      ctx.globalAlpha = dinoFade;
      drawCharacterOn(ctx, currentSkin(), dinoX, top, P, { duck: false, pose, dead: false, blink: false });
      drawScarfOn(ctx, P, dinoX + 18, top + 12, 0.16, 1.1, animT);
      ctx.globalAlpha = 1;
    }

    drawParticles(P);
    drawJungleForeground(P, t);
    drawFireflies(P, t, gate.gateX);

    if (flash > 0.005) {
      ctx.fillStyle = `rgba(${flashColor},${Math.min(0.78, flash * 0.82).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ------------------------------------------------------------------ *
   *  Main loop
   * ------------------------------------------------------------------ */
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = (now - lastTime) / 1000;
    lastTime = now;
    if (!(dt > 0)) dt = 0;
    if (dt > 0.1) dt = 0.1;

    if (state === 'menu') {
      const st = Math.min(dt, 0.05);
      animT += st;
      updateMenu(st);
    } else if (state === 'playing') {
      const st = Math.min(dt, 0.085);
      animT += st;
      let remaining = st;
      let guard = 0;
      while (remaining > 1e-5 && state === 'playing' && guard++ < 9) {
        const step = Math.min(remaining, STEP);
        stepPlaying(step);
        remaining -= step;
      }
    } else if (state === 'over') {
      const st = Math.min(dt, 0.085);
      animT += st;
      updateOver(st);
    } else if (state === 'ending') {
      const st = Math.min(dt, 0.085);
      animT += st;
      updateEnding(st);
    }

    updateHud();
    render();
  }

  /* ------------------------------------------------------------------ *
   *  Events
   * ------------------------------------------------------------------ */
  function bindClick(node, fn) {
    node.addEventListener('click', (e) => {
      e.preventDefault();
      if (node.disabled) return;
      blurActive();
      fn(e);
    });
  }

  function bindHoldButton(btn, onDown, onUp) {
    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      try { btn.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      btn.classList.add('is-pressed');
      onDown();
    });
    const up = () => {
      if (!btn.classList.contains('is-pressed')) return;
      btn.classList.remove('is-pressed');
      onUp();
      if (document.activeElement === btn) btn.blur();
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => btn.addEventListener(ev, up));
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function bindEvents() {
    // --- UI buttons
    bindClick(el.startBtn, startGame);
    bindClick(el.resumeBtn, resumeGame);
    bindClick(el.restartPauseBtn, startGame);
    bindClick(el.againBtn, () => { if (state === 'over') startGame(); });
    bindClick(el.menuBtn, goMenu);
    bindClick(el.customizeBtn, () => showDen(el.customizeBtn));
    bindClick(el.overDenBtn, () => showDen(el.overDenBtn));
    bindClick(el.overUnlockBtn, () => showDen(el.overUnlockBtn));
    bindClick(el.endingAgainBtn, () => { if (state === 'ending') startGame(); });
    bindClick(el.endingDenBtn, () => showDen(el.endingDenBtn));
    bindClick(el.endingMenuBtn, goMenu);
    bindClick(el.denCloseBtn, () => hideDen());
    el.denTabs.forEach((tabBtn, idx) => {
      tabBtn.addEventListener('click', (e) => {
        e.preventDefault();
        setDenTab(tabBtn.dataset.denTab);
      });
      tabBtn.addEventListener('keydown', (e) => {
        if (e.code !== 'ArrowRight' && e.code !== 'ArrowLeft' && e.code !== 'Home' && e.code !== 'End') return;
        e.preventDefault();
        let nextIdx = idx;
        if (e.code === 'ArrowRight') nextIdx = (idx + 1) % el.denTabs.length;
        else if (e.code === 'ArrowLeft') nextIdx = (idx - 1 + el.denTabs.length) % el.denTabs.length;
        else if (e.code === 'Home') nextIdx = 0;
        else nextIdx = el.denTabs.length - 1;
        setDenTab(el.denTabs[nextIdx].dataset.denTab);
        try { el.denTabs[nextIdx].focus({ preventScroll: true }); } catch (_) { /* ignore */ }
      });
    });
    el.denScreen.addEventListener('pointerdown', (e) => {
      if (e.target === el.denScreen) {
        e.preventDefault();
        e.stopPropagation();
        hideDen();
      }
    });
    bindClick(el.soundBtn, toggleSound);
    bindClick(el.pauseBtn, () => {
      if (state === 'playing') pauseGame();
      else if (state === 'paused') resumeGame();
    });

    // --- Touch dock
    bindHoldButton(el.jumpBtn,
      () => { input.touchDown = true; syncJumpHold(true); },
      () => { input.touchDown = false; syncJumpHold(false); });
    bindHoldButton(el.duckBtn,
      () => { input.duckTouch = true; syncDuck(); },
      () => { input.duckTouch = false; syncDuck(); });
    el.jumpBtn.addEventListener('click', (e) => {
      if (e.detail !== 0) return; // keyboard / assistive activation only
      if (state === 'menu') { startGame(); return; }
      if (state !== 'playing') return;
      input.keyDown = true;
      syncJumpHold(true);
      window.setTimeout(() => {
        input.keyDown = false;
        syncJumpHold(false);
      }, 170);
    });
    el.duckBtn.addEventListener('click', (e) => {
      if (e.detail !== 0 || state !== 'playing') return;
      input.duckKey = true;
      syncDuck();
      window.setTimeout(() => {
        input.duckKey = false;
        syncDuck();
      }, 380);
    });

    // --- Pointer / swipe on the stage
    stage.addEventListener('contextmenu', (e) => e.preventDefault());
    stage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (denOpen) return;
      if (isInteractiveTarget(e.target)) return;

      if (state === 'menu') { startGame(); return; }
      if (state === 'over') {
        if (!(e.target.closest && e.target.closest('.overlay')) && stateT > 0.55) startGame();
        return;
      }
      if (state === 'ending') {
        if (!(e.target.closest && e.target.closest('.overlay'))) handleEndingAction();
        return;
      }
      if (state !== 'playing' || activePointer !== null) return;

      e.preventDefault();
      activePointer = e.pointerId;
      swipeStartY = e.clientY;
      swipeDucked = false;
      try { stage.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      input.pointerDown = true;
      syncJumpHold(true);
    });

    stage.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePointer || state !== 'playing') return;
      const dy = e.clientY - swipeStartY;
      if (dy > 24 && !swipeDucked) {
        swipeDucked = true;
        input.duckPointer = true;
        syncDuck();
      } else if (dy < 6 && swipeDucked) {
        swipeDucked = false;
        input.duckPointer = false;
        syncDuck();
      }
    });

    const endStagePointer = (e) => {
      if (e.pointerId !== activePointer) return;
      activePointer = null;
      swipeDucked = false;
      input.pointerDown = false;
      input.duckPointer = false;
      syncJumpHold(false);
      syncDuck();
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => stage.addEventListener(ev, endStagePointer));

    // --- Keyboard
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const code = e.code;
      const interactive = isInteractiveTarget(e.target);

      // While the Dino den is open it behaves as a modal: Esc closes it, Tab
      // stays inside it and game shortcuts do not reach the run underneath.
      if (denOpen) {
        if (code === 'Escape') { e.preventDefault(); hideDen(); return; }
        if (code === 'Tab') { trapDenFocus(e); return; }
        if (code === 'KeyM' && !e.repeat) { e.preventDefault(); toggleSound(); return; }
        if (!interactive) e.preventDefault();
        return;
      }

      if (code === 'Space' || code === 'Enter') {
        if (interactive) return; // let native button activation handle it
        if (code === 'Enter') {
          if (e.repeat) return;
          e.preventDefault();
          if (state === 'menu') startGame();
          else if (state === 'playing') pressJump();
          else if (state === 'paused') resumeGame();
          else if (state === 'ending') handleEndingAction();
          else if (state === 'over' && stateT > 0.55) startGame();
          return;
        }
        e.preventDefault();
        if (e.repeat) return;
        input.keyDown = true;
        syncJumpHold(true);
        return;
      }
      if (code === 'ArrowUp' || code === 'KeyW') {
        e.preventDefault();
        if (e.repeat) return;
        input.keyDown = true;
        syncJumpHold(true);
        return;
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        e.preventDefault();
        input.duckKey = true;
        syncDuck();
        return;
      }
      if (code === 'KeyP' || code === 'Escape') {
        if (e.repeat) return;
        e.preventDefault();
        if (state === 'playing') pauseGame();
        else if (state === 'paused') resumeGame();
        return;
      }
      if (code === 'KeyM') {
        if (e.repeat) return;
        e.preventDefault();
        toggleSound();
        return;
      }
      if (code === 'KeyR') {
        if (e.repeat) return;
        if (state === 'playing' || state === 'paused' || state === 'ending' || state === 'over') {
          e.preventDefault();
          trialRestart();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      const code = e.code;
      if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
        input.keyDown = false;
        syncJumpHold(false);
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        input.duckKey = false;
        syncDuck();
      }
    });

    window.addEventListener('blur', () => {
      if (state === 'playing') pauseGame();
    });
    window.addEventListener('pagehide', flushProgress);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        flushProgress();
        if (state === 'playing') pauseGame();
      } else {
        lastTime = performance.now();
      }
    });
  }

  function isInteractiveTarget(t) {
    return !!(t && t.closest && t.closest('button, a, input, select, textarea'));
  }

  /* ------------------------------------------------------------------ *
   *  Boot
   * ------------------------------------------------------------------ */
  let resizeQueued = false;
  function queueResize() {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
      resizeQueued = false;
      resize();
    });
  }

  function boot() {
    best = Math.max(0, Math.floor(best || 0));
    setBestChip(best);
    el.best.textContent = pad5(best);
    syncSoundUI();
    resize();
    buildDen();
    updateStartMeta();
    bindEvents();
    syncHeader();
    updateHud(true);
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(queueResize);
      ro.observe(stage);
    }
    window.addEventListener('resize', queueResize);
    window.addEventListener('orientationchange', queueResize);
    // Make sure re-layout after web fonts finish loading is reflected.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueResize).catch(() => {});
    lastTime = performance.now();
    requestAnimationFrame((t) => {
      lastTime = t;
      requestAnimationFrame(frame);
    });

    if (new URLSearchParams(location.search).has('debug')) {
      const api = {
        get snapshot() {
          return {
            state, stateT, W, H, groundY, runnerX, runDistance, distance: distanceMeters(), runTime, speed, score: getScore(), best, newBest,
            bestDistance, skin: currentSkinId, dye: currentDyeId, chaserSkin: currentChaserId, denTab,
            denOpen, toastOn: unlockToastT > 0, distanceToHunter: runnerX - hunterDrawX(),
            night, eggCount, bonusScore, nightLabel: el.mode.textContent, overShown, obstacleCount,
            endingShown, jungleFound, endingTime: state === 'ending' ? stateT : 0,
            endingBannerOn: el.endingBanner.classList.contains('is-on'),
            skins: SKINS.map((s) => ({ id: s.id, name: s.name, unlock: s.unlock, unlocked: isSkinUnlocked(s.id), selected: s.id === currentSkinId })),
            dyes: DYES.map((d) => ({ id: d.id, name: d.name, unlock: d.unlock, unlocked: isDyeUnlocked(d.id), selected: d.id === currentDyeId })),
            chasers: CHASERS.map((c) => ({ id: c.id, name: c.name, unlock: c.unlock, unlocked: isChaserUnlocked(c.id), selected: c.id === currentChaserId })),
            newlyUnlocked: newUnlocksThisRun.map((s) => s.id),
            newlyUnlockedDyes: newDyesThisRun.map((d) => d.id),
            newlyUnlockedChasers: newChasersThisRun.map((c) => c.id),
            denStats: { items: denItems.size, tab: denTab },
            dino: { alt: dino.alt, vy: dino.vy, grounded: dino.grounded, ducking: dino.ducking, dead: dino.dead },
            hunter: { x: hunterDrawX(), alt: hunter.alt, vy: hunter.vy, grounded: hunter.grounded, pose: hunterPose(), netAngle: hunterNetAngle(hunterPose()), chaser: currentChaserId },
            input: { ...input },
            obstacles: obstacles.map((o) => ({ ...o })),
            eggs: eggs.map((e) => ({ x: e.x, y: e.y })),
          };
        },
        setBestDistance(m) {
          bestDistance = Math.max(0, Math.floor(Number(m) || 0));
          lastPersistedDistance = bestDistance;
          persistProgress();
          if (!isSkinUnlocked(currentSkinId)) { currentSkinId = 'classic'; persistSkin(); }
          if (!isDyeUnlocked(currentDyeId)) { currentDyeId = 'original'; persistDye(); }
          if (!isChaserUnlocked(currentChaserId)) { currentChaserId = 'ranger'; persistChaser(); }
          updateStartMeta();
          syncDen();
          return bestDistance;
        },
        selectSkin(id) {
          const skin = getSkin(id);
          if (skin.id !== id || !isSkinUnlocked(id)) return false;
          if (currentSkinId !== id) { currentSkinId = id; persistSkin(); sfx.select(); }
          syncDen();
          return true;
        },
        selectDye(id) {
          const dye = getDye(id);
          if (dye.id !== id || !isDyeUnlocked(id)) return false;
          if (currentDyeId !== id) { currentDyeId = id; persistDye(); sfx.select(); }
          syncDen();
          return true;
        },
        selectChaser(id) {
          const chaser = getChaser(id);
          if (chaser.id !== id || !isChaserUnlocked(id)) return false;
          if (currentChaserId !== id) { currentChaserId = id; persistChaser(); sfx.select(); }
          syncDen();
          return true;
        },
        openDen(tab) { showDen(el.customizeBtn, tab); },
        closeDen() { hideDen(); },
        setTimer(sec) { spawnTimer = sec; },
        clear() { obstacles = []; eggs = []; },
        setDistance(m) {
          runDistance = Math.max(0, Number(m) || 0) * 2;
          sceneScroll = runDistance;
          updateNight();
          return distanceMeters();
        },
        ending() {
          if (state !== 'playing') startGame();
          runDistance = Math.max(runDistance, JUNGLE_ENDING_M * 2);
          sceneScroll = runDistance;
          updateNight();
          triggerJungleEnding();
          return api.snapshot;
        },
        finishEnding() { advanceEnding(); return api.snapshot; },
        skip(seconds) {
          const n = Math.ceil(seconds / STEP);
          for (let i = 0; i < n && state === 'playing'; i++) stepPlaying(STEP);
          updateHud(true);
          return api.snapshot;
        },
        addCactus(kind = 'small', dx = 160, count = 1, flowers = 0) {
          const stride = kind === 'big' ? 36 : 28;
          const base = kind === 'big' ? 28 : 22;
          const ob = { kind, x: runnerX + dx, w: base + (count - 1) * stride, h: kind === 'big' ? 46 : 32, count, stride, flowers };
          obstacles.push(ob);
          return ob;
        },
        addBird(alt = 32, dx = 160) {
          const ob = { kind: 'bird', x: runnerX + dx, w: 38, h: 24, alt, phase: 0 };
          obstacles.push(ob);
          return ob;
        },
        addEggArc(dx = 150, count = 5) {
          const spacing = Math.max(10, Math.round(speed * 0.13));
          const hs = [64, 96, 108, 96, 62];
          for (let i = 0; i < count; i++) eggs.push({ x: runnerX + dx + i * spacing, y: groundY - hs[i % hs.length], ph: i * 0.7 });
        },
        jump() { input.keyDown = true; syncJumpHold(true); },
        release() { input.keyDown = false; syncJumpHold(false); },
        holdJump(seconds) { input.keyDown = true; syncJumpHold(true); api.skip(seconds); input.keyDown = false; syncJumpHold(false); },
        duck(v) { input.duckKey = !!v; syncDuck(); },
        clickJump() { pressJump(); },
      };
      Object.defineProperty(window, '__dino', { value: api });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
