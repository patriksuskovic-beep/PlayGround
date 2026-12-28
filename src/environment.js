import * as THREE from 'three';
import { PADDOCK_DEFS, LOCATIONS, ROADS, CELL, ISLAND } from './data.js';
import {
  makeSignPlane, makeLabelSprite, makePterosaur, addMesh, mat, flat, rbox, box,
} from './models.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoiseTexture(base, colors, seed = 1, opts = {}) {
  const rng = mulberry32(seed);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = base;
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < (opts.count || 480); i++) {
    x.fillStyle = colors[Math.floor(rng() * colors.length)];
    x.globalAlpha = 0.12 + rng() * 0.24;
    const r = 3 + rng() * (opts.blot || 22);
    x.beginPath();
    x.ellipse(rng() * 256, rng() * 256, r, r * (0.4 + rng() * 0.7), rng() * 6.28, 0, Math.PI * 2);
    x.fill();
  }
  if (opts.speck) {
    for (let i = 0; i < 1000; i++) {
      x.globalAlpha = 0.1 + rng() * 0.2;
      x.fillStyle = colors[Math.floor(rng() * colors.length)];
      x.fillRect(rng() * 256, rng() * 256, 1 + rng() * 2, 1 + rng() * 3);
    }
  }
  x.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function islandPoint(theta, mult = 1) {
  const k = 1 + 0.045 * Math.sin(3 * theta + 0.7) + 0.028 * Math.sin(5 * theta + 2.1) + 0.018 * Math.sin(9 * theta + 0.3);
  return { x: Math.cos(theta) * ISLAND.rx * k * mult, z: ISLAND.cz + Math.sin(theta) * ISLAND.rz * k * mult };
}

export function insideIsland(x, z, margin = 0.94) {
  const dx = x / (ISLAND.rx * margin);
  const dz = (z - ISLAND.cz) / (ISLAND.rz * margin);
  return dx * dx + dz * dz <= 1;
}

export function makeIslandShape(mult = 1, sub = 160) {
  const pts = [];
  for (let i = 0; i < sub; i++) pts.push(islandPoint((i / sub) * Math.PI * 2, mult));
  return pts;
}

function extrudeIsland(points, depth) {
  const shape = new THREE.Shape();
  points.forEach((p, i) => (i === 0 ? shape.moveTo(p.x, -p.z) : shape.lineTo(p.x, -p.z)));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1, steps: 1 });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

// distance from point to segment
function distToSeg(px, pz, ax, az, bx, bz) {
  const vx = bx - ax, vz = bz - az;
  const wx = px - ax, wz = pz - az;
  const l2 = vx * vx + vz * vz || 1;
  const t = Math.max(0, Math.min(1, (wx * vx + wz * vz) / l2));
  const dx = px - (ax + vx * t), dz = pz - (az + vz * t);
  return { d: Math.hypot(dx, dz), t };
}

export function distToRoad(x, z) {
  let best = 1e9;
  for (const road of ROADS) {
    for (let i = 0; i < road.pts.length - 1; i++) {
      const a = road.pts[i], b = road.pts[i + 1];
      const { d } = distToSeg(x, z, a[0], a[1], b[0], b[1]);
      if (d < best) best = d;
    }
  }
  return best;
}

export function isOnRoad(x, z) {
  for (const road of ROADS) {
    for (let i = 0; i < road.pts.length - 1; i++) {
      const a = road.pts[i], b = road.pts[i + 1];
      const { d } = distToSeg(x, z, a[0], a[1], b[0], b[1]);
      if (d <= road.width * 0.5 + 0.15) return true;
    }
  }
  return false;
}

