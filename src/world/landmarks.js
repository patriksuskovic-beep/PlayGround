import * as THREE from 'three'
import { addPart, finishParts, paint, G } from '../geo.js'
import { LOC } from '../world.js'

// ── Hero landmark: MUSEUM OF CRETACEOUS HISTORY ─────────────────────────────
function buildMuseum(scene, kit, colliders) {
  const cx = LOC.museum.x, cz = 46.5, base = 0.25
  // Main hall
  kit.addBuilding({ x: cx, z: cz, w: 44, d: 23, h: 13.5, y: base, style: 'museum', roof: 0, collide: false })
  // Wings
  kit.addBuilding({ x: cx - 21, z: cz - 0.4, w: 9, d: 25, h: 11, y: base, style: 'museum', roof: 1, collide: false })
  kit.addBuilding({ x: cx + 21, z: cz - 0.4, w: 9, d: 25, h: 11, y: base, style: 'museum', roof: 1, collide: false })
  // Portico entablature
  const entY = base + 13.5 + 0.95
  kit.addDetail(cx, entY, cz, 48.5, 1.9, 26, 0xe4cfb2)
  kit.addDetail(cx, entY - 1.05, cz, 48.9, 0.28, 26.4, 0xc9b292)
  kit.addNeon(cx, entY + 1.02, cz + 13.06, 48.4, 0.16, 0.12, 0xffd587)
  // Front columns
  for (let i = 0; i < 8; i++) {
    const x = cx - 19.5 + i * (39 / 7)
    kit.addDetailCyl(x, base + 0.35, cz + 13.1, 0.95, 1.05, 0.7, 0xcdb89e)
    kit.addDetailCyl(x, base + 0.7 + 5.85, cz + 13.1, 0.7, 0.86, 11.7, 0xead8bd)
    kit.addDetailCyl(x, base + 0.7 + 11.7 + 0.4, cz + 13.1, 1.02, 0.72, 0.8, 0xd6c2a6)
  }
  // Steps toward the promenade
  kit.addDetail(cx, base + 0.14, cz + 16.7, 35, 0.28, 3.2, 0xd8c4a8)
  kit.addDetail(cx, base + 0.07, cz + 18.5, 39, 0.14, 3.0, 0xcbb699)
  kit.addDetail(cx, base + 0.02, cz + 20.0, 43, 0.08, 2.6, 0xbfa98e)
  // Pediment
  const tri = new THREE.Shape()
  tri.moveTo(-24.2, 0); tri.lineTo(24.2, 0); tri.lineTo(0, 6.8); tri.closePath()
  const pedGeo = new THREE.ExtrudeGeometry(tri, { depth: 24.6, bevelEnabled: false })
  const ped = new THREE.Mesh(pedGeo, new THREE.MeshLambertMaterial({ color: 0xe7d2b6 }))
  ped.position.set(cx, entY + 0.95, cz - 12.6)
  scene.add(ped)
  // Gold medallion in the pediment
  const med = new THREE.Mesh(new THREE.CircleGeometry(1.6, 20), new THREE.MeshBasicMaterial({ color: 0xffc857, toneMapped: false }))
  med.position.set(cx, entY + 3.3, cz + 12.08)
  scene.add(med)
  // Museum sign
  kit.addSign({
    text: 'MUSEUM OF CRETACEOUS HISTORY', color: '#fff0cf', bg: 'rgba(52,32,36,0.96)', x: cx, y: entY + 0.05, z: cz + 13.15,
    w: 34, h: 1.8, board: false, border: true, maxSize: 72, accent: '#ffc857',
  })
  // Banner on the west wing
  kit.addSign({
    text: 'LIVE EXHIBIT: THE LAND BEFORE US', color: '#2a1d38', bg: '#ffcf66', x: cx - 21, y: base + 8.2, z: cz + 12.2,
    w: 10.5, h: 2.4, border: true, maxSize: 60,
  })
  colliders.push({ x0: cx - 26.6, x1: cx + 26.6, z0: cz - 12.8, z1: cz + 13.9, tag: 'museum' })

  // Planter boxes flanking the plaza
  for (const [px, pz] of [[cx - 19, 21], [cx + 19, 21]]) {
    kit.addDetail(px, 0.65, pz, 4.0, 0.8, 4.0, 0x9b8a85)
    kit.addDetail(px, 1.15, pz, 3.4, 0.3, 3.4, 0x3d7b4a)
    kit.addNeon(px, 1.33, pz, 3.0, 0.1, 3.0, 0x6da85d)
    colliders.push({ x0: px - 2.1, x1: px + 2.1, z0: pz - 2.1, z1: pz + 2.1, tag: 'planter' })
  }
}

