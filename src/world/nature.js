import * as THREE from 'three'
import { addPart, finishParts, paint, G, glowTexture } from '../geo.js'
import { LOC, terrainHeight, rng } from '../world.js'

const TAU = Math.PI * 2
const UP = new THREE.Vector3(0, 1, 0)

function orientedPart(parts, geo, color, origin, dir, scale) {
  const g = geo.clone()
  const d = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize()
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d)
  const m = new THREE.Matrix4().compose(new THREE.Vector3(origin[0], origin[1], origin[2]), q, new THREE.Vector3(scale[0], scale[1], scale[2]))
  g.applyMatrix4(m)
  paint(g, color)
  parts.push(g)
}

// ── Palm tree (one merged geometry, instanced everywhere) ────────────────────
function makePalmGeometry() {
  const parts = []
  for (let i = 0; i < 5; i++) {
    const r = 0.3 - i * 0.021
    const cx = 0.034 * i * i
    addPart(parts, G.cyl(r, r + 0.045, 1.42, 6), i % 2 ? 0x7f5e41 : 0x6c4e35, [cx, 0.7 + i * 1.37, 0])
  }
  const topX = 0.54, topY = 6.62
  const leafCols = [0x2f8a4f, 0x3f9f5d, 0x247246, 0x6bb25a, 0x358e52, 0x2a7c4a]
  const leaf = G.cone(0.44, 1, 4).translate(0, 0.5, 0)
  for (let k = 0; k < 10; k++) {
    const a = k / 10 * TAU + (k % 2) * 0.16
    const tilt = k % 2 ? -0.2 : -0.46
    const len = 3.5 + (k % 3) * 0.45
    const dir = [Math.cos(a), tilt, Math.sin(a)]
    orientedPart(parts, leaf, leafCols[k % leafCols.length], [topX + dir[0] * 0.12, topY, dir[2] * 0.12], dir, [1, len, 0.62])
  }
  for (let k = 0; k < 3; k++) {
    const a = k / 3 * TAU + 0.5
    addPart(parts, G.sphere(0.2, 6, 5), 0x5b3a22, [topX + Math.cos(a) * 0.27, topY - 0.12, Math.sin(a) * 0.27])
  }
  return finishParts(parts)
}

function palmPositions() {
  const r = rng(9001)
  const out = []
  const add = (x, z, s = 1) => out.push({ x, z, s, rot: r() * TAU })
  // Promenade row
  for (let x = -244; x <= 244; x += 24) {
    if (Math.abs(x) < 16 || Math.abs(x + 66) < 11) continue
    add(x + (r() - 0.5) * 3, 98.4 + (r() - 0.5) * 0.9, 0.92 + r() * 0.24)
  }
  // Scattered beach palms
  let placed = 0, guard = 0
  while (placed < 22 && guard++ < 500) {
    const x = -248 + r() * 496, z = 108 + r() * 34
    if (Math.abs(x + 66) < 13) continue
    if (x > -24 && x < 28 && z < 138) continue // keep mission beachgoer area open
    if (out.some((p) => Math.abs(p.x - x) < 12 && Math.abs(p.z - z) < 10)) continue
    add(x, z, 0.85 + r() * 0.4)
    placed++
  }
  // Central boulevard, both pavements
  for (const zc of [-200, -120, -40, 40]) {
    for (const x of [-12.6, 12.6]) {
      add(x, zc - 18 + (r() - 0.5) * 3, 0.86 + r() * 0.2)
      add(x, zc + 18 + (r() - 0.5) * 3, 0.86 + r() * 0.2)
    }
  }
  // Cretaceous Park — inside the flower beds and along the lawn edges
  for (const sx of [-21, 21]) for (const sz of [-21, 21]) add(LOC.park.x + sx, LOC.park.z + sz, 1.08 + r() * 0.16)
  for (const [sx, sz] of [[-20, 3.2], [20, -3.2], [-3.2, -20], [3.2, 20]]) add(LOC.park.x + sx, LOC.park.z + sz, 0.95 + r() * 0.15)
  // Museum planters
  add(LOC.museum.x - 19, 21, 1.0)
  add(LOC.museum.x + 19, 21, 1.0)
  // Pangaea Plaza planters
  for (const [dx, dz] of [[-24, 24], [24, 24], [-24, -24], [24, -24]]) add(LOC.plaza.x + dx, LOC.plaza.z + dz, 1.0 + r() * 0.1)
  // Kronos Bio forecourt
  for (const [x, z] of [[LOC.kronos.x - 23, -17], [LOC.kronos.x + 23, -17], [LOC.kronos.x - 23.5, -39], [LOC.kronos.x + 23.5, -39], [LOC.kronos.x - 13, -13], [LOC.kronos.x + 13, -13]]) add(x, z, 0.9 + r() * 0.15)
  return out
}

