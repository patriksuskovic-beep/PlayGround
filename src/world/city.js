import * as THREE from 'three'
import { BLOCKS, SPECIAL, rng } from '../world.js'
import { buildRoads } from './roads.js'
import { createCityKit } from './facades.js'
import { buildLandmarks } from './landmarks.js'

const HOTEL_SIGNS = [
  ['HOTEL CORAL', '#ffe8d0'], ['THE PTERODACTYL', '#ffd166'], ['DINO MOTEL', '#ff6f9c'], ['HOTEL MIRAGE', '#72ecff'],
  ['CRETACEOUS INN', '#b7ff5a'], ['SALT & SCALE', '#ffe8d0'], ['PALM & CLAW', '#ffb24d'], ['THE TARPIT', '#ff7a59'],
  ['LA PLAYA', '#7df1e0'], ['THE HATCHERY', '#f4b5ff'], ['CLUB JURASSIC', '#ffe36e'], ['HOTEL SUPERIOR', '#ffd8a8'],
]

const MID_SIGNS = [
  ['TACO REX', '#ffd23f'], ['RAPTOR BAR', '#ff63a1'], ['JURASSIC FM', '#6cecff'], ['BONE BANK', '#b6ff56'],
  ['PAWN & CLAW', '#ffb347'], ['CRETACEOUS COFFEE', '#ffe6c4'], ['SUSHI REX', '#ff7f6b'], ['AMBER LOUNGE', '#ffc857'],
  ['GOLDEN EGG DINER', '#ffd84d'], ['VELOCITY GYM', '#77f0ff'], ['COMET CINEMA', '#ff6f91'], ['REX RECORDS', '#d1a2ff'],
  ['SAURIAN SAVINGS', '#9dff82'], ['TRIASSIC THREADS', '#ffb7ce'], ['METEOR MUSIC', '#ffd166'], ['CLAW & ORDER', '#ffdf7e'],
  ['THE DNA DEN', '#9cff5a'], ['RAPTOR REPAIR', '#7fe9ff'], ['T-REX TACOS', '#ffb347'], ['FOSSIL FUEL COFFEE', '#ffe3b3'],
]

const MINI_BILLBOARDS = [
  ['VISIT PANGAEA BAY', '#ffd45c', '#2a1a4a'],
  ['JURASSIC FM 98.6', '#75f2ff', '#16213d'],
  ['KRONOS BIO — TOMORROW, TODAY', '#b6ff5a', '#102a25'],
  ['DINO CITY ZOO — NOW EVOLVING', '#ffd166', '#3a1c42'],
  ['BONE APPÉTIT!', '#ff8a65', '#2c1a22'],
  ['THE END IS COMING — SAVE ROOM FOR DESSERT', '#ffe8c4', '#42203a'],
]

const TOWER_LABELS = {
  '2,0': { text: 'PANGEA', color: '#ffd45c' },
  '3,0': { text: 'AETHER', color: '#6ff2ff' },
  '2,1': { text: 'DINO BANK', color: '#b9ff4a' },
  '4,1': { text: 'VANTA', color: '#ff6aa8' },
  '1,1': { text: 'AMBER', color: '#ffb347' },
}

const HOTEL_TRIMS = {
  pastelTeal: 0xfff0dd, pastelPink: 0xfff0dd, artDeco: 0xffd98a, brickCoral: 0xf4e3c9, glassGold: 0xffcf8a, concrete: 0xffe0c0,
}

