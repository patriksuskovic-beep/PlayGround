import * as THREE from 'three'
import { buildAtmosphere } from './world/atmosphere.js'
import { buildCity } from './world/city.js'
import { buildNature } from './world/nature.js'

// ── World constants ──────────────────────────────────────────────────────────
export const XS = [-240, -160, -80, 0, 80, 160, 240]
export const ZS = [-240, -160, -80, 0, 80]
export const ROAD_HALF = 9
export const BLOCK_HALF = 31
export const BOUNDS = { minX: -262, maxX: 262, minZ: -262, maxZ: 147.5 }

export const SUN_DIR = new THREE.Vector3(-0.52, 0.115, 0.86).normalize()
export const FOG_COLOR = 0xf39b7f

export const LOC = {
  spawn: { x: 2.5, z: 87 },
  vinny: { x: 12.6, z: 62.5 },
  park: { x: -120, z: -40 },
  kronos: { x: 120, z: -40 },
  plaza: { x: 40, z: -120 },
  museum: { x: -40, z: 40 },
  pierX: -66,
  pierZ0: 100,
  pierZ1: 192,
  foamZ: 154.5,
}

export const SPECIAL = {
  '1,2': 'park',
  '4,2': 'kronos',
  '3,1': 'plaza',
  '2,3': 'museum',
}

// Deterministic RNG so the city is identical on every visit
export function rng(seed = 1) {
  let a = seed | 0
  return function () {
    a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

export function blockCenter(col, row) {
  return { x: XS[col] + 40, z: ZS[row] + 40 }
}

const _blocks = []
for (let col = 0; col < 6; col++) for (let row = 0; row < 4; row++) _blocks.push({ col, row, ...blockCenter(col, row) })
export const BLOCKS = _blocks

export function onPier(x, z) {
  return x >= LOC.pierX - 8 && x <= LOC.pierX + 8 && z >= LOC.pierZ0 && z <= LOC.pierZ1
}

export function terrainHeight(x, z) {
  if (z > 100.6) {
    if (onPier(x, z)) return 0.42
    return 0.07
  }
  if (z >= 88.9) return 0.25 // beachfront promenade
  for (const b of BLOCKS) {
    if (Math.abs(x - b.x) <= BLOCK_HALF && Math.abs(z - b.z) <= BLOCK_HALF) return 0.25
  }
  return 0.05
}

// ── Collision helpers ────────────────────────────────────────────────────────
/** Push a circle at pos (Vector3-like with x,z) out of every building/prop AABB. */
export function collideCircle(pos, radius = 1.6) {
  pos.x = Math.max(BOUNDS.minX, Math.min(BOUNDS.maxX, pos.x))
  pos.z = Math.max(BOUNDS.minZ, Math.min(BOUNDS.maxZ, pos.z))
  for (const c of _activeColliders) {
    const nx = Math.max(c.x0, Math.min(c.x1, pos.x))
    const nz = Math.max(c.z0, Math.min(c.z1, pos.z))
    const dx = pos.x - nx
    const dz = pos.z - nz
    const d2 = dx * dx + dz * dz
    if (d2 >= radius * radius) continue
    if (d2 > 1e-7) {
      const d = Math.sqrt(d2)
      pos.x = nx + (dx / d) * radius
      pos.z = nz + (dz / d) * radius
    } else {
      // Centre is inside the box: leave through the nearest face
      const dl = pos.x - c.x0, dr = c.x1 - pos.x, dn = pos.z - c.z0, df = c.z1 - pos.z
      const m = Math.min(dl, dr, dn, df)
      if (m === dl) pos.x = c.x0 - radius
      else if (m === dr) pos.x = c.x1 + radius
      else if (m === dn) pos.z = c.z0 - radius
      else pos.z = c.z1 + radius
    }
  }
}

/** Raycast-free line-of-sight approximation against building colliders. */
export function segmentBlocked(x1, z1, x2, z2) {
  const steps = Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 8)
  for (let s = 1; s < steps; s++) {
    const x = x1 + (x2 - x1) * (s / steps)
    const z = z1 + (z2 - z1) * (s / steps)
    for (const c of _activeColliders) {
      if (x > c.x0 - 0.3 && x < c.x1 + 0.3 && z > c.z0 - 0.3 && z < c.z1 + 0.3) return true
    }
  }
  return false
}

let _activeColliders = []

// ── World assembly ───────────────────────────────────────────────────────────
export function buildWorld(scene, renderer) {
  const colliders = []
  _activeColliders = colliders

  const atmosphere = buildAtmosphere(scene, renderer, { sunDir: SUN_DIR, fogColor: FOG_COLOR })
  const city = buildCity(scene, colliders)
  const nature = buildNature(scene, colliders)

  return {
    colliders,
    atmosphere,
    city,
    nature,
    update(dt, t, camera) {
      atmosphere.update(dt, t, camera)
      city.update(dt, t)
      nature.update(dt, t)
    },
  }
}