// ── KRONOS BIO campus ────────────────────────────────────────────────────────
function buildKronos(scene, kit, colliders) {
  const cx = LOC.kronos.x, cz = LOC.kronos.z, base = 0.25
  // Main hall + upper lab block
  kit.addBuilding({ x: cx, z: -54, w: 36, d: 18, h: 11, y: base, style: 'lab', roof: 1, collide: false })
  kit.addBuilding({ x: cx, z: -55.5, w: 22, d: 11, h: 10, y: base + 11, style: 'lab', roof: 1, collide: false })
  // Side wings
  kit.addBuilding({ x: cx - 20.5, z: -52, w: 9, d: 12, h: 6.4, y: base, style: 'lab', roof: 2, collide: false })
  kit.addBuilding({ x: cx + 20.5, z: -52, w: 9, d: 12, h: 6.4, y: base, style: 'lab', roof: 2, collide: false })
  colliders.push({ x0: cx - 25, x1: cx + 25, z0: -63.2, z1: -45.0, tag: 'kronos' })

  // Green bio-luminescent piping
  kit.addNeon(cx, base + 11 + 10 + 0.2, -55.5, 22.3, 0.28, 11.3, 0x9dff5a)
  kit.addNeon(cx, base + 11 + 5.2, -55.5 + 5.57, 0.3, 9.6, 0.14, 0x8dff4f)
  kit.addNeon(cx - 10.9, base + 11 + 5, -55.5 + 5.57, 0.24, 10, 0.14, 0x8dff4f)
  kit.addNeon(cx + 10.9, base + 11 + 5, -55.5 + 5.57, 0.24, 10, 0.14, 0x8dff4f)
  kit.addNeon(cx, base + 10.4, -45.0 + 0.08, 36, 0.26, 0.14, 0x8dff4f)
  // Entrance
  kit.addDetail(cx, base + 2.35, -44.9, 6.4, 4.5, 0.25, 0x0d171d)
  kit.addNeon(cx - 3.4, base + 2.3, -44.72, 0.22, 4.4, 0.14, 0x9dff5a)
  kit.addNeon(cx + 3.4, base + 2.3, -44.72, 0.22, 4.4, 0.14, 0x9dff5a)
  kit.addNeon(cx, base + 4.72, -44.72, 7.0, 0.24, 0.16, 0x9dff5a)
  kit.addSign({ text: 'KRONOS BIO', color: '#c8ff6a', bg: 'rgba(7,18,20,0.95)', x: cx, y: base + 8.5, z: -44.86, w: 22, h: 3.5, accent: '#57ff8a', sub: 'GENETICS DIVISION  ·  EST. 65,000,000 BC', maxSize: 100 })
  // Lab wing labels
  kit.addSign({ text: 'BIO-VAULT 01', color: '#9dff5a', bg: 'rgba(7,18,20,0.94)', x: cx - 20.5, y: base + 4.9, z: -45.85, w: 7.6, h: 1.9, board: true, border: true, maxSize: 64 })
  kit.addSign({ text: 'BIO-VAULT 02', color: '#9dff5a', bg: 'rgba(7,18,20,0.94)', x: cx + 20.5, y: base + 4.9, z: -45.85, w: 7.6, h: 1.9, board: true, border: true, maxSize: 64 })
  // Cooling towers at the back
  for (const dx of [-15, 15]) {
    kit.addDetailCyl(cx + dx, base + 8, -61.5, 1.3, 1.7, 15, 0x45505c)
    kit.addDetailCyl(cx + dx, base + 15.6, -61.5, 1.55, 1.55, 0.35, 0x2c343e)
    kit.addNeon(cx + dx, base + 15.9, -61.5, 2.1, 0.22, 2.1, 0x8dff4f)
  }
  // Plaza guide lights leading out from the entrance
  for (const z of [-39, -32, -25, -18, -12]) {
    for (const dx of [-10, 10]) {
      kit.addDetail(cx + dx, base + 0.25, z, 0.42, 0.5, 0.42, 0x2a333c)
      kit.addNeon(cx + dx, base + 0.58, z, 0.3, 0.16, 0.3, 0x9dff5a)
    }
  }
  kit.addNeon(cx, base + 0.035, -28.5, 42, 0.025, 0.32, 0x79ff4a)
  kit.addNeon(cx, base + 0.036, -11.5, 42, 0.025, 0.32, 0x79ff4a)
}

