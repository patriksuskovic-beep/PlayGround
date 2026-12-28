import * as THREE from 'three'
import { addPart, finishParts, paint, G, makeShadow, glowTexture, canvasTexture } from './geo.js'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t) }

function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.03, flatShading: true, ...opts })
}
function basic(color, opts = {}) {
  return new THREE.MeshBasicMaterial({ color, ...opts })
}
function part(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, rz)
  m.scale.set(sx, sy, sz)
  return m
}

// ════════════════════════════════════════════════════════════════════════════
//  PLAYER — REX "THE LANDLORD" (a T-Rex in a biker jacket)
// ════════════════════════════════════════════════════════════════════════════
export function createTRex() {
  const skinMat = std(0x5e8f46, { roughness: 0.78 })
  const skinDark = std(0x3d6633, { roughness: 0.82 })
  const bellyMat = std(0xd7b37a, { roughness: 0.8 })
  const leatherMat = std(0x211c2b, { roughness: 0.48, metalness: 0.25 })
  const leatherHi = std(0x342a45, { roughness: 0.42, metalness: 0.3 })
  const goldMat = std(0xf2b93c, { roughness: 0.3, metalness: 0.85, emissive: 0x442b00, emissiveIntensity: 0.3 })
  const redMat = std(0xc8372e, { roughness: 0.6 })
  const toothMat = std(0xf6edd6, { roughness: 0.38 })
  const mouthMat = std(0x6f2228, { roughness: 0.75 })
  const tongueMat = std(0xcb5a61, { roughness: 0.65 })
  const eyeMat = std(0xffb21a, { roughness: 0.25, emissive: 0xff8a00, emissiveIntensity: 1.1 })
  const pupilMat = basic(0x130c08)
  const hornMat = std(0x2a3322, { roughness: 0.65 })

  const root = new THREE.Group()
  root.name = 'RexPlayer'
  root.scale.setScalar(0.92)
  const body = new THREE.Group()
  root.add(body)

  const sphereHi = G.sphere(1, 14, 10)

  // Torso, belly and jacket shell
  body.add(part(sphereHi, skinMat, 0, 3.3, 0.1, 0, 0, 0, 1.42, 1.55, 2.05))
  body.add(part(sphereHi, bellyMat, 0, 2.72, -0.45, 0, 0, 0, 1.15, 1.22, 1.62))
  body.add(part(sphereHi, leatherMat, 0, 3.64, 0.18, 0, 0, 0, 1.5, 1.2, 1.62))
  // Jacket lapels + zipper + studs
  body.add(part(G.box(0.34, 1.25, 0.16), leatherHi, 0.62, 3.86, -1.39, -0.3, 0, -0.34))
  body.add(part(G.box(0.34, 1.25, 0.16), leatherHi, -0.62, 3.86, -1.39, -0.3, 0, 0.34))
  body.add(part(G.box(0.07, 1.1, 0.1), goldMat, 0.42, 3.78, -1.47, -0.3, 0, -0.08))
  body.add(part(G.box(0.07, 1.1, 0.1), goldMat, -0.42, 3.78, -1.47, -0.3, 0, 0.08))
  for (let i = 0; i < 3; i++) {
    body.add(part(G.box(0.12, 0.12, 0.1), goldMat, 0.88, 3.98 - i * 0.42, -1.08 + i * 0.05))
    body.add(part(G.box(0.12, 0.12, 0.1), goldMat, -0.88, 3.98 - i * 0.42, -1.08 + i * 0.05))
  }
  // Shoulder seams
  body.add(part(G.torus(1.22, 0.06, 5, 14, Math.PI), leatherHi, 0, 3.8, 0.1, Math.PI / 2, 0, 0, 1, 1, 1))
  // Dorsal spines (merged)
  {
    const parts = []
    for (let i = 0; i < 6; i++) {
      addPart(parts, G.cone(0.22 - i * 0.015, 0.55 - i * 0.025, 5), i % 2 ? 0x39452c : 0x2d3524, [0, 4.86 - i * 0.055, -0.55 + i * 0.38], [0.42, 0, 0])
    }
    body.add(new THREE.Mesh(finishParts(parts), std(0xffffff, { vertexColors: true, roughness: 0.7 })))
  }

  // Neck + head
  const neckBase = -0.62
  const neck = new THREE.Group()
  neck.position.set(0, 3.72, -1.22)
  neck.rotation.x = neckBase
  body.add(neck)
  neck.add(part(G.cyl(0.63, 0.94, 1.5, 9), skinMat, 0, 0.75, 0))
  // Red bandana around neck
  neck.add(part(G.cyl(0.8, 0.86, 0.32, 9, true), redMat, 0, 0.52, 0))
  neck.add(part(G.cone(0.42, 0.72, 4), redMat, 0, 0.2, -0.82, Math.PI + 0.25, 0, 0, 1, 1, 0.36))
  neck.add(part(G.sphere(0.16, 6, 5), goldMat, 0, 0.46, -0.87))

  const head = new THREE.Group()
  head.position.set(0, 1.52, 0)
  head.rotation.x = 0.5
  neck.add(head)
  head.add(part(sphereHi, skinMat, 0, 0.12, -0.2, 0, 0, 0, 0.74, 0.7, 0.86))
  head.add(part(sphereHi, skinMat, 0, 0.04, -0.94, 0, 0, 0, 0.62, 0.46, 1.0))
  // Brow ridges
  head.add(part(G.box(0.42, 0.17, 0.52), skinDark, 0.44, 0.4, -0.52, -0.2, 0.18, -0.22))
  head.add(part(G.box(0.42, 0.17, 0.52), skinDark, -0.44, 0.4, -0.52, -0.2, -0.18, 0.22))
  // Eyes
  for (const s of [-1, 1]) {
    head.add(part(G.sphere(0.115, 7, 5), eyeMat, s * 0.54, 0.27, -0.57))
    head.add(part(G.box(0.05, 0.19, 0.1), pupilMat, s * 0.62, 0.27, -0.6, 0, 0, 0))
  }
  // Nostrils + snout ridge
  head.add(part(G.sphere(0.07, 5, 4), skinDark, 0.22, 0.23, -1.62))
  head.add(part(G.sphere(0.07, 5, 4), skinDark, -0.22, 0.23, -1.62))
  head.add(part(G.box(0.1, 0.1, 1.1), hornMat, 0.18, 0.3, -0.95, 0.12, 0, 0))
  // Upper teeth
  head.add(part(G.sphere(1, 8, 6), mouthMat, 0, -0.12, -0.8, 0, 0, 0, 0.5, 0.18, 0.82))
  {
    const parts = []
    for (const s of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const h = i === 1 || i === 4 ? 0.34 : 0.23
        addPart(parts, G.cone(0.075, h, 5), 0xf6edd6, [s * (0.46 - i * 0.012), -0.25, -0.62 - i * 0.19], [Math.PI + 0.1, 0, 0])
      }
    }
    head.add(new THREE.Mesh(finishParts(parts), toothMat))
  }
  // Lower jaw
  const jaw = new THREE.Group()
  jaw.position.set(0, -0.2, -0.3)
  jaw.rotation.x = -0.06
  head.add(jaw)
  jaw.add(part(sphereHi, skinMat, 0, -0.2, -0.62, 0, 0, 0, 0.54, 0.21, 0.9))
  jaw.add(part(sphereHi, bellyMat, 0, -0.31, -0.55, 0, 0, 0, 0.5, 0.12, 0.8))
  jaw.add(part(sphereHi, tongueMat, 0, -0.05, -0.62, 0, 0, 0, 0.28, 0.08, 0.62))
  jaw.add(part(sphereHi, mouthMat, 0, -0.03, -0.4, 0, 0, 0, 0.42, 0.08, 0.5))
  {
    const parts = []
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        addPart(parts, G.cone(0.068, i === 2 ? 0.3 : 0.21, 5), 0xf6edd6, [s * (0.4 - i * 0.015), -0.02, -0.38 - i * 0.2], [0.12, 0, 0])
      }
    }
    jaw.add(new THREE.Mesh(finishParts(parts), toothMat))
  }

  // Tiny arms
  const arms = []
  for (const s of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(s * 1.18, 3.65, -1.18)
    body.add(arm)
    const parts = []
    addPart(parts, G.box(0.3, 0.62, 0.3), 0x5e8f46, [s * 0.04, -0.16, -0.12], [-0.75, 0, s * 0.2])
    addPart(parts, G.box(0.24, 0.48, 0.24), 0xd7b37a, [s * 0.05, -0.36, -0.5], [-1.3, 0, s * 0.15])
    addPart(parts, G.cone(0.07, 0.25, 5), 0xf6edd6, [s * 0.02, -0.56, -0.72], [-2.1, 0, 0])
    addPart(parts, G.cone(0.07, 0.25, 5), 0xf6edd6, [s * 0.13, -0.54, -0.7], [-2.05, 0, 0.2])
    arm.add(new THREE.Mesh(finishParts(parts), std(0xffffff, { vertexColors: true, roughness: 0.75 })))
    arms.push(arm)
  }

  // Legs
  const legs = []
  for (const s of [-1, 1]) {
    const leg = new THREE.Group()
    leg.position.set(s * 0.98, 2.62, 0.52)
    body.add(leg)
    leg.add(part(sphereHi, skinMat, s * 0.14, -0.1, 0.02, 0, 0, 0, 0.7, 1.06, 0.92))
    leg.add(part(sphereHi, skinDark, s * 0.14, -0.28, 0.42, 0.3, 0, 0, 0.58, 0.86, 0.62))
    leg.add(part(G.cyl(0.36, 0.46, 1.36, 8), skinMat, s * 0.08, -1.15, 0.24, 0.12, 0, 0))
    const parts = []
    addPart(parts, G.box(0.76, 0.4, 1.12), 0x5e8f46, [s * 0.05, -2.16, -0.12])
    addPart(parts, G.box(0.82, 0.22, 0.8), 0xc9a56f, [s * 0.05, -2.29, -0.28])
    for (let k = -1; k <= 1; k++) {
      addPart(parts, G.cone(0.14, 0.5, 5), 0xf6edd6, [s * 0.05 + k * 0.24, -2.22, -0.92], [-Math.PI / 2 - 0.15, 0, 0])
    }
    const footMat = std(0xffffff, { vertexColors: true, roughness: 0.65 })
    const foot = new THREE.Mesh(finishParts(parts), footMat)
    leg.add(foot)
    legs.push(leg)
  }

  // Tail — six nested, tapering segments
  const tailLens = [1.2, 1.08, 0.96, 0.84, 0.72, 0.6]
  const tailPivots = []
  let tailParent = body
  for (let i = 0; i < tailLens.length; i++) {
    const pivot = new THREE.Group()
    if (i === 0) pivot.position.set(0, 3.42, 1.52)
    else pivot.position.set(0, 0, tailLens[i - 1] * 0.88)
    tailParent.add(pivot)
    const r = 0.96 - i * 0.145
    const len = tailLens[i]
    pivot.add(part(sphereHi, i < 3 ? skinMat : skinDark, 0, i === 0 ? -0.05 : 0, len * 0.5, 0, 0, 0, r, r * 0.92, len * 0.66))
    if (i < 3) {
      pivot.add(part(G.cone(0.2 - i * 0.04, 0.5 - i * 0.08, 5), hornMat, 0, r * 0.82, len * 0.48, 0.7, 0, 0))
    }
    tailPivots.push(pivot)
    tailParent = pivot
  }

  // Soft contact shadow
  const shadow = makeShadow(7.0, 10.5)
  shadow.position.y = 0.04
  root.add(shadow)

  // Animation state
  let phase = 0
  let lastBite = -1
  let lastRoar = -1
  const hurtMats = [skinMat, skinDark, bellyMat, leatherMat, leatherHi]
  const api = {
    root, body, neck, head, jaw, legs, arms, tailPivots, shadow,
    hurtMats,
    setHurt(v) {
      for (const m of hurtMats) {
        if (v > 0.01) { m.emissive.setHex(0xff3218); m.emissiveIntensity = v * 1.6 }
        else { m.emissive.setHex(0x000000); m.emissiveIntensity = 0 }
      }
    },
    update(dt, s) {
      const t = s.time
      const speed = s.speed || 0
      const moveAmt = clamp01(speed / 6.5)
      const sprint = s.sprint ? 1 : 0
      if (s.moving) phase += dt * (3.0 + speed * 0.82)
      const sw = Math.sin(phase) * (0.12 + 0.5 * Math.min(1, speed / 11)) * (s.moving ? 1 : 0)
      const biteT = s.bite >= 0 ? clamp01(s.bite) : -1
      const biteOpen = biteT >= 0 ? Math.sin(clamp01(biteT / 0.68) * Math.PI) : 0
      const lunge = biteT >= 0 ? Math.sin(clamp01((biteT - 0.04) / 0.86) * Math.PI) : 0
      const roarT = s.roar >= 0 ? clamp01(s.roar) : -1
      const roarE = roarT >= 0 ? Math.sin(roarT * Math.PI) : 0
      const roarOpen = roarT >= 0 ? smooth(0, 0.16, roarT) * (1 - smooth(0.78, 1, roarT)) : 0

      // Gait
      legs[0].rotation.x = sw + Math.sin(t * 1.6) * 0.02
      legs[1].rotation.x = -sw + Math.sin(t * 1.6 + 1) * 0.02
      legs[0].rotation.z = -0.04
      legs[1].rotation.z = 0.04
      tailPivots[0].position.y = 3.42 + Math.abs(Math.sin(phase)) * 0.07 * moveAmt + Math.sin(t * 1.7) * 0.035
      for (let i = 0; i < tailPivots.length; i++) {
        const k = i === 0 ? 1 : 0.68 - i * 0.04
        tailPivots[i].rotation.y = Math.sin(t * 1.8 - i * 0.62) * 0.055 * (0.6 + 0.4 * moveAmt) + Math.sin(phase - i * 0.5) * 0.12 * moveAmt * k
        tailPivots[i].rotation.x = -0.05 * roarE - 0.03 * lunge + (i === 0 ? (sprint * 0.07 - 0.02) : 0)
      }

      const bob = Math.abs(Math.sin(phase)) * 0.11 * moveAmt + Math.sin(t * 1.7) * 0.03
      body.position.y = bob + roarE * 0.12 - lunge * 0.08
      body.position.z = -lunge * 0.42 + roarE * 0.16
      body.rotation.x = 0.035 + sprint * 0.075 + lunge * 0.17 - roarE * 0.13
      body.rotation.z = Math.sin(phase) * 0.035 * moveAmt + Math.sin(t * 42) * 0.018 * roarE
      body.rotation.y = Math.sin(phase) * 0.035 * moveAmt

      neck.rotation.x = neckBase + Math.sin(phase * 2) * 0.035 * moveAmt - lunge * 0.42 + roarE * 0.44
      neck.rotation.z = Math.sin(t * 1.3) * 0.025 * (1 - moveAmt) + Math.sin(t * 44) * 0.02 * roarE
      head.rotation.x = 0.5 + lunge * 0.11 - roarE * 0.34 + Math.sin(t * 1.9) * 0.025
      head.rotation.y = (s.moving ? 0 : Math.sin(t * 0.55) * 0.16) + Math.sin(t * 38) * 0.025 * roarE
      jaw.rotation.x = -0.06 - biteOpen * 0.88 - roarOpen * 0.98 - 0.04 * Math.sin(t * 36) * roarOpen
      arms[0].rotation.x = -0.05 + Math.sin(t * 2.2) * 0.09 - lunge * 0.45 - roarE * 0.55 + Math.sin(t * 44) * 0.08 * roarE
      arms[1].rotation.x = -0.05 + Math.sin(t * 2.2 + 0.8) * 0.09 - lunge * 0.45 - roarE * 0.55 - Math.sin(t * 44) * 0.08 * roarE
      arms[0].rotation.z = -0.12 - roarE * 0.35
      arms[1].rotation.z = 0.12 + roarE * 0.35
      lastBite = biteT
      lastRoar = roarT
    },
  }
  return api
}