function buildPalms(scene) {
  const positions = palmPositions()
  const geo = makePalmGeometry()
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true })
  const mesh = new THREE.InstancedMesh(geo, mat, positions.length)
  const dummy = new THREE.Object3D()
  positions.forEach((p, i) => {
    dummy.position.set(p.x, terrainHeight(p.x, p.z) - 0.04, p.z)
    dummy.rotation.set(0, p.rot, 0)
    dummy.scale.setScalar(p.s)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.frustumCulled = false
  scene.add(mesh)
}

// ── Promenade lamps (instanced poles + glowing globes) ───────────────────────
function buildLamps(scene) {
  const lamps = []
  const add = (x, z) => lamps.push({ x, z })
  for (let x = -228; x <= 228; x += 24) {
    if (Math.abs(x) < 22 || Math.abs(x + 66) < 11) continue
    add(x, 92.3)
  }
  for (const [dx, dz] of [[-18, 18], [18, 18], [-18, -18], [18, -18]]) add(LOC.park.x + dx, LOC.park.z + dz)
  for (const [dx, dz] of [[-23, 0], [23, 0], [0, -23], [0, 23]]) add(LOC.plaza.x + dx, LOC.plaza.z + dz)
  for (const [dx, dz] of [[-12, -12], [12, -12], [-12, -34], [12, -34]]) add(LOC.kronos.x + dx, LOC.kronos.z + dz)
  add(LOC.museum.x - 25, 20.5); add(LOC.museum.x + 25, 20.5)

  const poleParts = []
  addPart(poleParts, G.cyl(0.13, 0.19, 4.2, 7), 0x2d2a3c, [0, 2.1, 0])
  addPart(poleParts, G.cyl(0.28, 0.34, 0.36, 7), 0x242133, [0, 0.18, 0])
  addPart(poleParts, G.cyl(0.24, 0.13, 0.2, 7), 0x3a3550, [0, 4.28, 0])
  addPart(poleParts, G.cyl(0.06, 0.06, 0.32, 5), 0x242133, [0, 4.52, 0])
  const poleGeo = finishParts(poleParts)
  const poleMesh = new THREE.InstancedMesh(poleGeo, new THREE.MeshLambertMaterial({ vertexColors: true }), lamps.length)
  const globeGeo = new THREE.IcosahedronGeometry(0.36, 1)
  const globeMesh = new THREE.InstancedMesh(globeGeo, new THREE.MeshBasicMaterial({ color: 0xffe4b0, toneMapped: false }), lamps.length)
  const d = new THREE.Object3D()
  lamps.forEach((l, i) => {
    const y = terrainHeight(l.x, l.z)
    d.position.set(l.x, y, l.z); d.rotation.set(0, 0, 0); d.scale.setScalar(1); d.updateMatrix()
    poleMesh.setMatrixAt(i, d.matrix)
    d.position.set(l.x, y + 4.88, l.z); d.scale.set(1, 1.15, 1); d.updateMatrix()
    globeMesh.setMatrixAt(i, d.matrix)
  })
  poleMesh.frustumCulled = globeMesh.frustumCulled = false
  scene.add(poleMesh, globeMesh)
}

// ── Beach life: umbrellas, towels, coolers and a lifeguard tower ─────────────
function buildBeach(scene, colliders) {
  const parts = []
  const palettes = [[0xff6b6b, 0xfff1d6], [0x39c5bb, 0xfff1d6], [0xffd166, 0xff7f50], [0xb388ff, 0xfff1d6]]
  const spots = [
    [-205, 116, 0], [-170, 131, 1], [-136, 112, 2], [-100, 126, 0], [-30, 141, 1], [34, 144, 2], [64, 121, 0],
    [96, 136, 1], [133, 115, 2], [168, 134, 0], [205, 118, 1], [232, 140, 2], [-228, 139, 1],
  ]
  const r = rng(5511)
  spots.forEach(([x, z, pi], i) => {
    const [c1, c2] = palettes[pi]
    const y = 0.07
    // umbrella
    addPart(parts, G.cyl(0.055, 0.075, 3.1, 6), 0xefe5d4, [x, y + 1.55, z])
    addPart(parts, G.cone(2.15, 0.9, 8, 1, true), c1, [x, y + 3.22, z], [0, i * 0.7, 0])
    addPart(parts, G.cone(0.28, 0.36, 8), c2, [x, y + 3.8, z])
    // towel + stripe + cooler + beach ball
    const a = r() * 0.7 - 0.35
    const tx = x + 1.9, tz = z + 0.7
    addPart(parts, G.box(1.15, 0.05, 2.3), c2, [tx, y + 0.045, tz], [0, a, 0])
    addPart(parts, G.box(0.32, 0.06, 2.3), c1, [tx - 0.2, y + 0.05, tz], [0, a, 0])
    addPart(parts, G.box(0.52, 0.42, 0.36), i % 2 ? 0x2f80ed : 0xe74c3c, [tx + 1.1, y + 0.23, tz - 0.5], [0, a + 0.5, 0])
    addPart(parts, G.box(0.56, 0.07, 0.4), 0xf4f1ea, [tx + 1.1, y + 0.48, tz - 0.5], [0, a + 0.5, 0])
    const cols = [0xff5a5a, 0xffd93d, 0x4aa9ff, 0x6bcB77]
    addPart(parts, G.sphere(0.24, 8, 6), cols[i % 4], [tx - 0.9, y + 0.26, tz + 1.4])
  })

  // Lifeguard tower — pastel teal & coral, Santa Monica style
  const lx = 56, lz = 137.5, ly = 0.07
  for (const sx of [-1.35, 1.35]) for (const sz of [-1.2, 1.2]) {
    addPart(parts, G.box(0.24, 2.5, 0.24), 0xf5ead8, [lx + sx, ly + 1.25, lz + sz])
    addPart(parts, G.box(0.34, 0.2, 0.34), 0x29a6a6, [lx + sx, ly + 0.1, lz + sz])
  }
  addPart(parts, G.box(4.2, 0.28, 3.9), 0xf5ead8, [lx, ly + 2.55, lz])
  addPart(parts, G.box(3.2, 2.15, 2.9), 0x35b5b0, [lx, ly + 3.78, lz])
  addPart(parts, G.box(3.24, 0.55, 2.94), 0xf5ead8, [lx, ly + 3.25, lz])
  addPart(parts, G.box(2.2, 0.95, 0.1), 0x13293d, [lx, ly + 4.15, lz - 1.46])
  addPart(parts, G.box(2.3, 0.12, 0.14), 0xff6b6b, [lx, ly + 4.66, lz - 1.48])
  addPart(parts, G.cone(3.3, 1.15, 4), 0xf5ead8, [lx, ly + 5.42, lz], [0, Math.PI / 4, 0])
  addPart(parts, G.sphere(0.2, 6, 5), 0xff6b6b, [lx, ly + 6.08, lz])
  // Ramp
  addPart(parts, G.box(1.5, 0.16, 3.4), 0xe8d9c2, [lx + 2.3, ly + 1.3, lz + 0.2], [0, 0, -0.63])
  // Rails
  for (const sx of [-2.0, 2.0]) {
    addPart(parts, G.box(0.09, 0.95, 3.8), 0xff6b6b, [lx + sx, ly + 3.05, lz])
  }
  addPart(parts, G.box(0.1, 2.3, 0.1), 0xf5ead8, [lx - 1.7, ly + 6.9, lz + 1.2])
  addPart(parts, G.box(0.9, 0.55, 0.06), 0xff6b6b, [lx - 1.25, ly + 7.75, lz + 1.2])
  // Surfboards leaning on the tower
  addPart(parts, G.box(0.55, 2.5, 0.14), 0xffd166, [lx - 2.7, ly + 1.27, lz + 1.5], [0, 0, 0.18])
  addPart(parts, G.box(0.55, 2.5, 0.14), 0xff6b6b, [lx - 2.95, ly + 1.22, lz + 1.25], [0, 0, 0.25])
  colliders.push({ x0: lx - 2.2, x1: lx + 2.2, z0: lz - 1.6, z1: lz + 1.8, tag: 'lifeguard' })

  const mesh = new THREE.Mesh(finishParts(parts), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))
  mesh.frustumCulled = false
  scene.add(mesh)
}

