import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GRID_W, GRID_H, CELL, BLOCKS } from './data.js';

// ---------------------------------------------------------------------------
// Shared materials
// ---------------------------------------------------------------------------
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.08, ...o });
const flat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0.02, flatShading: true, ...o });

const VM = {
  under: mat(0x1d2426, { metalness: 0.55, roughness: 0.5 }),
  hull: mat(0x456141, { roughness: 0.58, metalness: 0.22 }),
  hullTop: mat(0x334c35, { roughness: 0.62, metalness: 0.25 }),
  armor: mat(0x334138, { roughness: 0.5, metalness: 0.45 }),
  armorTop: mat(0x43564a, { roughness: 0.45, metalness: 0.5 }),
  dark: mat(0x222b2e, { roughness: 0.5, metalness: 0.5 }),
  steel: mat(0x7a8588, { roughness: 0.35, metalness: 0.75 }),
  tire: mat(0x14191b, { roughness: 0.92, metalness: 0.02 }),
  rim: mat(0x9da6a3, { roughness: 0.36, metalness: 0.7 }),
  amber: mat(0xe3a133, { roughness: 0.46, metalness: 0.3 }),
  orange: mat(0xd27d2c, { roughness: 0.5, metalness: 0.25 }),
  red: mat(0xb54330, { roughness: 0.5, metalness: 0.2 }),
  redDark: mat(0x7a2c20, { roughness: 0.6 }),
  white: mat(0xe7e3d4, { roughness: 0.55, metalness: 0.1 }),
  medRed: mat(0xcf3a2e, { roughness: 0.5, emissive: 0x52140f, emissiveIntensity: 0.35 }),
  batteryTop: mat(0xd9ad36, { roughness: 0.5, metalness: 0.25 }),
  blueGrey: mat(0x5c7080, { roughness: 0.45, metalness: 0.45 }),
  seat: mat(0x8b5c32, { roughness: 0.85 }),
  khaki: mat(0xc7ae76, { roughness: 0.8 }),
  vest: mat(0x4f5c43, { roughness: 0.85 }),
  skin: mat(0xd8a17a, { roughness: 0.8 }),
  rangerHat: mat(0x3c4a33, { roughness: 0.85 }),
  cyan: mat(0x5ff0c5, { roughness: 0.3, metalness: 0.3, emissive: 0x24b48d, emissiveIntensity: 0.65 }),
  cable: mat(0xb8aa82, { roughness: 0.45, metalness: 0.55 }),
  glass: mat(0x8ad4d8, { roughness: 0.15, metalness: 0.3, emissive: 0x235b62, emissiveIntensity: 0.3 }),
};

const rbox = (w, h, d, r = 0.07) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, Math.min(w, h, d) * 0.42));
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