// ════════════════════════════════════════════════════════════════════════════
//  VINNY — the raptor fixer (suited, shades, gold chain, briefcase)
// ════════════════════════════════════════════════════════════════════════════
export function createVinny() {
  const root = new THREE.Group()
  root.name = 'Vinny'
  const skin = std(0x3fa58c, { roughness: 0.72 })
  const skinD = std(0x2a7f70, { roughness: 0.75 })
  const belly = std(0xd9c88f, { roughness: 0.78 })
  const suit = std(0x2a1b52, { roughness: 0.55, metalness: 0.15 })
  const shirt = std(0xf5e9d0, { roughness: 0.7 })
  const gold = std(0xffc83a, { roughness: 0.28, metalness: 0.85, emissive: 0x4a2c00, emissiveIntensity: 0.4 })
  const dark = basic(0x101018)
  const tooth = std(0xf6edd6, { roughness: 0.4 })
  const eye = std(0xffc21a, { roughness: 0.3, emissive: 0xff9000, emissiveIntensity: 0.9 })
  const S = G.sphere(1, 10, 8)

  const body = new THREE.Group()
  body.position.y = 1.48
  root.add(body)
  body.add(part(S, suit, 0, 0.15, 0.05, 0.05, 0, 0, 0.52, 0.74, 0.66))
  body.add(part(S, belly, 0, 0.02, -0.38, 0, 0, 0, 0.4, 0.56, 0.38))
  // Suit lapels + shirt + tie + gold chain
  body.add(part(G.box(0.22, 0.78, 0.08), shirt, 0, 0.36, -0.6, -0.12, 0, 0))
  body.add(part(G.box(0.13, 0.3, 0.07), suit, 0.2, 0.44, -0.63, 0.1, 0, -0.42))
  body.add(part(G.box(0.13, 0.3, 0.07), suit, -0.2, 0.44, -0.63, 0.1, 0, 0.42))
  body.add(part(G.box(0.09, 0.44, 0.06), std(0xe23a36, { roughness: 0.5 }), 0, 0.3, -0.65, -0.12, 0, 0))
  body.add(part(G.torus(0.37, 0.05, 5, 14), gold, 0, 0.66, -0.47, 1.12, 0, 0, 1, 0.8, 1))

  // Tail (3 tapering segments)
  let p = body
  for (let i = 0; i < 3; i++) {
    const seg = part(S, i === 0 ? skin : skinD, 0, -0.05 - i * 0.04, 0.72 + i * 0.6, 0.08, 0, 0, 0.34 - i * 0.08, 0.32 - i * 0.07, 0.56 - i * 0.06)
    p.add(seg)
  }

  // Neck + head
  const neck = new THREE.Group()
  neck.position.set(0, 0.62, -0.38)
  neck.rotation.x = -0.25
  body.add(neck)
  neck.add(part(G.cyl(0.2, 0.3, 0.72, 8), skin, 0, 0.34, 0))
  const head = new THREE.Group()
  head.position.set(0, 0.72, -0.05)
  neck.add(head)
  head.add(part(S, skin, 0, 0.08, -0.1, 0, 0, 0, 0.34, 0.34, 0.48))
  head.add(part(S, skin, 0, 0.02, -0.48, 0.05, 0, 0, 0.25, 0.22, 0.48))
  head.add(part(G.box(0.5, 0.13, 0.14), dark, 0, 0.18, -0.4)) // shades
  head.add(part(G.box(0.06, 0.1, 0.34), dark, 0.26, 0.18, -0.22))
  head.add(part(G.box(0.06, 0.1, 0.34), dark, -0.26, 0.18, -0.22))
  head.add(part(G.box(0.26, 0.06, 0.52), tooth, 0, -0.13, -0.45))
  // Arms — one holds a briefcase
  const arms = []
  for (const s of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(s * 0.45, 0.46, -0.3)
    arm.rotation.x = -0.7
    body.add(arm)
    arm.add(part(G.cyl(0.11, 0.14, 0.5, 6), suit, 0, -0.2, -0.05, 0.15, 0, 0))
    arm.add(part(G.sphere(0.13, 6, 5), skin, 0, -0.47, -0.13))
    arms.push(arm)
  }
  const brief = new THREE.Group()
  brief.position.set(-0.02, -0.72, -0.16)
  arms[1].add(brief)
  brief.add(part(G.box(0.62, 0.42, 0.2), std(0x3b2416, { roughness: 0.5 }), 0, 0, 0))
  brief.add(part(G.box(0.2, 0.08, 0.23), gold, 0, 0.08, 0))
  brief.add(part(G.torus(0.14, 0.035, 5, 10, Math.PI), gold, 0, 0.24, 0, 0, 0, 0))
  brief.rotation.x = 1.45

  // Legs
  const legs = []
  for (const s of [-1, 1]) {
    const leg = new THREE.Group()
    leg.position.set(s * 0.26, 0.05, 0.02)
    body.add(leg)
    leg.add(part(S, skinD, s * 0.05, -0.1, 0, 0, 0, 0, 0.28, 0.42, 0.36))
    leg.add(part(G.cyl(0.12, 0.14, 0.55, 7), skin, 0, -0.5, 0.08, 0.2, 0, 0))
    leg.add(part(G.box(0.3, 0.15, 0.62), skinD, 0, -0.85, -0.12))
    leg.add(part(G.cone(0.07, 0.28, 5), tooth, 0, -0.87, -0.5, -Math.PI / 2, 0, 0))
    legs.push(leg)
  }

  const shadow = makeShadow(2.2, 3.2)
  shadow.position.y = 0.03
  root.add(shadow)

  return {
    root, head, arms, legs, body,
    update(dt, t) {
      body.position.y = 1.48 + Math.sin(t * 2.1) * 0.03
      head.rotation.y = Math.sin(t * 0.8) * 0.22
      head.rotation.x = Math.sin(t * 1.4) * 0.04 + 0.06
      arms[0].rotation.x = -0.7 + Math.sin(t * 2.1) * 0.08
      arms[1].rotation.x = -0.7 + Math.sin(t * 2.1 + 1) * 0.04
      legs[0].rotation.x = Math.sin(t * 1.1) * 0.04
      legs[1].rotation.x = -Math.sin(t * 1.1) * 0.04
    },
  }
}

