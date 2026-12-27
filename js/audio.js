// Lightweight procedural sound effects built with the Web Audio API.
// No audio assets are required, and every call fails silently when audio is unavailable.
const MUTE_KEY = 'saurian-empires-muted'
let ctx = null
let master = null
let noiseBuf = null
let muted = false
try { muted = localStorage.getItem(MUTE_KEY) === '1' } catch { /* ignore */ }

function ensure() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) {
    try {
      ctx = new AC()
      master = ctx.createGain()
      master.gain.value = 0.34
      master.connect(ctx.destination)
    } catch { ctx = null; return null }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

function noise(c, dur) {
  if (!noiseBuf) {
    const len = Math.floor(c.sampleRate * 1.2)
    noiseBuf = c.createBuffer(1, len, c.sampleRate)
    const data = noiseBuf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  }
  const src = c.createBufferSource()
  src.buffer = noiseBuf
  src.loop = true
  return src
}

function tone({ freq = 440, to = null, type = 'sine', dur = 0.15, vol = 0.3, delay = 0, attack = 0.008 }) {
  const c = ensure()
  if (!c) return
  const t0 = c.currentTime + delay
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(Math.max(20, freq), t0)
  if (to != null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g); g.connect(master)
  osc.start(t0); osc.stop(t0 + dur + 0.03)
}

function noiseBurst({ dur = 0.15, vol = 0.3, delay = 0, freq = 1200, q = 0.8, type = 'lowpass', sweepTo = null }) {
  const c = ensure()
  if (!c) return
  const t0 = c.currentTime + delay
  const src = noise(c, dur)
  const filter = c.createBiquadFilter()
  filter.type = type
  filter.frequency.setValueAtTime(freq, t0)
  if (sweepTo != null) filter.frequency.exponentialRampToValueAtTime(Math.max(30, sweepTo), t0 + dur)
  filter.Q.value = q
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.006)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(filter); filter.connect(g); g.connect(master)
  src.start(t0); src.stop(t0 + dur + 0.03)
}

export function toggleMute() {
  muted = !muted
  try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0') } catch { /* ignore */ }
  if (!muted) sfx('click')
  return muted
}

export function isMuted() { return muted }

