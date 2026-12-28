import * as THREE from 'three'
import { addPart, finishParts, paint, G, canvasTexture } from '../geo.js'
import { rng } from '../world.js'

const TILE_COLS = 6
const TILE_ROWS = 8
const TILE_W = 16.8 // metres covered horizontally per texture tile
const TILE_H = 27.2 // metres covered vertically per texture tile

const PALETTES = {
  glassBlue: { bg1: '#102b40', bg2: '#275773', slab: '#0a1e2e', frame: '#183b52', win: ['#3a7fa0', '#68b8cc', '#27506b'], lit: ['#ffd58e', '#ffbb6d'], litP: 0.17, style: 'glass' },
  glassGold: { bg1: '#34262f', bg2: '#674744', slab: '#251920', frame: '#4c3235', win: ['#c48758', '#e2ae72', '#7a5142'], lit: ['#ffdc9f', '#ffc476'], litP: 0.23, style: 'glass' },
  concrete: { bg1: '#b3a3a6', bg2: '#d7c8c0', slab: '#9a8a90', frame: '#8b7c84', win: ['#32425e', '#4c6687', '#263248'], lit: ['#ffd995', '#ffc878'], litP: 0.2, style: 'punched' },
  artDeco: { bg1: '#c3a583', bg2: '#e7c8a2', slab: '#a6886c', frame: '#7c624e', win: ['#2b334a', '#4b5c7b', '#1d2438'], lit: ['#ffd994', '#ffbf75'], litP: 0.25, style: 'tall' },
  brickCoral: { bg1: '#994844', bg2: '#c56d5e', slab: '#7c3737', frame: '#f0dbc4', win: ['#23314a', '#3f5878', '#1a2438'], lit: ['#ffd28a', '#ffbb66'], litP: 0.22, style: 'punched' },
  pastelTeal: { bg1: '#2e767f', bg2: '#5bb1ad', slab: '#235c67', frame: '#f6ead7', win: ['#17394f', '#2c6180', '#102b3f'], lit: ['#ffe0a0', '#ffc777'], litP: 0.3, style: 'balcony' },
  pastelPink: { bg1: '#b25b7a', bg2: '#e591a6', slab: '#914663', frame: '#fbe9df', win: ['#1d3350', '#365a80', '#14243b'], lit: ['#ffe2a4', '#ffc878'], litP: 0.3, style: 'balcony' },
  lab: { bg1: '#14242c', bg2: '#243d45', slab: '#0e1a20', frame: '#2a464d', win: ['#1b444f', '#2f7a78', '#102d38'], lit: ['#9dff6a', '#c8ff8a'], litP: 0.34, style: 'glass' },
  museum: { bg1: '#c8b49f', bg2: '#e8d6bd', slab: '#a99480', frame: '#8f7b68', win: ['#3a3038', '#584650', '#2a222a'], lit: ['#ffd58c', '#ffbf70'], litP: 0.3, style: 'tall' },
}