// ════════════════════════════════════════════════════════════════════════════
//  DINOSAUR CITIZENS — every NPC is a dino! One merged vertex-coloured mesh
//  per role/palette (cheap, stylish, and prehistoric).
// ════════════════════════════════════════════════════════════════════════════
export const DINO_NPC_SPECS = {
  // species: raptor | trike | stego | parasaur
  hawaiian: { species: 'raptor', main: 0xf47c52, dark: 0xc95336, belly: 0xffd7a8, accent: 0x2f8d9b, style: 'cap', hat: 0xf7d36b },
  touristPink: { species: 'parasaur', main: 0xff86b0, dark: 0xd95a88, belly: 0xffe3ec, accent: 0xffd166, style: 'sunhat', hat: 0xfff0d0 },
  touristBlue: { species: 'trike', main: 0x55aef5, dark: 0x2f78bd, belly: 0xd8efff, accent: 0xffd166, style: 'sunhat', hat: 0xf4f0dc },
  touristGreen: { species: 'stego', main: 0x66c98a, dark: 0x3c9564, belly: 0xe2f2c8, accent: 0xffd166, plate: 0xff8a5c, plateAlt: 0xffd166, style: 'cap', hat: 0xffd166 },
  localYellow: { species: 'raptor', main: 0xf2c14a, dark: 0xba8424, belly: 0xffedb0, accent: 0xe85d4a, style: 'none', hat: 0x141015 },
  localPurple: { species: 'parasaur', main: 0xa77bff, dark: 0x6f49c4, belly: 0xe8dcff, accent: 0x45e0c0, style: 'beanie', hat: 0x2a2140 },
  suit: { species: 'raptor', main: 0x5c7ab0, dark: 0x3d5584, belly: 0xd5def0, accent: 0xc4302b, style: 'tie', hat: 0x303b58, tie: 0xc4302b },
  suitGrey: { species: 'trike', main: 0x8d93a8, dark: 0x5f6478, belly: 0xdfe2eb, accent: 0xffc857, style: 'tie', hat: 0x6e7387, tie: 0xc4302b },
  suitBurgundy: { species: 'parasaur', main: 0xc04a62, dark: 0x822a40, belly: 0xffd8de, accent: 0xffc857, style: 'tie', hat: 0x7a2738, tie: 0xffd166 },
  scientist: { species: 'stego', main: 0xc9e2ea, dark: 0x8ca8b8, belly: 0xf7fbfd, accent: 0x4be0c0, plate: 0x2fb7a0, plateAlt: 0x9ff2e2, style: 'coat', hat: 0xf2f4f7 },
  ranger: { species: 'raptor', main: 0x6f9758, dark: 0x486b3a, belly: 0xe6d6a0, accent: 0xffd166, style: 'ranger', hat: 0x6b5a36 },
  cop: { species: 'parasaur', main: 0x3f63a8, dark: 0x253f73, belly: 0xc9d8f5, accent: 0xffd166, style: 'cop', hat: 0x101a30 },
  swat: { species: 'trike', main: 0x454f68, dark: 0x252c3d, belly: 0x9dabc8, accent: 0x8ad6ff, style: 'helmet', hat: 0x232838, hatScale: 1.06 },
  labTech: { species: 'raptor', main: 0x5fd6b4, dark: 0x2f8c7b, belly: 0xe2fff5, accent: 0xffd166, style: 'cap', hat: 0x1f2d44 },
}

const _dinoGeoCache = new Map()
const DINO_SPHERE = G.sphere(1, 8, 6)
const DINO_TOOTH = 0xf5ead0
const DINO_NAIL = 0xf0e2c2

function addDinoEyes(parts, x, y, z, r) {
  for (const s of [-1, 1]) {
    addPart(parts, DINO_SPHERE, 0x17121f, [s * x, y, z], [0, 0, 0], [r * 0.55, r, r])
    addPart(parts, DINO_SPHERE, 0xffce4d, [s * (x + r * 0.42), y + r * 0.1, z - r * 0.22], [0, 0, 0], [r * 0.34, r * 0.46, r * 0.46])
  }
}
function addDinoBrow(parts, x, y, z, color) {
  for (const s of [-1, 1]) addPart(parts, G.box(0.18, 0.055, 0.22), color, [s * x, y, z], [0, 0, -s * 0.22])
}
function addToenails(parts, x, y, z, spread, r = 0.04, h = 0.13) {
  for (let k = -1; k <= 1; k++) {
    addPart(parts, G.cone(r, h, 5), DINO_NAIL, [x + k * spread, y, z], [-Math.PI / 2, 0, 0])
  }
}

function addTorsoSuit(parts, c, pos, scale, frontY, frontZ, frontW = 0.3, tieLen = 0.34) {
  const style = c.style
  if (style === 'ranger') {
    addPart(parts, G.box(0.13, 0.13, 0.06), c.accent, [frontW * 0.45, frontY + 0.08, frontZ], [0, 0, 0.785])
    return
  }
  if (style !== 'tie' && style !== 'coat' && style !== 'cop' && style !== 'swat') return
  const shellColor = style === 'coat' ? 0xf2f4f7 : c.hat
  addPart(parts, DINO_SPHERE, shellColor, pos, [0, 0, 0], scale)
  const zf = pos[2] - scale[2] - 0.015
  const tieC = c.tie || c.accent
  if (style === 'tie' || style === 'coat') {
    addPart(parts, G.box(frontW * 0.62, 0.26, 0.07), 0xf7f4ea, [0, frontY + 0.06, zf])
    for (const s of [-1, 1]) {
      addPart(parts, G.box(0.085, 0.44, 0.075), style === 'coat' ? 0xcbd9df : shellColor, [s * frontW * 0.32, frontY + 0.05, zf - 0.005], [0, 0, -s * 0.28])
    }
  }
  if (style === 'tie') {
    addPart(parts, G.box(0.095, 0.09, 0.075), tieC, [0, frontY + 0.11, zf - 0.03])
    addPart(parts, G.box(0.085, tieLen, 0.06), tieC, [0, frontY - tieLen / 2 + 0.02, zf - 0.045], [-0.05, 0, 0])
  } else if (style === 'coat') {
    addPart(parts, G.box(0.055, 0.34, 0.05), 0x8ea9b8, [0, frontY - 0.05, zf - 0.035])
    addPart(parts, G.box(0.09, 0.09, 0.05), 0x263c46, [frontW * 0.3, frontY + 0.14, zf - 0.03], [0, 0, 0.785])
  } else {
    addPart(parts, G.box(0.13, 0.13, 0.065), c.accent, [frontW * 0.36, frontY + 0.07, zf - 0.03], [0, 0, 0.785])
    addPart(parts, G.box(0.24, 0.07, 0.065), c.accent, [0, frontY - 0.1, zf - 0.02])
    addPart(parts, G.box(0.3, 0.09, 0.065), 0x121722, [0, frontY + 0.2, zf - 0.01])
    if (style === 'swat') addPart(parts, G.box(0.12, 0.22, 0.09), 0x161c29, [-frontW * 0.4, frontY - 0.06, zf - 0.04])
  }
}