function addMesh(parent, geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// ---------------------------------------------------------------------------
// Marker icon textures (for 3D incident beacons)
// ---------------------------------------------------------------------------
export function makeMarkerTexture(kind, color = '#ffb02e') {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  // outer glow + disc
  const g = x.createRadialGradient(64, 64, 30, 64, 64, 62);
  g.addColorStop(0, color + '88');
  g.addColorStop(1, color + '00');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  x.beginPath();
  x.arc(64, 64, 45, 0, Math.PI * 2);
  x.fillStyle = '#0b1517';
  x.fill();
  x.lineWidth = 5;
  x.strokeStyle = color;
  x.stroke();

  x.save();
  x.translate(64, 64);
  x.strokeStyle = color;
  x.fillStyle = color;
  x.lineWidth = 6;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  if (kind === 'fence') {
    // broken fence: two posts and a snapped rail
    x.beginPath();
    x.moveTo(-22, -18); x.lineTo(-22, 22); x.moveTo(22, -18); x.lineTo(22, 22);
    x.moveTo(-22, -8); x.lineTo(-7, -8); x.moveTo(-7, -8); x.lineTo(-1, -18);
    x.moveTo(22, 6); x.lineTo(9, 6); x.moveTo(9, 6); x.lineTo(2, 17);
    x.stroke();
  } else if (kind === 'power') {
    x.beginPath();
    x.moveTo(5, -27); x.lineTo(-16, 4); x.lineTo(-2, 4); x.lineTo(-7, 27); x.lineTo(17, -5); x.lineTo(3, -5); x.closePath();
    x.fill();
  } else if (kind === 'med') {
    x.fillRect(-8, -22, 16, 44);
    x.fillRect(-22, -8, 44, 16);
  } else if (kind === 'dino') {
    // claw / footprint
    x.beginPath(); x.ellipse(0, 10, 17, 14, 0, 0, Math.PI * 2); x.fill();
    [[-19, -9], [-7, -21], [9, -21], [20, -8]].forEach(([px, py]) => {
      x.beginPath(); x.ellipse(px, py, 6.5, 10, px * 0.015, 0, Math.PI * 2); x.fill();
    });
  } else if (kind === 'sleep') {
    x.font = '800 38px "Barlow Condensed", sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('Zz', 0, 2);
  } else if (kind === 'service') {
    // wrench
    x.rotate(-Math.PI / 4);
    x.fillRect(-5, -8, 10, 36);
    x.beginPath(); x.arc(0, -14, 13, 0.55, Math.PI * 2 - 0.55); x.lineTo(0, -14); x.closePath(); x.fill();
    x.fillStyle = '#0b1517';
    x.beginPath(); x.arc(0, -17, 7.5, 0, Math.PI * 2); x.fill();
  } else if (kind === 'guest') {
    x.beginPath(); x.arc(0, -15, 9, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.moveTo(-16, 22); x.quadraticCurveTo(-16, -2, 0, -2); x.quadraticCurveTo(16, -2, 16, 22); x.closePath(); x.fill();
  }
  x.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeMarkerSprite(kind, color) {
  const m = new THREE.SpriteMaterial({ map: makeMarkerTexture(kind, color), transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const s = new THREE.Sprite(m);
  s.scale.set(2.6, 2.6, 1);
  s.renderOrder = 30;
  return s;
}

// ---------------------------------------------------------------------------
// Canvas sign / label helpers
// ---------------------------------------------------------------------------
export function makeSignTexture(lines, opts = {}) {
  const w = opts.width || 512, h = opts.height || 160;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = opts.bg || '#13211d';
  x.fillRect(0, 0, w, h);
  if (opts.border) {
    x.strokeStyle = opts.border; x.lineWidth = 8;
    x.strokeRect(4, 4, w - 8, h - 8);
  }
  if (opts.accent) {
    x.fillStyle = opts.accent;
    x.fillRect(0, 0, 14, h);
  }
  const arr = Array.isArray(lines) ? lines : [lines];
  const baseSize = opts.fontSize || Math.floor(h * 0.42);
  arr.forEach((line, i) => {
    const isSub = i > 0 && arr.length > 1;
    x.font = isSub
      ? `600 ${opts.subSize || Math.floor(baseSize * 0.38)}px "JetBrains Mono", monospace`
      : `800 ${baseSize}px "Barlow Condensed", sans-serif`;
    x.fillStyle = isSub ? (opts.subColor || '#c9d3bd') : (opts.color || '#f4f0dd');
    x.textAlign = opts.align || 'left';
    x.textBaseline = 'middle';
    const px = (opts.align === 'center') ? w / 2 : (opts.padX ?? 42);
    const py = arr.length === 1 ? h / 2 + 2 : (i === 0 ? h * 0.38 : h * 0.73);
    x.fillText(line, px, py);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeSignPlane(lines, width, height, opts = {}) {
  const g = new THREE.Group();
  const tex = makeSignTexture(lines, { ...opts, width: 512, height: Math.round(512 * height / width) });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  g.add(front);
  const back = new THREE.Mesh(new THREE.BoxGeometry(width * 1.03, height * 1.06, 0.1), mat(0x18211f, { roughness: 0.7 }));
  back.position.z = -0.07;
  g.add(back);
  return g;
}

export function makeLabelSprite(title, sub, color = '#ffb02e') {
  const c = document.createElement('canvas');
  c.width = 640; c.height = 148;
  const x = c.getContext('2d');
  const r = 22;
  x.beginPath();
  x.roundRect(6, 14, 628, 118, r);
  x.fillStyle = 'rgba(7,15,17,0.86)';
  x.fill();
  x.lineWidth = 3;
  x.strokeStyle = 'rgba(255,255,255,0.14)';
  x.stroke();
  x.fillStyle = color;
  x.beginPath(); x.roundRect(24, 34, 10, 78, 5); x.fill();
  x.font = '800 48px "Barlow Condensed", sans-serif';
  x.fillStyle = '#f6f2df';
  x.textAlign = 'left'; x.textBaseline = 'middle';
  x.fillText(title, 52, 60);
  x.font = '600 22px "JetBrains Mono", monospace';
  x.fillStyle = '#a9bdb4';
  x.fillText(sub, 53, 102);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  spr.scale.set(8.6, 2.0, 1);
  spr.renderOrder = 12;
  return spr;
}

export function makeHazardTexture(c1 = '#e4a42f', c2 = '#16201e', rep = 2) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 32;
  const x = c.getContext('2d');
  x.fillStyle = c2; x.fillRect(0, 0, 128, 32);
  x.fillStyle = c1;
  for (let i = -32; i < 160; i += 48) {
    x.beginPath(); x.moveTo(i, 32); x.lineTo(i + 24, 32); x.lineTo(i + 56, 0); x.lineTo(i + 32, 0); x.closePath(); x.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rep, 1);
  return tex;
}

// ---------------------------------------------------------------------------
// Modular response vehicle
// ---------------------------------------------------------------------------
export function buildVehicleMesh(layout) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const wheels = [];
  const fans = [];
  const lensMats = [];
  const strobeMats = [];
  let turretHead = null;
  let beaconPos = null;

  layout.forEach((ch, idx) => {
    if (!ch || ch === '.') return;
    const col = idx % GRID_W, row = Math.floor(idx / GRID_W);
    const x = (col - (GRID_W - 1) / 2) * CELL;
    const z = ((GRID_H - 1) / 2 - row) * CELL;

    if (ch === 'W') {
      const steer = new THREE.Group();
      steer.position.set(x, 0.45, z);
      const spin = new THREE.Group();
      steer.add(spin);
      const tire = addMesh(spin, new THREE.CylinderGeometry(0.45, 0.45, 0.36, 14, 1), VM.tire, 0, 0, 0, 0, 0, Math.PI / 2);
      tire.castShadow = true;
      addMesh(spin, new THREE.CylinderGeometry(0.245, 0.245, 0.375, 12, 1), VM.rim, 0, 0, 0, 0, 0, Math.PI / 2);
      addMesh(spin, new THREE.CylinderGeometry(0.09, 0.09, 0.39, 8, 1), VM.dark, 0, 0, 0, 0, 0, Math.PI / 2);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        addMesh(spin, box(0.385, 0.055, 0.075), VM.dark, 0, Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0, 0, 0, false);
      }
      // axle stub reaching toward the hull
      const dir = col < 3 ? 1 : -1;
      addMesh(spin, new THREE.CylinderGeometry(0.08, 0.08, 0.34, 6), VM.dark, 0, 0, dir * 0.24, Math.PI / 2, 0, 0, false);
      root.add(steer);
      wheels.push({ steer, spin, front: row <= 4, x, z });
      return;
    }

    // dark mounting plate under every module
    addMesh(body, rbox(CELL * 0.9, 0.14, CELL * 0.9, 0.04), VM.under, x, 0.5, z);

    switch (ch) {
      case 'C': {
        addMesh(body, rbox(0.84, 0.56, 0.84, 0.09), VM.hull, x, 0.84, z);
        addMesh(body, rbox(0.62, 0.05, 0.62, 0.02), VM.hullTop, x, 1.14, z, 0, 0, 0, false);
        addMesh(body, box(0.5, 0.025, 0.09), VM.amber, x, 1.17, z + 0.22, 0, 0, 0, false);
        break;
      }
      case 'A': {
        addMesh(body, rbox(0.88, 0.6, 0.88, 0.07), VM.armor, x, 0.87, z);
        addMesh(body, rbox(0.72, 0.07, 0.72, 0.025), VM.armorTop, x, 1.2, z, 0, 0, 0, false);
        [[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]].forEach(([dx, dz]) => {
          addMesh(body, new THREE.CylinderGeometry(0.045, 0.05, 0.05, 6), VM.steel, x + dx, 1.255, z + dz, 0, 0, 0, false);
        });
        addMesh(body, box(0.12, 0.04, 0.45), VM.amber, x, 1.25, z, 0, 0, 0, false);
        break;
      }
      case 'E': {
        addMesh(body, rbox(0.82, 0.68, 0.82, 0.07), VM.dark, x, 0.92, z);
        addMesh(body, rbox(0.68, 0.17, 0.62, 0.06), VM.orange, x, 1.32, z, 0, 0, 0, false);
        for (let k = -1; k <= 1; k++) addMesh(body, box(0.52, 0.045, 0.075), VM.dark, x, 1.42, z + k * 0.17, 0, 0, 0, false);
        addMesh(body, new THREE.CylinderGeometry(0.055, 0.055, 0.5, 7), VM.steel, x + 0.39, 1.08, z - 0.12, 0, 0, 0, false);
        addMesh(body, new THREE.CylinderGeometry(0.09, 0.09, 0.09, 8), VM.steel, x - 0.18, 1.46, z - 0.18, 0, 0, 0, false);
        break;
      }
      case 'F': {
        addMesh(body, new THREE.CylinderGeometry(0.365, 0.365, 0.76, 14, 1), VM.red, x, 0.99, z, Math.PI / 2, 0, 0);
        addMesh(body, new THREE.CylinderGeometry(0.32, 0.32, 0.07, 12, 1), VM.redDark, x, 0.99, z + 0.39, Math.PI / 2, 0, 0, false);
        addMesh(body, new THREE.CylinderGeometry(0.32, 0.32, 0.07, 12, 1), VM.redDark, x, 0.99, z - 0.39, Math.PI / 2, 0, 0, false);
        [-0.21, 0.21].forEach((dz) => addMesh(body, box(0.86, 0.72, 0.085), VM.dark, x, 0.99, z + dz, 0, 0, 0, false));
        addMesh(body, new THREE.CylinderGeometry(0.075, 0.075, 0.07, 8), VM.amber, x + 0.15, 1.37, z + 0.18, 0, 0, 0, false);
        break;
      }
      case 'S': {
        addMesh(body, rbox(0.72, 0.22, 0.78, 0.07), VM.dark, x, 0.88, z);
        addMesh(body, rbox(0.64, 0.16, 0.6, 0.07), VM.seat, x, 1.06, z - 0.02);
        addMesh(body, rbox(0.64, 0.7, 0.18, 0.08), VM.seat, x, 1.38, z - 0.38);
        addMesh(body, rbox(0.32, 0.2, 0.15, 0.06), VM.seat, x, 1.84, z - 0.42);
        // Ranger driver
        const driver = new THREE.Group();
        driver.position.set(x, 1.12, z - 0.03);
        body.add(driver);
        addMesh(driver, rbox(0.36, 0.46, 0.26, 0.09), VM.khaki, 0, 0.25, 0);
        addMesh(driver, rbox(0.4, 0.3, 0.3, 0.09), VM.vest, 0, 0.34, -0.01);
        addMesh(driver, new THREE.SphereGeometry(0.15, 10, 8), VM.skin, 0, 0.66, 0.02);
        addMesh(driver, new THREE.CylinderGeometry(0.26, 0.28, 0.035, 12), VM.rangerHat, 0, 0.775, 0.02);
        addMesh(driver, new THREE.CylinderGeometry(0.13, 0.155, 0.12, 10), VM.rangerHat, 0, 0.85, 0.02);
        addMesh(driver, box(0.11, 0.11, 0.34), VM.khaki, -0.235, 0.34, 0.16, 0.45, 0, 0.14);
        addMesh(driver, box(0.11, 0.11, 0.34), VM.khaki, 0.235, 0.34, 0.16, 0.45, 0, -0.14);
        // steering wheel
        addMesh(body, new THREE.TorusGeometry(0.17, 0.032, 6, 14), VM.dark, x, 1.44, z + 0.36, -0.38, 0, 0, false);
        addMesh(body, new THREE.CylinderGeometry(0.025, 0.025, 0.3, 6), VM.dark, x, 1.28, z + 0.46, 1.2, 0, 0, false);
        break;
      }
      case 'B': {
        addMesh(body, rbox(0.78, 0.54, 0.8, 0.06), VM.dark, x, 0.87, z);
        addMesh(body, rbox(0.68, 0.06, 0.7, 0.02), VM.batteryTop, x, 1.17, z, 0, 0, 0, false);
        addMesh(body, new THREE.CylinderGeometry(0.065, 0.065, 0.13, 8), VM.medRed, x - 0.23, 1.255, z + 0.08, 0, 0, 0, false);
        addMesh(body, new THREE.CylinderGeometry(0.065, 0.065, 0.13, 8), VM.steel, x + 0.23, 1.255, z + 0.08, 0, 0, 0, false);
        addMesh(body, box(0.45, 0.035, 0.09), VM.dark, x, 1.215, z - 0.18, 0, 0, 0, false);
        addMesh(body, box(0.07, 0.06, 0.035), new THREE.MeshBasicMaterial({ color: 0x66ff9e }), x + 0.2, 1.01, z + 0.41, 0, 0, 0, false);
        break;
      }
      case 'L': {
        addMesh(body, rbox(0.6, 0.22, 0.6, 0.06), VM.dark, x, 1.04, z);
        addMesh(body, new THREE.CylinderGeometry(0.065, 0.075, 0.3, 7), VM.dark, x, 1.26, z - 0.05);
        addMesh(body, rbox(0.5, 0.36, 0.4, 0.11), VM.blueGrey, x, 1.5, z - 0.03);
        addMesh(body, box(0.46, 0.055, 0.08), VM.dark, x, 1.72, z - 0.06, 0, 0, 0, false);
        const lensMat = new THREE.MeshStandardMaterial({ color: 0xfff1bd, emissive: 0xffcf66, emissiveIntensity: 0.45, roughness: 0.25 });
        lensMats.push(lensMat);
        addMesh(body, new THREE.CylinderGeometry(0.16, 0.16, 0.075, 14), lensMat, x, 1.5, z + 0.19, Math.PI / 2, 0, 0, false);
        addMesh(body, new THREE.TorusGeometry(0.17, 0.035, 6, 14), VM.dark, x, 1.5, z + 0.215, 0, 0, 0, false);
        break;
      }
      case 'H': {
        addMesh(body, rbox(0.8, 0.24, 0.8, 0.06), VM.amber, x, 1.02, z);
        addMesh(body, box(0.06, 0.44, 0.5), VM.dark, x - 0.34, 1.34, z);
        addMesh(body, box(0.06, 0.44, 0.5), VM.dark, x + 0.34, 1.34, z);
        addMesh(body, new THREE.CylinderGeometry(0.16, 0.16, 0.58, 10), VM.steel, x, 1.34, z, 0, 0, Math.PI / 2);
        [-0.18, 0, 0.18].forEach((dx) => addMesh(body, new THREE.TorusGeometry(0.17, 0.032, 5, 10), VM.cable, x + dx, 1.34, z, 0, Math.PI / 2, 0, false));
        addMesh(body, new THREE.CylinderGeometry(0.025, 0.025, 0.44, 5), VM.steel, x, 1.08, z + 0.43, 0.45, 0, 0, false);
        addMesh(body, new THREE.TorusGeometry(0.105, 0.035, 6, 12, Math.PI * 1.55), VM.steel, x, 0.87, z + 0.5, 0, 0.2, 2.6, false);
        break;
      }
      case 'M': {
        addMesh(body, rbox(0.86, 0.66, 0.86, 0.08), VM.white, x, 0.9, z);
        addMesh(body, rbox(0.885, 0.1, 0.885, 0.03), VM.medRed, x, 0.64, z, 0, 0, 0, false);
        addMesh(body, box(0.48, 0.055, 0.15), VM.medRed, x, 1.25, z, 0, 0, 0, false);
        addMesh(body, box(0.15, 0.055, 0.48), VM.medRed, x, 1.25, z, 0, 0, 0, false);
        addMesh(body, box(0.07, 0.4, 0.52), VM.steel, x - 0.45, 1.0, z, 0, 0, 0, false);
        addMesh(body, box(0.07, 0.4, 0.52), VM.steel, x + 0.45, 1.0, z, 0, 0, 0, false);
        if (!beaconPos) {
          const strobeMat = new THREE.MeshStandardMaterial({ color: 0xffb02e, emissive: 0xff8a0f, emissiveIntensity: 2.2, roughness: 0.3 });
          strobeMats.push(strobeMat);
          addMesh(body, new THREE.CylinderGeometry(0.075, 0.09, 0.08, 8), VM.dark, x + 0.28, 1.28, z - 0.28, 0, 0, 0, false);
          addMesh(body, new THREE.CylinderGeometry(0.07, 0.08, 0.14, 8), strobeMat, x + 0.28, 1.39, z - 0.28, 0, 0, 0, false);
          addMesh(body, new THREE.SphereGeometry(0.075, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), strobeMat, x + 0.28, 1.46, z - 0.28, 0, 0, 0, false);
        }
        break;
      }
      case 'T': {
        addMesh(body, new THREE.CylinderGeometry(0.34, 0.38, 0.16, 12), VM.dark, x, 1.1, z);
        addMesh(body, new THREE.CylinderGeometry(0.14, 0.18, 0.26, 8), VM.steel, x, 1.29, z);
        turretHead = new THREE.Group();
        turretHead.position.set(x, 1.5, z);
        body.add(turretHead);
        addMesh(turretHead, rbox(0.5, 0.28, 0.64, 0.09), VM.blueGrey, 0, 0, 0.04);
        addMesh(turretHead, rbox(0.3, 0.08, 0.4, 0.03), VM.armorTop, 0, 0.17, 0.04);
        [-0.13, 0.13].forEach((dx) => {
          addMesh(turretHead, new THREE.CylinderGeometry(0.052, 0.062, 0.68, 8), VM.dark, dx, 0.03, 0.44, Math.PI / 2, 0, 0);
          addMesh(turretHead, new THREE.CylinderGeometry(0.066, 0.066, 0.075, 8), VM.cyan, dx, 0.03, 0.78, Math.PI / 2, 0, 0, false);
        });
        addMesh(turretHead, box(0.11, 0.11, 0.26), VM.dark, 0.13, 0.23, 0.08, 0, 0, 0, false);
        addMesh(turretHead, new THREE.SphereGeometry(0.05, 8, 6), VM.medRed, 0.13, 0.23, 0.22, 0, 0, 0, false);
        addMesh(turretHead, new THREE.CylinderGeometry(0.12, 0.12, 0.15, 10), VM.amber, -0.33, 0.0, -0.02, 0, 0, Math.PI / 2);
        addMesh(turretHead, new THREE.CylinderGeometry(0.018, 0.018, 0.45, 5), VM.dark, -0.18, 0.4, -0.15, 0, 0, 0, false);
        break;
      }
      case 'R': {
        addMesh(body, rbox(0.8, 0.4, 0.8, 0.08), VM.blueGrey, x, 0.96, z);
        addMesh(body, box(0.82, 0.05, 0.2), VM.cyan, x, 1.18, z - 0.28, 0, 0, 0, false);
        addMesh(body, new THREE.TorusGeometry(0.3, 0.055, 6, 16), VM.dark, x, 1.19, z + 0.06, Math.PI / 2, 0, 0, false);
        const fan = new THREE.Group();
        fan.position.set(x, 1.18, z + 0.06);
        body.add(fan);
        for (let k = 0; k < 4; k++) {
          const blade = addMesh(fan, box(0.5, 0.024, 0.085), VM.steel, 0, 0, 0, 0, 0, 0, false);
          blade.rotation.y = (k / 4) * Math.PI + 0.25;
        }
        addMesh(fan, new THREE.CylinderGeometry(0.07, 0.07, 0.06, 8), VM.amber, 0, 0.02, 0, 0, 0, 0, false);
        fans.push(fan);
        break;
      }
      default: {
        addMesh(body, rbox(0.84, 0.56, 0.84, 0.09), VM.hull, x, 0.84, z);
      }
    }
  });

  // Headlight beam for stormy weather
  const spot = new THREE.SpotLight(0xffe2a8, 0, 46, Math.PI * 0.27, 0.7, 1.2);
  spot.position.set(0, 1.55, 3.4);
  spot.target.position.set(0, 0.1, 22);
  root.add(spot, spot.target);

  root.traverse((o) => { if (o.isMesh) { o.frustumCulled = true; } });
  return { root, body, wheels, fans, lensMats, strobeMats, turretHead, spot };
}

// ---------------------------------------------------------------------------
// Dinosaurs
// ---------------------------------------------------------------------------
function dinoCommonParts() {
  return {
    tails: [], legs: [], neck: [], jaws: [], eyes: [],
  };
}

function bipedBody(P, opts) {
  const { bodyMat, darkMat, bellyMat, chestZ, size, tailLens, tailRad, bodyScale } = opts;
  const body = new THREE.Group();
  P.bodyPivot.add(body);
  const [bx, by, bz] = bodyScale;
  addMesh(body, new THREE.SphereGeometry(1, 10, 8), bodyMat, 0, 0, -0.1 * size, 0, 0, 0).scale.set(bx, by, bz);
  addMesh(body, new THREE.SphereGeometry(1, 9, 6), bellyMat, 0, -by * 0.42, -0.08 * size, 0, 0, 0, false).scale.set(bx * 0.76, by * 0.64, bz * 0.82);
  addMesh(body, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, by * 0.12, chestZ, 0, 0, 0).scale.set(bx * 0.88, by * 0.92, bz * 0.62);
  // back stripes / ridge plates
  for (let i = 0; i < 4; i++) {
    addMesh(body, box(bx * 0.9 - i * 0.04, 0.07 * size, bz * 0.11), darkMat, 0, by * 0.94, chestZ * 0.7 - i * bz * 0.48, 0, 0, 0, false);
  }
  // tail chain
  let parent = P.bodyPivot;
  let zOff = -bz * 0.9 - 0.1 * size;
  tailLens.forEach((len, i) => {
    const pivot = new THREE.Group();
    pivot.position.set(0, i === 0 ? 0.05 * size : -0.03 * size, i === 0 ? zOff : -tailLens[i - 1]);
    parent.add(pivot);
    const r0 = tailRad[i], r1 = tailRad[i + 1];
    addMesh(pivot, new THREE.SphereGeometry(1, 7, 5), i % 2 ? darkMat : bodyMat, 0, 0, -len * 0.48, 0, 0, 0).scale.set((r0 + r1) * 0.5, (r0 + r1) * 0.44, len * 0.64);
    P.tails.push({ pivot, baseY: 0, i });
    parent = pivot;
  });
}

function addBipedLeg(P, x, parentY, thighMat, darkMat, clawMat, dims) {
  const hip = new THREE.Group();
  hip.position.set(x, parentY, dims.hipZ);
  P.bodyPivot.add(hip);
  addMesh(hip, new THREE.SphereGeometry(1, 8, 6), thighMat, 0, -dims.thighY, dims.thighZ, 0.16, 0, 0).scale.set(dims.thighR, dims.thighLen, dims.thighD);
  // stripes on thigh
  addMesh(hip, box(dims.thighR * 0.5, dims.thighLen * 1.1, dims.thighD * 0.5), darkMat, 0, -dims.thighY, dims.thighZ, 0.16, 0, 0, false);
  const knee = new THREE.Group();
  knee.position.set(0, dims.kneeY, dims.kneeZ);
  hip.add(knee);
  addMesh(knee, new THREE.SphereGeometry(dims.kneeR, 8, 6), darkMat, 0, 0, 0, 0, 0, 0, false);
  addMesh(knee, box(dims.shinW, dims.shinLen, dims.shinD), thighMat, 0, -dims.shinLen * 0.48, 0.03 * dims.shinLen);
  addMesh(knee, box(dims.shinW * 0.72, dims.shinLen * 0.8, dims.shinD * 0.6), darkMat, 0, -dims.shinLen * 0.5, -dims.shinD * 0.2, 0, 0, 0, false);
  const ankle = new THREE.Group();
  ankle.position.set(0, dims.ankleY, 0);
  knee.add(ankle);
  addMesh(ankle, new RoundedBoxGeometry(dims.footW, dims.footH, dims.footL, 2, dims.footH * 0.3), thighMat, 0, -dims.footDrop, dims.footL * 0.28);
  [-0.3, 0, 0.3].forEach((f) => {
    addMesh(ankle, new THREE.ConeGeometry(dims.clawR, dims.clawL, 5), clawMat, f * dims.footW, -dims.footDrop - dims.footH * 0.1, dims.footL * 0.72, Math.PI / 2, 0, 0, false);
  });
  P.legs.push({ hip, knee, ankle, side: Math.sign(x) });
}

function buildTRex(def) {
  const group = new THREE.Group();
  const rig = new THREE.Group();
  group.add(rig);
  const P = dinoCommonParts();
  P.kind = 'biped'; P.baseY = 3.05; P.stride = 1.5; P.radius = 2.6; P.eyeH = 4.9;
  const bodyMat = flat(0x4c6037), darkMat = flat(0x2c3c26), bellyMat = flat(0xb7a06c);
  const teethMat = flat(0xefe4c6, { roughness: 0.5 }), clawMat = flat(0x2e2920), mouthMat = flat(0x8d3e44);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffcf47, emissive: 0xffa21f, emissiveIntensity: 2.4, roughness: 0.3 });
  P.eyeMat = eyeMat;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = P.baseY;
  rig.add(bodyPivot);
  P.bodyPivot = bodyPivot;
  bipedBody(P, { bodyMat, darkMat, bellyMat, chestZ: 1.45, size: 1, tailLens: [1.12, 1.05, 0.95, 0.85, 0.74], tailRad: [0.72, 0.62, 0.5, 0.38, 0.27, 0.15], bodyScale: [1.38, 1.26, 2.1] });

  // neck + head
  const neck = new THREE.Group();
  neck.position.set(0, 0.45, 2.2);
  bodyPivot.add(neck);
  addMesh(neck, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, 0.3, 0.34, -0.5, 0, 0).scale.set(0.74, 0.95, 0.8);
  const head = new THREE.Group();
  head.position.set(0, 0.78, 1.02);
  neck.add(head);
  addMesh(head, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, 0, 0.18).scale.set(0.68, 0.62, 0.82);
  addMesh(head, new RoundedBoxGeometry(1.02, 0.56, 1.2, 2, 0.14), bodyMat, 0, 0.03, 0.96, -0.04, 0, 0);
  addMesh(head, new RoundedBoxGeometry(0.86, 0.11, 1.1, 2, 0.05), darkMat, 0, 0.27, 0.88, -0.04, 0, 0, false);
  [-1, 1].forEach((s) => {
    addMesh(head, new RoundedBoxGeometry(0.3, 0.2, 0.48, 2, 0.07), darkMat, s * 0.37, 0.36, 0.58, 0.12, s * 0.15, s * -0.12);
    addMesh(head, new THREE.SphereGeometry(0.105, 8, 6), eyeMat, s * 0.51, 0.24, 0.69, 0, 0, 0, false);
    addMesh(head, new THREE.SphereGeometry(0.055, 6, 5), flat(0x16120d), s * 0.555, 0.265, 0.74, 0, 0, 0, false);
    addMesh(head, box(0.12, 0.035, 0.16), flat(0x1d2318), s * 0.26, 0.22, 1.48, 0, 0, 0, false);
    for (let i = 0; i < 4; i++) {
      addMesh(head, new THREE.ConeGeometry(0.055 + (i === 1 ? 0.018 : 0), 0.26, 5), teethMat, s * (0.4 - i * 0.045), -0.27, 0.68 + i * 0.26, Math.PI, 0, 0, false);
    }
  });
  addMesh(head, new THREE.ConeGeometry(0.075, 0.2, 4), darkMat, 0, 0.36, 0.24, 0.25, 0, 0, false);

  const jaw = new THREE.Group();
  jaw.position.set(0, -0.25, 0.26);
  head.add(jaw);
  addMesh(jaw, new RoundedBoxGeometry(0.76, 0.24, 1.62, 2, 0.08), bodyMat, 0, -0.1, 0.78, 0.03, 0, 0);
  addMesh(jaw, new RoundedBoxGeometry(0.66, 0.1, 1.45, 2, 0.04), bellyMat, 0, -0.23, 0.76, 0.03, 0, 0, false);
  addMesh(jaw, new THREE.SphereGeometry(1, 7, 5), mouthMat, 0, -0.02, 0.6, 0, 0, 0, false).scale.set(0.25, 0.06, 0.6);
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 4; i++) {
      addMesh(jaw, new THREE.ConeGeometry(0.05 + (i === 2 ? 0.012 : 0), 0.22, 5), teethMat, s * (0.33 - i * 0.035), 0.06, 0.58 + i * 0.25, 0, 0, 0, false);
    }
  });
  P.jaws.push({ mesh: jaw, base: 0.02 });
  P.neck.push(neck);
  P.head = head; P.neckBase = neck;

  // tiny arms
  [-1, 1].forEach((s) => {
    const arm = new THREE.Group();
    arm.position.set(s * 1.22, 0.18, 1.72);
    bodyPivot.add(arm);
    addMesh(arm, new RoundedBoxGeometry(0.22, 0.2, 0.5, 2, 0.06), bodyMat, 0, -0.04, 0.15, 0.35, s * -0.25, 0);
    addMesh(arm, new RoundedBoxGeometry(0.16, 0.16, 0.36, 2, 0.05), darkMat, 0, -0.22, 0.36, 0.7, 0, 0);
    [-0.06, 0.06].forEach((dx) => addMesh(arm, new THREE.ConeGeometry(0.035, 0.17, 4), clawMat, dx, -0.36, 0.52, 1.9, 0, 0, false));
  });

  // legs
  [-1, 1].forEach((s) => addBipedLeg(P, s * 0.93, -0.05, bodyMat, darkMat, clawMat, {
    hipZ: -0.4, thighY: 0.5, thighZ: 0.13, thighR: 0.63, thighLen: 1.02, thighD: 0.82,
    kneeY: -1.32, kneeZ: 0.1, kneeR: 0.27, shinW: 0.4, shinLen: 1.3, shinD: 0.5,
    ankleY: -1.22, footW: 0.6, footH: 0.32, footL: 1.05, footDrop: 0.3, clawR: 0.085, clawL: 0.36,
  }));
  P.legs[0].hip.rotation.x = 0;
  group.userData.parts = P;
  group.userData.kind = 'trex';
  return group;
}