export function sfx(name, vol = 1) {
  if (muted) return
  const v = Math.max(0, Math.min(1.2, vol))
  try {
    switch (name) {
      case 'click': case 'ui':
        tone({ freq: 560, to: 420, type: 'sine', dur: 0.055, vol: 0.16 * v }); break
      case 'select':
        tone({ freq: 640, to: 860, type: 'triangle', dur: 0.08, vol: 0.15 * v }); break
      case 'order':
        tone({ freq: 420, type: 'triangle', dur: 0.07, vol: 0.17 * v })
        tone({ freq: 560, type: 'triangle', dur: 0.09, vol: 0.15 * v, delay: 0.06 }); break
      case 'orderAttack':
        tone({ freq: 220, to: 150, type: 'sawtooth', dur: 0.14, vol: 0.16 * v })
        noiseBurst({ dur: 0.1, vol: 0.14 * v, freq: 900, type: 'bandpass' }); break
      case 'coin': case 'gold':
        tone({ freq: 920, type: 'sine', dur: 0.09, vol: 0.17 * v })
        tone({ freq: 1380, type: 'sine', dur: 0.14, vol: 0.15 * v, delay: 0.065 }); break
      case 'build':
        noiseBurst({ dur: 0.1, vol: 0.24 * v, freq: 320, type: 'lowpass' })
        tone({ freq: 180, to: 120, type: 'triangle', dur: 0.16, vol: 0.2 * v, delay: 0.02 }); break
      case 'warning':
        tone({ freq: 300, to: 260, type: 'square', dur: 0.12, vol: 0.10 * v })
        tone({ freq: 300, to: 240, type: 'square', dur: 0.16, vol: 0.10 * v, delay: 0.16 }); break
      case 'turn':
        tone({ freq: 196, to: 294, type: 'triangle', dur: 0.28, vol: 0.2 * v })
        tone({ freq: 294, to: 392, type: 'triangle', dur: 0.34, vol: 0.16 * v, delay: 0.16 })
        tone({ freq: 587, type: 'sine', dur: 0.4, vol: 0.09 * v, delay: 0.28 }); break
      case 'horn': case 'warhorn':
        tone({ freq: 98, to: 147, type: 'sawtooth', dur: 0.42, vol: 0.19 * v, attack: 0.05 })
        tone({ freq: 147, to: 196, type: 'sawtooth', dur: 0.48, vol: 0.17 * v, delay: 0.34, attack: 0.04 })
        noiseBurst({ dur: 0.8, vol: 0.05 * v, freq: 500, type: 'bandpass' }); break
      case 'battleStart':
        tone({ freq: 78, to: 46, type: 'sine', dur: 0.45, vol: 0.34 * v })
        noiseBurst({ dur: 0.3, vol: 0.16 * v, freq: 240, type: 'lowpass' })
        tone({ freq: 110, to: 165, type: 'sawtooth', dur: 0.5, vol: 0.14 * v, delay: 0.18, attack: 0.05 }); break
      case 'dart':
        noiseBurst({ dur: 0.12, vol: 0.13 * v, freq: 3200, type: 'highpass', sweepTo: 900 }); break
      case 'spit': case 'acid':
        noiseBurst({ dur: 0.18, vol: 0.14 * v, freq: 700, sweepTo: 250, type: 'bandpass', q: 2 }); break
      case 'bolt':
        noiseBurst({ dur: 0.24, vol: 0.17 * v, freq: 1800, sweepTo: 260, type: 'bandpass', q: 1.2 })
        tone({ freq: 300, to: 120, type: 'triangle', dur: 0.2, vol: 0.09 * v }); break
      case 'impact':
        noiseBurst({ dur: 0.1, vol: 0.18 * v, freq: 520, type: 'lowpass' }); break
      case 'impactHeavy':
        noiseBurst({ dur: 0.22, vol: 0.26 * v, freq: 420, sweepTo: 90, type: 'lowpass' })
        tone({ freq: 70, to: 42, type: 'sine', dur: 0.24, vol: 0.22 * v }); break
      case 'rout':
        tone({ freq: 330, to: 110, type: 'sawtooth', dur: 0.34, vol: 0.15 * v }); break
      case 'routEnemy':
        tone({ freq: 260, to: 100, type: 'triangle', dur: 0.3, vol: 0.11 * v }); break
      case 'unitDown':
        noiseBurst({ dur: 0.2, vol: 0.22 * v, freq: 300, sweepTo: 80, type: 'lowpass' })
        tone({ freq: 88, to: 52, type: 'sine', dur: 0.22, vol: 0.2 * v }); break
      case 'roar':
        tone({ freq: 86, to: 46, type: 'sawtooth', dur: 0.62, vol: 0.28 * v, attack: 0.04 })
        noiseBurst({ dur: 0.55, vol: 0.16 * v, freq: 320, sweepTo: 90, type: 'lowpass', q: 2 }); break
      case 'frenzy':
        tone({ freq: 250, to: 520, type: 'square', dur: 0.22, vol: 0.1 * v })
        noiseBurst({ dur: 0.25, vol: 0.13 * v, freq: 900, type: 'bandpass', q: 1.5 }); break
      case 'brace':
        tone({ freq: 760, to: 620, type: 'triangle', dur: 0.2, vol: 0.14 * v })
        tone({ freq: 380, type: 'sine', dur: 0.24, vol: 0.16 * v, delay: 0.02 }); break
      case 'gore': case 'rampage':
        noiseBurst({ dur: 0.16, vol: 0.24 * v, freq: 600, sweepTo: 110, type: 'lowpass' })
        tone({ freq: 190, to: 80, type: 'sawtooth', dur: 0.18, vol: 0.16 * v }); break
      case 'dive':
        noiseBurst({ dur: 0.22, vol: 0.15 * v, freq: 2600, sweepTo: 300, type: 'bandpass', q: 2 }); break
      case 'thagomize':
        noiseBurst({ dur: 0.16, vol: 0.2 * v, freq: 900, sweepTo: 200, type: 'bandpass', q: 1.4 })
        tone({ freq: 150, to: 70, type: 'triangle', dur: 0.16, vol: 0.16 * v }); break
      case 'quake':
        tone({ freq: 58, to: 28, type: 'sine', dur: 0.72, vol: 0.36 * v, attack: 0.02 })
        noiseBurst({ dur: 0.65, vol: 0.22 * v, freq: 190, sweepTo: 50, type: 'lowpass', q: 1.5 }); break
      case 'victory':
        [392, 523, 659, 784].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.32, vol: 0.16 * v, delay: i * 0.13 }))
        tone({ freq: 1568, type: 'sine', dur: 0.5, vol: 0.08 * v, delay: 0.52 }); break
      case 'defeat':
        [330, 262, 196, 131].forEach((f, i) => tone({ freq: f, to: f * 0.94, type: 'sawtooth', dur: 0.38, vol: 0.11 * v, delay: i * 0.16 }))
        tone({ freq: 65, to: 42, type: 'sine', dur: 0.7, vol: 0.2 * v, delay: 0.5 }); break
      default:
        tone({ freq: 500, to: 380, type: 'sine', dur: 0.05, vol: 0.1 * v })
    }
  } catch { /* audio is best-effort only */ }
}