function addDinoHat(parts, c, at) {
  const style = c.style
  if (!['cap', 'sunhat', 'beanie', 'ranger', 'cop', 'helmet'].includes(style)) return
  const k = at.scale || 1
  const hx = at.x || 0, hy = at.y, hz = at.z
  const col = c.hat
  const pt = (dx, dy, dz) => [hx + dx * k, hy + dy * k, hz + dz * k]
  const sc = (a, b, d) => [a * k, b * k, d * k]
  if (style === 'cap') {
    addPart(parts, DINO_SPHERE, col, pt(0, 0.06, 0.02), [0, 0, 0], sc(0.33, 0.16, 0.35))
    addPart(parts, G.box(0.36 * k, 0.05 * k, 0.3 * k), col, pt(0, 0.025, -0.26), [-0.1, 0, 0])
    addPart(parts, DINO_SPHERE, c.accent, pt(0, 0.21, 0.02), [0, 0, 0], sc(0.055, 0.055, 0.055))
  } else if (style === 'sunhat') {
    addPart(parts, G.cyl(0.46 * k, 0.52 * k, 0.055 * k, 12), col, pt(0, 0.035, 0))
    addPart(parts, G.cyl(0.22 * k, 0.3 * k, 0.22 * k, 10), col, pt(0, 0.16, 0))
    addPart(parts, G.cyl(0.3 * k, 0.315 * k, 0.055 * k, 10), c.accent, pt(0, 0.09, 0))
    addPart(parts, DINO_SPHERE, c.accent, pt(0.28, 0.12, -0.1), [0, 0, 0], sc(0.07, 0.07, 0.07))
  } else if (style === 'beanie') {
    addPart(parts, DINO_SPHERE, col, pt(0, 0.1, 0), [0, 0, 0], sc(0.33, 0.21, 0.35))
    addPart(parts, G.cyl(0.32 * k, 0.34 * k, 0.1 * k, 10), c.accent, pt(0, 0.035, 0))
    addPart(parts, DINO_SPHERE, c.accent, pt(0, 0.3, 0), [0, 0, 0], sc(0.09, 0.09, 0.09))
  } else if (style === 'ranger') {
    addPart(parts, G.cyl(0.42 * k, 0.48 * k, 0.05 * k, 12), col, pt(0, 0.03, 0))
    addPart(parts, G.cyl(0.17 * k, 0.26 * k, 0.24 * k, 8), col, pt(0, 0.16, 0))
    addPart(parts, G.cyl(0.255 * k, 0.27 * k, 0.055 * k, 10), c.accent, pt(0, 0.09, 0))
    addPart(parts, G.box(0.12 * k, 0.12 * k, 0.05 * k), c.accent, pt(0, 0.15, -0.24), [0, 0, 0.785])
  } else if (style === 'cop') {
    addPart(parts, G.cyl(0.25 * k, 0.31 * k, 0.2 * k, 8), col, pt(0, 0.11, 0.02))
    addPart(parts, G.cyl(0.3 * k, 0.3 * k, 0.05 * k, 8), col, pt(0, 0.22, 0.02))
    addPart(parts, G.box(0.46 * k, 0.05 * k, 0.28 * k), col, pt(0, 0.015, -0.27), [-0.1, 0, 0])
    addPart(parts, G.box(0.11 * k, 0.11 * k, 0.05 * k), c.accent, pt(0, 0.12, -0.31), [0, 0, 0.785])
    addPart(parts, G.box(0.3 * k, 0.04 * k, 0.05 * k), c.accent, pt(0, 0.03, -0.29))
  } else if (style === 'helmet') {
    addPart(parts, DINO_SPHERE, col, pt(0, 0.07, 0), [0, 0, 0], sc(0.46, 0.32, 0.46))
    addPart(parts, G.box(0.5 * k, 0.11 * k, 0.12 * k), c.accent, pt(0, 0.02, -0.36))
    for (const s of [-1, 1]) addPart(parts, G.box(0.09 * k, 0.24 * k, 0.34 * k), c.dark || col, pt(s * 0.43, -0.03, -0.02))
    addPart(parts, G.box(0.07 * k, 0.09 * k, 0.42 * k), c.accent, pt(0, 0.33, 0))
  }
}

function buildRaptor(parts, c) {
  const { main, dark, belly, accent } = c
  // torso + belly
  addPart(parts, DINO_SPHERE, main, [0, 1.3, 0.06], [-0.06, 0, 0], [0.46, 0.53, 0.78])
  addPart(parts, DINO_SPHERE, belly, [0, 1.16, -0.1], [0, 0, 0], [0.34, 0.37, 0.56])
  // neck + head
  addPart(parts, DINO_SPHERE, main, [0, 1.68, -0.43], [-0.45, 0, 0], [0.24, 0.44, 0.26])
  addPart(parts, DINO_SPHERE, belly, [0, 1.6, -0.57], [-0.45, 0, 0], [0.14, 0.29, 0.14])
  addPart(parts, DINO_SPHERE, main, [0, 2.02, -0.8], [0, 0, 0], [0.25, 0.26, 0.32])
  addPart(parts, DINO_SPHERE, main, [0, 1.96, -1.14], [0, 0, 0], [0.2, 0.16, 0.34])
  addPart(parts, G.box(0.32, 0.07, 0.38), 0x3d2029, [0, 1.815, -1.16])
  addPart(parts, DINO_SPHERE, belly, [0, 1.76, -1.1], [0, 0, 0], [0.16, 0.06, 0.27])
  for (const s of [-1, 1]) addPart(parts, DINO_SPHERE, dark, [s * 0.07, 2.0, -1.45], [0, 0, 0], [0.03, 0.025, 0.03])
  addDinoEyes(parts, 0.205, 2.07, -1.01, 0.075)
  addDinoBrow(parts, 0.21, 2.16, -1.0, dark)
  // teeth + crest feathers
  for (const s of [-1, 1]) {
    for (const [tz, tx] of [[-1.33, 0.155], [-1.15, 0.15], [-0.97, 0.13]]) {
      addPart(parts, G.cone(0.033, 0.13, 5), DINO_TOOTH, [s * tx, 1.79, tz], [Math.PI, 0, 0])
    }
  }
  for (let i = 0; i < 3; i++) {
    addPart(parts, G.cone(0.065, 0.3 - i * 0.04, 5), accent, [0, 2.29 - i * 0.02, -0.86 + i * 0.13], [0.65 + i * 0.16, 0, 0])
  }
  // tiny arms
  for (const s of [-1, 1]) {
    addPart(parts, G.box(0.09, 0.3, 0.12), main, [s * 0.38, 1.43, -0.4], [-0.8, 0, s * 0.18])
    addPart(parts, G.box(0.075, 0.24, 0.1), dark, [s * 0.42, 1.27, -0.57], [-0.7, 0, s * 0.12])
    addPart(parts, G.cone(0.035, 0.12, 5), DINO_TOOTH, [s * 0.42, 1.15, -0.65], [-2.3, 0, 0])
    addPart(parts, G.cone(0.03, 0.1, 5), DINO_TOOTH, [s * 0.47, 1.16, -0.63], [-2.3, 0, 0])
  }
  // legs
  for (const s of [-1, 1]) {
    addPart(parts, DINO_SPHERE, main, [s * 0.27, 0.9, 0.11], [0, 0, 0], [0.2, 0.34, 0.27])
    addPart(parts, G.cyl(0.085, 0.11, 0.48, 6), dark, [s * 0.29, 0.51, 0.02], [0.3, 0, 0])
    addPart(parts, DINO_SPHERE, dark, [s * 0.29, 0.2, -0.03], [0, 0, 0], [0.11, 0.16, 0.14])
    addPart(parts, G.box(0.2, 0.11, 0.44), dark, [s * 0.29, 0.075, -0.18])
    addToenails(parts, s * 0.29, 0.07, -0.41, 0.065, 0.035, 0.13)
  }
  // striped tail
  addPart(parts, DINO_SPHERE, main, [0, 1.22, 0.68], [0.08, 0, 0], [0.32, 0.33, 0.5])
  addPart(parts, DINO_SPHERE, accent, [0, 1.24, 0.74], [0.08, 0, 0], [0.335, 0.345, 0.065])
  addPart(parts, DINO_SPHERE, main, [0.02, 1.14, 1.12], [0.04, 0, 0], [0.24, 0.25, 0.43])
  addPart(parts, DINO_SPHERE, accent, [0.03, 1.13, 1.18], [0.04, 0, 0], [0.252, 0.262, 0.055])
  addPart(parts, DINO_SPHERE, dark, [0.06, 1.08, 1.52], [0, 0, 0], [0.16, 0.17, 0.37])
  addPart(parts, G.cone(0.12, 0.46, 6), dark, [0.1, 1.04, 1.86], [Math.PI / 2, 0, 0])
  addTorsoSuit(parts, c, [0, 1.33, 0.05], [0.485, 0.4, 0.8], 1.33, -0.75, 0.34, 0.38)
  return { y: 2.24, z: -0.82, scale: 0.98 }
}

