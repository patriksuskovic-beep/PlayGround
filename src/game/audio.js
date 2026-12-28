// Tiny procedural audio engine: WebAudio SFX + a generative synthwave radio station.
// No external audio assets — everything is synthesised on the fly.

const BASS_A = [0, 0, 7, 0, 0, 0, 5, 7, 0, 0, 7, 0, 10, 7, 5, 3]
const LEAD_A = [12, null, 15, null, 19, null, 17, 15, 12, null, 10, null, 12, 15, 17, null,
  19, null, 22, null, 19, 17, 15, null, 12, null, 10, 12, 15, null, 12, null]
const STEP_DUR = 0.215
const STEPS_PER_TRACK = 64

function midi(n) { return 440 * Math.pow(2, (n - 69) / 12) }

export class DinoAudio {
  constructor() {
    this.ctx = null
    this.master = null
    this.musicGain = null
    this.enabled = true
    this.trackIndex = 0
    this.step = 0
    this.nextNote = 0
    this.timer = null
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
      return
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return
      this.ctx = new AC()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.enabled ? 0.55 : 0
      const comp = this.ctx.createDynamicsCompressor()
      comp.threshold.value = -14
      comp.knee.value = 18
      comp.ratio.value = 5
      this.master.connect(comp)
      comp.connect(this.ctx.destination)
      this.musicGain = this.ctx.createGain()
      this.musicGain.gain.value = 0.32
      this.musicGain.connect(this.master)
      this.nextNote = this.ctx.currentTime + 0.1
      this.timer = setInterval(() => this._pump(), 90)
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
    } catch { /* audio is optional */ }
  }

  setEnabled(on) {
    this.enabled = on
    if (!this.ctx) return
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setTargetAtTime(on ? 0.55 : 0, t, 0.03)
    if (on) this.nextNote = Math.max(this.nextNote, t + 0.05)
  }

  // ── generative radio ───────────────────────────────────────────────────────
  _pump() {
    const ctx = this.ctx
    if (!ctx || !this.enabled || ctx.state !== 'running') return
    if (this.nextNote < ctx.currentTime - 0.5) this.nextNote = ctx.currentTime + 0.05
    while (this.nextNote < ctx.currentTime + 0.28) {
      this._scheduleStep(this.step, this.nextNote)
      this.nextNote += STEP_DUR
      this.step++
      if (this.step >= STEPS_PER_TRACK) {
        this.step = 0
        this.trackIndex = (this.trackIndex + 1) % 5
      }
    }
  }

  _scheduleStep(step, time) {
    const ctx = this.ctx
    const s = step % 32
    const root = [45, 43, 48, 41, 46][this.trackIndex % 5]
    // Bass
    const bass = BASS_A[s % 16]
    this._note('triangle', midi(root + bass - 12), time, STEP_DUR * 0.95, 0.22, this.musicGain)
    this._note('sawtooth', midi(root + bass - 12), time, STEP_DUR * 0.55, 0.045, this.musicGain, 1100)
    // Arp / lead
    const lead = LEAD_A[s]
    if (lead !== null && step >= 16) {
      this._note('square', midi(root + lead + 12), time, STEP_DUR * 0.85, 0.055, this.musicGain, 2400)
      this._note('sine', midi(root + lead + 24), time, STEP_DUR * 1.3, 0.035, this.musicGain)
    }
    // Drums
    if (s % 4 === 0) {
      const o = ctx.createOscillator(); const g = ctx.createGain()
      o.type = 'sine'; o.frequency.setValueAtTime(130, time); o.frequency.exponentialRampToValueAtTime(42, time + 0.13)
      g.gain.setValueAtTime(0.34, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.16)
      o.connect(g); g.connect(this.musicGain); o.start(time); o.stop(time + 0.18)
    }
    if (s % 8 === 4) this._noiseRaw(time, 0.11, 0.11, 'bandpass', 1900, 0.9, this.musicGain)
    if (s % 2 === 1) this._noiseRaw(time, 0.035, 0.045, 'highpass', 6500, 0.7, this.musicGain)
  }

  _note(type, freq, time, dur, vol, dest, lowpass = 0) {
    const ctx = this.ctx
    const o = ctx.createOscillator(); const g = ctx.createGain()
    o.type = type; o.frequency.setValueAtTime(freq, time)
    g.gain.setValueAtTime(0.0001, time)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), time + 0.015)
    g.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.05, dur))
    let node = o
    if (lowpass) {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lowpass
      o.connect(f); node = f
    }
    node.connect(g); g.connect(dest || this.master)
    o.start(time); o.stop(time + dur + 0.05)
  }

  _noiseRaw(time, dur, vol, filterType = 'lowpass', freq = 1000, q = 1, dest = null, sweepTo = 0) {
    const ctx = this.ctx
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur))
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    const src = ctx.createBufferSource(); src.buffer = buf
    const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.setValueAtTime(freq, time); f.Q.value = q
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(40, sweepTo), time + dur)
    const g = ctx.createGain()
    g.gain.setValueAtTime(vol, time)
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur)
    src.connect(f); f.connect(g); g.connect(dest || this.master)
    src.start(time); src.stop(time + dur + 0.02)
  }

  _tone(type, f0, f1, dur, vol, delay = 0) {
    if (!this.ctx || !this.enabled) return
    const ctx = this.ctx; const t = ctx.currentTime + delay
    const o = ctx.createOscillator(); const g = ctx.createGain()
    o.type = type; o.frequency.setValueAtTime(f0, t)
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g); g.connect(this.master)
    o.start(t); o.stop(t + dur + 0.03)
  }

  _noise(dur, vol, type = 'lowpass', freq = 1000, q = 1, sweepTo = 0, delay = 0) {
    if (!this.ctx || !this.enabled) return
    this._noiseRaw(this.ctx.currentTime + delay, dur, vol, type, freq, q, this.master, sweepTo)
  }

  // ── SFX ────────────────────────────────────────────────────────────────────
  sfx(name) {
    if (!this.ctx || !this.enabled) return
    switch (name) {
      case 'bite':
        this._tone('sawtooth', 170, 55, 0.16, 0.3)
        this._noise(0.12, 0.25, 'lowpass', 1100, 1, 300)
        break
      case 'chomp':
        this._tone('square', 120, 42, 0.14, 0.24)
        this._noise(0.2, 0.32, 'bandpass', 700, 1.2, 0)
        break
      case 'roar':
        this._tone('sawtooth', 120, 46, 0.95, 0.36)
        this._tone('sawtooth', 62, 30, 0.9, 0.22, 0.04)
        this._noise(0.8, 0.24, 'bandpass', 420, 0.8, 180)
        break
      case 'hit':
        this._noise(0.14, 0.32, 'bandpass', 900, 1, 0)
        this._tone('square', 95, 48, 0.13, 0.22)
        break
      case 'explosion':
        this._noise(0.75, 0.6, 'lowpass', 1700, 0.8, 70)
        this._tone('sine', 80, 26, 0.55, 0.5)
        break
      case 'pickup':
        this._tone('sine', 660, 660, 0.11, 0.24)
        this._tone('sine', 880, 880, 0.12, 0.22, 0.08)
        this._tone('sine', 1180, 1180, 0.2, 0.2, 0.16)
        break
      case 'cash':
        this._tone('triangle', 1250, 1500, 0.1, 0.18)
        this._tone('triangle', 1850, 1850, 0.16, 0.16, 0.07)
        break
      case 'hurt':
        this._tone('square', 170, 70, 0.18, 0.2)
        this._noise(0.12, 0.2, 'lowpass', 700, 1, 0)
        break
      case 'wasted':
        this._tone('sine', 260, 44, 1.4, 0.4)
        this._tone('sawtooth', 130, 36, 1.5, 0.2, 0.05)
        this._noise(1.0, 0.25, 'lowpass', 500, 0.8, 60)
        break
      case 'success':
        [523, 659, 784, 1046].forEach((f, i) => this._tone('triangle', f, f, 0.3, 0.22, i * 0.11))
        break
      case 'siren':
        this._tone('square', 680, 960, 0.28, 0.08)
        this._tone('square', 960, 680, 0.28, 0.08, 0.3)
        break
      case 'click':
        this._tone('square', 520, 420, 0.05, 0.16)
        break
      case 'roarBoss':
        this._tone('sawtooth', 82, 38, 1.1, 0.4)
        this._noise(0.8, 0.3, 'lowpass', 500, 1, 120)
        break
    }
  }
}
