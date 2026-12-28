import * as THREE from 'three';
import { LOCATIONS } from './data.js';
import {
  makeSignPlane, makeLabelSprite, makeHazardTexture, makeParkJeep, makeHelicopter, addMesh, mat, flat, rbox, box,
} from './models.js';
import { mulberry32 } from './environment.js';

function makeWindowTexture(seed, cols, rows, litChance = 0.62) {
  const rng = mulberry32(seed);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#0c1416'; x.fillRect(0, 0, 512, 256);
  const pad = 10, gap = 7;
  const cw = (512 - pad * 2 - gap * (cols - 1)) / cols;
  const ch = (256 - pad * 2 - gap * (rows - 1)) / rows;
  for (let r = 0; r < rows; r++) {
    for (let cidx = 0; cidx < cols; cidx++) {
      const px = pad + cidx * (cw + gap), py = pad + r * (ch + gap);
      const lit = rng() < litChance;
      if (lit) {
        const warm = rng() < 0.78;
        const g = x.createLinearGradient(px, py, px, py + ch);
        if (warm) { g.addColorStop(0, '#ffe3a1'); g.addColorStop(1, '#f2a94a'); }
        else { g.addColorStop(0, '#b7f0ee'); g.addColorStop(1, '#5faab7'); }
        x.fillStyle = g;
      } else {
        const g = x.createLinearGradient(px, py, px + cw, py + ch);
        g.addColorStop(0, rng() < 0.5 ? '#1c343b' : '#13272d');
        g.addColorStop(1, rng() < 0.5 ? '#254852' : '#0e1d23');
        x.fillStyle = g;
      }
      x.fillRect(px, py, cw, ch);
      // reflection glint
      x.globalAlpha = 0.16; x.fillStyle = '#e9fbff';
      x.beginPath(); x.moveTo(px + cw * 0.15, py + ch); x.lineTo(px + cw * 0.45, py); x.lineTo(px + cw * 0.62, py); x.lineTo(px + cw * 0.3, py + ch); x.closePath(); x.fill();
      x.globalAlpha = 1;
    }
  }
  // mullions
  x.strokeStyle = '#1c2628'; x.lineWidth = 5; x.strokeRect(3, 3, 506, 250);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeDoorTexture(tint = '#2a3437') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = tint; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 12; i++) {
    x.fillStyle = i % 2 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.16)';
    x.fillRect(0, i * 21 + 6, 512, 9);
  }
  x.strokeStyle = '#0f1719'; x.lineWidth = 10; x.strokeRect(5, 5, 502, 246);
  // hazard base + amber side markers
  x.save(); x.beginPath(); x.rect(10, 214, 492, 32); x.clip();
  x.fillStyle = '#e6a42f'; x.fillRect(0, 214, 512, 32);
  x.fillStyle = '#151d1e';
  for (let i = -40; i < 600; i += 46) { x.beginPath(); x.moveTo(i, 246); x.lineTo(i + 22, 246); x.lineTo(i + 46, 214); x.lineTo(i + 24, 214); x.closePath(); x.fill(); }
  x.restore();
  x.fillStyle = '#e6a42f'; x.fillRect(20, 26, 12, 174); x.fillRect(480, 26, 12, 174);
  x.fillStyle = 'rgba(255,255,255,0.2)';
  x.fillRect(58, 52, 150, 5); x.fillRect(58, 68, 120, 5);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeServiceTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#20292b'; x.fillRect(0, 0, 512, 256);
  x.strokeStyle = '#f0ad2d'; x.lineWidth = 14; x.strokeRect(10, 10, 492, 236);
  x.fillStyle = '#f3b43c'; x.font = '800 86px "Barlow Condensed", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('SERVICE BAY', 256, 92);
  x.fillStyle = '#e7e3d2'; x.font = '700 31px "JetBrains Mono", monospace';
  x.fillText('HOLD  E  ·  $60', 256, 162);
  x.fillStyle = '#9cb0a4'; x.font = '600 24px "JetBrains Mono", monospace';
  x.fillText('REFUEL  /  RECHARGE  /  REPAIR', 256, 208);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function frontWindow(seed, cols, rows, w, h, lit = 0.6) {
  const tex = makeWindowTexture(seed, cols, rows, lit);
  const m = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.32, roughness: 0.28, metalness: 0.25 });
  return { mat: m, tex };
}

function addWindowPlane(parent, env, seed, cols, rows, w, h, x, y, z, rotY = 0, lit = 0.6) {
  const { mat: wm } = frontWindow(seed, cols, rows, w, h, lit);
  env.windowMats.push(wm);
  const plane = addMesh(parent, new THREE.PlaneGeometry(w, h), wm, x, y, z, 0, rotY, 0, false);
  return plane;
}