function buildParasaur(parts, c) {
  const { main, dark, belly, accent } = c
  // torso + belly
  addPart(parts, DINO_SPHERE, main, [0, 1.22, 0.08], [-0.04, 0, 0], [0.42, 0.52, 0.74])
  addPart(parts, DINO_SPHERE, belly, [0, 1.1, -0.06], [0, 0, 0], [0.31, 0.38, 0.55])
  // upright neck + crested head
  addPart(parts, DINO_SPHERE, main, [0, 1.68, -0.42], [-0.42, 0, 0], [0.23, 0.45, 0.25])
  addPart(parts, DINO_SPHERE, belly, [0, 1.64, -0.54], [-0.42, 0, 0], [0.14, 0.3, 0.14])
  addPart(parts, DINO_SPHERE, main, [0, 2.06, -0.72], [0, 0, 0], [0.23, 0.24, 0.32])
  addPart(parts, DINO_SPHERE, main, [0, 2.0, -1.06], [0, 0, 0], [0.21, 0.14, 0.34])
  addPart(parts, DINO_SPHERE, dark, [0, 1.97, -1.31], [0, 0, 0], [0.17, 0.1, 0.2])
  addPart(parts, G.box(0.3, 0.055, 0.36), 0x3d2029, [0, 1.94, -1.12])
  addPart(parts, DINO_SPHERE, belly, [0, 1.9, -1.04], [0, 0, 0], [0.15, 0.055, 0.26])
  for (const s of [-1, 1]) addPart(parts, DINO_SPHERE, dark, [s * 0.08, 2.04, -1.34], [0, 0, 0], [0.028, 0.025, 0.03])
  addDinoEyes(parts, 0.195, 2.12, -0.9, 0.072)
  addDinoBrow(parts, 0.2, 2.2, -0.88, dark)
  // sweeping head crest
  addPart(parts, G.cyl(0.05, 0.1, 0.74, 6), accent, [0, 2.4, -0.36], [0.78, 0, 0])
  addPart(parts, DINO_SPHERE, accent, [0, 2.68, -0.08], [0, 0, 0], [0.095, 0.095, 0.125])
  // tiny arms
  for (const s of [-1, 1]) {
    addPart(parts, G.box(0.085, 0.28, 0.11), main, [s * 0.35, 1.43, -0.38], [-0.8, 0, s * 0.18])
    addPart(parts, G.box(0.07, 0.22, 0.095), dark, [s * 0.39, 1.27, -0.54], [-0.7, 0, s * 0.12])
    addPart(parts, G.cone(0.033, 0.11, 5), DINO_TOOTH, [s * 0.39, 1.16, -0.62], [-2.3, 0, 0])
  }
  // legs
  for (const s of [-1, 1]) {
    addPart(parts, DINO_SPHERE, main, [s * 0.25, 0.9, 0.11], [0, 0, 0], [0.19, 0.34, 0.26])
    addPart(parts, G.cyl(0.08, 0.105, 0.48, 6), dark, [s * 0.27, 0.52, 0.02], [0.28, 0, 0])
    addPart(parts, DINO_SPHERE, dark, [s * 0.27, 0.2, -0.03], [0, 0, 0], [0.1, 0.15, 0.13])
    addPart(parts, G.box(0.19, 0.1, 0.42), dark, [s * 0.27, 0.07, -0.17])
    addToenails(parts, s * 0.27, 0.065, -0.39, 0.06, 0.033, 0.12)
  }
  // striped tail
  addPart(parts, DINO_SPHERE, main, [0, 1.18, 0.66], [0.08, 0, 0], [0.3, 0.32, 0.46])
  addPart(parts, DINO_SPHERE, accent, [0, 1.17, 0.74], [0.08, 0, 0], [0.31, 0.33, 0.06])
  addPart(parts, DINO_SPHERE, main, [0.02, 1.1, 1.08], [0.04, 0, 0], [0.22, 0.24, 0.4])
  addPart(parts, DINO_SPHERE, accent, [0.025, 1.09, 1.14], [0.04, 0, 0], [0.232, 0.252, 0.052])
  addPart(parts, DINO_SPHERE, dark, [0.05, 1.04, 1.46], [0, 0, 0], [0.15, 0.16, 0.34])
  addPart(parts, G.cone(0.11, 0.42, 6), dark, [0.08, 1.0, 1.78], [Math.PI / 2, 0, 0])
  addTorsoSuit(parts, c, [0, 1.31, 0.05], [0.445, 0.37, 0.78], 1.32, -0.69, 0.31, 0.36)
  return { y: 2.25, z: -0.78, scale: 0.95 }
}

function buildTrike(parts, c) {
  const { main, dark, belly, accent } = c
  // barrel body + shoulder hump
  addPart(parts, DINO_SPHERE, main, [0, 0.98, 0.12], [0, 0, 0], [0.64, 0.55, 0.82])
  addPart(parts, DINO_SPHERE, main, [0, 1.16, -0.3], [0, 0, 0], [0.56, 0.48, 0.5])
  addPart(parts, DINO_SPHERE, belly, [0, 0.8, 0.04], [0, 0, 0], [0.48, 0.34, 0.6])
  // neck + head + beak
  addPart(parts, DINO_SPHERE, main, [0, 1.04, -0.66], [0, 0, 0], [0.36, 0.33, 0.4])
  addPart(parts, DINO_SPHERE, main, [0, 1.08, -1.0], [0, 0, 0], [0.37, 0.33, 0.44])
  addPart(parts, DINO_SPHERE, belly, [0, 0.86, -1.16], [0, 0, 0], [0.24, 0.15, 0.3])
  addPart(parts, G.cone(0.17, 0.34, 6), dark, [0, 0.95, -1.46], [-Math.PI / 2, 0, 0], [1, 1, 0.72])
  addDinoEyes(parts, 0.34, 1.14, -1.04, 0.085)
  addDinoBrow(parts, 0.33, 1.25, -1.02, dark)
  // big neck frill
  addPart(parts, DINO_SPHERE, accent, [0, 1.42, -0.65], [0.25, 0, 0], [0.72, 0.6, 0.14])
  addPart(parts, DINO_SPHERE, main, [0, 1.4, -0.72], [0.25, 0, 0], [0.55, 0.45, 0.12])
  addPart(parts, DINO_SPHERE, belly, [0, 1.42, -0.79], [0.25, 0, 0], [0.3, 0.24, 0.08])
  addPart(parts, G.cone(0.11, 0.28, 5), accent, [0, 2.07, -0.56], [0.28, 0, 0])
  for (const s of [-1, 1]) {
    addPart(parts, G.cone(0.1, 0.26, 5), accent, [s * 0.39, 1.97, -0.56], [0.28, 0, -s * 0.55])
    addPart(parts, G.cone(0.09, 0.24, 5), accent, [s * 0.67, 1.74, -0.58], [0.28, 0, -s * 1.0])
    addPart(parts, G.cone(0.085, 0.52, 6), DINO_TOOTH, [s * 0.25, 1.32, -1.22], [-1.02, 0, -s * 0.18])
  }
  addPart(parts, G.cone(0.075, 0.28, 6), DINO_TOOTH, [0, 1.06, -1.46], [-1.22, 0, 0])
  // four sturdy legs
  for (const s of [-1, 1]) {
    addPart(parts, DINO_SPHERE, main, [s * 0.45, 0.56, -0.32], [0, 0, 0], [0.2, 0.31, 0.25])
    addPart(parts, G.cyl(0.13, 0.17, 0.44, 7), dark, [s * 0.47, 0.27, -0.32])
    addPart(parts, G.cyl(0.19, 0.21, 0.12, 8), dark, [s * 0.47, 0.075, -0.36])
    addToenails(parts, s * 0.47, 0.07, -0.56, 0.085, 0.04, 0.14)
    addPart(parts, DINO_SPHERE, main, [s * 0.47, 0.58, 0.47], [0, 0, 0], [0.22, 0.33, 0.27])
    addPart(parts, G.cyl(0.145, 0.18, 0.45, 7), dark, [s * 0.49, 0.28, 0.47])
    addPart(parts, G.cyl(0.2, 0.22, 0.12, 8), dark, [s * 0.49, 0.075, 0.41])
    addToenails(parts, s * 0.49, 0.07, 0.2, 0.09, 0.04, 0.14)
  }
  // tail
  addPart(parts, DINO_SPHERE, main, [0, 0.88, 0.98], [-0.1, 0, 0], [0.34, 0.3, 0.44])
  addPart(parts, DINO_SPHERE, dark, [0.03, 0.8, 1.36], [0, 0, 0], [0.22, 0.2, 0.35])
  addPart(parts, G.cone(0.12, 0.42, 6), dark, [0.05, 0.76, 1.66], [Math.PI / 2, 0, 0])
  addTorsoSuit(parts, c, [0, 0.98, 0.04], [0.67, 0.4, 0.87], 0.98, -0.74, 0.38, 0.34)
  return { y: 1.4, z: -1.0, scale: 0.95 }
}

function buildStego(parts, c) {
  const { main, dark, belly, accent } = c
  const plateA = c.plate || accent
  const plateB = c.plateAlt || accent
  // arched body
  addPart(parts, DINO_SPHERE, main, [0, 1.04, 0.12], [0, 0, 0], [0.58, 0.56, 0.88])
  addPart(parts, DINO_SPHERE, main, [0, 1.24, 0.02], [0, 0, 0], [0.46, 0.36, 0.58])
  addPart(parts, DINO_SPHERE, belly, [0, 0.84, 0.12], [0, 0, 0], [0.44, 0.34, 0.68])
  // small low head
  addPart(parts, DINO_SPHERE, main, [0, 1.1, -0.58], [-0.18, 0, 0], [0.25, 0.32, 0.32])
  addPart(parts, DINO_SPHERE, main, [0, 1.0, -0.94], [0, 0, 0], [0.25, 0.24, 0.32])
  addPart(parts, DINO_SPHERE, main, [0, 0.92, -1.22], [0, 0, 0], [0.18, 0.16, 0.26])
  addPart(parts, G.cone(0.1, 0.24, 6), dark, [0, 0.9, -1.48], [-Math.PI / 2, 0, 0], [1, 1, 0.8])
  addPart(parts, DINO_SPHERE, belly, [0, 0.83, -1.06], [0, 0, 0], [0.17, 0.07, 0.28])
  addDinoEyes(parts, 0.19, 1.04, -1.08, 0.07)
  addDinoBrow(parts, 0.19, 1.12, -1.06, dark)
  // four legs
  for (const s of [-1, 1]) {
    addPart(parts, DINO_SPHERE, main, [s * 0.42, 0.56, -0.34], [0, 0, 0], [0.2, 0.3, 0.25])
    addPart(parts, G.cyl(0.13, 0.17, 0.44, 7), dark, [s * 0.44, 0.27, -0.34])
    addPart(parts, G.cyl(0.19, 0.21, 0.12, 8), dark, [s * 0.44, 0.075, -0.38])
    addToenails(parts, s * 0.44, 0.07, -0.58, 0.085, 0.04, 0.14)
    addPart(parts, DINO_SPHERE, main, [s * 0.45, 0.56, 0.5], [0, 0, 0], [0.22, 0.32, 0.27])
    addPart(parts, G.cyl(0.145, 0.18, 0.45, 7), dark, [s * 0.47, 0.28, 0.5])
    addPart(parts, G.cyl(0.2, 0.22, 0.12, 8), dark, [s * 0.47, 0.075, 0.44])
    addToenails(parts, s * 0.47, 0.07, 0.24, 0.09, 0.04, 0.14)
  }
  // tail with thagomizer spikes
  addPart(parts, DINO_SPHERE, main, [0.02, 0.94, 0.96], [-0.08, 0, 0], [0.32, 0.29, 0.42])
  addPart(parts, DINO_SPHERE, dark, [0.05, 0.84, 1.32], [0, 0, 0], [0.21, 0.19, 0.35])
  addPart(parts, G.cone(0.11, 0.4, 6), dark, [0.08, 0.78, 1.62], [Math.PI / 2, 0, 0])
  for (const s of [-1, 1]) {
    addPart(parts, G.cone(0.075, 0.36, 6), DINO_TOOTH, [0.04 + s * 0.14, 1.02, 1.36], [0, 0, -s * 1.05])
    addPart(parts, G.cone(0.06, 0.28, 6), DINO_TOOTH, [0.06 + s * 0.11, 0.9, 1.64], [0, 0, -s * 1.05])
  }
  // back plates
  const plates = [
    [-0.5, 1.4, 0.2, 0.36], [-0.18, 1.52, 0.27, 0.48], [0.16, 1.56, 0.31, 0.56],
    [0.52, 1.48, 0.28, 0.52], [0.86, 1.3, 0.24, 0.44], [1.12, 1.14, 0.19, 0.34], [1.4, 0.98, 0.14, 0.26],
  ]
  for (let i = 0; i < plates.length; i++) {
    const [pz, baseY, r, h] = plates[i]
    addPart(parts, G.cone(r, h, 4), i % 2 ? plateA : plateB, [0, baseY + h * 0.44, pz], [0.1, 0, 0], [1, 1, 0.28])
  }
  addTorsoSuit(parts, c, [0, 1.05, 0.05], [0.61, 0.39, 0.91], 1.06, -0.78, 0.34, 0.32)
  return { y: 1.2, z: -0.98, scale: 0.82 }
}