function drawFacade(style, seed) {
  const pal = PALETTES[style] || PALETTES.concrete
  const r = rng(seed)
  const W = 192, H = 256
  return canvasTexture(W, H, (ctx) => {
    const bg = ctx.createLinearGradient(0, 0, 0, H)
    bg.addColorStop(0, pal.bg2)
    bg.addColorStop(1, pal.bg1)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)

    if (style === 'brickCoral') {
      ctx.strokeStyle = 'rgba(50,20,24,0.18)'
      ctx.lineWidth = 1
      for (let y = 0; y < H; y += 8) {
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke()
        for (let x = (y / 8 % 2) * 16; x < W; x += 32) {
          ctx.beginPath(); ctx.moveTo(x + 0.5, y); ctx.lineTo(x + 0.5, y + 8); ctx.stroke()
        }
      }
    }

    const cw = W / TILE_COLS, ch = H / TILE_ROWS
    for (let row = 0; row < TILE_ROWS; row++) {
      // floor slab line
      ctx.fillStyle = pal.slab
      ctx.fillRect(0, row * ch, W, 2)
      ctx.fillStyle = 'rgba(255,255,255,0.07)'
      ctx.fillRect(0, row * ch + 2, W, 1)

      for (let col = 0; col < TILE_COLS; col++) {
        const x = col * cw, y = row * ch
        const lit = r() < pal.litP
        const wc = lit ? pal.lit[Math.floor(r() * pal.lit.length)] : pal.win[Math.floor(r() * pal.win.length)]
        if (pal.style === 'glass') {
          const gx = x + 1.5, gy = y + 3, gw = cw - 3, gh = ch - 5
          const g = ctx.createLinearGradient(0, gy, 0, gy + gh)
          g.addColorStop(0, wc)
          g.addColorStop(0.55, lit ? wc : shade(wc, -18))
          g.addColorStop(1, lit ? shade(wc, -22) : shade(wc, -36))
          ctx.fillStyle = g
          ctx.fillRect(gx, gy, gw, gh)
          ctx.fillStyle = 'rgba(255,255,255,0.16)'
          ctx.fillRect(gx + 2, gy + 2, gw * 0.34, 2)
          ctx.fillStyle = pal.frame
          ctx.fillRect(x, y + 2, 1.6, ch - 2)
          if (lit) {
            ctx.fillStyle = 'rgba(255,255,255,0.13)'
            ctx.fillRect(gx, gy, gw, gh * 0.45)
          }
        } else if (pal.style === 'punched') {
          const gx = x + 5.5, gy = y + 6, gw = cw - 11, gh = ch - 12
          ctx.fillStyle = pal.frame
          ctx.fillRect(gx - 1.5, gy - 1.5, gw + 3, gh + 3)
          const g = ctx.createLinearGradient(0, gy, 0, gy + gh)
          g.addColorStop(0, wc)
          g.addColorStop(1, lit ? shade(wc, -28) : shade(wc, -34))
          ctx.fillStyle = g
          ctx.fillRect(gx, gy, gw, gh)
          ctx.fillStyle = 'rgba(255,255,255,0.13)'
          ctx.fillRect(gx, gy, gw, 2)
          ctx.fillStyle = pal.frame
          ctx.fillRect(gx, gy + gh * 0.5 - 1, gw, 1.5)
          ctx.fillRect(gx + gw * 0.5 - 0.8, gy, 1.6, gh)
          ctx.fillStyle = 'rgba(0,0,0,0.28)'
          ctx.fillRect(gx - 2.5, gy + gh + 1.5, gw + 5, 2.2)
        } else if (pal.style === 'tall') {
          ctx.fillStyle = shade(pal.bg2, 12)
          ctx.fillRect(x + 1, y + 3, 4, ch - 3)
          ctx.fillRect(x + cw - 5, y + 3, 4, ch - 3)
          const gx = x + 8, gy = y + 4, gw = cw - 16, gh = ch - 9
          const g = ctx.createLinearGradient(0, gy, 0, gy + gh)
          g.addColorStop(0, wc)
          g.addColorStop(1, lit ? shade(wc, -28) : shade(wc, -36))
          ctx.fillStyle = g
          ctx.fillRect(gx, gy, gw, gh)
          ctx.fillStyle = 'rgba(255,255,255,0.14)'
          ctx.fillRect(gx + 1, gy + 1, gw - 2, 2)
          ctx.fillStyle = pal.frame
          ctx.fillRect(gx, gy + gh * 0.48, gw, 1.5)
        } else if (pal.style === 'balcony') {
          const gx = x + 4, gy = y + 4, gw = cw - 8, gh = ch - 10
          const g = ctx.createLinearGradient(0, gy, 0, gy + gh)
          g.addColorStop(0, wc)
          g.addColorStop(1, lit ? shade(wc, -26) : shade(wc, -34))
          ctx.fillStyle = g
          ctx.fillRect(gx, gy, gw, gh)
          ctx.fillStyle = 'rgba(255,255,255,0.14)'
          ctx.fillRect(gx, gy, gw, 2)
          // balcony rail
          ctx.fillStyle = pal.frame
          ctx.fillRect(x + 2, y + ch - 8, cw - 4, 1.8)
          ctx.fillRect(x + 2, y + ch - 5, cw - 4, 1.4)
          ctx.fillStyle = 'rgba(0,0,0,0.22)'
          ctx.fillRect(x + 2, y + ch - 3.6, cw - 4, 1.5)
          for (let b = 3; b < cw - 4; b += 4.2) ctx.fillRect(x + b, y + ch - 7.2, 0.9, 3)
        }
      }
    }
    // Subtle vertical shade for depth
    const vg = ctx.createLinearGradient(0, 0, W, 0)
    vg.addColorStop(0, 'rgba(0,0,0,0.13)')
    vg.addColorStop(0.35, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.16)')
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, W, H)
  })
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16)
  const clampByte = (v) => Math.max(0, Math.min(255, v))
  const rr = clampByte((n >> 16) + amt), gg = clampByte(((n >> 8) & 255) + amt), bb = clampByte((n & 255) + amt)
  return `rgb(${rr},${gg},${bb})`
}