function buildRaptor(def) {
  const variant = def.variant || 0;
  const colors = [
    { body: 0x506b7d, dark: 0x2d3e4c, belly: 0xcfd9d2, accent: 0xe9e2cc },
    { body: 0x3e6654, dark: 0x223c32, belly: 0xd3c99e, accent: 0xe2b64e },
    { body: 0x7c5d39, dark: 0x47341f, belly: 0xdccba4, accent: 0xd8673a },
  ][variant % 3];
  const group = new THREE.Group();
  const rig = new THREE.Group();
  group.add(rig);
  const P = dinoCommonParts();
  P.kind = 'biped'; P.baseY = 1.24; P.stride = 3.2; P.radius = 0.9; P.eyeH = 2.1;
  const bodyMat = flat(colors.body), darkMat = flat(colors.dark), bellyMat = flat(colors.belly), accentMat = flat(colors.accent, { roughness: 0.7 });
  const teethMat = flat(0xf0e7cd, { roughness: 0.5 }), clawMat = flat(0x27231b), mouthMat = flat(0x8b3e46);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffd34d, emissive: 0xffb020, emissiveIntensity: 2.2, roughness: 0.3 });
  P.eyeMat = eyeMat;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = P.baseY;
  rig.add(bodyPivot);
  P.bodyPivot = bodyPivot;
  bipedBody(P, { bodyMat, darkMat, bellyMat, chestZ: 0.62, size: 0.45, tailLens: [0.6, 0.56, 0.5, 0.44, 0.38, 0.3], tailRad: [0.23, 0.2, 0.165, 0.13, 0.1, 0.065, 0.03], bodyScale: [0.44, 0.5, 0.88] });

  const neck = new THREE.Group();
  neck.position.set(0, 0.26, 0.88);
  bodyPivot.add(neck);
  addMesh(neck, new THREE.SphereGeometry(1, 8, 6), bodyMat, 0, 0.23, 0.16, -0.35, 0, 0).scale.set(0.22, 0.42, 0.24);
  const head = new THREE.Group();
  head.position.set(0, 0.5, 0.28);
  neck.add(head);
  addMesh(head, new THREE.SphereGeometry(1, 8, 6), bodyMat, 0, 0.04, 0.1).scale.set(0.26, 0.25, 0.34);
  addMesh(head, new RoundedBoxGeometry(0.22, 0.19, 0.46, 2, 0.05), bodyMat, 0, 0.02, 0.42, 0.02, 0, 0);
  addMesh(head, new RoundedBoxGeometry(0.2, 0.06, 0.38, 2, 0.02), accentMat, 0, 0.13, 0.36, 0, 0, 0, false);
  [-1, 1].forEach((s) => {
    addMesh(head, new THREE.SphereGeometry(0.06, 7, 5), eyeMat, s * 0.205, 0.11, 0.24, 0, 0, 0, false);
    addMesh(head, new THREE.SphereGeometry(0.03, 5, 4), flat(0x10100c), s * 0.24, 0.12, 0.27, 0, 0, 0, false);
    for (let i = 0; i < 3; i++) addMesh(head, new THREE.ConeGeometry(0.025, 0.11, 4), teethMat, s * 0.09, -0.08, 0.33 + i * 0.13, Math.PI, 0, 0, false);
    // swept-back crest feathers
    addMesh(head, new THREE.ConeGeometry(0.075, 0.46, 4), accentMat, s * 0.14, 0.25, -0.16, -1.02, 0, s * 0.28, false);
  });
  const jaw = new THREE.Group();
  jaw.position.set(0, -0.09, 0.2);
  head.add(jaw);
  addMesh(jaw, new RoundedBoxGeometry(0.18, 0.09, 0.48, 2, 0.03), bodyMat, 0, -0.03, 0.26);
  addMesh(jaw, new THREE.SphereGeometry(1, 6, 4), mouthMat, 0, 0.0, 0.22, 0, 0, 0, false).scale.set(0.07, 0.025, 0.2);
  P.jaws.push({ mesh: jaw, base: 0.03 });
  P.neck.push(neck); P.head = head; P.neckBase = neck;

  // feathered arms
  [-1, 1].forEach((s) => {
    const arm = new THREE.Group();
    arm.position.set(s * 0.4, 0.08, 0.58);
    bodyPivot.add(arm);
    addMesh(arm, new RoundedBoxGeometry(0.1, 0.1, 0.28, 2, 0.03), bodyMat, 0, -0.03, 0.1, 0.45, s * -0.18, 0);
    addMesh(arm, new RoundedBoxGeometry(0.085, 0.085, 0.24, 2, 0.03), darkMat, 0, -0.15, 0.27, 0.85, 0, 0);
    [-0.1, 0, 0.1].forEach((dx) => addMesh(arm, new THREE.ConeGeometry(0.02, 0.13, 4), clawMat, dx, -0.25, 0.38, 1.9, 0, 0, false));
    for (let k = 0; k < 3; k++) addMesh(arm, new THREE.ConeGeometry(0.055, 0.3, 4), accentMat, s * 0.03, -0.08, -0.04 - k * 0.07, -0.9 - k * 0.1, 0, s * 0.15, false);
  });

  [-1, 1].forEach((s) => addBipedLeg(P, s * 0.32, -0.05, bodyMat, darkMat, clawMat, {
    hipZ: -0.12, thighY: 0.2, thighZ: 0.08, thighR: 0.24, thighLen: 0.43, thighD: 0.36,
    kneeY: -0.46, kneeZ: 0.13, kneeR: 0.12, shinW: 0.13, shinLen: 0.5, shinD: 0.17,
    ankleY: -0.43, footW: 0.2, footH: 0.11, footL: 0.45, footDrop: 0.12, clawR: 0.035, clawL: 0.17,
  }));
  // raised sickle claw on inner toes
  P.legs.forEach((leg) => {
    const s = leg.side;
    addMesh(leg.ankle, new THREE.ConeGeometry(0.035, 0.2, 5), clawMat, -s * 0.13, 0.06, 0.08, 2.5, 0, s * 0.2, false);
  });

  group.userData.parts = P;
  group.userData.kind = 'raptor';
  return group;
}