export function getDinoPedGeometry(key) {
  if (_dinoGeoCache.has(key)) return _dinoGeoCache.get(key)
  const spec = DINO_NPC_SPECS[key] || DINO_NPC_SPECS.localYellow
  const parts = []
  const builder = { raptor: buildRaptor, trike: buildTrike, stego: buildStego, parasaur: buildParasaur }[spec.species] || buildRaptor
  const anchor = builder(parts, spec)
  addDinoHat(parts, spec, { ...anchor, scale: (anchor.scale || 1) * (spec.hatScale || 1) })
  const geo = finishParts(parts)
  _dinoGeoCache.set(key, geo)
  return geo
}

let _dinoMat = null
export function getDinoPedMaterial() {
  if (!_dinoMat) _dinoMat = new THREE.MeshLambertMaterial({ vertexColors: true })
  return _dinoMat
}
export function createDinoPed(key) {
  const spec = DINO_NPC_SPECS[key] || DINO_NPC_SPECS.localYellow
  const mesh = new THREE.Mesh(getDinoPedGeometry(key), getDinoPedMaterial())
  mesh.userData = { dino: true, species: spec.species }
  return mesh
}

// ════════════════════════════════════════════════════════════════════════════
//  VEHICLES — single vertex-coloured merged mesh per car + optional lightbar
// ════════════════════════════════════════════════════════════════════════════
const _carGeoCache = new Map()
const CAR_SPECS = {
  sedan: { w: 1.9, len: 4.4, body: 0.56, cabW: 1.64, cabLen: 2.1, cabH: 0.52, roofW: 1.56, roofLen: 1.6, wheel: 0.36, y: 0.63, cabY: 1.12 },
  sports: { w: 2.0, len: 4.5, body: 0.46, cabW: 1.62, cabLen: 1.8, cabH: 0.42, roofW: 1.46, roofLen: 1.15, wheel: 0.35, y: 0.56, cabY: 0.98 },
  taxi: { w: 1.9, len: 4.5, body: 0.56, cabW: 1.66, cabLen: 2.15, cabH: 0.54, roofW: 1.58, roofLen: 1.65, wheel: 0.36, y: 0.63, cabY: 1.14 },
  van: { w: 2.1, len: 5.2, body: 0.95, cabW: 1.94, cabLen: 3.9, cabH: 0.95, roofW: 1.9, roofLen: 3.8, wheel: 0.42, y: 0.9, cabY: 1.62 },
  ranger: { w: 2.05, len: 4.8, body: 0.72, cabW: 1.78, cabLen: 2.8, cabH: 0.68, roofW: 1.72, roofLen: 2.65, wheel: 0.43, y: 0.82, cabY: 1.42 },
  police: { w: 1.94, len: 4.65, body: 0.56, cabW: 1.68, cabLen: 2.2, cabH: 0.5, roofW: 1.6, roofLen: 1.75, wheel: 0.38, y: 0.66, cabY: 1.15 },
  swat: { w: 2.15, len: 5.2, body: 0.9, cabW: 1.96, cabLen: 3.7, cabH: 0.82, roofW: 1.92, roofLen: 3.5, wheel: 0.45, y: 0.94, cabY: 1.68 },
  kronos: { w: 2.1, len: 5.2, body: 0.95, cabW: 1.94, cabLen: 3.9, cabH: 0.95, roofW: 1.9, roofLen: 3.8, wheel: 0.42, y: 0.9, cabY: 1.62 },
}

export function getCarGeometry(type, color = 0xd94a3d) {
  const key = type + ':' + color
  if (_carGeoCache.has(key)) return _carGeoCache.get(key)
  const s = CAR_SPECS[type] || CAR_SPECS.sedan
  const parts = []
  const dark = 0x15161c
  const glass = 0x1c3346
  const lightC = 0xfff0a8
  const redC = 0xff3a2e
  const glassMat = 0x24455c
  const isKronos = type === 'kronos'
  const isPolice = type === 'police'
  const isRanger = type === 'ranger'
  const isSwat = type === 'swat'
  const main = color
  const L = s.len, W = s.w
  // lower chassis
  addPart(parts, G.box(W, s.body, L), main, [0, s.y, 0])
  // bumpers
  addPart(parts, G.box(W * 0.94, 0.24, 0.28), 0x22232a, [0, 0.55, -L / 2 - 0.03])
  addPart(parts, G.box(W * 0.94, 0.24, 0.28), 0x22232a, [0, 0.55, L / 2 + 0.03])
  // hood/trunk trims
  if (type === 'sports') {
    addPart(parts, G.box(W * 0.86, 0.08, 0.3), 0x22232a, [0, s.y + s.body / 2 + 0.03, -L * 0.38])
    addPart(parts, G.box(W * 0.86, 0.09, 0.3), 0x22232a, [0, s.y + s.body / 2 + 0.26, L * 0.44]) // spoiler
    addPart(parts, G.box(0.1, 0.24, 0.1), 0x22232a, [W * 0.36, s.y + s.body / 2 + 0.14, L * 0.44])
    addPart(parts, G.box(0.1, 0.24, 0.1), 0x22232a, [-W * 0.36, s.y + s.body / 2 + 0.14, L * 0.44])
  }
  // side stripe / two-tone
  if (isPolice) {
    addPart(parts, G.box(W + 0.03, 0.3, L * 0.46), 0x141824, [0, s.y + 0.06, -0.08])
    addPart(parts, G.box(W * 0.88, 0.06, L * 0.96), 0xf3f3ef, [0, s.y + s.body / 2 + 0.01, 0])
  } else if (isRanger) {
    addPart(parts, G.box(W + 0.03, 0.28, L * 0.8), 0x3f5e39, [0, s.y + 0.02, 0])
    addPart(parts, G.box(W + 0.035, 0.1, L * 0.8), 0xf1e7c8, [0, s.y + 0.24, 0])
  } else if (isSwat) {
    addPart(parts, G.box(W + 0.04, 0.16, L * 0.86), 0x3c4354, [0, s.y + 0.3, 0])
  } else if (isKronos) {
    addPart(parts, G.box(W + 0.035, 0.24, L * 0.92), 0x2a7f60, [0, s.y + 0.1, 0])
    addPart(parts, G.box(W + 0.045, 0.09, L * 0.92), 0xc8ff4d, [0, s.y + 0.3, 0])
    addPart(parts, G.box(W * 0.7, 0.05, L * 0.62), 0xe9f7e0, [0, s.y + s.body / 2 + 0.02, -0.2])
  } else if (type === 'taxi') {
    addPart(parts, G.box(W + 0.025, 0.14, L * 0.72), 0x16171d, [0, s.y + 0.08, 0])
  }
  // cabin glass band + pillars + roof
  const cabZ = type === 'van' || type === 'kronos' || type === 'swat' ? 0.55 : 0.15
  addPart(parts, G.box(s.cabW, s.cabH, s.cabLen), glassMat, [0, s.cabY, cabZ])
  // window pillars (body colour, slightly proud of glass)
  const pillarZ = s.cabLen / 2
  for (const zz of [-pillarZ * 0.55, pillarZ * 0.15, pillarZ * 0.72]) {
    addPart(parts, G.box(s.cabW + 0.04, s.cabH + 0.02, 0.14), main, [0, s.cabY, cabZ + zz])
  }
  addPart(parts, G.box(s.roofW, 0.14, s.roofLen), main, [0, s.cabY + s.cabH / 2 + 0.04, cabZ])
  // windshield tint highlight on the front
  addPart(parts, G.box(s.cabW * 0.88, s.cabH * 0.7, 0.05), glass, [0, s.cabY + 0.02, cabZ - s.cabLen / 2 - 0.02])
  // wheels
  const wz = L * 0.31
  for (const zz of [-wz, wz]) {
    for (const sgn of [-1, 1]) {
      addPart(parts, G.box(0.28, s.wheel * 2, s.wheel * 2), dark, [sgn * (W / 2 - 0.03), s.wheel, zz])
      addPart(parts, G.box(0.06, s.wheel * 1.15, s.wheel * 1.15), 0xb9bcc8, [sgn * (W / 2 + 0.12), s.wheel, zz])
    }
  }
  // headlights + taillights + grille
  const frontZ = -L / 2 - 0.14
  const backZ = L / 2 + 0.14
  const lightY = s.y + 0.06
  for (const sgn of [-1, 1]) {
    addPart(parts, G.box(0.42, 0.2, 0.08), lightC, [sgn * W * 0.31, lightY, frontZ])
    addPart(parts, G.box(0.4, 0.19, 0.08), redC, [sgn * W * 0.31, lightY, backZ])
  }
  addPart(parts, G.box(W * 0.3, 0.2, 0.07), 0x17181e, [0, lightY, frontZ])
  if (type === 'taxi') {
    addPart(parts, G.box(0.7, 0.24, 0.3), 0xfff3c4, [0, s.cabY + s.cabH / 2 + 0.22, 0.1])
  }
  if (isKronos) {
    // glowing bio-tank on the roof
    addPart(parts, G.box(0.28, 0.34, 0.28), 0xbffc4a, [0.42, s.cabY + s.cabH / 2 + 0.3, 0.5])
    addPart(parts, G.box(0.28, 0.34, 0.28), 0xbffc4a, [-0.42, s.cabY + s.cabH / 2 + 0.3, 0.5])
    addPart(parts, G.box(1.3, 0.1, 0.5), 0x1b2428, [0, s.cabY + s.cabH / 2 + 0.12, 0.5])
  }
  const geo = finishParts(parts)
  _carGeoCache.set(key, geo)
  return geo
}

