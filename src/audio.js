// Tiny procedural WebAudio sound engine — no external assets.
export function createAudio() {
  let ctx = null;
  let master = null;
  let enabled = true;
  let unlocked = false;
  let noiseBuf = null;
  let engineNodes = null;
  let rainNodes = null;
  let lastHover = 0;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = enabled ? 0.55 : 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 5;
      master.connect(comp);
      comp.connect(ctx.destination);
      // shared noise buffer (2s white noise)
      const len = ctx.sampleRate * 2;
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function unlock() {
    const c = ensure();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    unlocked = true;
  }

  function noiseSource(loop = false) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = loop;
    if (loop) src.loopStart = 0;
    return src;
  }

  // generic short tone
  function tone(freq, dur, opt = {}) {
    if (!ctx || !enabled || !unlocked) return;
    const t0 = ctx.currentTime + (opt.delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opt.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (opt.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t0 + dur);
    const vol = opt.gain ?? 0.15;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + Math.min(0.02, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  // generic filtered noise burst
  function noise(dur, opt = {}) {
    if (!ctx || !enabled || !unlocked) return;
    const t0 = ctx.currentTime + (opt.delay || 0);
    const src = noiseSource(false);
    const filt = ctx.createBiquadFilter();
    filt.type = opt.type || 'lowpass';
    filt.frequency.setValueAtTime(opt.from ?? 1200, t0);
    if (opt.to) filt.frequency.exponentialRampToValueAtTime(Math.max(30, opt.to), t0 + dur);
    filt.Q.value = opt.q ?? 0.8;
    const g = ctx.createGain();
    const vol = opt.gain ?? 0.2;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + (opt.attack ?? 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(master);
    src.start(t0, Math.random() * 1.4);
    src.stop(t0 + dur + 0.05);
  }

  function setEnabled(on) {
    enabled = !!on;
    if (master && ctx) master.gain.setTargetAtTime(enabled ? 0.55 : 0, ctx.currentTime, 0.04);
    if (enabled) unlock();
  }

  function setEngine(active, speedNorm, throttle, load) {
    if (!ctx || !noiseBuf) return;
    if (!engineNodes) {
      if (!active) return;
      // build persistent engine graph lazily
      const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 46;
      const osc2 = ctx.createOscillator(); osc2.type = 'square'; osc2.frequency.value = 23;
      const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 260; filt.Q.value = 1.2;
      const g = ctx.createGain(); g.gain.value = 0.0001;
      const g2 = ctx.createGain(); g2.gain.value = 0.35;
      osc.connect(filt); osc2.connect(g2); g2.connect(filt); filt.connect(g); g.connect(master);
      osc.start(); osc2.start();
      engineNodes = { osc, osc2, filt, g, last: 0 };
    }
    const t = ctx.currentTime;
    const n = engineNodes;
    const targetGain = enabled && active ? 0.035 + Math.abs(throttle) * 0.045 + speedNorm * 0.02 : 0.0001;
    const targetFreq = 42 + speedNorm * 52 + Math.abs(throttle) * 16;
    n.g.gain.setTargetAtTime(targetGain, t, 0.09);
    n.osc.frequency.setTargetAtTime(targetFreq, t, 0.08);
    n.osc2.frequency.setTargetAtTime(targetFreq * 0.5, t, 0.08);
    n.filt.frequency.setTargetAtTime(200 + speedNorm * 520 + (load || 0) * 180, t, 0.1);
  }

  function setRain(amount) {
    if (!ctx) return;
    if (!rainNodes) {
      if (amount <= 0.01) return;
      const src = noiseSource(true);
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
      const g = ctx.createGain(); g.gain.value = 0.0001;
      src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master);
      src.start();
      rainNodes = { g };
    }
    rainNodes.g.gain.setTargetAtTime(enabled ? Math.max(0.0001, amount * 0.085) : 0.0001, ctx.currentTime, 0.35);
  }

  return {
    unlock,
    setEnabled,
    isEnabled: () => enabled,
    setEngine,
    setRain,
    click() { tone(880, 0.05, { type: 'triangle', gain: 0.07 }); },
    select() { tone(660, 0.06, { type: 'triangle', gain: 0.07 }); },
    place() { tone(420, 0.07, { type: 'square', gain: 0.05 }); tone(840, 0.08, { type: 'triangle', gain: 0.07, delay: 0.05 }); },
    deny() { tone(180, 0.14, { type: 'sawtooth', gain: 0.08, to: 110 }); },
    deploy() {
      tone(220, 0.22, { type: 'sawtooth', gain: 0.08, to: 440 });
      tone(440, 0.3, { type: 'triangle', gain: 0.08, delay: 0.16, to: 660 });
      noise(0.5, { from: 400, to: 2600, gain: 0.1, delay: 0.05, type: 'bandpass' });
    },
    thunder() {
      noise(2.2, { from: 260, to: 70, gain: 0.5, attack: 0.04, q: 0.4 });
      noise(0.5, { from: 1600, to: 300, gain: 0.16, type: 'lowpass', delay: 0.02 });
    },
    shot() {
      noise(0.12, { from: 2600, to: 500, gain: 0.28, type: 'bandpass', q: 1.4 });
      tone(520, 0.12, { type: 'square', gain: 0.08, to: 140 });
    },
    hit() {
      tone(1300, 0.06, { type: 'triangle', gain: 0.12, to: 900 });
      noise(0.08, { from: 3000, to: 800, gain: 0.12, type: 'bandpass' });
    },
    tranq() {
      tone(660, 0.12, { type: 'sine', gain: 0.1 });
      tone(520, 0.16, { type: 'sine', gain: 0.1, delay: 0.1 });
      tone(330, 0.32, { type: 'triangle', gain: 0.11, delay: 0.2, to: 165 });
    },
    hurt() {
      noise(0.3, { from: 900, to: 120, gain: 0.34, q: 0.6 });
      tone(110, 0.28, { type: 'sawtooth', gain: 0.16, to: 55 });
    },
    success() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.32, { type: 'triangle', gain: 0.1, delay: i * 0.11 }));
    },
    fail() {
      [392, 330, 262, 196].forEach((f, i) => tone(f, 0.36, { type: 'sawtooth', gain: 0.08, delay: i * 0.16 }));
    },
    alarm() {
      tone(980, 0.12, { type: 'square', gain: 0.06 });
      tone(740, 0.14, { type: 'square', gain: 0.06, delay: 0.15 });
    },
    repairTick(p) {
      const now = ctx ? ctx.currentTime : 0;
      if (now - lastHover < 0.09) return;
      lastHover = now;
      tone(300 + p * 640, 0.05, { type: 'triangle', gain: 0.05 });
    },
    done() {
      tone(660, 0.1, { type: 'triangle', gain: 0.11 });
      tone(990, 0.18, { type: 'triangle', gain: 0.11, delay: 0.09 });
    },
  };
}