// ── PANGAEA PLAZA — boss arena ───────────────────────────────────────────────
function buildPlaza(scene, kit, colliders) {
  const cx = LOC.plaza.x, cz = LOC.plaza.z, base = 0.25
  // Central dais
  kit.addDetailCyl(cx, base + 0.035, cz, 18.5, 18.5, 0.09, 0x4a485e)
  kit.addDetailCyl(cx, base + 0.04, cz, 12.2, 12.2, 0.1, 0x3c3a50)
  // Glowing inlay rings
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc857, transparent: true, opacity: 0.9, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  const r1 = new THREE.Mesh(new THREE.RingGeometry(17.3, 18.1, 64), ringMat)
  r1.rotation.x = -Math.PI / 2; r1.position.set(cx, base + 0.1, cz)
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.62, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  const r2 = new THREE.Mesh(new THREE.RingGeometry(9.2, 9.55, 56), ringMat2)
  r2.rotation.x = -Math.PI / 2; r2.position.set(cx, base + 0.1, cz)
  scene.add(r1, r2)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    kit.addNeon(cx + Math.cos(a) * 13.4, base + 0.097, cz + Math.sin(a) * 13.4, 6.4, 0.02, 0.24, 0xffc857, -a + Math.PI / 2)
  }
  // Corner planters
  const spots = [[cx - 24, cz + 24], [cx + 24, cz + 24], [cx - 24, cz - 24], [cx + 24, cz - 24]]
  for (const [px, pz] of spots) {
    kit.addDetail(px, base + 0.55, pz, 6.0, 0.8, 6.0, 0x8d7f85)
    kit.addDetail(px, base + 1.05, pz, 5.1, 0.32, 5.1, 0x397146)
    kit.addNeon(px, base + 1.23, pz, 4.6, 0.1, 4.6, 0x67a85c)
    colliders.push({ x0: px - 3.1, x1: px + 3.1, z0: pz - 3.1, z1: pz + 3.1, tag: 'planter' })
  }
  // Entrance sign at the north edge, facing the approaching player
  kit.addDetail(cx - 8.4, base + 2.2, cz - 28.7, 0.65, 4.5, 0.65, 0x2a2638)
  kit.addDetail(cx + 8.4, base + 2.2, cz - 28.7, 0.65, 4.5, 0.65, 0x2a2638)
  kit.addSign({ text: 'PANGAEA PLAZA', color: '#ffd166', bg: 'rgba(13,11,28,0.93)', x: cx, y: base + 6.2, z: cz - 28.55, w: 19.5, h: 3.5, accent: '#ffd166', sub: 'HOME OF THE CITY CHAMPIONSHIP', maxSize: 100 })
  // Low bollard lights circling the plaza
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2
    const bx = cx + Math.cos(a) * 25.2, bz = cz + Math.sin(a) * 25.2
    if (Math.abs(bx - cx) > 22 && Math.abs(bz - cz) > 22) continue
    kit.addDetail(bx, base + 0.35, bz, 0.46, 0.7, 0.46, 0x2a2a3a)
    kit.addNeon(bx, base + 0.76, bz, 0.34, 0.18, 0.34, 0xffd166)
  }
}