export function buildCity(scene, colliders) {
  buildRoads(scene)
  const kit = createCityKit(scene, colliders)
  const rand = rng(65000001)
  const pick = (arr) => arr[Math.floor(rand() * arr.length)]
  let hotelSignIdx = 0
  let midSignIdx = 0
  let billboardIdx = 0

  function addRooftopClutter(x, z, baseY, spreadX, spreadZ, seed = 0) {
    const n = 1 + Math.floor(rand() * 2)
    for (let i = 0; i < n; i++) {
      const px = x + (rand() - 0.5) * spreadX
      const pz = z + (rand() - 0.5) * spreadZ
      if (rand() < 0.5) {
        const w = 2.2 + rand() * 2.2, h = 1 + rand() * 1.1, d = 2 + rand() * 2.2
        kit.addDetail(px, baseY + h / 2, pz, w, h, d, pick([0x4b4859, 0x5c586c, 0x6a5d68]))
      } else {
        const h = 2.6 + rand() * 2.4
        kit.addDetailCyl(px, baseY + h / 2, pz, 1.15, 1.35, h, pick([0x6d5b55, 0x5b5868, 0x7a6a60]))
        kit.addDetailCyl(px, baseY + h + 0.25, pz, 0.2, 1.25, 0.5, 0x4a4352)
      }
    }
  }

  function addTowerBlock(b, H, index) {
    const podW = 37 + rand() * 5, podD = 36 + rand() * 6, podH = 10 + rand() * 6
    const podStyle = pick(['concrete', 'artDeco', 'brickCoral'])
    kit.addBuilding({ x: b.x, z: b.z, w: podW, d: podD, h: podH, style: podStyle, roof: index % 3 })
    const frontZ = b.z + podD / 2
    const neonCol = pick([0x66f2ff, 0xff5a9e, 0xffc857, 0xa8ff3e])
    // Tower shaft
    const tw = 19 + rand() * 6, td = 18 + rand() * 5
    const ox = (rand() - 0.5) * 3, oz = (rand() - 0.5) * 3
    const tx = b.x + ox, tz = b.z + oz
    const style = pick(['glassBlue', 'glassBlue', 'glassGold', 'artDeco'])
    kit.addBuilding({ x: tx, z: tz, w: tw, d: td, h: H, y: 0.25 + podH, style, roof: (index + 1) % 3, collide: false })
    // Setback crown + spire
    const cw = tw * (0.62 + rand() * 0.1), cd = td * (0.62 + rand() * 0.1), crownH = 5 + rand() * 6
    kit.addBuilding({ x: tx, z: tz, w: cw, d: cd, h: crownH, y: 0.25 + podH + H, style: pick(['glassBlue', 'artDeco', 'glassGold']), collide: false })
    const spireH = 8 + rand() * 13
    const topY = 0.25 + podH + H + crownH
    kit.addDetailCyl(tx, topY + spireH / 2, tz, 0.08, 0.3, spireH, 0x9aa3b8)
    kit.addNeon(tx, topY + spireH + 0.1, tz, 0.32, 0.32, 0.32, 0xff4646)
    // Neon seams
    kit.addNeon(tx, 0.25 + podH + H + 0.35, tz, tw + 0.22, 0.24, td + 0.22, neonCol)
    kit.addNeon(tx - tw / 2 + 0.25, 0.25 + podH + H / 2, tz + td / 2 + 0.06, 0.2, H, 0.14, neonCol)
    kit.addNeon(tx + tw / 2 - 0.25, 0.25 + podH + H / 2, tz + td / 2 + 0.06, 0.2, H, 0.14, neonCol)
    // Podium entrance
    kit.addNeon(b.x, 4.35, frontZ + 0.07, Math.min(podW - 6, 19), 0.24, 0.12, neonCol)
    kit.addDetail(b.x, 2.1, frontZ + 0.07, 5.4, 3.6, 0.18, 0x131828)
    kit.addNeon(b.x - 2.75, 2.05, frontZ + 0.16, 0.16, 3.3, 0.08, neonCol)
    kit.addNeon(b.x + 2.75, 2.05, frontZ + 0.16, 0.16, 3.3, 0.08, neonCol)
    kit.addDetail(b.x, 4.05, frontZ + 1.4, 8.5, 0.3, 3.0, 0x1e1c2b)
    // Rooftop plant on the podium corners
    addRooftopClutter(b.x - podW * 0.32, b.z - podD * 0.3, 0.25 + podH, 3, 3)
    addRooftopClutter(b.x + podW * 0.31, b.z + podD * 0.3, 0.25 + podH, 3, 3)
    // Landmark sign
    const label = TOWER_LABELS[`${b.col},${b.row}`]
    if (label) {
      kit.addSign({
        text: label.text, color: label.color, x: tx, y: 0.25 + podH + H - Math.min(12, H * 0.12), z: tz + td / 2 + 0.09,
        w: tw + 1.4, h: 4.6, board: false, border: false, bg: 'transparent', maxSize: 104,
      })
    } else if (rand() < 0.6) {
      kit.addNeon(tx, 0.25 + podH + H - 8, tz + td / 2 + 0.08, tw - 6, 0.38, 0.12, neonCol)
    }
  }

  function addHotel(b) {
    const southZ = b.z + 15.5
    for (const side of [-1, 1]) {
      const w = 19.5 + rand() * 3.2
      const d = 27 + rand() * 5
      const x = side < 0 ? b.x - 24 + w / 2 : b.x + 24 - w / 2
      const z = b.z - 4 + (rand() - 0.5) * 4
      const H = 21 + rand() * 16 + (Math.abs(side) * 0)
      const style = pick(['pastelTeal', 'pastelPink', 'artDeco', 'brickCoral'])
      kit.addBuilding({ x, z, w, d, h: H, style, roof: (hotelSignIdx + 1) % 3 })
      const trim = HOTEL_TRIMS[style] || 0xffe8d0
      const frontZ = z + d / 2
      // Balcony ribbons
      const floors = Math.floor(H / 6.4)
      for (let f = 2; f <= floors; f++) {
        const y = 0.25 + f * 6.2
        if (y > 0.25 + H - 2.5) break
        kit.addNeon(x, y, frontZ + 0.42, w - 3.2, 0.17, 0.95, trim)
      }
      // Lobby glass and candy-striped awning
      kit.addDetail(x, 1.8, frontZ + 0.08, w - 1.6, 3.0, 0.14, 0x142235)
      const awn = pick([0xff6f61, 0x31c7b0, 0xffc857, 0xff7fa8, 0x6ad1ff])
      kit.addNeon(x, 3.65, frontZ + 0.62, w - 1.2, 0.4, 1.25, awn)
      kit.addNeon(x, 3.97, frontZ + 0.62, w - 1.2, 0.09, 1.27, 0xfff3df)
      // Rooftop billboard
      const [name, color] = HOTEL_SIGNS[hotelSignIdx % HOTEL_SIGNS.length]
      hotelSignIdx++
      const sw = Math.min(w - 1.6, 15.5), sh = 3.05
      const sy = 0.25 + H + 3.45, sz = frontZ - 1.6
      kit.addDetail(x - sw * 0.3, 0.25 + H + 1.7, sz - 0.22, 0.28, 3.4, 0.28, 0x241f31)
      kit.addDetail(x + sw * 0.3, 0.25 + H + 1.7, sz - 0.22, 0.28, 3.4, 0.28, 0x241f31)
      kit.addSign({ text: name, color, x, y: sy, z: sz, w: sw, h: sh, accent: color })
      addRooftopClutter(x, z - d * 0.25, 0.25 + H, w * 0.45, d * 0.25)
    }
    // Pool terrace wall toward the promenade? Keeps the courtyard readable
    kit.addDetail(b.x, 0.5, southZ, 22, 0.5, 1.0, 0x9b8791)
  }

  function addMidBuilding(x, z, w, d, H, style, opts = {}) {
    kit.addBuilding({ x, z, w, d, h: H, style, roof: Math.floor(rand() * 3) })
    const frontZ = z + d / 2
    const trim = pick([0xffd166, 0x6de3d0, 0xff7d9a, 0xffb067, 0x8bdcff])
    kit.addDetail(x, 1.72, frontZ + 0.08, w - 1.8, 2.8, 0.14, 0x15202f)
    kit.addNeon(x, 3.35, frontZ + 0.5, w - 1.4, 0.36, 1.05, trim)
    if (rand() < 0.75) kit.addNeon(x, 3.65, frontZ + 0.5, w - 1.4, 0.08, 1.07, 0xfff1de)
    addRooftopClutter(x, z, 0.25 + H, w * 0.5, d * 0.45)
    if (opts.sign !== false && midSignIdx < MID_SIGNS.length) {
      const [name, color] = MID_SIGNS[midSignIdx % MID_SIGNS.length]
      midSignIdx++
      const sw = Math.min(w - 4.2, 10.5 + rand() * 2.5), sh = sw / 4
      const sy = Math.min(0.25 + H - sh / 2 - 1.6, 6.2 + rand() * 1.8)
      if (sy > 4.6) {
        kit.addSign({ text: name, color, x, y: sy, z: frontZ + 0.3, w: sw, h: sh, accent: color })
      }
    }
    // Occasional roof billboard
    if (opts.roofBillboard) {
      const [text, color, bg] = MINI_BILLBOARDS[billboardIdx % MINI_BILLBOARDS.length]
      billboardIdx++
      const bw = Math.min(w + 1.5, 17), bh = 4.1
      const by = 0.25 + H + 2.2 + bh / 2
      const bz = frontZ - 2.0
      kit.addDetail(x - bw * 0.3, 0.25 + H + 1.75, bz - 0.25, 0.34, 3.5, 0.34, 0x221d2d)
      kit.addDetail(x + bw * 0.3, 0.25 + H + 1.75, bz - 0.25, 0.34, 3.5, 0.34, 0x221d2d)
      kit.addDetail(x, 0.25 + H + 1.0, bz - 0.1, bw + 0.7, 0.5, 0.5, 0x221d2d)
      kit.addSign({ text, color, bg, border: true, x, y: by, z: bz, w: bw, h: bh, accent: color, maxSize: 70 })
    }
  }

  function addMidBlock(b) {
    const row = b.row
    const baseH = row === 2 ? 22 : 26
    const rangeH = row === 2 ? 22 : 26
    const styles = ['concrete', 'artDeco', 'brickCoral', 'pastelTeal', 'glassGold', 'pastelPink']
    const splitX = rand() < 0.68
    if (splitX) {
      const w1 = 20 + rand() * 3.4, w2 = 20 + rand() * 3.4
      const x1 = b.x - 24 + w1 / 2, x2 = b.x + 24 - w2 / 2
      const z1 = b.z + (rand() - 0.5) * 4, z2 = b.z + (rand() - 0.5) * 4
      const d1 = 30 + rand() * 10, d2 = 30 + rand() * 10
      const h1 = baseH + rand() * rangeH, h2 = baseH + rand() * rangeH
      const bb = billboardIdx
      const roofBB = rand() < 0.35
      addMidBuilding(x1, z1, w1, d1, h1, pick(styles), { roofBillboard: roofBB && billboardIdx === bb })
      addMidBuilding(x2, z2, w2, d2, h2, pick(styles), { roofBillboard: !roofBB && rand() < 0.45 })
    } else {
      const d1 = 19.5 + rand() * 3, d2 = 19.5 + rand() * 3
      const z1 = b.z - 24 + d1 / 2, z2 = b.z + 24 - d2 / 2
      const w1 = 33 + rand() * 9, w2 = 33 + rand() * 9
      const x1 = b.x + (rand() - 0.5) * 3, x2 = b.x + (rand() - 0.5) * 3
      const h1 = baseH + rand() * rangeH, h2 = baseH + rand() * rangeH
      addMidBuilding(x1, z1, w1, d1, h1, pick(styles), { sign: false })
      addMidBuilding(x2, z2, w2, d2, h2, pick(styles), { roofBillboard: rand() < 0.6 })
    }
  }

  let blockIdx = 0
  for (const b of BLOCKS) {
    blockIdx++
    if (SPECIAL[`${b.col},${b.row}`]) continue
    const tower = b.row <= 1 && b.col >= 1 && b.col <= 4
    if (tower) {
      let H
      if (b.col === 2 && b.row === 0) H = 148 + rand() * 8
      else if (b.col === 3 && b.row === 0) H = 112 + rand() * 8
      else if (b.col === 2 && b.row === 1) H = 94 + rand() * 8
      else if (b.col === 4 && b.row === 1) H = 84 + rand() * 8
      else if (b.col === 1 && b.row === 1) H = 80 + rand() * 8
      else if (b.col === 4 && b.row === 0) H = 100 + rand() * 8
      else if (b.col === 1 && b.row === 0) H = 74 + rand() * 8
      else H = 58 + rand() * 20
      addTowerBlock(b, H, blockIdx)
    } else if (b.row === 3) {
      addHotel(b)
    } else {
      addMidBlock(b)
    }
  }

  buildLandmarks(scene, kit, colliders, rand)
  kit.finalize()

  return {
    kit,
    update() {},
  }
}
