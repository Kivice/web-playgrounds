/* =========================================================
   Procedural Cartoon Sound Engine (Web Audio API)
   No external audio files required!
   ========================================================= */
window.CartoonAudio = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freqStart, freqEnd, duration, type = "sine", gainPeak = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.02, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) this.pop();
      return enabled;
    },
    pop() {
      tone(340, 620, 0.09, "triangle", 0.09);
    },
    send() {
      tone(420, 740, 0.08, "sine", 0.07);
      tone(660, 880, 0.09, "triangle", 0.06, 0.06);
    },
    boing() {
      tone(190, 520, 0.14, "sine", 0.08);
      tone(520, 290, 0.16, "triangle", 0.06, 0.12);
    },
    swirl() {
      tone(280, 980, 0.22, "sawtooth", 0.045);
      tone(980, 320, 0.26, "triangle", 0.06, 0.18);
      tone(420, 1120, 0.22, "sine", 0.05, 0.38);
    },
    flyOut() {
      tone(700, 140, 0.26, "sawtooth", 0.04);
      tone(500, 180, 0.24, "sine", 0.06, 0.03);
    },
    flyIn() {
      tone(160, 780, 0.24, "triangle", 0.07);
      tone(780, 620, 0.12, "sine", 0.06, 0.22);
    },
    cornerHit() {
      // Joyful retro fanfare
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        tone(n, n * 1.02, 0.18, "triangle", 0.09, i * 0.075);
      });
      tone(1046.5, 1318.5, 0.35, "sine", 0.08, 0.34);
    },
    tick() {
      tone(980, 620, 0.035, "square", 0.025);
    },
    replyBlip() {
      const f = 440 + Math.random() * 240;
      tone(f, f * 1.15, 0.045, "triangle", 0.028);
    },
    surprise() {
      tone(300, 600, 0.08, "triangle", 0.07, 0);
      tone(450, 900, 0.08, "triangle", 0.07, 0.07);
      tone(600, 1200, 0.14, "sine", 0.08, 0.14);
    },
  };
})();