// ── CRETACEOUS PARK — fountain, lawns, statue ────────────────────────────────
function buildPark(scene, kit, colliders) {
  const cx = LOC.park.x, cz = LOC.park.z, base = 0.25
  // Lawn (slightly raised so it reads above the pavement)
  kit.addDetail(cx, base + 0.035, cz, 56, 0.07, 56, 0x3e7b4b)
  kit.addDetail(cx, base + 0.075, cz, 22, 0.02, 22, 0x478a54)
  // Paths crossing through the lawn
  kit.addDetail(cx, base + 0.105, cz, 56, 0.035, 3.8, 0xe3cfa9)
  kit.addDetail(cx, base + 0.103, cz, 3.8, 0.035, 56, 0xdfc9a2)
  // Circular plaza around fountain
  kit.addDetailCyl(cx, base + 0.125, cz, 8.6, 8.6, 0.07, 0xe6d2b0)
  // Fountain basin
  kit.addDetailCyl(cx, base + 0.06, cz, 6.4, 6.6, 0.42, 0xb9a69a)
  kit.addDetailCyl(cx, base + 0.34, cz, 6.0, 6.2, 0.26, 0xd2c0b0)
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(5.5, 5.5, 0.12, 28),
    new THREE.MeshStandardMaterial({ color: 0x2f97ab, roughness: 0.16, metalness: 0.25, emissive: 0x0e3a44, emissiveIntensity: 0.4 })
  )
  water.position.set(cx, base + 0.55, cz)
  scene.add(water)
  // Pedestal
  kit.addDetailCyl(cx, base + 0.55 + 1.15, cz, 1.05, 1.35, 2.3, 0xab988e)
  kit.addDetailCyl(cx, base + 2.88, cz, 1.45, 1.45, 0.28, 0x8e7b76)
  // Bronze T-Rex statue
  const parts = []
  const B = 0x9a7a44
  addPart(parts, G.sphere(1, 10, 8), B, [0, 2.05, 0.05], [0, 0, 0], [0.85, 0.92, 1.25])
  addPart(parts, G.cyl(0.4, 0.58, 1.35, 8), B, [0, 2.85, -0.85], [-0.6, 0, 0])
  addPart(parts, G.sphere(1, 9, 7), B, [0, 3.62, -1.35], [0, 0, 0], [0.56, 0.5, 0.82])
  addPart(parts, G.sphere(1, 8, 6), B, [0, 3.42, -2.02], [0, 0, 0], [0.4, 0.32, 0.68])
  addPart(parts, G.box(0.64, 0.18, 1.0), B, [0, 3.16, -1.85], [0.06, 0, 0])
  addPart(parts, G.cone(0.52, 2.9, 7), B, [0, 2.08, 2.05], [1.95, 0, 0])
  addPart(parts, G.cone(0.25, 0.7, 5), B, [0, 3.0, -0.35], [0.5, 0, 0])
  for (const s of [-1, 1]) {
    addPart(parts, G.cyl(0.25, 0.34, 1.65, 7), B, [s * 0.62, 1.2, 0.25], [0.16, 0, s * 0.1])
    addPart(parts, G.box(0.55, 0.3, 0.95), B, [s * 0.66, 0.35, -0.05])
    addPart(parts, G.box(0.2, 0.55, 0.2), B, [s * 0.72, 2.65, -0.9], [-0.9, 0, 0])
  }
  const statue = new THREE.Mesh(finishParts(parts), new THREE.MeshStandardMaterial({ vertexColors: true, color: 0xffffff, metalness: 0.82, roughness: 0.34 }))
  statue.position.set(cx, base + 3.0, cz)
  statue.scale.setScalar(1.28)
  statue.rotation.y = -0.5
  scene.add(statue)
  // Water jets
  const jetMat = new THREE.MeshBasicMaterial({ color: 0xbfefff, transparent: true, opacity: 0.55, toneMapped: false })
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 2.6, 5), jetMat)
    jet.position.set(cx + Math.cos(a) * 3.7, base + 1.8, cz + Math.sin(a) * 3.7)
    jet.rotation.z = Math.cos(a) * 0.35
    jet.rotation.x = -Math.sin(a) * 0.35
    scene.add(jet)
  }
  colliders.push({ x0: cx - 6.7, x1: cx + 6.7, z0: cz - 6.7, z1: cz + 6.7, tag: 'fountain' })

  // Flower beds in the lawn corners
  for (const [sx, sz] of [[-21, -21], [21, -21], [-21, 21], [21, 21]]) {
    kit.addDetail(cx + sx, base + 0.09, cz + sz, 7.0, 0.08, 7.0, 0x2f6239)
    const cols = [0xff6b8a, 0xffd166, 0xf59cff, 0xff8b5c]
    for (let i = 0; i < 12; i++) {
      const fx = cx + sx + (Math.sin(i * 2.3) * 2.8)
      const fz = cz + sz + (Math.cos(i * 1.7) * 2.8)
      kit.addNeon(fx, base + 0.2, fz, 0.34, 0.18, 0.34, cols[i % cols.length])
    }
  }
  // Entrance arch sign on the south path
  const sy = base + 7.0
  kit.addDetail(cx - 6.6, base + 3.6, cz + 28.4, 0.62, 7.2, 0.62, 0x3c3248)
  kit.addDetail(cx + 6.6, base + 3.6, cz + 28.4, 0.62, 7.2, 0.62, 0x3c3248)
  kit.addSign({ text: 'CRETACEOUS PARK', color: '#b9ff6a', bg: 'rgba(9,22,16,0.94)', x: cx, y: sy, z: cz + 28.55, w: 14.5, h: 2.9, accent: '#ffd166', sub: 'EST. 1993  ·  PLEASE DO NOT FEED THE T-REX', maxSize: 88 })
  colliders.push({ x0: cx - 7.0, x1: cx - 6.2, z0: cz + 28.0, z1: cz + 28.8, tag: 'arch' })
  colliders.push({ x0: cx + 6.2, x1: cx + 7.0, z0: cz + 28.0, z1: cz + 28.8, tag: 'arch' })
}

export function buildLandmarks(scene, kit, colliders) {
  buildMuseum(scene, kit, colliders)
  buildKronos(scene, kit, colliders)
  buildPlaza(scene, kit, colliders)
  buildPark(scene, kit, colliders)
}
