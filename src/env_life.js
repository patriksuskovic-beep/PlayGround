import * as THREE from 'three';
import { PADDOCK_DEFS, LOCATIONS, ROADS, ISLAND } from './data.js';
import {
  makeSignPlane, makeLabelSprite, makePterosaur, makeVisitor, addMesh, mat, flat, rbox, box,
} from './models.js';
import { mulberry32, insideIsland, islandPoint, distToRoad, makeIslandShape } from './environment.js';

function zoneHit(x, z, cx, cz, rx, rz) {
  const dx = (x - cx) / rx, dz = (z - cz) / rz;
  return dx * dx + dz * dz < 1;
}

export function makeBlocker(opts = {}) {
  const padMargin = opts.padMargin ?? 2.0;
  const allowPaddocks = !!opts.allowPaddocks;
  const L = LOCATIONS;
  return function blocked(x, z, checkPaddocks = true) {
    for (const p of PADDOCK_DEFS) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (checkPaddocks && !allowPaddocks && d < p.r + 2.8) return true;
    }
    if (distToRoad(x, z) < padMargin + 1.5) return true;
    if (zoneHit(x, z, L.garage.x, L.garage.z - 1.2, 11.2, 7.8)) return true;      // HQ + apron
    if (zoneHit(x, z, L.visitor.x, L.visitor.z, 13.8, 8.6)) return true;          // Visitor Center
    if (Math.hypot(x - L.visitorPlaza.x, z - L.visitorPlaza.z) < 9.8) return true;
    if (zoneHit(x, z, L.power.x, L.power.z, 11.6, 8.8)) return true;              // Power Station
    if (Math.hypot(x - L.powerConsole.x, z - L.powerConsole.z) < 5.6) return true;
    if (Math.hypot(x - L.aviary.x, z - L.aviary.z) < 13.2) return true;
    if (Math.hypot(x - L.helipad.x, z - L.helipad.z) < 8.2) return true;
    if (Math.hypot(x - L.service.x, z - L.service.z) < 5.4) return true;
    return false;
  };
}

