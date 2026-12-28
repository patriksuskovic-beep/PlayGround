import * as THREE from 'three';
import { LOCATIONS, ROADS } from './data.js';
import {
  makeSignPlane, makeLabelSprite, makeHazardTexture, makeHelicopter, addMesh, mat, flat, rbox, box,
} from './models.js';

export function addParkStructures(env, out) {
  const scene = env.scene;
  const darkMetal = mat(0x263235, { roughness: 0.55, metalness: 0.5 });
  const steel = mat(0x7c8888, { roughness: 0.4, metalness: 0.65 });
  const concrete = mat(0x767a72, { roughness: 0.95 });
  const addPoint = (x, y, z, color, intensity, dist) => {
    const l = new THREE.PointLight(color, intensity, dist, 1.8);
    l.position.set(x, y, z); l.userData.base = intensity;
    scene.add(l); out.lights.push(l);
    return l;
  };

  // =======================================================================
  // POWER STATION — service face opens to the west grid approach road
  // =======================================================================
  {
    const CX = LOCATIONS.power.x, CZ = LOCATIONS.power.z;
    const g = new THREE.Group(); g.position.set(CX, 0, CZ); scene.add(g);
    const wall = mat(0x5b686c, { roughness: 0.86 });
    const wallDark = mat(0x39464a, { roughness: 0.78 });
    const hazTex = makeHazardTexture();
    hazTex.repeat.set(4, 1);
    addMesh(g, box(13.8, 0.45, 8.2), mat(0x7e8179, { roughness: 0.95 }), 0, 0.22, 0);
    addMesh(g, box(13, 5.1, 7.5), wall, 0, 2.75, 0);
    addMesh(g, box(13.5, 0.34, 8.0), wallDark, 0, 5.45, 0);
    addMesh(g, box(13.3, 0.55, 0.16), new THREE.MeshStandardMaterial({ map: hazTex, roughness: 0.7 }), 0, 1.22, 3.78, 0, 0, 0, false);
    // roller door + window band + sign
    const doorTex = makeHazardTexture('#2a3336', '#131b1d', 1);
    const doorCanvas = document.createElement('canvas'); doorCanvas.width = 512; doorCanvas.height = 512;
    const dx = doorCanvas.getContext('2d');
    dx.fillStyle = '#2a3538'; dx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 10; i++) { dx.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.18)'; dx.fillRect(0, i * 52 + 6, 512, 22); }
    dx.strokeStyle = '#101719'; dx.lineWidth = 16; dx.strokeRect(8, 8, 496, 496);
    dx.fillStyle = '#e2a12e'; dx.fillRect(28, 30, 14, 452); dx.fillRect(470, 30, 14, 452);
    const doorT = new THREE.CanvasTexture(doorCanvas); doorT.colorSpace = THREE.SRGBColorSpace;
    addMesh(g, new THREE.PlaneGeometry(3.7, 3.4), new THREE.MeshStandardMaterial({ map: doorT, roughness: 0.6, metalness: 0.3 }), 4.1, 1.95, 3.77, 0, 0, 0, false);
    // windows
    const winC = document.createElement('canvas'); winC.width = 512; winC.height = 128;
    const wx = winC.getContext('2d'); wx.fillStyle = '#0c1416'; wx.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 6; i++) {
      const lit = i === 1 || i === 4 || i === 5;
      wx.fillStyle = lit ? '#f5ce7f' : '#1e3c46'; wx.fillRect(12 + i * 83, 14, 70, 100);
      wx.fillStyle = 'rgba(255,255,255,0.15)'; wx.beginPath(); wx.moveTo(25 + i * 83, 114); wx.lineTo(48 + i * 83, 14); wx.lineTo(58 + i * 83, 14); wx.lineTo(35 + i * 83, 114); wx.fill();
    }
    const winT = new THREE.CanvasTexture(winC); winT.colorSpace = THREE.SRGBColorSpace;
    const winM = new THREE.MeshStandardMaterial({ map: winT, emissiveMap: winT, emissive: 0xffffff, emissiveIntensity: 0.4, roughness: 0.3, metalness: 0.25 });
    env.windowMats.push(winM);
    addMesh(g, new THREE.PlaneGeometry(6.5, 1.55), winM, -2.3, 3.3, 3.77, 0, 0, 0, false);
    const sign = makeSignPlane(['GEOTHERMAL GRID', 'POWER STATION  ·  SECTOR 04'], 6.4, 1.25, { width: 820, height: 160, accent: '#ffe14a', bg: '#172224', fontSize: 72, subSize: 22, padX: 48, color: '#f4efda', subColor: '#9fb2b1' });
    sign.position.set(-2.5, 4.78, 3.8); g.add(sign);
    // rooftop machinery: exhaust stacks + transformer boxes
    [[-4.6, 0.6], [-2.9, 0.3], [0.2, 0.8]].forEach(([sx, sz], i) => {
      addMesh(g, new THREE.CylinderGeometry(0.55, 0.72, 3.3 + i * 0.3, 10), mat(i === 1 ? 0x59676a : 0x465457, { roughness: 0.55, metalness: 0.45 }), sx, 5.62 + (1.65 + i * 0.15), sz);
      addMesh(g, new THREE.TorusGeometry(0.62, 0.1, 5, 12), mat(0xcf6d3a, { roughness: 0.5 }), sx, 8.2 + i * 0.3, sz, Math.PI / 2, 0, 0, false);
      addMesh(g, new THREE.CylinderGeometry(0.62, 0.62, 0.28, 10), darkMetal, sx, 8.42 + i * 0.3, sz, 0, 0, 0, false);
    });
    [[2.6, -1.5, 2.2, 1.15], [5.3, -2.2, 1.6, 1.0]].forEach(([tx, tz, tw, th]) => {
      addMesh(g, box(tw, th, 1.7), mat(0x4a5a5f, { roughness: 0.6, metalness: 0.35 }), tx, 5.62 + th / 2, tz);
      addMesh(g, box(tw + 0.2, 0.14, 1.9), darkMetal, tx, 5.62 + th + 0.07, tz, 0, 0, 0, false);
    });
    // lightning rod mast on roof
    addMesh(g, new THREE.CylinderGeometry(0.06, 0.11, 6.6, 6), steel, 5.4, 8.9, 0.8);
    addMesh(g, new THREE.SphereGeometry(0.16, 8, 5), new THREE.MeshBasicMaterial({ color: 0xffe14a, toneMapped: false }), 5.4, 12.25, 0.8, 0, 0, 0, false);
    // gas tanks west of hall
    [[-8.0, 2.2, 0x8c9997], [-8.0, 4.9, 0x99a4a0]].forEach(([tx, tz, c], i) => {
      addMesh(g, new THREE.CylinderGeometry(1.32, 1.4, 4.3, 14), mat(c, { roughness: 0.5, metalness: 0.35 }), tx, 2.35, tz);
      addMesh(g, new THREE.SphereGeometry(1.32, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(c, { roughness: 0.5, metalness: 0.35 }), tx, 4.5, tz);
      addMesh(g, new THREE.CylinderGeometry(1.44, 1.44, 0.55, 14, 1, true), mat(0xcf7038, { roughness: 0.55 }), tx, 2.8 + i * 0.4, tz);
      addMesh(g, new THREE.CylinderGeometry(0.12, 0.12, 2.6, 6), darkMetal, tx + 1.1, 1.6, tz - 0.4, 0, 0, Math.PI / 2);
    });
    addMesh(g, box(4.0, 0.36, 5.8), mat(0x7b7e77, { roughness: 0.95 }), -8.0, 0.18, 3.4);
    // cable gantry from roof to console
    // safety bollards
    for (let k = 0; k < 4; k++) {
      addMesh(g, new THREE.CylinderGeometry(0.13, 0.16, 0.95, 7), mat(0xe2a431, { roughness: 0.55 }), -5.8 + k * 1.6, 0.65, 4.6);
      addMesh(g, new THREE.CylinderGeometry(0.14, 0.14, 0.18, 7), mat(0x202628), -5.8 + k * 1.6, 0.9, 4.6, 0, 0, 0, false);
    }
    addPoint(CX, 6.2, CZ + 7.4, 0xffd8a0, 120, 26);
  }

  // =======================================================================
  // GRID CONSOLE yard near power station
  // =======================================================================
  {
    const PC = LOCATIONS.powerConsole;
    const g = new THREE.Group(); g.position.set(PC.x, 0, PC.z); scene.add(g);
    addMesh(g, new THREE.CylinderGeometry(3.2, 3.35, 0.1, 28), mat(0x66706c, { roughness: 0.94 }), 0, 0.05, 0);
    addMesh(g, new THREE.RingGeometry(2.55, 2.9, 32), new THREE.MeshBasicMaterial({ color: 0xf0ad2d, transparent: true, opacity: 0.78 }), 0, 0.11, 0, -Math.PI / 2, 0, 0, false);
    // cabinet
    addMesh(g, box(1.85, 1.95, 0.95), mat(0x3c4b4f, { roughness: 0.55, metalness: 0.45 }), -0.6, 1.05, -0.5);
    addMesh(g, box(2.05, 0.18, 1.1), mat(0xe0a12e, { roughness: 0.5, metalness: 0.25 }), -0.6, 2.1, -0.5);
    addMesh(g, box(1.95, 0.22, 1.05), darkMetal, -0.6, 0.2, -0.5);
    // tilted screen facing +z
    const screenMat = new THREE.MeshStandardMaterial({ color: 0x48e695, emissive: 0x2bd27c, emissiveIntensity: 1.4, roughness: 0.35 });
    out.screenMat = screenMat;
    addMesh(g, box(1.25, 0.72, 0.08), darkMetal, -0.6, 1.62, 0.02, -0.3, 0, 0);
    addMesh(g, new THREE.PlaneGeometry(1.08, 0.56), screenMat, -0.6, 1.63, 0.07, -0.3, 0, 0, false);
    // big breaker lever
    addMesh(g, new THREE.CylinderGeometry(0.07, 0.07, 0.72, 7), steel, 0.42, 1.45, 0.06, -0.35, 0, -0.2);
    addMesh(g, new THREE.SphereGeometry(0.16, 8, 6), mat(0xd44834, { roughness: 0.45, emissive: 0x5a140c, emissiveIntensity: 0.4 }), 0.49, 1.79, 0.19);
    // vents + cables
    for (let k = 0; k < 4; k++) addMesh(g, box(0.7, 0.045, 0.05), darkMetal, -0.6, 0.52 + k * 0.11, -0.02, 0, 0, 0, false);
    [0, 1, 2].forEach((k) => addMesh(g, new THREE.CylinderGeometry(0.055, 0.055, 4.2, 6), mat(0x1c2426, { roughness: 0.7 }), 0.9 + k * 0.16, 0.13, -2.3, Math.PI / 2, 0, 0));
    // warning sign pole
    addMesh(g, new THREE.CylinderGeometry(0.045, 0.06, 2.2, 6), steel, -2.15, 1.1, 0.4);
    const sign = makeSignPlane(['GRID CONTROL', 'HOLD TO RESTART'], 1.75, 0.62, { width: 512, height: 180, accent: '#ffe14a', bg: '#192426', fontSize: 66, subSize: 25, padX: 36, color: '#f4efda', subColor: '#b9c6be' });
    sign.position.set(-2.15, 2.25, 0.44); g.add(sign);
    const pl = addPoint(PC.x, 2.8, PC.z + 1.6, 0xff9a4d, 55, 14);
    out.consoleLight = pl;
  }

  // =======================================================================
  // PTEROSAUR AVIARY
  // =======================================================================
  {
    const av = LOCATIONS.aviary;
    const g = new THREE.Group(); g.position.set(av.x, 0, av.z); scene.add(g);
    addMesh(g, new THREE.CylinderGeometry(10.1, 10.4, 1.6, 30, 1, true), mat(0x65736f, { roughness: 0.9, side: THREE.DoubleSide }), 0, 0.8, 0);
    addMesh(g, new THREE.TorusGeometry(10.12, 0.22, 6, 40), darkMetal, 0, 1.6, 0, Math.PI / 2, 0, 0, false);
    // dome: wireframe + glassy shell
    const domeGeo = new THREE.SphereGeometry(10.05, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const wire = addMesh(g, domeGeo, new THREE.MeshBasicMaterial({ color: 0x7fa7a6, wireframe: true, transparent: true, opacity: 0.68, toneMapped: false }), 0, 1.6, 0, 0, 0, 0, false);
    const shell = addMesh(g, domeGeo, new THREE.MeshStandardMaterial({ color: 0xa5ded7, transparent: true, opacity: 0.08, roughness: 0.2, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false }), 0, 1.6, 0, 0, 0, 0, false);
    // equatorial rim at dome base and meridian ribs
    for (let k = 0; k < 6; k++) {
      const rib = addMesh(g, new THREE.TorusGeometry(10.02, 0.07, 4, 26, Math.PI), mat(0x42565a, { roughness: 0.5, metalness: 0.5 }), 0, 1.6, 0, 0, (k / 6) * Math.PI, 0);
    }
    // entry arch facing south (+z)
    [-1.7, 1.7].forEach((x) => addMesh(g, box(0.55, 4.6, 0.7), mat(0x4d5e60, { roughness: 0.7, metalness: 0.25 }), x, 2.3, 10.15));
    addMesh(g, box(4.4, 0.5, 0.8), mat(0x4d5e60, { roughness: 0.7, metalness: 0.25 }), 0, 4.75, 10.15);
    addMesh(g, box(3.6, 0.3, 0.2), new THREE.MeshBasicMaterial({ color: 0xffc54a, toneMapped: false }), 0, 4.1, 10.25, 0, 0, 0, false);
    const sign = makeSignPlane(['PTEROSAUR AVIARY', 'FLIGHT DECK 05  ·  DO NOT FEED'], 5.4, 1.08, { width: 820, height: 164, accent: '#57d7d1', bg: '#122121', fontSize: 72, subSize: 22, padX: 46, align: 'center' });
    sign.position.set(0, 5.55, 10.55); g.add(sign);
    const label = makeLabelSprite('PTEROSAUR AVIARY', 'FLIGHT DECK 05 · DO NOT FEED', '#57d7d1');
    label.position.set(av.x, 13.6, av.z); label.scale.set(7.8, 1.82, 1);
    scene.add(label);
    // a few silhouette trees inside dome
    for (let k = 0; k < 5; k++) {
      const a = k * 1.3 + 0.4, r = 4 + (k % 3) * 1.6;
      addMesh(g, new THREE.CylinderGeometry(0.22, 0.38, 3.0, 6), mat(0x544534, { roughness: 1 }), Math.cos(a) * r, 2.9, Math.sin(a) * r);
      addMesh(g, new THREE.IcosahedronGeometry(1.5 + (k % 2) * 0.6, 1), mat(0x3f6d43, { roughness: 0.95, flatShading: true }), Math.cos(a) * r, 5.2 + (k % 2) * 0.6, Math.sin(a) * r);
    }
  }

  // =======================================================================
  // HELIPAD + helicopter + windsock
  // =======================================================================
  {
    const hp = LOCATIONS.helipad;
    const g = new THREE.Group(); g.position.set(hp.x, 0, hp.z); scene.add(g);
    addMesh(g, new THREE.CylinderGeometry(4.8, 5.0, 0.18, 32), mat(0x3e4a4e, { roughness: 0.82 }), 0, 0.09, 0);
    addMesh(g, new THREE.TorusGeometry(3.95, 0.14, 6, 40), mat(0xe4a72f, { roughness: 0.55, emissive: 0x6e4709, emissiveIntensity: 0.45 }), 0, 0.19, 0, Math.PI / 2, 0, 0, false);
    const white = mat(0xe7e3d2, { roughness: 0.7 });
    addMesh(g, box(0.48, 0.05, 2.7), white, -0.85, 0.2, 0, 0, 0, 0, false);
    addMesh(g, box(0.48, 0.05, 2.7), white, 0.85, 0.2, 0, 0, 0, 0, false);
    addMesh(g, box(2.18, 0.05, 0.48), white, 0, 0.2, 0, 0, 0, 0, false);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      addMesh(g, new THREE.SphereGeometry(0.11, 6, 5), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x63e6a4 : 0xffc247, toneMapped: false }), Math.cos(a) * 4.45, 0.22, Math.sin(a) * 4.45, 0, 0, 0, false);
    }
    const heli = makeHelicopter();
    heli.position.set(hp.x + 1.4, 0.55, hp.z + 1.0); heli.rotation.y = 2.35; heli.scale.setScalar(0.78);
    scene.add(heli);
    // windsock
    const sockBase = new THREE.Group(); sockBase.position.set(hp.x - 3.6, 0, hp.z - 4.3); scene.add(sockBase);
    addMesh(sockBase, new THREE.CylinderGeometry(0.055, 0.085, 5.4, 6), steel, 0, 2.7, 0);
    const sock = addMesh(sockBase, new THREE.ConeGeometry(0.42, 1.9, 8, 1, true), mat(0xec7f2f, { roughness: 0.8, side: THREE.DoubleSide }), 1.0, 5.05, 0.1, 0, 0, Math.PI / 2 - 0.28);
    addMesh(sockBase, new THREE.TorusGeometry(0.43, 0.045, 5, 10), mat(0xe8e2cf, { roughness: 0.7 }), 0.1, 5.3, 0.0, 0, Math.PI / 2, 0);
  }

  // =======================================================================
  // WIND TURBINES
  // =======================================================================
  const buildTurbine = (x, z, rotY, scale = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; g.scale.setScalar(scale); scene.add(g);
    addMesh(g, new THREE.CylinderGeometry(0.24, 0.44, 17, 8), mat(0xd8d7cd, { roughness: 0.6, metalness: 0.25 }), 0, 8.5, 0);
    addMesh(g, new THREE.CylinderGeometry(0.8, 1.0, 0.6, 10), concrete, 0, 0.3, 0);
    addMesh(g, new THREE.CylinderGeometry(0.5, 0.62, 0.95, 8), mat(0xd8d7cd, { roughness: 0.6, metalness: 0.25 }), 0, 0.9, 0);
    addMesh(g, rbox(1.1, 0.78, 2.4, 0.22), mat(0xe4e2d8, { roughness: 0.55, metalness: 0.2 }), 0, 17.1, -0.55);
    const rotor = new THREE.Group(); rotor.position.set(0, 17.1, 0.78); g.add(rotor);
    addMesh(rotor, new THREE.SphereGeometry(0.36, 8, 6), mat(0xd2cfc3, { roughness: 0.5 }), 0, 0, 0.08);
    const bladeMat = mat(0xeeeeea, { roughness: 0.55, metalness: 0.15 });
    for (let k = 0; k < 3; k++) {
      const b = new THREE.Group(); b.rotation.z = (k / 3) * Math.PI * 2; rotor.add(b);
      addMesh(b, box(0.62, 5.7, 0.16), bladeMat, 0, 3.2, 0);
      addMesh(b, box(0.34, 1.6, 0.12), mat(0xc85a3a, { roughness: 0.55 }), 0, 6.0, 0, 0, 0, 0, false);
    }
    out.windTurbines.push({ rotor, speed: 1.5 + Math.random() * 0.4, group: g });
    return g;
  };
  buildTurbine(-132, -36, 0.7, 0.96);
  buildTurbine(132, -28, -2.1, 0.92);
  buildTurbine(136, 12, 1.7, 0.82);
  buildTurbine(-124, 34, 0.3, 0.9);
  buildTurbine(34, -58, 1.1, 0.88);

  // =======================================================================
  // STREET LIGHTS
  // =======================================================================
  const lampMat = env.lampMats[0];
  const buildLamp = (x, z, rotY, h = 5.5) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
    addMesh(g, new THREE.CylinderGeometry(0.075, 0.13, h, 7), darkMetal, 0, h / 2, 0);
    addMesh(g, new THREE.CylinderGeometry(0.08, 0.08, 1.15, 6), darkMetal, 0, h - 0.1, 0.52, Math.PI / 2, 0, 0);
    addMesh(g, rbox(0.42, 0.14, 0.74, 0.05), darkMetal, 0, h - 0.03, 1.05);
    addMesh(g, box(0.32, 0.05, 0.5), lampMat, 0, h - 0.11, 1.07, 0, 0, 0, false);
    addMesh(g, new THREE.CylinderGeometry(0.2, 0.26, 0.22, 8), concrete, 0, 0.11, 0);
  };
  [[-121.3, 59.5, 0.00], [-93.8, 59.5, 0.00], [-75.8, 68.5, 3.14], [-57.0, 59.5, 0.00],
   [-30.0, 68.5, 3.14], [-6.0, 59.5, 0.00], [18.0, 68.5, 3.14], [66.8, 68.5, 3.14],
   [84.8, 59.5, 0.00], [113.8, 59.5, 0.00], [123.0, 68.5, 3.14],
   [-113.2, 10.8, 1.64], [-106.6, -14.1, -1.50], [-115.6, -38.7, 1.50], [-106.3, -50.7, -1.64], [-114.2, -61.9, 1.57],
   [113.2, 10.8, -1.64], [106.6, -14.1, 1.50], [115.6, -38.7, -1.50], [106.3, -50.7, 1.64], [112.1, -63.8, -1.18], [102.1, -66.0, 1.97],
   [-4.0, 53.2, 1.57], [4.0, 37.0, -1.57], [4.0, -2.0, -1.57], [-4.0, -21.0, 1.57],
   [-96.1, -35.3, -2.79], [-64.4, -49.9, 0.10], [-22.0, -44.1, 3.14], [22.0, -51.9, 0.00], [63.6, -42.1, 3.04], [98.9, -42.7, -0.35],
   [-70.5, -77.4, 0.42], [70.5, -77.4, -0.42], [-49.2, 58.7, 1.97], [50.1, 58.9, -1.95], [-24.3, 14.2, -0.21], [25.8, 9.1, 0.06],
   [98.0, 69.1, 1.57], [130.7, 52.6, 1.07]]
  .forEach(([x, z, r]) => buildLamp(x, z, r || 0));

  // fill field
  out.lights.forEach((l) => { l.userData.base = l.userData.base || l.intensity; });
  return out;
}
