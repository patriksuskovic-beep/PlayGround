import * as THREE from 'three';
import { makeSignPlane, makeSignTexture, addMesh, mat, box } from './models.js';

function radialGlowTexture(inner = 'rgba(255,190,96,0.55)', outer = 'rgba(255,190,96,0)') {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 8, 128, 128, 126);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function shadowBlobTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 20, 128, 128, 124);
  g.addColorStop(0, 'rgba(0,0,0,0.72)');
  g.addColorStop(0.6, 'rgba(0,0,0,0.4)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

export function createWorkshop(scene) {
  const g = new THREE.Group();
  g.position.set(0, 100, -170);
  g.visible = false;
  scene.add(g);

  // stage floor
  const floorMat = mat(0x1b272a, { roughness: 0.48, metalness: 0.62 });
  const floor = addMesh(g, new THREE.CylinderGeometry(12.2, 12.5, 0.5, 56), floorMat, 0, -0.27, 0);
  floor.receiveShadow = false;
  const innerFloor = addMesh(g, new THREE.CylinderGeometry(9.4, 9.4, 0.52, 48), mat(0x223135, { roughness: 0.42, metalness: 0.6 }), 0, -0.262, 0);
  // rim rings
  addMesh(g, new THREE.TorusGeometry(12.2, 0.16, 8, 72), mat(0xc48a2c, { roughness: 0.35, metalness: 0.75, emissive: 0x4a2c08, emissiveIntensity: 0.7 }), 0, 0.0, 0, Math.PI / 2, 0, 0, false);
  addMesh(g, new THREE.TorusGeometry(9.55, 0.045, 6, 64), new THREE.MeshBasicMaterial({ color: 0x57cfc5, toneMapped: false, transparent: true, opacity: 0.55 }), 0, 0.012, 0, Math.PI / 2, 0, 0, false);
  addMesh(g, new THREE.TorusGeometry(5.7, 0.035, 6, 56), new THREE.MeshBasicMaterial({ color: 0x57cfc5, toneMapped: false, transparent: true, opacity: 0.32 }), 0, 0.012, 0, Math.PI / 2, 0, 0, false);

  // hazard blocks around rim
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const m = addMesh(g, box(1.3, 0.05, 0.42), i % 2 ? mat(0xd3932c, { roughness: 0.6, metalness: 0.2 }) : mat(0x131c1e, { roughness: 0.7 }), Math.sin(a) * 11.55, 0.014, Math.cos(a) * 11.55, 0, a + Math.PI / 2, 0, false);
  }
  // floor grid lines
  for (let k = -4; k <= 4; k++) {
    addMesh(g, box(0.035, 0.02, 7.5), new THREE.MeshBasicMaterial({ color: 0x78d9d1, transparent: true, opacity: 0.17, toneMapped: false }), k * 0.9, 0.012, 0, 0, 0, 0, false);
    addMesh(g, box(8.1, 0.02, 0.035), new THREE.MeshBasicMaterial({ color: 0x78d9d1, transparent: true, opacity: 0.17, toneMapped: false }), 0, 0.012, k * 0.9, 0, 0, 0, false);
  }
  // contact shadow blob & glow pools
  const blob = addMesh(g, new THREE.PlaneGeometry(10.4, 13.2), new THREE.MeshBasicMaterial({ map: shadowBlobTexture(), transparent: true, depthWrite: false, opacity: 0.88 }), 0, 0.016, 0, -Math.PI / 2, 0, 0, false);
  const poolMat1 = new THREE.MeshBasicMaterial({ map: radialGlowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.65 });
  addMesh(g, new THREE.PlaneGeometry(15, 15), poolMat1, -2, 0.018, 0, -Math.PI / 2, 0, 0, false);
  const poolMat2 = new THREE.MeshBasicMaterial({ map: radialGlowTexture('rgba(64,206,201,0.32)', 'rgba(64,206,201,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 });
  addMesh(g, new THREE.PlaneGeometry(18, 14), poolMat2, 4, 0.02, -3, -Math.PI / 2, 0, 0, false);

  // backdrop wall + gantry
  const wallMat = mat(0x0c1719, { roughness: 0.86, metalness: 0.25 });
  addMesh(g, box(34, 14, 0.8), wallMat, 0, 6.2, -11.2);
  for (let i = -3; i <= 3; i++) {
    addMesh(g, box(0.16, 12, 0.2), mat(0x1b2c2f, { roughness: 0.7, metalness: 0.4 }), i * 4.7, 5.6, -10.72);
  }
  addMesh(g, box(27, 0.16, 0.3), mat(0x273b3e, { roughness: 0.6, metalness: 0.5 }), 0, 1.0, -10.7);
  // vertical light strips
  [-9.4, 9.4].forEach((x, idx) => {
    addMesh(g, box(0.18, 9.4, 0.12), new THREE.MeshBasicMaterial({ color: idx ? 0xffb23c : 0x51d6cd, toneMapped: false }), x, 6.2, -10.66, 0, 0, 0, false);
  });
  // big bay sign
  const sign = makeSignPlane(['RANGER VEHICLE BAY', 'ISLA NUBLAR  ·  RESPONSE DIVISION  ·  B-01'], 11.6, 2.55, { width: 1024, height: 225, accent: '#ffb02e', bg: '#0d191b', fontSize: 84, subSize: 24, color: '#f5f0dd', subColor: '#93aaa3', padX: 54 });
  sign.position.set(0, 8.8, -10.5);
  g.add(sign);

  // gantry posts + overhead beam
  const steelMat = mat(0x243539, { roughness: 0.55, metalness: 0.55 });
  const amberMat = mat(0xffa82e, { roughness: 0.45, metalness: 0.3, emissive: 0x6b3a08, emissiveIntensity: 0.6 });
  [-12.6, 12.6].forEach((x) => {
    addMesh(g, box(0.7, 10.2, 0.7), steelMat, x, 5.1, -7.4);
    addMesh(g, box(0.86, 0.22, 0.86), amberMat, x, 1.2, -7.4);
    addMesh(g, box(0.86, 0.22, 0.86), amberMat, x, 8.8, -7.4);
    addMesh(g, box(0.86, 0.22, 0.86), amberMat, x, 10.1, -7.4);
  });
  addMesh(g, box(26, 0.55, 0.6), steelMat, 0, 10.0, -7.4);
  addMesh(g, box(26, 0.13, 0.16), new THREE.MeshBasicMaterial({ color: 0xffbe55, toneMapped: false }), 0, 9.66, -7.2, 0, 0, 0, false);
  // hanging spot fixtures
  [-5.5, 0, 5.5].forEach((x) => {
    addMesh(g, new THREE.ConeGeometry(0.75, 1.0, 12, 1, true), mat(0x1a2426, { roughness: 0.5, metalness: 0.6, side: THREE.DoubleSide }), x, 9.15, -1.5, Math.PI, 0, 0, false);
    addMesh(g, new THREE.CircleGeometry(0.6, 16), new THREE.MeshBasicMaterial({ color: 0xffd58c, toneMapped: false }), x, 8.68, -1.5, Math.PI / 2, 0, 0, false);
    addMesh(g, new THREE.CylinderGeometry(0.035, 0.035, 1.0, 5), steelMat, x, 9.6, -1.5, 0, 0, 0, false);
  });

  // lights dedicated to the stage
  const key = new THREE.SpotLight(0xffe2b6, 0, 46, 0.62, 0.55, 1.3);
  key.position.set(8, 11, 9);
  key.target.position.set(0, 1.2, 0);
  g.add(key, key.target);
  const rim = new THREE.PointLight(0x51d3cf, 0, 30, 1.7);
  rim.position.set(-8, 5, -6.5);
  g.add(rim);
  const warm = new THREE.PointLight(0xff9838, 0, 26, 1.7);
  warm.position.set(7, 3.5, -7);
  g.add(warm);
  const fill = new THREE.PointLight(0xfff1d8, 0, 28, 1.6);
  fill.position.set(4, 4.5, 10);
  g.add(fill);

  return { group: g, lights: { key, rim, warm, fill }, blob, pools: [poolMat1, poolMat2] };
}