function leafGeometry() {
  // A drooping palm frond along +Z, origin at the crown.
  const segs = 6, width = 0.62, len = 3.6;
  const pos = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const z = t * len;
    const y = 0.34 * t - 0.62 * t * t;
    const w = Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.55 * width + 0.03;
    pos.push(-w, y - 0.16 * t, z, 0, y + 0.06, z, w, y - 0.16 * t, z);
    if (i < segs) {
      const a = i * 3, b = a + 3;
      idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function addFoliage(env) {
  const scene = env.scene;
  const rng = mulberry32(90210);
  const blockedStrict = makeBlocker({ allowPaddocks: false, padMargin: 2.4 });
  const blockedLoose = makeBlocker({ allowPaddocks: true, padMargin: 0.9 });

  // ---------------- palm trees ----------------
  const palmSpots = [];
  // hand-placed accents framing the visitor plaza and garage
  [[93.5, 78.0], [111.0, 78.2], [103.8, 73.0], [-114.0, 69.2], [-97.0, 69.2], [96.0, -68.5], [-108.5, -72.0], [104.0, -68.5], [118.0, 82.5]].forEach(([x, z]) => {
    if (insideIsland(x, z, 0.97) && distToRoad(x, z) > 3.3) palmSpots.push({ x, z, h: 5.0 + rng() * 1.4, lean: (rng() - 0.5) * 0.22, rot: rng() * 6.28 });
  });
  for (let tries = 0; tries < 5200 && palmSpots.length < 118; tries++) {
    const a = rng() * Math.PI * 2;
    const rad = 0.22 + Math.sqrt(rng()) * 0.75;
    const x = Math.cos(a) * ISLAND.rx * rad;
    const z = ISLAND.cz + Math.sin(a) * ISLAND.rz * rad;
    if (!insideIsland(x, z, 0.965)) continue;
    if (blockedStrict(x, z)) continue;
    if (Math.hypot(x - LOCATIONS.volcano.x, z - LOCATIONS.volcano.z) < 22) continue;
    if (palmSpots.some((p) => Math.hypot(p.x - x, p.z - z) < 4.6)) continue;
    palmSpots.push({ x, z, h: 4.4 + rng() * 2.3, lean: (rng() - 0.5) * 0.24, rot: rng() * 6.28 });
  }
  const trunkGeo = new THREE.CylinderGeometry(0.14, 0.28, 1, 6, 4);
  // gently bend trunk vertices
  {
    const pos = trunkGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) + 0.5;
      pos.setX(i, pos.getX(i) + Math.sin(y * Math.PI) * 0.25 + y * y * 0.35);
    }
    trunkGeo.computeVertexNormals();
  }
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, palmSpots.length);
  trunks.castShadow = true; trunks.receiveShadow = true;
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, side: THREE.DoubleSide, flatShading: true });
  const leaves = new THREE.InstancedMesh(leafGeometry(), leafMat, palmSpots.length * 7);
  leaves.castShadow = true;
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  palmSpots.forEach((p, i) => {
    dummy.position.set(p.x, p.h / 2, p.z);
    dummy.rotation.set(0, p.rot, p.lean);
    dummy.scale.set(1, p.h, 1);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);
    trunks.setColorAt(i, col.setHex(i % 3 === 0 ? 0x7b654a : i % 3 === 1 ? 0x8d7554 : 0x6a5740));
    const topX = p.x + Math.cos(p.rot) * Math.sin(p.lean) * p.h * 0.5 + p.h * 0.08 * p.h * 0.12;
    const topY = p.h - 0.1;
    const topZ = p.z - Math.sin(p.rot) * Math.sin(p.lean) * p.h * 0.5;
    for (let k = 0; k < 7; k++) {
      const yaw = (k / 7) * Math.PI * 2 + p.rot + (rng() - 0.5) * 0.35;
      const tilt = 0.95 + (rng() - 0.5) * 0.24 - (k % 2) * 0.12;
      dummy.position.set(topX, topY, topZ);
      dummy.rotation.set(tilt, yaw, (rng() - 0.5) * 0.2, 'YXZ');
      const sc = 0.82 + rng() * 0.35;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      leaves.setMatrixAt(i * 7 + k, dummy.matrix);
      leaves.setColorAt(i * 7 + k, col.setHSL(0.28 + rng() * 0.05, 0.42 + rng() * 0.12, 0.25 + rng() * 0.1));
    }
  });
  if (trunks.instanceColor) trunks.instanceColor.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  scene.add(trunks, leaves);
  env.palms = { trunks, leaves, count: palmSpots.length };

  // ---------------- round jungle trees ----------------
  const trees = [];
  for (let tries = 0; tries < 8000 && trees.length < 320; tries++) {
    const a = rng() * Math.PI * 2;
    const rad = 0.3 + Math.sqrt(rng()) * 0.67;
    const x = Math.cos(a) * ISLAND.rx * rad;
    const z = ISLAND.cz + Math.sin(a) * ISLAND.rz * rad;
    if (!insideIsland(x, z, 0.975)) continue;
    if (blockedStrict(x, z)) continue;
    if (Math.hypot(x - LOCATIONS.volcano.x, z - LOCATIONS.volcano.z) < 24) continue;
    if (trees.some((t) => Math.hypot(t.x - x, t.z - z) < 3.8)) continue;
    // more density near perimeter: reject some interior picks
    const edge = (x / ISLAND.rx) ** 2 + ((z - ISLAND.cz) / ISLAND.rz) ** 2;
    if (edge < 0.35 && rng() > 0.36) continue;
    trees.push({ x, z, h: 2.6 + rng() * 3.2, r: 1.7 + rng() * 1.7, rot: rng() * 6.28 });
  }
  const jTrunkGeo = new THREE.CylinderGeometry(0.22, 0.38, 1, 6);
  const jTrunks = new THREE.InstancedMesh(jTrunkGeo, new THREE.MeshStandardMaterial({ color: 0x6b543d, roughness: 1 }), trees.length);
  jTrunks.castShadow = true;
  const jCanGeo = new THREE.IcosahedronGeometry(1, 1);
  const jCanMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, flatShading: true });
  const jCanopy = new THREE.InstancedMesh(jCanGeo, jCanMat, trees.length * 2);
  jCanopy.castShadow = true;
  trees.forEach((t, i) => {
    dummy.position.set(t.x, t.h / 2, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(1, t.h, 1);
    dummy.updateMatrix(); jTrunks.setMatrixAt(i, dummy.matrix);
    for (let k = 0; k < 2; k++) {
      const off = k === 0 ? [0, t.h + t.r * 0.45, 0, 1, 0.82, 1] : [(rng() - 0.5) * t.r * 0.9, t.h + t.r * 0.1, (rng() - 0.5) * t.r * 0.9, 0.74, 0.62, 0.74];
      dummy.position.set(t.x + off[0], off[1], t.z + off[2]);
      dummy.rotation.set(rng() * 0.4, rng() * 6.28, rng() * 0.4);
      dummy.scale.set(t.r * off[3], t.r * off[4], t.r * off[5]);
      dummy.updateMatrix();
      jCanopy.setMatrixAt(i * 2 + k, dummy.matrix);
      if (k === 0) jCanopy.setColorAt(i * 2 + k, col.setHSL(0.25 + rng() * 0.07, 0.36 + rng() * 0.15, 0.22 + rng() * 0.11));
      else jCanopy.setColorAt(i * 2 + k, col.setHSL(0.27 + rng() * 0.06, 0.4 + rng() * 0.12, 0.26 + rng() * 0.1));
    }
  });
  if (jCanopy.instanceColor) jCanopy.instanceColor.needsUpdate = true;
  scene.add(jTrunks, jCanopy);
  env.jungle = { trunks: jTrunks, canopy: jCanopy, count: trees.length };

  // ---------------- ferns / bushes ----------------
  const bushes = [];
  const blockedBush = makeBlocker({ allowPaddocks: true, padMargin: 0.6 });
  for (let tries = 0; tries < 11000 && bushes.length < 520; tries++) {
    const a = rng() * Math.PI * 2, rad = Math.sqrt(rng()) * 0.94;
    const x = Math.cos(a) * ISLAND.rx * rad;
    const z = ISLAND.cz + Math.sin(a) * ISLAND.rz * rad;
    if (!insideIsland(x, z, 0.96)) continue;
    if (blockedBush(x, z)) continue;
    if (Math.hypot(x - LOCATIONS.visitorPlaza.x, z - LOCATIONS.visitorPlaza.z) < 10) continue;
    bushes.push({ x, z, s: 0.45 + rng() * 0.9, h: 0.55 + rng() * 0.6, rot: rng() * 6.28 });
  }
  const bushGeo = new THREE.IcosahedronGeometry(1, 0);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
  const bushMesh = new THREE.InstancedMesh(bushGeo, bushMat, bushes.length * 2);
  bushMesh.castShadow = true;
  bushes.forEach((b, i) => {
    for (let k = 0; k < 2; k++) {
      dummy.position.set(b.x + (k ? b.s * 0.45 : 0), b.h * (k ? 0.7 : 1.0), b.z + (k ? b.s * 0.2 : 0));
      dummy.rotation.set(rng() * 0.6, b.rot + k, rng() * 0.5);
      dummy.scale.set(b.s * (k ? 0.72 : 1), b.h * (k ? 0.68 : 0.9), b.s * (k ? 0.72 : 1));
      dummy.updateMatrix(); bushMesh.setMatrixAt(i * 2 + k, dummy.matrix);
      bushMesh.setColorAt(i * 2 + k, col.setHSL(0.27 + rng() * 0.08, 0.4 + rng() * 0.15, 0.2 + rng() * 0.12));
    }
  });
  if (bushMesh.instanceColor) bushMesh.instanceColor.needsUpdate = true;
  scene.add(bushMesh);
  env.bushes = { mesh: bushMesh, count: bushes.length };

  // ---------------- rocks ----------------
  const rocks = [];
  const blockedRock = makeBlocker({ allowPaddocks: true, padMargin: 1.5 });
  for (let tries = 0; tries < 3200 && rocks.length < 112; tries++) {
    const a = rng() * Math.PI * 2, rad = Math.sqrt(rng()) * 0.97;
    const x = Math.cos(a) * ISLAND.rx * rad;
    const z = ISLAND.cz + Math.sin(a) * ISLAND.rz * rad;
    if (!insideIsland(x, z, 0.965)) continue;
    if (blockedRock(x, z)) continue;
    if (Math.hypot(x - LOCATIONS.visitorPlaza.x, z - LOCATIONS.visitorPlaza.z) < 10) continue;
    rocks.push({ x, z, s: 0.5 + rng() * 1.35, rot: rng() * 6.28 });
  }
  // hero rocks inside enclosures / pond edge
  [[-70.8, -12.6, 0.95], [-62.6, -13.2, 0.7], [65.0, -10.8, 1.15], [8.5, -80.5, 1.25], [-9.8, -81.5, 1.0], [-58.5, 35.5, 0.85], [58.5, 35.0, 0.85]].forEach(([x, z, s]) => rocks.push({ x, z, s, rot: rng() * 6 }));
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, flatShading: true });
  const rockMesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), rockMat, rocks.length);
  rockMesh.castShadow = true; rockMesh.receiveShadow = true;
  rocks.forEach((r, i) => {
    dummy.position.set(r.x, r.s * 0.38, r.z);
    dummy.rotation.set(rng() * 1.2, r.rot, rng() * 1.2);
    dummy.scale.set(r.s * (0.9 + rng() * 0.45), r.s * (0.62 + rng() * 0.35), r.s * (0.9 + rng() * 0.4));
    dummy.updateMatrix(); rockMesh.setMatrixAt(i, dummy.matrix);
    rockMesh.setColorAt(i, col.setHSL(0.09, 0.08 + rng() * 0.1, 0.34 + rng() * 0.14));
  });
  if (rockMesh.instanceColor) rockMesh.instanceColor.needsUpdate = true;
  scene.add(rockMesh);
  env.rocks = { mesh: rockMesh, count: rocks.length };

  // ---------------- herbivore pond ----------------
  const pond = new THREE.Group();
  const pondMat = new THREE.MeshStandardMaterial({ color: 0x2b8791, roughness: 0.12, metalness: 0.35, emissive: 0x0b3540, emissiveIntensity: 0.25 });
  const pondMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 24), pondMat);
  pondMesh.rotation.x = -Math.PI / 2;
  const POND_X = -67, POND_Z = -10.5;
  pondMesh.scale.set(4.8, 3.7, 1);
  pondMesh.position.set(POND_X, 0.055, POND_Z);
  pond.add(pondMesh);
  const pondRim = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.6, 28), new THREE.MeshStandardMaterial({ color: 0x7a6e50, roughness: 1 }));
  pondRim.rotation.x = -Math.PI / 2; pondRim.scale.set(4.8, 3.7, 1); pondRim.position.set(POND_X, 0.04, POND_Z);
  pond.add(pondRim);
  scene.add(pond);
  env.pond = pondMesh;
}