let _carMat = null
export function getCarMaterial() {
  if (!_carMat) _carMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.32, flatShading: true })
  return _carMat
}

const _sirenRed = new THREE.MeshBasicMaterial({ color: 0xff2b2b, toneMapped: false })
const _sirenBlue = new THREE.MeshBasicMaterial({ color: 0x2f7bff, toneMapped: false })
/** Returns a Group: body mesh + blob shadow (+ flashing lightbar for emergency vehicles). */
export function createCar(type, color) {
  const group = new THREE.Group()
  const body = new THREE.Mesh(getCarGeometry(type, color), getCarMaterial())
  group.add(body)
  const spec = CAR_SPECS[type] || CAR_SPECS.sedan
  const emergency = ['police', 'ranger', 'swat'].includes(type)
  let lights = null
  if (emergency) {
    lights = new THREE.Group()
    const y = spec.cabY + spec.cabH / 2 + 0.2
    const z = type === 'ranger' || type === 'swat' ? 0.5 : 0.15
    const a = new THREE.Mesh(G.box(0.55, 0.15, 0.26), _sirenRed)
    a.position.set(-0.33, y, z)
    const b = new THREE.Mesh(G.box(0.55, 0.15, 0.26), _sirenBlue)
    b.position.set(0.33, y, z)
    const bar = new THREE.Mesh(G.box(1.35, 0.07, 0.3), basic(0x1a1c24))
    bar.position.set(0, y - 0.1, z)
    lights.add(a, b, bar)
    group.add(lights)
  }
  const sh = makeShadow(spec.w + 1.1, spec.len + 1.0)
  sh.position.y = 0.045
  group.add(sh)
  group.userData = { body, lights, spec, shadow: sh }
  return group
}

// ════════════════════════════════════════════════════════════════════════════
//  PROJECT APEX — Kronos Bio's mechanical tyrant (final boss)
// ════════════════════════════════════════════════════════════════════════════
export function createMechaRex() {
  const root = new THREE.Group()
  root.name = 'ProjectApex'
  root.scale.setScalar(1.18)
  const steel = std(0x495061, { roughness: 0.38, metalness: 0.82 })
  const steelDark = std(0x232733, { roughness: 0.45, metalness: 0.8 })
  const plate = std(0x6b7388, { roughness: 0.34, metalness: 0.86 })
  const black = std(0x11131a, { roughness: 0.5, metalness: 0.6 })
  const redNeon = std(0xff3b25, { roughness: 0.3, metalness: 0.3, emissive: 0xff2a12, emissiveIntensity: 1.7 })
  const coreMat = std(0xffc23a, { roughness: 0.25, metalness: 0.2, emissive: 0xff7a00, emissiveIntensity: 2.2 })
  const chrome = std(0xd8dde8, { roughness: 0.2, metalness: 0.95 })

  const body = new THREE.Group()
  root.add(body)
  // Armoured torso
  body.add(part(G.box(3.1, 2.3, 4.2), steel, 0, 4.35, 0.15))
  body.add(part(G.box(2.8, 1.2, 1.6), steelDark, 0, 3.0, -0.5))
  body.add(part(G.box(3.3, 0.55, 2.8), plate, 0, 5.6, 0.15))
  body.add(part(G.box(0.5, 2.1, 4.5), steelDark, 1.6, 4.4, 0.15))
  body.add(part(G.box(0.5, 2.1, 4.5), steelDark, -1.6, 4.4, 0.15))
  // Hazard stripes (emissive)
  body.add(part(G.box(3.22, 0.16, 0.3), redNeon, 0, 4.75, -1.9))
  body.add(part(G.box(3.22, 0.16, 0.3), redNeon, 0, 3.95, 1.95))
  // Reactor core in the chest
  body.add(part(G.cyl(0.62, 0.62, 0.4, 12), black, 0, 4.25, -2.16, Math.PI / 2, 0, 0))
  const core = part(G.sphere(0.42, 10, 8), coreMat, 0, 4.25, -2.3)
  body.add(core)
  body.add(part(G.torus(0.62, 0.09, 6, 16), steelDark, 0, 4.25, -2.34))
  // Back cannons / exhausts
  for (const s of [-1, 1]) {
    body.add(part(G.cyl(0.24, 0.3, 1.7, 8), black, s * 0.95, 6.15, 0.4, -0.45, 0, 0))
    body.add(part(G.cyl(0.3, 0.3, 0.2, 8), redNeon, s * 0.95, 6.85, -0.25, -0.45, 0, 0))
    body.add(part(G.cyl(0.2, 0.28, 1.3, 8), steelDark, s * 1.1, 5.9, 1.6, -0.8, 0, 0))
  }
  // Dorsal armour fins
  for (let i = 0; i < 4; i++) {
    body.add(part(G.box(0.18, 0.75 - i * 0.08, 0.8), plate, 0, 6.28 - i * 0.03, -0.3 + i * 0.9, 0.28, 0, 0))
    body.add(part(G.box(0.22, 0.14, 0.12), redNeon, 0, 6.6 - i * 0.06, -0.18 + i * 0.9, 0.28, 0, 0))
  }

  // Neck + head
  const neck = new THREE.Group()
  neck.position.set(0, 5.6, -1.75)
  neck.rotation.x = -0.52
  body.add(neck)
  neck.add(part(G.box(1.2, 1.8, 1.25), steelDark, 0, 0.75, 0))
  neck.add(part(G.cyl(0.3, 0.3, 1.6, 8), chrome, 0.75, 0.75, -0.2, 0.15, 0, 0))
  neck.add(part(G.cyl(0.3, 0.3, 1.6, 8), chrome, -0.75, 0.75, -0.2, 0.15, 0, 0))
  neck.add(part(G.box(1.45, 0.24, 0.5), redNeon, 0, 1.55, 0.05))

  const head = new THREE.Group()
  head.position.set(0, 1.62, -0.1)
  head.rotation.x = 0.46
  neck.add(head)
  head.add(part(G.box(1.45, 1.05, 1.45), steel, 0, 0.12, -0.35))
  head.add(part(G.box(1.15, 0.62, 1.35), plate, 0, 0.02, -1.42))
  head.add(part(G.box(1.2, 0.32, 1.3), steelDark, 0, 0.48, -1.36))
  // visor
  head.add(part(G.box(1.28, 0.19, 0.12), redNeon, 0, 0.24, -1.08))
  head.add(part(G.box(0.2, 0.55, 0.2), black, 0.62, 0.28, -0.9))
  head.add(part(G.box(0.2, 0.55, 0.2), black, -0.62, 0.28, -0.9))
  // metal teeth
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      head.add(part(G.box(0.13, 0.3, 0.15), chrome, s * 0.48, -0.28, -0.55 - i * 0.21))
    }
  }
  const jaw = new THREE.Group()
  jaw.position.set(0, -0.32, -0.3)
  head.add(jaw)
  jaw.add(part(G.box(1.12, 0.3, 1.65), steelDark, 0, -0.15, -0.72))
  jaw.add(part(G.box(0.9, 0.14, 1.3), redNeon, 0, 0.02, -0.72))
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      jaw.add(part(G.box(0.12, 0.25, 0.14), chrome, s * 0.45, 0.12, -0.5 - i * 0.24))
    }
  }

  // Legs (pivot at hip)
  const legs = []
  for (const s of [-1, 1]) {
    const leg = new THREE.Group()
    leg.position.set(s * 1.25, 2.75, 0.55)
    body.add(leg)
    leg.add(part(G.box(1.0, 1.75, 1.35), steel, s * 0.08, -0.45, 0.05))
    leg.add(part(G.box(0.4, 1.0, 0.5), redNeon, s * 0.58, -0.55, 0.1))
    leg.add(part(G.cyl(0.5, 0.42, 1.5, 8), steelDark, s * 0.06, -1.55, 0.28, 0.15, 0, 0))
    leg.add(part(G.box(1.15, 0.56, 1.9), plate, s * 0.06, -2.38, -0.3))
    for (let k = -1; k <= 1; k++) {
      leg.add(part(G.cone(0.2, 0.55, 4), chrome, s * 0.06 + k * 0.36, -2.42, -1.4, -Math.PI / 2, 0, 0))
    }
    legs.push(leg)
  }
  // Tail of armoured segments
  const tail = []
  let parent = body
  const lens = [1.7, 1.5, 1.3, 1.1, 0.9]
  for (let i = 0; i < lens.length; i++) {
    const pivot = new THREE.Group()
    if (i === 0) pivot.position.set(0, 4.45, 2.1)
    else pivot.position.set(0, 0, lens[i - 1] * 0.9)
    parent.add(pivot)
    pivot.add(part(G.box(1.3 - i * 0.2, 1.0 - i * 0.15, lens[i]), i % 2 ? steelDark : steel, 0, 0, lens[i] * 0.5))
    pivot.add(part(G.box(0.16, 0.2, lens[i] * 0.7), redNeon, (0.66 - i * 0.1), 0.42 - i * 0.06, lens[i] * 0.5))
    parent = pivot
    tail.push(pivot)
  }
  // Little weapon pods on shoulders
  const pods = []
  for (const s of [-1, 1]) {
    const pod = new THREE.Group()
    pod.position.set(s * 2.15, 4.95, -0.9)
    body.add(pod)
    pod.add(part(G.box(0.7, 0.7, 1.3), steelDark, 0, 0, 0))
    pod.add(part(G.cyl(0.15, 0.15, 0.65, 6), black, 0.12, -0.1, -0.8, Math.PI / 2, 0, 0))
    pod.add(part(G.cyl(0.15, 0.15, 0.65, 6), black, -0.12, -0.1, -0.8, Math.PI / 2, 0, 0))
    pod.add(part(G.sphere(0.1, 6, 5), redNeon, 0, 0.22, -0.62))
    pods.push(pod)
  }
  const shadow = makeShadow(8.5, 12.5)
  shadow.position.y = 0.05
  root.add(shadow)

  let flash = 0
  return {
    root, body, neck, head, jaw, legs, tail, core, coreMat, redNeon, pods,
    flash(v) { flash = Math.max(flash, v) },
    update(dt, s) {
      const t = s.time
      const speed = s.speed || 0
      const moveAmt = clamp01(speed / 4)
      if (!s.phase) s.phase = 0
      if (s.moving) s.phase += dt * (2.2 + speed * 0.45)
      const sw = Math.sin(s.phase) * 0.46 * moveAmt
      legs[0].rotation.x = sw
      legs[1].rotation.x = -sw
      body.position.y = Math.abs(Math.sin(s.phase)) * 0.14 * moveAmt + Math.sin(t * 1.3) * 0.04
      body.rotation.x = 0.02 + (s.charge ? 0.22 : 0) + Math.sin(t * 1.2) * 0.012
      body.rotation.z = Math.sin(s.phase) * 0.03 * moveAmt + (s.stun ? Math.sin(t * 46) * 0.03 : 0)
      const roar = s.roar || 0
      const bite = s.bite || 0
      neck.rotation.x = -0.52 + Math.sin(t * 1.4) * 0.03 + roar * 0.36 - bite * 0.24
      neck.rotation.y = Math.sin(t * 0.6) * 0.12 * (1 - moveAmt)
      head.rotation.x = 0.46 - roar * 0.3 + bite * 0.18
      jaw.rotation.x = -0.04 - roar * 0.85 - bite * 0.7 + Math.sin(t * 2) * 0.02
      for (let i = 0; i < tail.length; i++) {
        tail[i].rotation.y = Math.sin(t * 1.5 - i * 0.6) * (0.07 + 0.04 * moveAmt) + Math.sin(s.phase - i * 0.5) * 0.08 * moveAmt
      }
      pods[0].rotation.x = Math.sin(t * 1.7 + 1) * 0.08
      pods[1].rotation.x = Math.sin(t * 1.7) * 0.08
      const pulse = 1.9 + Math.sin(t * 5) * 0.6 + (s.stun ? 0.3 : 0)
      coreMat.emissiveIntensity = (s.charge ? 4.5 : pulse) + flash * 3
      redNeon.emissiveIntensity = 1.5 + Math.sin(t * 4) * 0.4 + flash * 2
      core.scale.setScalar(1 + Math.sin(t * 5.2) * 0.06 + flash * 0.15)
      flash = Math.max(0, flash - dt * 4)
    },
    resetFlash() { flash = 0 },
  }
}