function buildTrike(def) {
  const group = new THREE.Group();
  const rig = new THREE.Group();
  group.add(rig);
  const P = dinoCommonParts();
  P.kind = 'quad'; P.baseY = 1.62; P.stride = 1.8; P.radius = 1.8; P.eyeH = 3.6;
  const bodyMat = flat(0x73714f), darkMat = flat(0x4b4b36), bellyMat = flat(0xb9a67a), frillMat = flat(0xb56c3e), frillRim = flat(0x6e3c31), hornMat = flat(0xe4d6ae, { roughness: 0.55 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffcf52, emissive: 0xffa420, emissiveIntensity: 1.6, roughness: 0.3 });
  P.eyeMat = eyeMat;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = P.baseY;
  rig.add(bodyPivot);
  P.bodyPivot = bodyPivot;
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 10, 8), bodyMat, 0, 0, -0.22).scale.set(0.96, 0.9, 1.5);
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, 0.22, 0.4).scale.set(1.0, 1.02, 0.95);
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 8, 6), bellyMat, 0, -0.42, -0.15, 0, 0, 0, false).scale.set(0.72, 0.6, 1.24);
  // back markings
  for (let i = 0; i < 4; i++) addMesh(bodyPivot, box(0.22, 0.08, 0.55), darkMat, (i % 2 ? 0.32 : -0.3), 0.9, 1.0 - i * 0.62, 0, 0.12, 0.06, false);
  // tail
  let parent = bodyPivot, len = 0.72;
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group();
    p.position.set(0, i === 0 ? 0.05 : 0, i === 0 ? -1.62 : -len);
    parent.add(p);
    const r0 = 0.46 - i * 0.1, r1 = 0.36 - i * 0.1;
    addMesh(p, new THREE.SphereGeometry(1, 7, 5), i % 2 ? darkMat : bodyMat, 0, 0, -len * 0.48).scale.set(r0, r0 * 0.85, len * 0.72);
    P.tails.push({ pivot: p, baseY: 0, i });
    parent = p;
    len *= 0.86;
  }

  // frill + head
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.42, 1.18);
  bodyPivot.add(headPivot);
  const frill = addMesh(headPivot, new THREE.CylinderGeometry(1.22, 1.1, 0.16, 16, 1), frillMat, 0, 0.42, 0.06, Math.PI / 2, 0, 0);
  frill.scale.set(1.0, 1.04, 1.1);
  addMesh(headPivot, new THREE.TorusGeometry(1.11, 0.1, 6, 20), frillRim, 0, 0.42, 0.16, 0, 0, 0, false).scale.set(1.0, 1.04, 1.0);
  for (let k = 0; k < 7; k++) {
    const a = 0.35 + (k / 6) * (Math.PI - 0.7);
    addMesh(headPivot, new THREE.ConeGeometry(0.12, 0.34, 5), hornMat, Math.cos(a) * 1.22, 0.42 + Math.sin(a) * 1.27, 0.14, 0, 0, a - Math.PI / 2, false);
  }
  // dark eye-spot markings on frill
  [-0.45, 0.45].forEach((dx) => addMesh(headPivot, new THREE.CylinderGeometry(0.22, 0.22, 0.02, 10), darkMat, dx, 0.72, 0.16, Math.PI / 2, 0, 0, false));
  // skull
  addMesh(headPivot, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, 0.08, 0.68).scale.set(0.63, 0.58, 0.8);
  addMesh(headPivot, new THREE.ConeGeometry(0.3, 0.66, 6), hornMat, 0, -0.1, 1.42, Math.PI / 2 + 0.12, 0, 0);
  addMesh(headPivot, new THREE.ConeGeometry(0.2, 0.42, 6), darkMat, 0, -0.16, 1.5, Math.PI / 2 + 0.22, 0, 0, false).scale.set(0.9, 1, 0.5);
  [-1, 1].forEach((s) => {
    addMesh(headPivot, new THREE.ConeGeometry(0.125, 1.05, 7), hornMat, s * 0.43, 0.5, 0.76, 1.02, 0, s * -0.24);
    addMesh(headPivot, new THREE.ConeGeometry(0.09, 0.38, 6), hornMat, s * 0.56, 0.06, 0.7, 0.9, 0, s * -0.7);
    addMesh(headPivot, new THREE.SphereGeometry(0.082, 8, 6), eyeMat, s * 0.5, 0.2, 0.93, 0, 0, 0, false);
    addMesh(headPivot, new THREE.SphereGeometry(0.045, 6, 5), flat(0x14110c), s * 0.53, 0.21, 0.97, 0, 0, 0, false);
  });
  P.head = headPivot; P.neck.push(headPivot);

  // four legs
  [[-0.66, 0.78], [0.66, 0.78], [-0.68, -0.95], [0.68, -0.95]].forEach(([lx, lz], i) => {
    const hip = new THREE.Group();
    hip.position.set(lx, -0.1, lz);
    bodyPivot.add(hip);
    addMesh(hip, new THREE.SphereGeometry(1, 7, 5), bodyMat, 0, -0.25, 0).scale.set(0.31, 0.48, 0.37);
    addMesh(hip, new THREE.CylinderGeometry(0.23, 0.29, 0.72, 8, 1), darkMat, 0, -0.84, 0);
    addMesh(hip, new THREE.CylinderGeometry(0.31, 0.33, 0.24, 9, 1), bodyMat, 0, -1.29, 0.04);
    [-1, 0, 1].forEach((t) => addMesh(hip, new THREE.ConeGeometry(0.075, 0.18, 5), hornMat, t * 0.16, -1.39, 0.3, Math.PI / 2, 0, 0, false));
    P.legs.push({ hip, side: i < 2 ? 1 : -1, front: i < 2, baseY: 0 });
  });

  group.userData.parts = P;
  group.userData.kind = 'trike';
  return group;
}