// ── The pier + its Ferris wheel ──────────────────────────────────────────────
function buildPier(scene) {
  const px = LOC.pierX
  const z0 = 100, z1 = 192
  const len = z1 - z0, cz = (z0 + z1) / 2
  const parts = []

  // Deck
  addPart(parts, G.box(16, 0.42, len), 0x87654b, [px, 0.21, cz])
  addPart(parts, G.box(16.2, 0.09, len), 0x5f4536, [px, 0.37, cz])
  for (let z = z0 + 2; z < z1; z += 3.5) addPart(parts, G.box(16.1, 0.035, 0.16), 0x4e392e, [px, 0.425, z])
  // Support posts in the water
  for (let z = z0 + 8; z <= z1 - 2; z += 12) {
    for (const dx of [-7.2, 7.2]) {
      addPart(parts, G.cyl(0.34, 0.38, 3.4, 7), 0x4c382d, [px + dx, -1.2, z])
    }
    addPart(parts, G.box(14.8, 0.32, 0.34), 0x4c382d, [px, 0.45, z])
  }
  // Railings
  for (const dx of [-7.6, 7.6]) {
    addPart(parts, G.box(0.14, 0.13, len - 1), 0xe9d9c3, [px + dx, 1.5, cz])
    addPart(parts, G.box(0.08, 0.08, len - 1), 0xe9d9c3, [px + dx, 0.92, cz])
    for (let z = z0 + 1.5; z <= z1 - 1; z += 5.5) addPart(parts, G.box(0.17, 1.2, 0.17), 0x29a6a6, [px + dx, 0.95, z])
  }
  // Entrance arch
  for (const dx of [-7.2, 7.2]) addPart(parts, G.box(0.5, 5.2, 0.5), 0x29a6a6, [px + dx, 3.0, 102.2])
  addPart(parts, G.box(15.8, 0.5, 0.6), 0xf5ead8, [px, 5.55, 102.2])
  addPart(parts, G.box(15.8, 0.22, 0.66), 0xff6b6b, [px, 5.18, 102.2])

  // A-frame legs for the wheel (static)
  const hubY = 13.2, wheelZ = 186.5
  const legH = Math.hypot(4.7, hubY - 0.42), legA = Math.atan2(4.7, hubY - 0.42)
  for (const dx of [-1, 1]) {
    addPart(parts, G.box(0.42, legH, 0.42), 0xe3e8f0, [px + dx * 2.35, (hubY + 0.42) / 2, wheelZ], [0, 0, -dx * legA])
    addPart(parts, G.box(0.3, 0.3, 0.3), 0xff6b9a, [px + dx * 4.7, 0.6, wheelZ])
  }
  addPart(parts, G.box(6.6, 0.28, 0.3), 0xff6b9a, [px, 7.2, wheelZ])
  addPart(parts, G.cyl(0.22, 0.22, 2.2, 8), 0x9aa4b8, [px, hubY, wheelZ], [Math.PI / 2, 0, 0])

  const pier = new THREE.Mesh(finishParts(parts), new THREE.MeshLambertMaterial({ vertexColors: true }))
  scene.add(pier)

  // String lights along the railings (all bulbs merged)
  const bulbs = []
  const cols = [0xffe7ad, 0xff88ad, 0x88ecff, 0xffe7ad]
  let bi = 0
  for (const dx of [-7.45, 7.45]) {
    for (let z = z0 + 3; z <= z1 - 2; z += 3.2) {
      addPart(bulbs, G.sphere(0.115, 5, 4), cols[bi++ % cols.length], [px + dx, 1.78 + Math.sin(z * 1.7) * 0.08, z])
    }
  }
  const stringMesh = new THREE.Mesh(finishParts(bulbs), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }))
  scene.add(stringMesh)

  // ── Ferris wheel ───────────────────────────────────────────────────────────
  const wheel = new THREE.Group()
  wheel.position.set(px, hubY, wheelZ)
  scene.add(wheel)
  const R = 10.4
  const wheelParts = []
  addPart(wheelParts, G.torus(R, 0.24, 7, 56), 0xff6b9a, [0, 0, 0])
  addPart(wheelParts, G.torus(R - 2.2, 0.12, 6, 48), 0x77ecff, [0, 0, 0.02])
  addPart(wheelParts, G.torus(R * 0.36, 0.1, 6, 28), 0xffe7ad, [0, 0, -0.02])
  const spokeGeo = new THREE.CylinderGeometry(0.075, 0.075, R, 5).translate(0, R / 2, 0)
  for (let k = 0; k < 12; k++) {
    addPart(wheelParts, spokeGeo, k % 2 ? 0xffe7ad : 0xffa3c2, [0, 0, 0], [0, 0, k / 12 * TAU])
  }
  const wheelMesh = new THREE.Mesh(finishParts(wheelParts), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }))
  wheel.add(wheelMesh)

  // Hub
  const hub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), new THREE.MeshBasicMaterial({ color: 0xffd166, toneMapped: false }))
  wheel.add(hub)
  // Soft glow behind the wheel
  const glowMat = new THREE.SpriteMaterial({ map: glowTexture(0xff6b9a, 0.55, 0.32), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55, toneMapped: false })
  const glow = new THREE.Sprite(glowMat)
  glow.scale.set(34, 34, 1)
  glow.position.set(px, hubY + 0.5, wheelZ - 0.8)
  scene.add(glow)

  const gondolas = []
  const gCols = [0xff6b6b, 0xffd166, 0x4ecdc4, 0xc77dff, 0xff9f43, 0x5dade2]
  const darkMat = new THREE.MeshBasicMaterial({ color: 0x1b2238, toneMapped: false })
  for (let k = 0; k < 12; k++) {
    const a = k / 12 * TAU
    const g = new THREE.Group()
    g.position.set(Math.cos(a) * R, Math.sin(a) * R, 0)
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 1.55), new THREE.MeshBasicMaterial({ color: gCols[k % gCols.length], toneMapped: false }))
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.18, 1.65), darkMat)
    roof.position.y = 0.74
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 1.6), darkMat)
    base.position.y = -0.76
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.44, 1.58), darkMat)
    win.position.y = 0.18
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.22), darkMat)
    clip.position.y = 1.05
    g.add(body, roof, base, win, clip)
    wheel.add(g)
    gondolas.push(g)
  }
  return { wheel, gondolas, hubY, wheelZ }
}

export function buildNature(scene, colliders) {
  buildPalms(scene)
  buildLamps(scene)
  buildBeach(scene, colliders)
  const ferris = buildPier(scene)

  return {
    update(dt, t) {
      ferris.wheel.rotation.z += dt * 0.14
      for (const g of ferris.gondolas) g.rotation.z = -ferris.wheel.rotation.z
      // subtle second rotation so spokes shimmer slightly
      ferris.wheel.rotation.z += Math.sin(t * 0.4) * dt * 0.03
    },
  }
}
