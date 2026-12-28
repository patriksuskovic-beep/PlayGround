import * as THREE from 'three'
import { addPart, finishParts, G } from '../geo.js'
import { XS, ZS, ROAD_HALF, BLOCKS, BLOCK_HALF } from '../world.js'

/** Asphalt, lane paint, zebra crossings, sidewalks and the beachfront promenade. */
export function buildRoads(scene) {
  // ── City base (mostly hidden under roads + blocks) ─────────────────────────
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(640, 0.5, 480),
    new THREE.MeshLambertMaterial({ color: 0x4a4658 })
  )
  base.position.set(0, -0.27, -134)
  scene.add(base)

  // ── Asphalt ────────────────────────────────────────────────────────────────
  const roadParts = []
  const ASPHALT = 0x2a2c3c
  for (const z of ZS) addPart(roadParts, G.box(552, 0.06, ROAD_HALF * 2), ASPHALT, [0, 0.0, z])
  for (const x of XS) {
    // extension north of the grid + strips between each east-west road
    addPart(roadParts, G.box(ROAD_HALF * 2, 0.06, 32), ASPHALT, [x, 0.0, -256])
    for (let i = 0; i < ZS.length - 1; i++) {
      const len = ZS[i + 1] - ZS[i] - ROAD_HALF * 2
      addPart(roadParts, G.box(ROAD_HALF * 2, 0.06, len), ASPHALT, [x, 0.0, (ZS[i] + ZS[i + 1]) / 2])
    }
  }
  const roadMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.02 })
  const roads = new THREE.Mesh(finishParts(roadParts), roadMat)
  roads.position.y = 0.02 // asphalt top at y = 0.05
  scene.add(roads)

  // ── Sidewalk / block platforms ─────────────────────────────────────────────
  const platParts = []
  const topCols = [0xb7a6a0, 0xc2b2a8, 0xac9da0, 0xcdbcae]
  for (const b of BLOCKS) {
    const col = topCols[(b.col * 3 + b.row * 5) % topCols.length]
    addPart(platParts, G.box(62.8, 0.18, 62.8), 0x7c717c, [b.x, 0.09, b.z])
    addPart(platParts, G.box(62, 0.25, 62), col, [b.x, 0.125, b.z])
  }
  // Beachfront promenade (runs the full width of the city)
  addPart(platParts, G.box(552, 0.25, 14), 0x6d6574, [0, 0.09, 95])
  addPart(platParts, G.box(551, 0.25, 12), 0xd5bfa9, [0, 0.13, 95])
  // Decorative tile band down the promenade
  addPart(platParts, G.box(551, 0.26, 1.4), 0xc26a58, [0, 0.132, 95.2], [0, 0, 0])
  addPart(platParts, G.box(551, 0.265, 0.25), 0xf0d9b8, [0, 0.135, 94.1])
  addPart(platParts, G.box(551, 0.265, 0.25), 0xf0d9b8, [0, 0.135, 96.3])
  // Kerb strip between promenade and sand
  addPart(platParts, G.box(551, 0.3, 0.5), 0xe4d2bb, [0, 0.15, 101.1])
  const platforms = new THREE.Mesh(finishParts(platParts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }))
  scene.add(platforms)

  // ── Lane paint (one instanced mesh per colour) ─────────────────────────────
  const yellow = []
  const white = []
  const add = (arr, x, z, sx, sz) => arr.push([x, 0.074, z, sx, sz])

  // East-west road segments (split around intersections)
  for (const z of ZS) {
    let cursor = -274
    for (const x of XS) {
      for (let d = cursor + 3.2; d < x - ROAD_HALF - 3; d += 7.4) {
        add(yellow, d, z, 3.1, 0.2)
        add(white, d + 3.5, z - 4.6, 1.9, 0.13)
        add(white, d + 3.5, z + 4.6, 1.9, 0.13)
      }
      cursor = x + ROAD_HALF + 1.5
    }
    for (let d = cursor + 1.7; d < 274; d += 7.4) {
      add(yellow, d, z, 3.1, 0.2)
      add(white, d + 3.5, z - 4.6, 1.9, 0.13)
      add(white, d + 3.5, z + 4.6, 1.9, 0.13)
    }
  }
  // North-south road segments
  for (const x of XS) {
    let cursor = -276
    for (const zline of ZS) {
      for (let d = cursor + 3.2; d < zline - ROAD_HALF - 3; d += 7.4) {
        add(yellow, x, d, 0.2, 3.1)
        add(white, x - 4.6, d + 3.5, 0.13, 1.9)
        add(white, x + 4.6, d + 3.5, 0.13, 1.9)
      }
      cursor = zline + ROAD_HALF + 1.5
    }
    for (let d = cursor + 1.7; d < 88.5; d += 7.4) {
      add(yellow, x, d, 0.2, 3.1)
      add(white, x - 4.6, d + 3.5, 0.13, 1.9)
      add(white, x + 4.6, d + 3.5, 0.13, 1.9)
    }
  }

  // Zebra crossings at every intersection
  const zebra = []
  for (let zi = 0; zi < ZS.length; zi++) {
    const z = ZS[zi]
    for (const x of XS) {
      const off = ROAD_HALF + 2.5
      for (let k = 0; k < 6; k++) {
        const t = -5.5 + k * 2.2
        zebra.push([x + t, 0.073, z - off, 1.0, 2.6]) // north approach
        if (zi < ZS.length - 1) zebra.push([x + t, 0.073, z + off, 1.0, 2.6]) // south approach
        zebra.push([x - off, 0.073, z + t, 2.6, 1.0]) // west approach
        zebra.push([x + off, 0.073, z + t, 2.6, 1.0]) // east approach
      }
    }
  }

  const dummy = new THREE.Object3D()
  function instanced(list, color, opacity = 1) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, toneMapped: false, depthWrite: opacity >= 1 })
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.016, 1), mat, list.length)
    for (let i = 0; i < list.length; i++) {
      const [x, y, z, sx, sz] = list[i]
      dummy.position.set(x, y, z)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(sx, 1, sz)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.frustumCulled = false
    mesh.renderOrder = 1
    return mesh
  }
  scene.add(instanced(yellow, 0xf3bd4d, 0.92))
  scene.add(instanced(white, 0xf2ecdf, 0.62))
  scene.add(instanced(zebra, 0xf5efe2, 0.78))

  // ── Storm drains / curb accents for a bit of street texture ────────────────
  const drainParts = []
  for (const z of ZS) {
    for (let x = -230; x <= 230; x += 40) {
      addPart(drainParts, G.box(1.3, 0.02, 0.45), 0x12131a, [x + 7.4, 0.065, z + ROAD_HALF - 0.7])
      addPart(drainParts, G.box(1.3, 0.02, 0.45), 0x12131a, [x + 7.4, 0.065, z - ROAD_HALF + 0.7])
    }
  }
  const drains = new THREE.Mesh(finishParts(drainParts), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }))
  scene.add(drains)
}