function buildBrachio(def) {
  const group = new THREE.Group();
  const rig = new THREE.Group();
  group.add(rig);
  const P = dinoCommonParts();
  P.kind = 'brachio'; P.baseY = 4.5; P.stride = 0.9; P.radius = 2.8; P.eyeH = 11.2;
  const bodyMat = flat(0x627b75), darkMat = flat(0x435957), bellyMat = flat(0xb5b39b), spotMat = flat(0x4e6661), nailMat = flat(0xd4c8a2);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1610, roughness: 0.35, emissive: 0x0, emissiveIntensity: 0 });
  P.eyeMat = eyeMat;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = P.baseY;
  rig.add(bodyPivot);
  P.bodyPivot = bodyPivot;
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 11, 8), bodyMat, 0, 0.1, -0.25).scale.set(1.78, 1.62, 2.78);
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 10, 7), bodyMat, 0, 0.55, 1.72).scale.set(1.42, 1.48, 1.42);
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 9, 6), bellyMat, 0, -0.6, -0.15, 0, 0, 0, false).scale.set(1.38, 1.02, 2.3);
  // darker spots
  [[0.8, 1.25, 0.4, 0.5], [-0.9, 1.15, -0.5, 0.6], [0.45, 1.45, -1.5, 0.48], [-0.6, 1.3, 1.3, 0.42], [1.1, 0.8, 2.5, 0.36], [-1.2, 0.75, 2.1, 0.4]].forEach(([sx, sy, sz, sr]) => {
    addMesh(bodyPivot, new THREE.SphereGeometry(sr, 6, 4), spotMat, sx, sy, sz, 0, 0, 0, false).scale.set(1, 0.28, 1.15);
  });
  // tail
  let parent = bodyPivot, len = 1.05;
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Group();
    p.position.set(0, i === 0 ? 0.15 : -0.02, i === 0 ? -2.78 : -len);
    parent.add(p);
    const r0 = 0.72 - i * 0.13, r1 = 0.58 - i * 0.13;
    addMesh(p, new THREE.SphereGeometry(1, 7, 5), i % 2 ? spotMat : bodyMat, 0, 0, -len * 0.48).scale.set(r0, r0 * 0.82, len * 0.68);
    P.tails.push({ pivot: p, baseY: 0, i });
    parent = p;
    len *= 0.9;
  }
  // legs
  [[-1.1, 1.78], [1.1, 1.78], [-1.14, -1.55], [1.14, -1.55]].forEach(([lx, lz], i) => {
    const hip = new THREE.Group();
    hip.position.set(lx, -0.1, lz);
    bodyPivot.add(hip);
    addMesh(hip, new THREE.SphereGeometry(1, 8, 6), bodyMat, 0, 0, 0).scale.set(0.53, 0.65, 0.55);
    addMesh(hip, new THREE.CylinderGeometry(0.35, 0.43, 2.05, 8, 1), bodyMat, 0, -1.05, 0);
    addMesh(hip, new THREE.CylinderGeometry(0.27, 0.33, 2.0, 8, 1), darkMat, 0, -3.02, 0);
    addMesh(hip, new THREE.CylinderGeometry(0.42, 0.46, 0.32, 9, 1), bodyMat, 0, -4.12, 0.06);
    [-1, 0, 1].forEach((t) => addMesh(hip, new THREE.ConeGeometry(0.085, 0.2, 5), nailMat, t * 0.2, -4.23, 0.38, Math.PI / 2, 0, 0, false));
    P.legs.push({ hip, side: i % 2 ? 1 : -1, front: i < 2, phase: i === 0 || i === 3 ? 0 : Math.PI });
  });
  // neck chain
  let nParent = bodyPivot;
  const radii = [0.62, 0.5, 0.405, 0.325, 0.26, 0.21];
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Group();
    p.position.set(0, i === 0 ? 1.45 : 0.98, i === 0 ? 2.55 : 0.0);
    if (i === 0) p.rotation.x = 0.52; else p.rotation.x = -0.085;
    nParent.add(p);
    addMesh(p, new THREE.CylinderGeometry(radii[i + 1] * 0.95, radii[i], 1.04, 8, 1), bodyMat, 0, 0.5, 0);
    addMesh(p, new THREE.SphereGeometry(radii[i + 1] * 1.02, 7, 5), bodyMat, 0, 0.98, 0, 0, 0, 0, false);
    P.neck.push(p);
    nParent = p;
  }
  const head = new THREE.Group();
  head.position.set(0, 1.0, 0);
  nParent.add(head);
  addMesh(head, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, 0.1, 0.16).scale.set(0.36, 0.29, 0.52);
  addMesh(head, new RoundedBoxGeometry(0.46, 0.3, 0.68, 2, 0.1), bodyMat, 0, 0.0, 0.46, 0.08, 0, 0);
  addMesh(head, new THREE.SphereGeometry(1, 8, 5), bodyMat, 0, 0.33, 0.08).scale.set(0.28, 0.22, 0.28);
  addMesh(head, new THREE.SphereGeometry(1, 7, 5), flat(0x3c504d), 0, 0.08, 0.76, 0, 0, 0, false).scale.set(0.16, 0.1, 0.1);
  [-1, 1].forEach((s) => {
    addMesh(head, new THREE.SphereGeometry(0.06, 7, 5), eyeMat, s * 0.29, 0.16, 0.3, 0, 0, 0, false);
    addMesh(head, new THREE.SphereGeometry(0.025, 5, 4), flat(0x0d0d0b), s * 0.305, 0.18, 0.33, 0, 0, 0, false);
    addMesh(head, box(0.05, 0.035, 0.1), flat(0x26302d), s * 0.16, 0.13, 0.76, 0, 0, 0, false);
  });
  P.head = head;

  group.userData.parts = P;
  group.userData.kind = 'brachio';
  return group;
}