// ════════════════════════════════════════════════════════════════════════════
//  WORLD MARKERS + EGGS + LABELS
// ════════════════════════════════════════════════════════════════════════════
const _beamGeo = new THREE.CylinderGeometry(0.2, 0.42, 26, 10, 1, true)
const _ringGeo = new THREE.RingGeometry(1.75, 2.25, 40)
const _diamondGeo = new THREE.OctahedronGeometry(0.5, 0)
const _markerMats = new Map()
function markerMat(color) {
  if (!_markerMats.has(color)) {
    _markerMats.set(color, {
      beam: new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false }),
      ring: new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false }),
      gem: new THREE.MeshBasicMaterial({ color, toneMapped: false }),
    })
  }
  return _markerMats.get(color)
}

export function createMarker(color = 0xffd23f, opts = {}) {
  const mats = markerMat(color)
  const group = new THREE.Group()
  const beam = new THREE.Mesh(_beamGeo, mats.beam)
  beam.position.y = 13
  const ring = new THREE.Mesh(_ringGeo, mats.ring)
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.08
  const ring2 = new THREE.Mesh(_ringGeo, mats.beam)
  ring2.rotation.x = -Math.PI / 2
  ring2.position.y = 0.1
  ring2.scale.setScalar(opts.big ? 1.5 : 1.15)
  const gem = new THREE.Mesh(_diamondGeo, mats.gem)
  gem.position.y = opts.height || 6.4
  if (opts.big) gem.scale.setScalar(1.35)
  group.add(beam, ring, ring2, gem)
  group.userData = { ring, ring2, gem, beam, color, phase: Math.random() * 6 }
  group.visible = false
  return group
}
export function animateMarker(marker, t, baseY = 0) {
  if (!marker.visible) return
  const u = marker.userData
  const p = (Math.sin(t * 4.2 + u.phase) + 1) / 2
  u.ring.scale.setScalar(1 + p * 0.13)
  u.ring2.scale.setScalar((1.15 + p * 0.55) * (u.gem.scale.x > 1 ? 1.25 : 1))
  u.ring2.material.opacity = 0.38 // shared with beam opacity, acceptable additive glow
  u.gem.rotation.y = t * 1.9
  u.gem.position.y = (u.gem.scale.x > 1 ? 7.2 : 6.4) + Math.sin(t * 2.2 + u.phase) * 0.35
}

export function createEgg() {
  const group = new THREE.Group()
  const mat = new THREE.MeshStandardMaterial({ color: 0xffc93c, emissive: 0xff9a00, emissiveIntensity: 0.85, roughness: 0.2, metalness: 0.65, flatShading: true })
  const egg = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), mat)
  egg.scale.set(0.78, 1.08, 0.78)
  egg.position.y = 1.25
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.045, 6, 28), basic(0xffd45c, { toneMapped: false }))
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.22
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.035, 6, 24), basic(0xfff0a8, { toneMapped: false, transparent: true, opacity: 0.9 }))
  halo.position.y = 1.25
  halo.rotation.x = 0.5
  const glowMat = new THREE.SpriteMaterial({ map: glowTexture(0xffb020, 0.85, 0.55), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.75, toneMapped: false })
  const glow = new THREE.Sprite(glowMat)
  glow.scale.set(4.2, 4.2, 1)
  glow.position.y = 1.25
  group.add(egg, ring, halo, glow)
  group.userData = { egg, ring, halo, glow, mat }
  return group
}

export function createLabelSprite(text, color = '#ffe27a', bg = 'rgba(12,10,24,0.82)') {
  const tex = canvasTexture(512, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const r = 26
    ctx.fillStyle = bg
    ctx.beginPath()
    ctx.roundRect(8, 16, w - 16, h - 32, r)
    ctx.fill()
    ctx.strokeStyle = color
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.font = '700 64px "Bebas Neue", "Arial Narrow", Impact, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = color
    ctx.fillText(text, w / 2, h / 2 + 4)
  })
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))
  spr.scale.set(3.4, 0.85, 1)
  spr.renderOrder = 999
  return spr
}

/** Glowing bio canister used in the Kronos heist. */
export function createCanister() {
  const group = new THREE.Group()
  const glass = new THREE.MeshStandardMaterial({ color: 0x9dff5e, emissive: 0x59ff2d, emissiveIntensity: 1.0, roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.88 })
  const metal = std(0x2b3240, { roughness: 0.35, metalness: 0.8 })
  const neon = basic(0xc8ff4d, { toneMapped: false })
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 1.7, 12), glass)
  tube.position.y = 1.25
  const capTop = new THREE.Mesh(G.cyl(0.6, 0.6, 0.24, 12), metal)
  capTop.position.y = 2.22
  const capBot = new THREE.Mesh(G.cyl(0.6, 0.6, 0.24, 12), metal)
  capBot.position.y = 0.28
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.05, 6, 20), neon)
  band.rotation.x = Math.PI / 2
  band.position.y = 1.25
  const topGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 8), neon)
  topGlow.position.y = 2.42
  group.add(tube, capTop, capBot, band, topGlow)
  group.userData = { glass, neon }
  return group
}

/** Neon DNA crate objective. */
export function createCrate() {
  const group = new THREE.Group()
  const body = new THREE.Mesh(G.box(1.5, 1.0, 1.05), std(0x39424f, { roughness: 0.4, metalness: 0.65 }))
  body.position.y = 0.6
  const stripMat = basic(0xb9ff3c, { toneMapped: false })
  for (const x of [-0.6, 0.6]) {
    const s = new THREE.Mesh(G.box(0.14, 1.03, 1.08), stripMat)
    s.position.set(x, 0.6, 0)
    group.add(s)
  }
  const handle = new THREE.Mesh(G.box(0.7, 0.1, 0.12), stripMat)
  handle.position.y = 1.2
  const glowMat = new THREE.SpriteMaterial({ map: glowTexture(0xa8ff38, 0.9, 0.5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0.65 })
  const glow = new THREE.Sprite(glowMat)
  glow.scale.set(3.8, 3.8, 1)
  glow.position.y = 0.9
  group.add(body, handle, glow)
  group.userData = { body, glow }
  return group
}