export function createBuildings(env) {
  const scene = env.scene;
  const out = { windTurbines: [], signals: [], lights: [], flames: [], screenMat: null, spout: null };
  env.parkLights = out.lights;
  env.lampMats = env.lampMats || [];
  env.windowMats = env.windowMats || [];

  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff1c8, emissive: 0xffcf76, emissiveIntensity: 1.0, roughness: 0.3 });
  env.lampMats.push(lampMat);
  const flameMat = new THREE.MeshStandardMaterial({ color: 0xffb347, emissive: 0xff7a1f, emissiveIntensity: 2.4, roughness: 0.4 });
  env.lampMats.push(flameMat);
  out.flameMat = flameMat;

  const concrete = mat(0x707873, { roughness: 0.95 });
  const darkMetal = mat(0x263235, { roughness: 0.55, metalness: 0.5 });
  const steel = mat(0x7c8888, { roughness: 0.4, metalness: 0.65 });

  const addPoint = (x, y, z, color, intensity, dist) => {
    const l = new THREE.PointLight(color, intensity, dist, 1.8);
    l.position.set(x, y, z);
    l.userData.base = intensity;
    scene.add(l); out.lights.push(l);
    return l;
  };

  // =======================================================================
  // RANGER HQ / GARAGE  — front faces the south boulevard (-z side)
  // =======================================================================
  {
    const CX = LOCATIONS.garage.x, CZ = LOCATIONS.garage.z, D = 8.6, W = 15;
    const g = new THREE.Group(); g.position.set(CX, 0, CZ); scene.add(g);
    const wall = mat(0x5c6a63, { roughness: 0.88 });
    const wallDark = mat(0x34423f, { roughness: 0.8 });
    addMesh(g, box(W, 0.45, D + 0.4), concrete, 0, 0.22, 0);
    addMesh(g, box(W, 4.1, D), wall, 0, 2.45, 0);
    addMesh(g, box(W + 0.5, 0.34, D + 0.5), wallDark, 0, 4.5, 0);
    // barrel roof
    const roof = addMesh(g, new THREE.CylinderGeometry(4.62, 4.62, W + 0.7, 16, 1), mat(0x2f4945, { roughness: 0.62, metalness: 0.35 }), 0, 4.78, 0, 0, 0, Math.PI / 2);
    roof.scale.y = 0.37; roof.scale.x = 0.37;
    // roof ribs
    for (let k = -3; k <= 3; k++) {
      const rib = addMesh(g, new THREE.TorusGeometry(4.66, 0.07, 4, 18, Math.PI), mat(0x233734, { roughness: 0.6, metalness: 0.4 }), k * 2.25, 4.78, 0, 0, Math.PI / 2, 0, false);
      rib.scale.set(1, 1, 0.37);
    }
    // big roll-up door on north face
    const doorTex = makeDoorTexture('#2c383b');
    const door = addMesh(g, new THREE.PlaneGeometry(6.8, 3.45), new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.55, metalness: 0.35 }), 0, 1.95, -D / 2 - 0.03, 0, Math.PI, 0, false);
    addMesh(g, box(7.2, 0.22, 0.28), mat(0xe3a02b, { roughness: 0.5, metalness: 0.25 }), 0, 3.74, -D / 2 - 0.08);
    addMesh(g, box(0.28, 3.7, 0.28), darkMetal, -3.58, 1.92, -D / 2 - 0.06);
    addMesh(g, box(0.28, 3.7, 0.28), darkMetal, 3.58, 1.92, -D / 2 - 0.06);
    // signage
    const sign = makeSignPlane(['RANGER HQ', 'VEHICLE BAY B-01  ·  RESPONSE DIVISION'], 5.6, 1.35, { width: 768, height: 185, accent: '#ffb02e', bg: '#13201f', fontSize: 78, subSize: 21, padX: 46, color: '#f5efdc', subColor: '#a9bdb3' });
    sign.position.set(4.55, 3.55, -D / 2 - 0.06); sign.rotation.y = Math.PI; g.add(sign);
    addWindowPlane(g, env, 101, 3, 2, 2.9, 1.55, -5.6, 2.75, -D / 2 - 0.04, Math.PI, 0.74);
    addWindowPlane(g, env, 102, 3, 1, 2.6, 0.95, 4.7, 1.55, -D / 2 - 0.04, Math.PI, 0.6);
    addWindowPlane(g, env, 103, 2, 2, 2.8, 1.6, -W / 2 - 0.04, 2.65, 0.4, -Math.PI / 2, 0.7);
    addWindowPlane(g, env, 104, 2, 2, 3.2, 1.6, W / 2 + 0.04, 2.65, -0.3, Math.PI / 2, 0.66);
    // floodlight over door
    addMesh(g, box(0.1, 0.1, 1.0), darkMetal, 0, 4.15, -D / 2 - 0.45, 0.3, 0, 0, false);
    addMesh(g, box(1.1, 0.16, 0.38), darkMetal, 0, 4.25, -D / 2 - 0.9, 0.25, 0, 0, false);
    addMesh(g, box(0.95, 0.06, 0.28), lampMat, 0, 4.16, -D / 2 - 0.94, 0.25, 0, 0, false);
    // roof antenna + blinking signal
    addMesh(g, new THREE.CylinderGeometry(0.05, 0.08, 4.4, 6), steel, 6.2, 8.9, 1.7);
    const sigMat = new THREE.MeshBasicMaterial({ color: 0xff4a36, toneMapped: false });
    addMesh(g, new THREE.SphereGeometry(0.14, 8, 6), sigMat, 6.2, 11.15, 1.7, 0, 0, 0, false);
    out.signals.push({ mat: sigMat, phase: 0, speed: 3.1 });
    // amber strobe on facade
    const amberMat = new THREE.MeshBasicMaterial({ color: 0xffb02e, toneMapped: false });
    addMesh(g, new THREE.SphereGeometry(0.15, 8, 6), amberMat, -6.9, 4.88, -3.9, 0, 0, 0, false);
    out.signals.push({ mat: amberMat, phase: 1.4, speed: 5.2 });
    // solar annex
    addMesh(g, box(3.0, 2.5, 5.6), mat(0x46534f, { roughness: 0.85 }), 8.6, 1.3, 1.0);
    const solarMat = mat(0x143755, { roughness: 0.25, metalness: 0.55, emissive: 0x0a2942, emissiveIntensity: 0.45 });
    for (let k = 0; k < 3; k++) {
      const p = addMesh(g, box(1.6, 0.08, 3.9), solarMat, 8.6, 3.25 + k * 0.03, -0.55 + k * 0.95, 0, 0, -0.5, false);
    }
    addMesh(g, box(3.4, 0.35, 5.9), wallDark, 8.6, 2.62, 1.0);
    // concrete apron + service pad
    const apronZ = CZ - D / 2 - 1.35;
    addMesh(scene, box(15.6, 0.06, 3.3), mat(0x72776f, { roughness: 0.95 }), CX, 0.03, apronZ).receiveShadow = true;
    const svcTex = makeServiceTexture();
    const svc = addMesh(scene, new THREE.PlaneGeometry(4.6, 2.3), new THREE.MeshBasicMaterial({ map: svcTex, transparent: false, toneMapped: true }), LOCATIONS.service.x, 0.075, LOCATIONS.service.z, -Math.PI / 2, 0, 0, false);
    // yellow guide ticks along apron edge
    for (let k = -3; k <= 3; k++) addMesh(scene, box(1.15, 0.02, 0.14), mat(0xe1a52d, { roughness: 0.6, emissive: 0x6a4408, emissiveIntensity: 0.4 }), CX + k * 2.2, 0.066, apronZ - 1.59, 0, 0, 0, false);
    out.signals.push({ mat: amberMat.clone(), phase: 0.8, speed: 4.0 });
    // parked jeep
    const jeep = makeParkJeep(0xc98c32);
    jeep.position.set(CX + 9.8, 0.07, CZ - 6.2); jeep.rotation.y = Math.PI + 0.42; jeep.scale.setScalar(0.88);
    scene.add(jeep);
    addPoint(CX, 6.2, CZ - 6.0, 0xffd69b, 180, 26);
  }

  // =======================================================================
  // VISITOR CENTER — front faces the plaza and south boulevard (-z side)
  // =======================================================================
  {
    const CX = LOCATIONS.visitor.x, CZ = LOCATIONS.visitor.z;
    const PX = LOCATIONS.visitorPlaza.x, PZ = LOCATIONS.visitorPlaza.z;
    const g = new THREE.Group(); g.position.set(CX, 0, CZ); scene.add(g);
    const wall = mat(0xcab68e, { roughness: 0.9 });
    const timber = mat(0x64482f, { roughness: 0.85 });
    const stone = mat(0x8d816c, { roughness: 0.95 });
    const thatch = new THREE.MeshStandardMaterial({ color: 0x6d542f, roughness: 1, flatShading: true });
    const thatchDark = new THREE.MeshStandardMaterial({ color: 0x594325, roughness: 1, flatShading: true });
    // wings
    addMesh(g, box(20.2, 0.7, 6.7), stone, 0, 0.35, 1.0);
    addMesh(g, box(19.8, 4.0, 6.3), wall, 0, 2.58, 1.0);
    addMesh(g, box(20.1, 0.25, 6.5), timber, 0, 4.66, 1.0);
    // wing roofs (hipped)
    [-6.25, 6.25].forEach((x) => {
      const r = addMesh(g, new THREE.ConeGeometry(6.05, 2.65, 4), thatch, x, 4.74 + 1.32, 1.0, 0, Math.PI / 4, 0);
      r.scale.z = 0.78;
      const finial = addMesh(g, new THREE.ConeGeometry(0.2, 0.8, 5), timber, x, 4.74 + 2.65 + 0.28, 1.0);
    });
    // central atrium
    addMesh(g, box(6.5, 0.75, 5.8), stone, 0, 0.375, -1.75);
    addMesh(g, box(6.1, 5.9, 5.3), wall, 0, 3.55, -1.75);
    addMesh(g, box(6.45, 0.3, 5.65), timber, 0, 6.55, -1.75);
    const atriumRoof = addMesh(g, new THREE.ConeGeometry(5.1, 3.9, 4), thatchDark, 0, 6.65 + 1.95, -1.75, 0, Math.PI / 4, 0);
    atriumRoof.scale.z = 0.86;
    addMesh(g, new THREE.ConeGeometry(0.24, 1.15, 5), timber, 0, 6.65 + 3.9 + 0.45, -1.75);
    // balcony rail / timber beams
    addMesh(g, box(6.7, 0.24, 0.3), timber, 0, 4.0, -4.45);
    [-3.1, 3.1].forEach((x) => addMesh(g, box(0.34, 6.1, 0.34), timber, x, 3.55, -4.35));
    addMesh(g, box(6.8, 0.22, 5.7), stone, 0, 6.25, -1.75);
    // windows on wings (front / north)
    addWindowPlane(g, env, 201, 4, 1, 5.2, 2.15, -6.2, 2.35, -2.19, Math.PI, 0.75);
    addWindowPlane(g, env, 202, 4, 1, 5.2, 2.15, 6.2, 2.35, -2.19, Math.PI, 0.72);
    // atrium glazing + doors
    addWindowPlane(g, env, 203, 3, 2, 4.3, 3.15, 0, 2.1, -4.43, Math.PI, 0.9);
    addMesh(g, box(0.16, 3.2, 0.16), timber, 0, 2.05, -4.5);
    addMesh(g, box(4.7, 0.18, 0.22), timber, 0, 3.72, -4.5);
    // side windows
    addWindowPlane(g, env, 204, 2, 1, 3.4, 1.8, -9.93, 2.4, 1.0, -Math.PI / 2, 0.58);
    addWindowPlane(g, env, 205, 2, 1, 3.4, 1.8, 9.93, 2.4, 1.0, Math.PI / 2, 0.58);
    // banner
    const banner = makeSignPlane(['ISLA NUBLAR VISITOR CENTER', 'WELCOME  ·  EST. 1993'], 5.6, 1.06, { width: 900, height: 170, accent: '#f2b23d', bg: '#1b2a25', fontSize: 70, subSize: 22, padX: 44, align: 'center', color: '#f7efd9', subColor: '#c4b995' });
    banner.position.set(0, 5.25, -4.58); banner.rotation.y = Math.PI; g.add(banner);
    // torches at entrance
    [-3.9, 3.9].forEach((x) => {
      addMesh(g, new THREE.CylinderGeometry(0.34, 0.42, 2.2, 8), stone, x, 1.1, -4.5);
      addMesh(g, new THREE.CylinderGeometry(0.52, 0.3, 0.4, 8), darkMetal, x, 2.3, -4.5);
      const flame = addMesh(g, new THREE.ConeGeometry(0.32, 0.95, 6), flameMat, x, 2.95, -4.5, 0, 0, 0, false);
      out.flames.push({ mesh: flame, baseY: 2.95, phase: x });
    });
    // plaza disc
    const plaza = new THREE.Group(); scene.add(plaza);
    addMesh(plaza, new THREE.CylinderGeometry(6.5, 6.8, 0.12, 44), mat(0xb4a888, { roughness: 0.95 }), PX, 0.03, PZ);
    addMesh(plaza, new THREE.RingGeometry(4.6, 4.9, 48), mat(0x8d8068, { roughness: 0.95 }), PX, 0.095, PZ, -Math.PI / 2, 0, 0, false);
    addMesh(plaza, new THREE.RingGeometry(2.55, 2.75, 40), mat(0x8d8068, { roughness: 0.95 }), PX, 0.096, PZ, -Math.PI / 2, 0, 0, false);
    // fountain
    const FX = PX, FZ = PZ + 0.1;
    addMesh(plaza, new THREE.CylinderGeometry(2.05, 2.2, 0.55, 22), mat(0x9e9279, { roughness: 0.9 }), FX, 0.32, FZ);
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x3b98a3, roughness: 0.14, metalness: 0.35, emissive: 0x124a56, emissiveIntensity: 0.45 });
    addMesh(plaza, new THREE.CircleGeometry(1.8, 24), waterMat, FX, 0.605, FZ, -Math.PI / 2, 0, 0, false);
    addMesh(plaza, new THREE.CylinderGeometry(0.36, 0.52, 1.45, 10), mat(0x8b7d63, { roughness: 0.9 }), FX, 1.25, FZ);
    addMesh(plaza, new THREE.CylinderGeometry(1.2, 0.35, 0.28, 18), mat(0x9e9279, { roughness: 0.9 }), FX, 2.05, FZ);
    addMesh(plaza, new THREE.CircleGeometry(1.06, 18), waterMat, FX, 2.2, FZ, -Math.PI / 2, 0, 0, false);
    addMesh(plaza, new THREE.CylinderGeometry(0.16, 0.22, 0.7, 8), mat(0x9e9279, { roughness: 0.9 }), FX, 2.5, FZ);
    const spoutMat = new THREE.MeshBasicMaterial({ color: 0xb7edf0, transparent: true, opacity: 0.72, toneMapped: false });
    const spout = addMesh(plaza, new THREE.ConeGeometry(0.42, 1.35, 9, 1, true), spoutMat, FX, 3.38, FZ, 0, 0, 0, false);
    out.spout = spout;
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      addMesh(plaza, new THREE.CylinderGeometry(0.045, 0.06, 1.0, 5), spoutMat, FX + Math.cos(a) * 0.62, 3.08, FZ + Math.sin(a) * 0.62, Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55, false);
    }
    // benches + flag poles
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + k * Math.PI / 2;
      const bx = FX + Math.cos(a) * 5.5, bz = FZ + Math.sin(a) * 5.5;
      const bench = new THREE.Group(); bench.position.set(bx, 0.1, bz); bench.rotation.y = -a + Math.PI / 2; plaza.add(bench);
      addMesh(bench, box(1.9, 0.13, 0.55), mat(0x6a4a2e, { roughness: 0.85 }), 0, 0.45, 0);
      addMesh(bench, box(1.9, 0.55, 0.11), mat(0x6a4a2e, { roughness: 0.85 }), 0, 0.8, -0.25, -0.16, 0, 0);
      addMesh(bench, box(0.12, 0.45, 0.5), darkMetal, -0.72, 0.22, 0); addMesh(bench, box(0.12, 0.45, 0.5), darkMetal, 0.72, 0.22, 0);
    }
    [[PX - 5.5, PZ - 3.7, 0xf0a834], [PX + 5.5, PZ - 3.7, 0x3aa6a0], [PX - 8.8, PZ + 1.0, 0xc94f3d], [PX + 8.8, PZ + 1.0, 0xe6d8b2]].forEach(([fx, fz, color]) => {
      addMesh(plaza, new THREE.CylinderGeometry(0.055, 0.075, 5.2, 6), steel, fx, 2.6, fz);
      addMesh(plaza, new THREE.SphereGeometry(0.11, 6, 5), mat(0xe0b24a, { metalness: 0.5, roughness: 0.3 }), fx, 5.24, fz, 0, 0, 0, false);
      addMesh(plaza, box(0.035, 0.72, 1.25), mat(color, { roughness: 0.8, side: THREE.DoubleSide }), fx + 0.64, 4.65, fz, 0, 0, 0);
    });
    // parked tour jeeps
    const j1 = makeParkJeep(0xd09732); j1.position.set(PX - 9.8, 0.08, PZ - 0.6); j1.rotation.y = -0.35; j1.scale.setScalar(0.9); scene.add(j1);
    const j2 = makeParkJeep(0x4d7c58); j2.position.set(PX + 10.0, 0.08, PZ - 1.0); j2.rotation.y = 0.28; j2.scale.setScalar(0.9); scene.add(j2);
    addPoint(CX, 7.0, PZ - 0.6, 0xffd08a, 240, 32);
  }

  env._out = out;
  return out;
}