function buildStego(def) {
  const group = new THREE.Group();
  const rig = new THREE.Group();
  group.add(rig);
  const P = dinoCommonParts();
  P.kind = 'stego'; P.baseY = 1.55; P.stride = 2.4; P.radius = 1.25; P.eyeH = 2.3;
  const tints = [
    { body: 0x69744b, dark: 0x454f32, belly: 0xb9ac7e },
    { body: 0x74674a, dark: 0x4b4230, belly: 0xc4b184 },
  ];
  const tint = tints[(def.variant || 0) % tints.length];
  const bodyMat = flat(tint.body), darkMat = flat(tint.dark), bellyMat = flat(tint.belly);
  const plateMat = flat(0xb05f36, { roughness: 0.72 }), plateDark = flat(0x8a3e2a, { roughness: 0.8 });
  const spikeMat = flat(0xdacb9f, { roughness: 0.6 }), clawMat = flat(0x2e2a20);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffcf52, emissive: 0xffa420, emissiveIntensity: 1.4, roughness: 0.3 });
  P.eyeMat = eyeMat;

  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = P.baseY;
  rig.add(bodyPivot);
  P.bodyPivot = bodyPivot;

  // Arched barrel body + raised hip hump
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 10, 8), bodyMat, 0, 0, -0.18).scale.set(0.9, 0.82, 1.5);
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 9, 7), bodyMat, 0, 0.3, 0.34).scale.set(0.95, 0.98, 0.94);
  addMesh(bodyPivot, new THREE.SphereGeometry(1, 8, 6), bellyMat, 0, -0.4, -0.1, 0, 0, 0, false).scale.set(0.7, 0.56, 1.25);
  // markings on flanks
  [[-0.74, 0.15, 0.45], [0.74, 0.2, -0.35], [-0.7, 0.05, -0.9], [0.72, 0.1, 0.85]].forEach(([x, y, z]) => {
    addMesh(bodyPivot, new THREE.SphereGeometry(1, 6, 4), darkMat, x, y, z, 0, 0, 0, false).scale.set(0.12, 0.28, 0.42);
  });

  // Two staggered rows of dorsal plates
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const h = 0.62 + Math.sin(t * Math.PI) * 0.62 + (i % 2 ? -0.1 : 0.06);
    const z = 1.12 - i * 0.38;
    const y = 0.86 + Math.sin(t * Math.PI) * 0.36 - Math.abs(i / 8 - 0.52) * 0.36;
    const x = (i % 2 ? 1 : -1) * 0.17;
    const plate = addMesh(bodyPivot, new THREE.ConeGeometry(0.4, h, 4), i % 2 ? plateDark : plateMat, x, y + h / 2, z, 0, Math.PI / 4, 0);
    plate.scale.set(0.24, 1, 1.22);
    addMesh(bodyPivot, box(0.05, h * 0.72, 0.05), plateDark, x, y + h * 0.46, z, 0, 0, 0, false);
  }

  // Tail with thagomizer spikes
  let parent = bodyPivot;
  let len = 0.95;
  const tailPivots = [];
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Group();
    p.position.set(0, i === 0 ? 0.02 : -0.02, i === 0 ? -1.55 : -len);
    parent.add(p);
    const r0 = 0.58 - i * 0.1, r1 = 0.48 - i * 0.1;
    addMesh(p, new THREE.SphereGeometry(1, 7, 5), i % 2 ? darkMat : bodyMat, 0, 0, -len * 0.48).scale.set((r0 + r1) * 0.5, (r0 + r1) * 0.44, len * 0.7);
    P.tails.push({ pivot: p, baseY: 0, i });
    tailPivots.push(p);
    parent = p;
    len *= 0.86;
  }
  const tip = tailPivots[2];
  [-1, 1].forEach((s) => {
    addMesh(tip, new THREE.ConeGeometry(0.11, 0.85, 5), spikeMat, s * 0.32, 0.24, -0.22, 0.35, 0, s * -1.05);
    addMesh(tip, new THREE.ConeGeometry(0.085, 0.62, 5), spikeMat, s * 0.24, 0.12, -0.62, 0.35, 0, s * -1.15, false);
  });

  // Small low-slung head on a short neck
  const neck = new THREE.Group();
  neck.position.set(0, 0.12, 1.28);
  bodyPivot.add(neck);
  addMesh(neck, new THREE.SphereGeometry(1, 8, 6), bodyMat, 0, 0.02, 0.28, 0.35, 0, 0).scale.set(0.28, 0.32, 0.5);
  const head = new THREE.Group();
  head.position.set(0, -0.06, 0.7);
  neck.add(head);
  addMesh(head, new THREE.SphereGeometry(1, 8, 6), bodyMat, 0, 0, 0.05).scale.set(0.34, 0.29, 0.42);
  addMesh(head, new RoundedBoxGeometry(0.36, 0.25, 0.55, 2, 0.08), bodyMat, 0, -0.02, 0.42, 0.08, 0, 0);
  addMesh(head, new THREE.ConeGeometry(0.12, 0.22, 5), darkMat, 0, -0.05, 0.72, Math.PI / 2 + 0.15, 0, 0, false);
  [-1, 1].forEach((s) => {
    addMesh(head, new THREE.SphereGeometry(0.06, 7, 5), eyeMat, s * 0.25, 0.14, 0.25, 0, 0, 0, false);
    addMesh(head, new THREE.SphereGeometry(0.03, 5, 4), flat(0x100e0a), s * 0.27, 0.15, 0.29, 0, 0, 0, false);
    addMesh(head, box(0.04, 0.03, 0.09), flat(0x20241a), s * 0.13, 0.09, 0.62, 0, 0, 0, false);
  });
  P.head = head; P.neck.push(neck); P.neckBase = neck;

  // Four column legs
  [[-0.62, 0.78], [0.62, 0.78], [-0.68, -0.68], [0.68, -0.68]].forEach(([lx, lz], i) => {
    const hip = new THREE.Group();
    hip.position.set(lx, -0.04, lz);
    bodyPivot.add(hip);
    addMesh(hip, new THREE.SphereGeometry(1, 7, 5), bodyMat, 0, -0.26, 0).scale.set(0.34, 0.46, 0.4);
    addMesh(hip, new THREE.CylinderGeometry(0.25, 0.3, 0.84, 8, 1), darkMat, 0, -0.84, 0);
    addMesh(hip, new THREE.CylinderGeometry(0.32, 0.35, 0.22, 9, 1), bodyMat, 0, -1.35, 0.04);
    [-1, 0, 1].forEach((t) => addMesh(hip, new THREE.ConeGeometry(0.07, 0.17, 5), clawMat, t * 0.16, -1.46, 0.3, Math.PI / 2, 0, 0, false));
    P.legs.push({ hip, side: i % 2 ? 1 : -1, front: i < 2, phase: i === 0 || i === 3 ? 0 : Math.PI });
  });

  group.userData.parts = P;
  group.userData.kind = 'stego';
  return group;
}