function buildRoadGeometry(road) {
  const w = road.width, pts = road.pts;
  const pos = [], uv = [], idx = [];
  let dist = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
    let dx = next[0] - prev[0], dz = next[1] - prev[1];
    const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    const nx = -dz, nz = dx;
    if (i > 0) dist += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    pos.push(p[0] + nx * w / 2, 0, p[1] + nz * w / 2, p[0] - nx * w / 2, 0, p[1] - nz * w / 2);
    uv.push(0, dist / 6, 1, dist / 6);
    if (i < pts.length - 1) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------
// Sky + ocean shaders
// ---------------------------------------------------------------------------
const skyVert = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const skyFrag = `
precision highp float;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunGlow;
uniform float uStorm;
uniform float uTime;
varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y * 1.25 + 0.06, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(h, 0.62));
  // storm cloud bands
  float cl = noise(vec2(atan(d.x, d.z) * 2.2 + uTime * 0.015, d.y * 4.0 - uTime * 0.02));
  cl = smoothstep(0.42, 0.82, cl) * smoothstep(0.02, 0.35, d.y);
  vec3 cloudCol = mix(vec3(0.82, 0.86, 0.88), vec3(0.18, 0.23, 0.28), uStorm);
  col = mix(col, cloudCol, cl * mix(0.34, 0.58, uStorm));
  // warm haze near horizon
  float horizon = pow(1.0 - clamp(d.y, 0.0, 1.0), 7.0);
  col += uSunColor * horizon * 0.20 * (1.0 - uStorm * 0.85) * uSunGlow;
  // sun
  vec3 sd = normalize(uSunDir);
  float s = max(dot(d, sd), 0.0);
  float disc = smoothstep(0.9992, 0.9998, s);
  col += uSunColor * (pow(s, 220.0) * 1.6 + pow(s, 18.0) * 0.38) * uSunGlow * (1.0 - uStorm * 0.9);
  col = mix(col, uSunColor * 1.25, disc * uSunGlow * (1.0 - uStorm));
  gl_FragColor = vec4(col, 1.0);
}`;

const oceanVert = `
uniform float uTime;
varying vec2 vPos;
varying float vWave;
void main() {
  vec3 p = position;
  float w = sin(p.x * 0.085 + uTime * 0.75) * 0.26 + sin(p.y * 0.13 - uTime * 0.58) * 0.18 + sin((p.x + p.y) * 0.045 + uTime * 0.36) * 0.22;
  p.z += w;
  vWave = w;
  vPos = p.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const oceanFrag = `
precision highp float;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
uniform float uStorm;
uniform vec2 uCenter;
uniform vec2 uExtent;
varying vec2 vPos;
varying float vWave;
void main() {
  float dx = (vPos.x - uCenter.x) / uExtent.x;
  float dz = (vPos.y - uCenter.y) / uExtent.y;
  float d = length(vec2(dx, dz));
  float shore = 1.0 - smoothstep(0.82, 1.42, d);
  vec3 col = mix(uDeep, uShallow, shore * 0.92);
  float ripple = sin(vPos.x * 0.55 + uTime * 1.05 + sin(vPos.y * 0.3 + uTime * 0.5) * 1.6) * 0.5 + 0.5;
  float ripple2 = sin(vPos.y * 0.72 - uTime * 0.85 + sin(vPos.x * 0.25) * 1.3) * 0.5 + 0.5;
  col += vec3(0.25, 0.38, 0.38) * (ripple * ripple2) * 0.16;
  col += vec3(0.06, 0.10, 0.12) * smoothstep(0.35, 0.9, vWave + 0.25);
  float ang = atan(vPos.y - uCenter.y, vPos.x - uCenter.x);
  float band = smoothstep(0.075, 0.0, abs(d - 0.955));
  float breakUp = 0.55 + 0.45 * sin(ang * 46.0 + uTime * 1.7 + sin(ang * 7.0) * 2.0);
  float foam = band * breakUp;
  float band2 = smoothstep(0.045, 0.0, abs(d - 0.895));
  foam += band2 * (0.4 + 0.6 * sin(ang * 34.0 - uTime * 1.3)) * 0.45;
  col = mix(col, uFoam, clamp(foam, 0.0, 1.0) * (0.62 + 0.2 * uStorm));
  col *= mix(1.0, 0.58, uStorm);
  gl_FragColor = vec4(col, 1.0);
}`;

// ---------------------------------------------------------------------------
// Environment (sky, ocean, island, roads, foliage, weather, workshop)
// ---------------------------------------------------------------------------
export function createEnvironment(scene) {
  const env = {
    sky: null, ocean: null, sun: null, hemi: null, rain: null, flash: 0,
    lightningTimer: 3.5, lightningBolt: null, lightningLife: 0,
    threats: [], focus: new THREE.Vector3(0, 0, 0),
    windowMats: [], lampMats: [], windTurbines: [], pteros: [], clouds: null,
    visitorUpdate: null, workshop: null, workshopLights: null, gridPowered: true,
    onThunder: null, storm: 0, mode: 'title',
  };

  // --- sky dome
  const skyMat = new THREE.ShaderMaterial({
    uniforms: {
      uTop: { value: new THREE.Color(0x123a62) },
      uHorizon: { value: new THREE.Color(0xf39a55) },
      uSunDir: { value: new THREE.Vector3(-0.52, 0.2, -0.8).normalize() },
      uSunColor: { value: new THREE.Color(0xffd08a) },
      uSunGlow: { value: 1.0 },
      uStorm: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: skyVert,
    fragmentShader: skyFrag,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 18), skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);
  env.sky = sky;

  // --- lights
  const hemi = new THREE.HemisphereLight(0xa9d0e8, 0x47513a, 1.15);
  scene.add(hemi);
  env.hemi = hemi;

  const sun = new THREE.DirectionalLight(0xffd29a, 2.9);
  sun.position.set(62, 52, 38);
  sun.target.position.set(0, 0, -8);
  sun.castShadow = true;
  const shadowRes = window.innerWidth < 900 ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowRes, shadowRes);
  sun.shadow.camera.left = -82;
  sun.shadow.camera.right = 82;
  sun.shadow.camera.top = 82;
  sun.shadow.camera.bottom = -82;
  sun.shadow.camera.near = 15;
  sun.shadow.camera.far = 260;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.035;
  scene.add(sun, sun.target);
  env.sun = sun;

  const fill = new THREE.DirectionalLight(0x6ca4c8, 0.42);
  fill.position.set(-50, 35, -60);
  scene.add(fill);
  env.fill = fill;

  // --- fog
  scene.fog = new THREE.Fog(0xdfae7c, 120, 520);

  // --- ocean
  const oceanMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(0x0a4058) },
      uShallow: { value: new THREE.Color(0x20999a) },
      uFoam: { value: new THREE.Color(0xe8f4ec) },
      uStorm: { value: 0 },
      uCenter: { value: new THREE.Vector2(0, -ISLAND.cz) },
      uExtent: { value: new THREE.Vector2(ISLAND.rx * 1.12, ISLAND.rz * 1.115) },
    },
    vertexShader: oceanVert,
    fragmentShader: oceanFrag,
    fog: false,
  });
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1040, 1040, 132, 132), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -1.88;
  ocean.receiveShadow = false;
  scene.add(ocean);
  env.ocean = ocean;

  // --- island land masses
  const grassTex = makeNoiseTexture('#537b3c', ['#456d34', '#628d48', '#3c6332', '#6b9149', '#4f7a3a'], 11, { blot: 20, count: 700 });
  grassTex.repeat.set(0.105, 0.105);
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, color: 0xffffff, roughness: 1.0, metalness: 0.0 });
  const cliffTex = makeNoiseTexture('#756651', ['#5e5342', '#88765c', '#514738', '#9a876a'], 21, { blot: 14, count: 480 });
  cliffTex.repeat.set(0.1, 0.22);
  const cliffMat = new THREE.MeshStandardMaterial({ map: cliffTex, color: 0xffffff, roughness: 1.0 });
  const landGeo = extrudeIsland(makeIslandShape(1.0, 180), 2.8);
  const land = new THREE.Mesh(landGeo, [grassMat, cliffMat]);
  land.position.y = -2.8;
  land.receiveShadow = true;
  land.castShadow = false;
  scene.add(land);

  const sandTex = makeNoiseTexture('#d8c08d', ['#c5aa75', '#e4cf9f', '#b89c68', '#e8d6ad'], 31, { blot: 12, count: 450, speck: true });
  sandTex.repeat.set(0.085, 0.085);
  const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, color: 0xffffff, roughness: 1.0 });
  const sandSideMat = new THREE.MeshStandardMaterial({ color: 0xb49a6d, roughness: 1.0 });
  const sand = new THREE.Mesh(extrudeIsland(makeIslandShape(1.075, 180), 0.55), [sandMat, sandSideMat]);
  sand.position.y = -1.48;
  sand.receiveShadow = true;
  scene.add(sand);

  // foam ring line near shoreline
  const foamPts = makeIslandShape(1.088, 160).map((p) => new THREE.Vector3(p.x, -1.83, p.z));
  foamPts.push(foamPts[0].clone());
  const foamGeo = new THREE.BufferGeometry().setFromPoints(foamPts);
  const foamLine = new THREE.Line(foamGeo, new THREE.LineBasicMaterial({ color: 0xe8f4ec, transparent: true, opacity: 0.5, toneMapped: false }));
  scene.add(foamLine);
  env.foamLine = foamLine;

  // warm/golden ocean palette updates in update(); title uses same land.

  // --- roads
  const roadTex = makeNoiseTexture('#4c5357', ['#41484c', '#555d61', '#3a4145', '#62696b'], 77, { blot: 10, count: 600, speck: true });
  roadTex.repeat.set(1, 1);
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, color: 0xdfe3e6, roughness: 0.9, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x877b61, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const roadGroup = new THREE.Group();
  scene.add(roadGroup);
  ROADS.forEach((road) => {
    const wide = { ...road, width: road.width + 1.15 };
    const sh = new THREE.Mesh(buildRoadGeometry(wide), shoulderMat);
    sh.position.y = 0.018; sh.receiveShadow = true; roadGroup.add(sh);
    const m = new THREE.Mesh(buildRoadGeometry(road), roadMat);
    m.position.y = 0.035; m.receiveShadow = true; roadGroup.add(m);
  });
  // edge lines + centre dashes via instancing
  const edgeMats = [];
  ROADS.forEach((road) => {
    [-1, 1].forEach((side) => {
      const pts = road.pts, w = road.width / 2 - 0.26;
      const positions = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        let dx = next[0] - prev[0], dz = next[1] - prev[1];
        const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
        positions.push(p[0] - dz * w * side, 0.056, p[1] + dx * w * side);
      }
      const g = new THREE.BufferGeometry().setFromPoints(positions.map((v, i) => (i % 3 === 0 ? new THREE.Vector3(v, positions[i + 1], positions[i + 2]) : null)).filter(Boolean));
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xd9d2b8, transparent: true, opacity: 0.42 }));
      roadGroup.add(line);
    });
  });
  // centre dashes
  const dashMats = [];
  ROADS.forEach((road) => {
    const pts = road.pts;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const dirx = (b[0] - a[0]) / L, dirz = (b[1] - a[1]) / L;
      const ang = Math.atan2(dirx, dirz);
      for (let s = 2.2; s < L - 1.6; s += 3.8) {
        const m = new THREE.Matrix4();
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ang, 0));
        m.compose(new THREE.Vector3(a[0] + dirx * s, 0.062, a[1] + dirz * s), q, new THREE.Vector3(1, 1, 1));
        dashMats.push(m);
      }
    }
  });
  const dashMesh = new THREE.InstancedMesh(box(0.13, 0.016, 1.55), new THREE.MeshStandardMaterial({ color: 0xf0d77a, roughness: 0.8, emissive: 0x8a6a1a, emissiveIntensity: 0.15 }), dashMats.length);
  dashMats.forEach((m, i) => dashMesh.setMatrixAt(i, m));
  dashMesh.receiveShadow = true;
  roadGroup.add(dashMesh);

  // --- distant mountains and volcano
  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x465a4c, roughness: 1, flatShading: true });
  const mountainMat2 = new THREE.MeshStandardMaterial({ color: 0x384b43, roughness: 1, flatShading: true });
  const addMountain = (x, z, r, h, m1 = mountainMat, m2 = mountainMat2) => {
    const g = new THREE.Group();
    g.position.set(x, -2, z);
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r, h * 0.55, 9, 2), m1);
    c1.position.y = h * 0.275;
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.55, h * 0.5, 8, 1), m2);
    c2.position.y = h * 0.55 + h * 0.25;
    c1.rotation.y = 0.4; c2.rotation.y = 1.1;
    g.add(c1, c2);
    scene.add(g);
    return g;
  };
  addMountain(132, -204, 48, 46);
  addMountain(204, -136, 36, 30);
  addMountain(-206, -124, 40, 35);
  addMountain(38, -232, 42, 33);

  // volcano
  const volcano = new THREE.Group();
  const VOLC_SCALE = 1.25;
  volcano.position.set(LOCATIONS.volcano.x, -2, LOCATIONS.volcano.z);
  volcano.scale.setScalar(VOLC_SCALE);
  const vMat1 = new THREE.MeshStandardMaterial({ color: 0x4f5848, roughness: 1, flatShading: true });
  const vMat2 = new THREE.MeshStandardMaterial({ color: 0x3f483c, roughness: 0.98, flatShading: true });
  const vMat3 = new THREE.MeshStandardMaterial({ color: 0x343d34, roughness: 0.95, flatShading: true });
  const vCone1 = new THREE.Mesh(new THREE.CylinderGeometry(19.5, 33, 17, 12, 2), vMat1); vCone1.position.y = 8.5; vCone1.rotation.y = 0.3;
  const vCone2 = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 19.5, 13, 11, 1), vMat2); vCone2.position.y = 17 + 6.5; vCone2.rotation.y = 0.9;
  const vCone3 = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 10.5, 9, 10, 1), vMat3); vCone3.position.y = 30 + 4.5; vCone3.rotation.y = 0.1;
  const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff7a2a, toneMapped: false });
  const lava = new THREE.Mesh(new THREE.CircleGeometry(5.5, 16), lavaMat);
  lava.rotation.x = -Math.PI / 2; lava.position.y = 39.08;
  [vCone1, vCone2, vCone3].forEach((c) => { c.receiveShadow = false; c.castShadow = false; volcano.add(c); });
  volcano.add(lava);
  // glowing lava streaks on the flank
  for (let i = 0; i < 3; i++) {
    const ang = -0.5 + i * 0.55;
    const streak = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9 + i * 2, 0.3), new THREE.MeshBasicMaterial({ color: 0xff6a22, toneMapped: false, transparent: true, opacity: 0.7 }));
    streak.position.set(Math.cos(ang) * 11.2, 25 - i * 2.2, -Math.sin(ang) * 11.2 + 4.5);
    streak.rotation.set(-0.62, ang + 0.2, 0.22);
    volcano.add(streak);
  }
  scene.add(volcano);
  env.volcano = volcano;
  env.lavaMat = lavaMat;
  env.smokePuffs = [];
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0x6b7276, transparent: true, opacity: 0.3, depthWrite: false });
  env.volcanoTop = new THREE.Vector3(LOCATIONS.volcano.x, -2 + 39.4 * VOLC_SCALE, LOCATIONS.volcano.z);
  env.volcanoScale = VOLC_SCALE;
  for (let i = 0; i < 9; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 7, 5), smokeMat.clone());
    puff.position.set(env.volcanoTop.x + (Math.random() - 0.5) * 4, env.volcanoTop.y + i * 3.0, env.volcanoTop.z);
    puff.userData = { phase: i / 9, drift: 0.4 + Math.random() * 0.6 };
    scene.add(puff);
    env.smokePuffs.push(puff);
  }

  // keep a reference for other builders
  env.scene = scene;
  return env;
}
