/* =========================================================
   DOOM ARCANE AUDIO ENGINE (Web Audio API)
   Zero external audio files required!
   ========================================================= */
window.DoomAudio = (() => {
  let ctx = null;
  let enabled = true;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      ctx = new Ctx();
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function synth(f1, f2, dur, type = "sine", peak = 0.07, delay = 0) {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t);
    if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(28, f2), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + Math.min(0.04, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  return {
    toggle() {
      enabled = !enabled;
      if (enabled) this.chime();
      return enabled;
    },
    chime() {
      synth(523, 784, 0.22, "triangle", 0.06);
      synth(659, 987, 0.24, "sine", 0.045, 0.06);
    },
    sceneAdvance() {
      synth(190, 320, 0.16, "triangle", 0.04);
      synth(380, 520, 0.18, "sine", 0.03, 0.05);
    },
    climaxHit() {
      // Deep Doom brass/sub swell + emerald chime
      synth(82, 48, 0.72, "sawtooth", 0.085);
      synth(123, 62, 0.65, "triangle", 0.075, 0.03);
      synth(523, 784, 0.45, "sine", 0.055, 0.08);
    },
    portalOpen() {
      synth(110, 440, 0.48, "sawtooth", 0.05);
      synth(220, 660, 0.55, "triangle", 0.05, 0.1);
      synth(660, 990, 0.6, "sine", 0.045, 0.24);
    },
    doomReveal() {
      synth(65, 49, 1.1, "sawtooth", 0.09);
      synth(130.8, 98, 1.0, "triangle", 0.07, 0.08);
      synth(392, 523, 0.6, "sine", 0.05, 0.25);
    },
    hexBurst() {
      synth(260, 980, 0.18, "sawtooth", 0.045);
      synth(740, 180, 0.22, "triangle", 0.055, 0.12);
      synth(520, 1040, 0.26, "sine", 0.05, 0.24);
    },
  };
})();