// ── Neon signs ───────────────────────────────────────────────────────────────
export function makeSignTexture(text, opts = {}) {
  const {
    color = '#ffe36e', bg = 'rgba(9,9,22,0.94)', width = 512, height = 128,
    border = true, accent = null, maxSize = 92, sub = null,
  } = opts
  return canvasTexture(width, height, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    if (bg !== 'transparent') {
      ctx.fillStyle = bg
      ctx.beginPath(); ctx.roundRect(6, 8, w - 12, h - 16, 18); ctx.fill()
    }
    if (border) {
      ctx.strokeStyle = color
      ctx.globalAlpha = 0.8
      ctx.lineWidth = 5
      ctx.beginPath(); ctx.roundRect(10, 12, w - 20, h - 24, 15); ctx.stroke()
      ctx.globalAlpha = 1
    }
    if (accent) {
      ctx.fillStyle = accent
      ctx.beginPath(); ctx.roundRect(22, 26, 10, h - 52, 5); ctx.fill()
    }
    let size = maxSize
    const fontOf = (s) => `700 ${s}px "Bebas Neue", "Arial Narrow", Impact, sans-serif`
    do { ctx.font = fontOf(size); size -= 3 } while (ctx.measureText(text).width > w - 68 && size > 16)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.shadowColor = color
    ctx.shadowBlur = 16
    ctx.fillStyle = color
    const ty = sub ? h * 0.43 : h * 0.52
    ctx.fillText(text, w / 2 + (accent ? 5 : 0), ty)
    ctx.shadowBlur = 0
    ctx.fillText(text, w / 2 + (accent ? 5 : 0), ty)
    if (sub) {
      ctx.font = '600 22px Rajdhani, Arial, sans-serif'
      ctx.fillStyle = 'rgba(255,255,255,0.82)'
      ctx.fillText(sub, w / 2, h * 0.78)
    }
  })
}

export function createCityKit(scene, colliders) {
  const baseTex = {}
  let seed = 1307
  for (const style of Object.keys(PALETTES)) baseTex[style] = drawFacade(style, seed += 97)

  const roofMats = [
    new THREE.MeshLambertMaterial({ color: 0x5d5467 }),
    new THREE.MeshLambertMaterial({ color: 0x4a4558 }),
    new THREE.MeshLambertMaterial({ color: 0x766473 }),
  ]
  const neonParts = []
  const detailParts = []
  const signMeshes = []

  function facadeMaterial(style, w, h, tint = 0xffffff) {
    const tex = baseTex[style].clone()
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(Math.max(1, Math.round(Math.max(w, 12) / TILE_W)), Math.max(1, Math.round(h / TILE_H)))
    tex.needsUpdate = true
    return new THREE.MeshLambertMaterial({ map: tex, color: tint })
  }

  /** Adds a textured building box. y is the base height (top of sidewalk). */
  function addBuilding({ x, z, w, d, h, y = 0.25, style = 'concrete', tint = 0xffffff, roof = 0, collide = true, tag = 'building' }) {
    const side = facadeMaterial(style, Math.max(w, d), h, tint)
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, roofMats[roof % roofMats.length], roofMats[roof % roofMats.length], side, side])
    mesh.position.set(x, y + h / 2, z)
    scene.add(mesh)
    if (collide) colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, tag })
    return mesh
  }

  function addNeon(x, y, z, sx, sy, sz, color, ry = 0) {
    addPart(neonParts, G.box(sx, sy, sz), color, [x, y, z], [0, ry, 0])
  }

  function addDetail(x, y, z, sx, sy, sz, color, ry = 0) {
    addPart(detailParts, G.box(sx, sy, sz), color, [x, y, z], [0, ry, 0])
  }
  function addDetailCyl(x, y, z, rt, rb, h, color, rx = 0, rz = 0) {
    addPart(detailParts, G.cyl(rt, rb, h, 8), color, [x, y, z], [rx, 0, rz])
  }

  /** Flat south-facing sign (faces +Z, toward the beach). */
  function addSign({ text, x, y, z, w = 11, h = 2.75, color = '#ffe36e', bg = 'rgba(9,9,22,0.94)', accent = null, sub = null, board = true, border = true, maxSize = 92 }) {
    if (board) {
      addDetail(x, y, z - 0.12, w + 0.45, h + 0.45, 0.28, 0x14121e)
      addNeon(x, y + h / 2 + 0.28, z + 0.05, w + 0.55, 0.1, 0.12, new THREE.Color(color).getHex())
    }
    const tex = makeSignTexture(text, { color, bg, accent, sub, border, maxSize })
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    mesh.position.set(x, y, z + 0.04)
    mesh.renderOrder = 3
    scene.add(mesh)
    signMeshes.push(mesh)
    return mesh
  }

  function finalize() {
    if (neonParts.length) {
      const neon = new THREE.Mesh(finishParts(neonParts), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }))
      neon.frustumCulled = false
      scene.add(neon)
    }
    if (detailParts.length) {
      const detail = new THREE.Mesh(finishParts(detailParts), new THREE.MeshLambertMaterial({ vertexColors: true }))
      detail.frustumCulled = false
      scene.add(detail)
    }
  }

  return { addBuilding, addNeon, addDetail, addDetailCyl, addSign, finalize, roofMats, signMeshes }
}