export function makeDino(def) {
  let group;
  if (def.species === 'trex') group = buildTRex(def);
  else if (def.species === 'raptor') group = buildRaptor(def);
  else if (def.species === 'trike') group = buildTrike(def);
  else if (def.species === 'stego') group = buildStego(def);
  else group = buildBrachio(def);
  group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
  group.userData.parts.def = def;
  return group;
}

// Procedural dino animation. move = 0..1, d is dino runtime holding phase, roarAnim, lying etc.
export function animateDino(d, move, dt, time) {
  const group = d.group;
  const P = group.userData.parts;
  if (!P) return;
  const sp = P.def.species;
  move = Math.max(0, Math.min(1.15, move));
  d.phase = (d.phase || 0) + dt * (sp === 'trex' ? 2.9 : sp === 'raptor' ? 6.4 : sp === 'trike' ? 3.3 : sp === 'stego' ? 2.7 : 2.0) * (0.16 + move);
  const ph = d.phase;
  d.roarAnim = Math.max(0, (d.roarAnim || 0) - dt * 0.85);
  const jawOpen = sp === 'brachio' || sp === 'trike' || sp === 'stego' ? 0 : (d.biteAnim || 0) * 0.55 + d.roarAnim * 0.42 + Math.max(0, Math.sin(time * 0.7 + (d.seed || 0))) * 0.025;
  if (P.jaws[0]) P.jaws[0].mesh.rotation.x = P.jaws[0].base + jawOpen;

  if (P.kind === 'biped') {
    P.legs.forEach((leg) => {
      const off = leg.side > 0 ? 0 : Math.PI;
      const swing = Math.sin(ph + off);
      leg.hip.rotation.x = swing * 0.58 * move;
      leg.knee.rotation.x = Math.max(0, Math.sin(ph + off + 0.85)) * 0.75 * move;
      leg.ankle.rotation.x = -Math.max(0, Math.sin(ph + off + 0.45)) * 0.45 * move;
    });
    P.tails.forEach((t, i) => {
      t.pivot.rotation.y = Math.sin(time * 1.15 - i * 0.55 + ph * 0.22) * (0.085 + i * 0.035) * (0.55 + move * 0.55);
    });
    P.bodyPivot.rotation.z = Math.sin(ph) * 0.03 * move;
    P.bodyPivot.rotation.x = 0.015 * Math.sin(time * 1.2 + (d.seed || 0)) + move * 0.035 - (d.biteAnim || 0) * 0.12;
    if (!d.lying) {
      P.bodyPivot.position.y = P.baseY + Math.abs(Math.sin(ph)) * (sp === 'trex' ? 0.1 : 0.045) * move + Math.sin(time * 1.3 + (d.seed || 0)) * 0.025;
    }
    if (P.neckBase) {
      P.neckBase.rotation.x = -0.05 + Math.sin(time * 0.8 + (d.seed || 0)) * 0.05 - (d.biteAnim || 0) * 0.28 - d.roarAnim * 0.2;
      P.neckBase.rotation.y = Math.sin(time * 0.46 + (d.seed || 0)) * 0.13;
    }
    if (P.head) {
      P.head.rotation.x = Math.sin(time * 1.1 + (d.seed || 0) * 1.7) * 0.05 + (d.biteAnim || 0) * 0.2;
    }
  } else if (P.kind === 'trike' || P.kind === 'stego') {
    P.legs.forEach((leg) => {
      const off = (leg.front ? 0 : Math.PI) + (leg.side > 0 ? 0 : Math.PI);
      leg.hip.rotation.x = Math.sin(ph + off) * 0.34 * move;
    });
    P.tails.forEach((t, i) => {
      t.pivot.rotation.y = Math.sin(time * 1.4 - i * 0.5 + ph * 0.25) * (0.07 + i * 0.035) * (0.6 + move * 0.6);
    });
    P.bodyPivot.rotation.z = Math.sin(ph) * 0.035 * move;
    P.bodyPivot.rotation.x = Math.sin(time * 0.9 + (d.seed || 0)) * 0.015;
    if (!d.lying) {
      P.bodyPivot.position.y = P.baseY + Math.abs(Math.sin(ph)) * 0.045 * move + Math.sin(time * 1.1 + (d.seed || 0)) * 0.02;
    }
    if (P.head) {
      P.head.rotation.y = Math.sin(time * 0.42 + (d.seed || 0)) * 0.16;
      P.head.rotation.x = Math.sin(time * 0.7 + (d.seed || 0)) * 0.045 + d.roarAnim * 0.14;
      P.head.rotation.z = Math.sin(time * 0.55 + (d.seed || 0) * 2) * 0.025;
    }
  } else if (P.kind === 'brachio') {
    P.legs.forEach((leg) => {
      leg.hip.rotation.x = Math.sin(ph + (leg.phase || 0)) * 0.23 * move;
      leg.hip.rotation.z = 0;
    });
    P.tails.forEach((t, i) => {
      t.pivot.rotation.y = Math.sin(time * 0.75 - i * 0.45 + ph * 0.18) * (0.08 + i * 0.035) * (0.55 + move * 0.45);
    });
    P.bodyPivot.rotation.z = Math.sin(ph) * 0.016 * move;
    P.bodyPivot.rotation.x = Math.sin(time * 0.55) * 0.01;
    if (!d.lying) {
      P.bodyPivot.position.y = P.baseY + Math.abs(Math.sin(ph)) * 0.07 * move + Math.sin(time * 0.7 + (d.seed || 0)) * 0.035;
    }
    P.neck.forEach((n, i) => {
      if (i > 0) n.rotation.x = -0.085 + Math.sin(time * 0.5 + i * 0.5 + (d.seed || 0)) * 0.025;
      n.rotation.z = Math.sin(time * 0.36 - i * 0.36 + (d.seed || 0)) * 0.028 * (i + 1) * 0.5;
      n.rotation.y = Math.sin(time * 0.3 + i * 0.3) * 0.045;
    });
    if (P.head) {
      P.head.rotation.x = Math.sin(time * 0.62 + (d.seed || 0)) * 0.06 + d.roarAnim * 0.12;
      P.head.rotation.z = Math.sin(time * 0.44 + (d.seed || 0)) * 0.04;
    }
  }

  // eye glow boost while aggressive / rogue
  if (P.eyeMat && sp !== 'brachio') {
    P.eyeMat.emissiveIntensity = (d.eyeBoost || 0) > 0.01 ? 2.4 + d.eyeBoost * 2.5 + Math.sin(time * 6) * 0.5 : (sp === 'trex' ? 2.1 : 1.5);
  }

  // lying down (tranquilized)
  const targetLying = d.lying ? 1 : 0;
  d.lyingAmt = d.lyingAmt ?? 0;
  d.lyingAmt += (targetLying - d.lyingAmt) * Math.min(1, dt * 3.2);
  d.rig = d.rig || group.children[0];
  d.rig.rotation.z = d.lyingAmt * (sp === 'trex' || sp === 'raptor' ? 1.38 : sp === 'trike' ? 1.25 : sp === 'stego' ? 1.32 : 1.35);
  d.rig.position.y = d.lyingAmt * (sp === 'raptor' ? 0.36 : sp === 'trike' ? 0.45 : sp === 'stego' ? 0.42 : 0.3);
}

