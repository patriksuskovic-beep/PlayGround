// Voronoi partition of the continent, clipped to the coastline polygon.
// Produces one irregular province cell per region plus an adjacency graph.
import { CONTINENT, REGIONS } from './data.js'

const EPS = 1e-7

function clipHalfPlane(poly, ax, ay, bx, by) {
  // Keep points closer to A than to B: 2p·(B-A) <= |B|²-|A|²
  const dx = bx - ax
  const dy = by - ay
  const c = (bx * bx + by * by - ax * ax - ay * ay) / 2
  const inside = p => p[0] * dx + p[1] * dy <= c + EPS
  const out = []
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i]
    const q = poly[(i + 1) % poly.length]
    const pin = inside(p)
    const qin = inside(q)
    if (pin) out.push(p)
    if (pin !== qin) {
      const f = (c - (p[0] * dx + p[1] * dy)) / ((q[0] - p[0]) * dx + (q[1] - p[1]) * dy)
      out.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f])
    }
  }
  return out
}

export const REGION_CELLS = {}
export const REGION_CENTROID = {}

for (const region of REGIONS) {
  let poly = CONTINENT.map(p => [p[0], p[1]])
  for (const other of REGIONS) {
    if (other === region) continue
    poly = clipHalfPlane(poly, region.seed[0], region.seed[1], other.seed[0], other.seed[1])
    if (poly.length < 3) break
  }
  REGION_CELLS[region.id] = poly
  let cx = 0, cy = 0, area = 0
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length]
    const cr = p[0] * q[1] - q[0] * p[1]
    area += cr
    cx += (p[0] + q[0]) * cr
    cy += (p[1] + q[1]) * cr
  }
  REGION_CENTROID[region.id] = area !== 0 ? [cx / (3 * area), cy / (3 * area)] : [...region.seed]
}

export const REGION_NEIGHBORS = {}

for (const region of REGIONS) {
  const cell = REGION_CELLS[region.id]
  const list = []
  for (const other of REGIONS) {
    if (other === region) continue
    let touches = 0
    for (const p of cell) {
      const da = Math.hypot(p[0] - region.seed[0], p[1] - region.seed[1])
      const db = Math.hypot(p[0] - other.seed[0], p[1] - other.seed[1])
      if (Math.abs(da - db) < 1.05) touches++
    }
    if (touches >= 2) list.push(other.id)
  }
  REGION_NEIGHBORS[region.id] = list
}

export function pointInPolygon(x, y, poly) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1]
    const xj = poly[j][0], yj = poly[j][1]
    const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-9) + xi)
    if (intersect) inside = !inside
  }
  return inside
}

export function regionAt(x, y) {
  // Prefer the geometrically nearest seed among cells that contain the point (robust against coastal rounding)
  let best = null
  let bestD = Infinity
  for (const region of REGIONS) {
    if (pointInPolygon(x, y, REGION_CELLS[region.id])) {
      const d = Math.hypot(x - region.seed[0], y - region.seed[1])
      if (d < bestD) { bestD = d; best = region }
    }
  }
  if (best) return best
  // If the click landed in a sliver gap, fall back to nearest cell edge within 8 units
  for (const region of REGIONS) {
    for (const p of REGION_CELLS[region.id]) {
      const d = Math.hypot(x - p[0], y - p[1])
      if (d < 14 && d < bestD) { bestD = d; best = region }
    }
  }
  return best
}