export function addSkyLife(env) {
  const scene = env.scene;
  const rng = mulberry32(4411);
  // clouds
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true, transparent: true, opacity: 0.92 });
  const clouds = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + rng() * 0.4;
    const rad = 150 + rng() * 230;
    clouds.push({ baseX: Math.cos(a) * rad, z: ISLAND.cz - 10 + Math.sin(a) * rad * 0.8, y: 80 + rng() * 26, s: 10 + rng() * 10, phase: rng() * 10 });
  }
  const cloudMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), cloudMat, clouds.length * 3);
  cloudMesh.frustumCulled = false;
  const dummy = new THREE.Object3D();
  scene.add(cloudMesh);
  env.clouds = { mesh: cloudMesh, clouds, dummy };

  // pterosaurs
  env.pteros = [];
  const av = LOCATIONS.aviary;
  for (let i = 0; i < 6; i++) {
    const g = makePterosaur(i);
    scene.add(g);
    g.scale.setScalar(1.25 + (i % 2) * 0.25);
    env.pteros.push({
      group: g, wings: g.userData.wings,
      radius: 10.5 + i * 2.3, speed: 0.26 + (i % 3) * 0.05, phase: i * 1.7 + 0.4,
      height: 14.0 + i * 1.55, dir: i % 2 ? 1 : -1, flap: 7.5 + i * 0.8,
    });
  }

  // rain: line segments around active focus
  const DROPS = 560;
  const rainPos = new Float32Array(DROPS * 2 * 3);
  const drops = [];
  for (let i = 0; i < DROPS; i++) {
    drops.push({ x: (rng() - 0.5) * 70, y: rng() * 34, z: (rng() - 0.5) * 70, s: 26 + rng() * 14 });
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xc4e0ee, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.frustumCulled = false;
  rain.visible = false;
  scene.add(rain);
  env.rain = { mesh: rain, drops, geometry: rainGeo, material: rainMat, DROPS };

  // lightning bolt
  const boltGeo = new THREE.BufferGeometry();
  boltGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 3), 3));
  const boltMat = new THREE.LineBasicMaterial({ color: 0xe8f5ff, transparent: true, opacity: 0.95, toneMapped: false });
  const bolt = new THREE.Line(boltGeo, boltMat);
  bolt.visible = false; bolt.frustumCulled = false;
  scene.add(bolt);
  env.lightningBolt = bolt;
}