// ---------------------------------------------------------------------------
// Aviary pterosaurs & visitors
// ---------------------------------------------------------------------------
export function makePterosaur(colorIdx = 0) {
  const g = new THREE.Group();
  const c = [0x7a4b35, 0x4d6a6c, 0xb58a4d, 0x6f5b7d][colorIdx % 4];
  const bodyMat = flat(c), wingMat = flat(c, { side: THREE.DoubleSide, roughness: 0.8 }), beakMat = flat(0xdcc58a), crestMat = flat(0xb4402f);
  const body = addMesh(g, new THREE.SphereGeometry(1, 7, 5), bodyMat, 0, 0, 0);
  body.scale.set(0.22, 0.2, 0.7);
  addMesh(g, new THREE.ConeGeometry(0.11, 0.72, 5), beakMat, 0, 0.02, 0.85, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.ConeGeometry(0.1, 0.48, 4), crestMat, 0, 0.12, -0.32, -0.9, 0, 0);
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.28, 0, 0, -0.25, 1.9, 0, 0.2, 1.9, 0, 0.2, 0, 0, -0.25, 1.25, 0, -0.62], 3));
  wingGeo.computeVertexNormals();
  const wl = new THREE.Group(); wl.position.set(0.12, 0.08, 0); g.add(wl);
  addMesh(wl, wingGeo, wingMat, 0, 0, 0);
  const wr = new THREE.Group(); wr.position.set(-0.12, 0.08, 0); g.add(wr);
  const wrMesh = addMesh(wr, wingGeo, wingMat, 0, 0, 0); wrMesh.scale.x = -1;
  // flip faces for mirrored wing
  wingMat.side = THREE.DoubleSide;
  g.userData.wings = [wl, wr];
  return g;
}

export function makeVisitor(seed = 0) {
  const palettes = [0xd9663b, 0x3e8b95, 0xe0b23e, 0xc9506d, 0x6e8d4e, 0xded6c2, 0x8a63a8, 0x3d668f];
  const shirt = flat(palettes[seed % palettes.length], { roughness: 0.9 });
  const pants = flat([0x343c46, 0x594838, 0x2b2f33, 0x5e5a50][seed % 4], { roughness: 0.9 });
  const skinTones = [0xe0ac83, 0xa96f4b, 0x7a4c32, 0xf0c6a0, 0xcf9468];
  const skin = flat(skinTones[seed % skinTones.length], { roughness: 0.85 });
  const g = new THREE.Group();
  const bodyG = new THREE.Group(); g.add(bodyG);
  // legs
  addMesh(bodyG, box(0.15, 0.7, 0.17), pants, -0.11, 0.37, 0);
  addMesh(bodyG, box(0.15, 0.7, 0.17), pants, 0.11, 0.37, 0);
  // torso
  addMesh(bodyG, rbox(0.44, 0.58, 0.26, 0.08), shirt, 0, 1.02, 0);
  // arms
  const armL = new THREE.Group(); armL.position.set(-0.27, 1.26, 0); bodyG.add(armL);
  addMesh(armL, box(0.11, 0.5, 0.13), shirt, 0, -0.23, 0);
  const armR = new THREE.Group(); armR.position.set(0.27, 1.26, 0); bodyG.add(armR);
  addMesh(armR, box(0.11, 0.5, 0.13), shirt, 0, -0.23, 0);
  // head + hair / cap
  addMesh(bodyG, new THREE.SphereGeometry(0.16, 8, 6), skin, 0, 1.48, 0);
  if (seed % 3 === 0) {
    addMesh(bodyG, new THREE.SphereGeometry(0.17, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), flat(0xb23c32), 0, 1.52, 0);
    addMesh(bodyG, new THREE.BoxGeometry(0.34, 0.035, 0.3), flat(0xb23c32), 0, 1.54, 0.1);
  } else {
    addMesh(bodyG, new THREE.SphereGeometry(0.17, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.58), flat([0x2a211a, 0x4a3424, 0x1d1a17, 0x7b5a32][seed % 4]), 0, 1.54, -0.02);
  }
  // small backpack on some
  if (seed % 4 === 1) addMesh(bodyG, rbox(0.3, 0.34, 0.16, 0.05), flat(0xb15a36), 0, 1.06, -0.2);
  g.userData = { bodyG, armL, armR, seed };
  g.scale.setScalar(0.95 + (seed % 5) * 0.035);
  return g;
}

// Park tour jeep (static prop near visitor center)
export function makeParkJeep(paint = 0xd59a34) {
  const g = new THREE.Group();
  const pm = mat(paint, { roughness: 0.5, metalness: 0.25 });
  const dark = mat(0x20272a, { roughness: 0.6, metalness: 0.4 });
  addMesh(g, rbox(2.2, 0.6, 4.2, 0.12), pm, 0, 0.9, 0);
  addMesh(g, rbox(2.0, 0.55, 2.0, 0.1), pm, 0, 1.42, -0.95);
  addMesh(g, rbox(2.05, 0.5, 1.5, 0.12), mat(0x23343b, { roughness: 0.2, metalness: 0.4, emissive: 0x1c3a44, emissiveIntensity: 0.25 }), 0, 1.46, 0.2, -0.06, 0, 0);
  addMesh(g, rbox(2.0, 0.14, 2.25, 0.04), dark, 0, 1.1, -1.0);
  addMesh(g, box(2.1, 0.13, 0.2), dark, 0, 0.68, 2.16);
  addMesh(g, box(0.35, 0.3, 0.04), mat(0xfff0b0, { emissive: 0xffd775, emissiveIntensity: 0.7 }), -0.72, 0.95, 2.12, 0, 0, 0, false);
  addMesh(g, box(0.35, 0.3, 0.04), mat(0xfff0b0, { emissive: 0xffd775, emissiveIntensity: 0.7 }), 0.72, 0.95, 2.12, 0, 0, 0, false);
  const tireGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.36, 12);
  [[-1.1, 1.35], [1.1, 1.35], [-1.1, -1.35], [1.1, -1.35]].forEach(([wx, wz]) => {
    addMesh(g, tireGeo, dark, wx, 0.48, wz, 0, 0, Math.PI / 2);
    addMesh(g, new THREE.CylinderGeometry(0.23, 0.23, 0.38, 8), mat(0xb8b09a, { metalness: 0.5, roughness: 0.4 }), wx, 0.48, wz, 0, 0, Math.PI / 2, false);
  });
  // spare wheel
  addMesh(g, tireGeo, dark, 0, 1.32, -2.08, 0, 0, Math.PI / 2);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export function makeHelicopter() {
  const g = new THREE.Group();
  const bodyM = mat(0x3f5a46, { roughness: 0.45, metalness: 0.35 });
  const dark = mat(0x1d2528, { roughness: 0.5, metalness: 0.5 });
  const glass = mat(0x213b44, { roughness: 0.15, metalness: 0.5, emissive: 0x14323a, emissiveIntensity: 0.5 });
  addMesh(g, new THREE.SphereGeometry(1, 10, 7), bodyM, 0, 1.8, 0.2).scale.set(1.05, 1.05, 1.75);
  addMesh(g, new THREE.SphereGeometry(1, 9, 6), glass, 0, 1.9, 1.32).scale.set(0.85, 0.72, 0.82);
  addMesh(g, new THREE.CylinderGeometry(0.2, 0.38, 4.3, 7), bodyM, 0, 2.05, -2.65, Math.PI / 2, 0, 0);
  addMesh(g, box(0.12, 1.45, 0.85), bodyM, 0, 2.6, -4.72, 0.25, 0, 0);
  addMesh(g, new THREE.CylinderGeometry(0.12, 0.16, 0.5, 6), dark, 0, 2.42, 0.25);
  addMesh(g, box(11.5, 0.07, 0.34), dark, 0, 2.74, 0.25);
  addMesh(g, box(0.34, 0.07, 11.5), dark, 0, 2.74, 0.25);
  addMesh(g, new THREE.CylinderGeometry(0.07, 0.07, 1.0, 6), dark, 0, 2.3, -5.1, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.CylinderGeometry(1.15, 0.36, 0.16, 8), mat(0xb9642f, { roughness: 0.6 }), 0, 0.25, 0.2);
  [-0.85, 0.85].forEach((sx) => {
    addMesh(g, new THREE.CylinderGeometry(0.05, 0.05, 1.5, 5), dark, sx, 0.42, 1.1, 0.2, 0, sx * 0.28);
    addMesh(g, new THREE.CylinderGeometry(0.05, 0.05, 1.5, 5), dark, sx, 0.42, -0.8, -0.2, 0, sx * 0.28);
  });
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export { addMesh, mat, flat, rbox, box };
