/* =========================================================
   SIGMA SHENG RIZZ ENGINE (Custom VO Slot Edition)
   Drop your own recordings into ./audio/ — zero robotic TTS!
   Each line supports optional `boomAtMs` to sync Sigma bass
   drop + emoji burst right onto your punchline!
   ========================================================= */
(() => {
  const LINES = [
    // Kenyan Sheng Rizz
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-1.mp3", boomAtMs: 0, text: "Unakaa KPLC, ju ukipita tu hivi unalight up roho yangu — hakuna blackout kwako.", sub: "Translation: You're like KPLC, because when you walk by you light up my heart." },
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-2.mp3", boomAtMs: 0, text: "Sasa wacha tukue serious kiasi, Kizungu kando... unaitwa nani niite wangu?", sub: "English aside for a second... what's your name so I can call you mine?" },
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-3.mp3", boomAtMs: 0, text: "Wewe ni ule design ya mtu nikipata, naachana na soko kabisa — git push --force to my heart.", sub: "You're the kind of person I'd retire from the entire dating market for." },
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-4.mp3", boomAtMs: 0, text: "Kwani we ni undersize shoe? Ju unanifinya roho kila saa.", sub: "Are you an undersize shoe? Because you've got my heart squeezed tight." },
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-5.mp3", boomAtMs: 0, text: "Imagine leo sina airtime... lakini rada yangu yote ushaibamba.", sub: "I don't even have airtime today, yet you already caught my whole signal." },
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-6.mp3", boomAtMs: 0, text: "Si ungekuwa algebra, ungekuwa x wangu — ju hata niki-debug siwezi kuku-solve.", sub: "If you were algebra you'd be my x, unsolvable in the best way." },
    { cat: "sheng", tag: "🇰🇪 SHENG RIZZ", audioFile: "audio/sheng-7.mp3", boomAtMs: 0, text: "Rada yako ni gani msupa? Ju roho yangu imekugatia, hata rollback haifanyi.", sub: "My heart locked onto you — even rollback won't undo it." },

    // SWE / Coding Unique Pickup Lines
    { cat: "swe", tag: "💻 SWE NERDY", audioFile: "audio/swe-1.mp3", boomAtMs: 0, text: "Are you a well-written API? Because I've been waiting for a clean 200 OK from you all week.", sub: "Rate limit: unlimited for you." },
    { cat: "swe", tag: "💻 SWE NERDY", audioFile: "audio/swe-2.mp3", boomAtMs: 0, text: "Girl, you must be using SELECT ... FOR UPDATE, because you've got an exclusive lock on my mind.", sub: "Canonical lock order: heart first." },
    { cat: "swe", tag: "💻 SWE NERDY", audioFile: "audio/swe-3.mp3", boomAtMs: 0, text: "Are you my favorite pull request? Because I'd approve you with zero comments on a Friday night.", sub: "Ship straight to prod." },
    { cat: "swe", tag: "💻 SWE NERDY", audioFile: "audio/swe-4.mp3", boomAtMs: 0, text: "My heart runs in O(n²) around you — completely inefficient, zero regrets.", sub: "Worth the compute bill." },
    { cat: "swe", tag: "💻 SWE NERDY", audioFile: "audio/swe-5.mp3", boomAtMs: 0, text: "Are you an idempotent webhook? Because every time I see you, the feeling stays 100% consistent.", sub: "Never duplicated, always valid." },
    { cat: "swe", tag: "💻 SWE NERDY", audioFile: "audio/swe-6.mp3", boomAtMs: 0, text: "You must be Dark Mode, because everything else feels blindingly wrong without you.", sub: "Eyes officially saved." },

    // Sigma Unhinged Lines
    { cat: "sigma", tag: "🗿 SIGMA UNHINGED", audioFile: "audio/sigma-1.mp3", boomAtMs: 0, text: "I don't chase bugs. I don't chase clout. I make one exception: asking you out with a literal website.", sub: "🗿 *vine boom intensifies*" },
    { cat: "sigma", tag: "🗿 SIGMA UNHINGED", audioFile: "audio/sigma-2.mp3", boomAtMs: 0, text: "Others send 'hey.' I deployed a custom site with my own voice notes. We are not the same.", sub: "Status: Unmatched deployment." },
    { cat: "sigma", tag: "🗿 SIGMA UNHINGED", audioFile: "audio/sigma-3.mp3", boomAtMs: 0, text: "Scientifically, my RLHF score jumps from 4.1 to 10.0 the moment you agree to Friday coffee.", sub: "Verified by me, myself, and my compiler." },
    { cat: "sigma", tag: "🗿 SIGMA UNHINGED", audioFile: "audio/sigma-4.mp3", boomAtMs: 0, text: "Sigma Rule #404: If the 'No' button runs away, fate has already approved the merge.", sub: "Don't fight the DOM." },
  ];

  const YES_AUDIO_FILE = "audio/yes-merged.mp3";

  const TAUNTS = [
    "403 Forbidden: Rejection not allowed! 🚫",
    "Rada msupa? Bonyeza YES! 😂",
    "Hiyo button imeenda lunch break.",
    "Nice try — commit denied!",
    "Aje sasa? Even KPLC can't cut this vibe!",
    "Skill issue. Try the green button.",
  ];

  // State
  let category = "all";
  let lineIdx = 0;
  let sigmaOn = true;
  let voOn = true;
  let sfxOn = true;
  let yesScale = 1;
  let dodgeCount = 0;
  let selectedVibe = "Coffee & Debugging";
  let rizz = 9999;

  // Custom audio overrides from "Test file" picker (keyed by audioFile)
  const localOverrides = new Map();
  let activeAudio = null;
  let syncTimer = null;

  // DOM
  const lineTag = document.getElementById("line-tag");
  const lineText = document.getElementById("line-text");
  const lineSub = document.getElementById("line-sub");
  const voFileLabel = document.getElementById("vo-file-label");
  const voFileInput = document.getElementById("vo-file-input");
  const voProgressFill = document.getElementById("vo-progress-fill");
  const eqBars = document.getElementById("eq-bars");
  const rizzVal = document.getElementById("rizz-val");
  const tauntEl = document.getElementById("taunt");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const dateDay = document.getElementById("date-day");
  const dateTime = document.getElementById("date-time");
  const modal = document.getElementById("ticket-modal");
  const ticketDetails = document.getElementById("ticket-details");
  const surpriseBanner = document.getElementById("surprise-banner");
  const fxCanvas = document.getElementById("fx-canvas");
  const ctx = fxCanvas.getContext("2d");

  // Default date to upcoming Friday
  const now = new Date();
  const daysToFri = (5 - now.getDay() + 7) % 7 || 7;
  dateDay.value = new Date(now.getTime() + daysToFri * 86400000).toISOString().slice(0, 10);

  // =========================================================
  // PROCEDURAL SFX (Sigma Bass Boom, Boing, Chime, Fanfare)
  // =========================================================
  let audioCtx = null;
  function ensureAudio() {
    if (!sfxOn) return null;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function tone(f1, f2, dur, type = "sine", vol = 0.08, delay = 0) {
    const c = ensureAudio();
    if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t);
    if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(25, f2), t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  function sigmaBoom() {
    tone(110, 34, 0.55, "sine", 0.22);
    tone(88, 28, 0.48, "triangle", 0.14);
    document.body.classList.remove("sigma-shake");
    void document.body.offsetWidth;
    document.body.classList.add("sigma-shake");
  }

  function boing() {
    tone(220, 560, 0.12, "triangle", 0.08);
    tone(560, 260, 0.12, "sine", 0.06, 0.09);
  }

  function chime() {
    tone(523, 784, 0.18, "triangle", 0.06);
    tone(659, 1046, 0.24, "sine", 0.05, 0.07);
  }

  function fanfare() {
    [523, 659, 784, 1046].forEach((n, i) => tone(n, n * 1.01, 0.25, "triangle", 0.1, i * 0.09));
    sigmaBoom();
  }

  // =========================================================
  // CUSTOM AUDIO VOICE-OVER PLAYER (With Punchline Sync Hook)
  // =========================================================
  function stopVO() {
    clearTimeout(syncTimer);
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    eqBars.classList.remove("speaking");
    voProgressFill.style.width = "0%";
  }

  function playCustomVO(filePath, boomAtMs = 0, silentIfMissing = false) {
    stopVO();
    if (!voOn) return;
    const src = localOverrides.get(filePath) || filePath;
    const audio = new Audio(src);
    activeAudio = audio;

    audio.addEventListener("play", () => {
      eqBars.classList.add("speaking");
      if (boomAtMs > 0) {
        syncTimer = setTimeout(() => {
          sigmaBoom();
          burst(window.innerWidth * 0.5, window.innerHeight * 0.36, 22, ["🔥", "🗿", "💖"]);
        }, boomAtMs);
      }
    });

    audio.addEventListener("timeupdate", () => {
      if (audio.duration > 0) {
        voProgressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
      }
    });

    audio.addEventListener("ended", stopVO);

    audio.play().catch(() => {
      stopVO();
      if (!silentIfMissing) {
        showBanner(`🎙 Drop your recording at ${filePath} (or click "Test file")`);
        if (sigmaOn) sigmaBoom();
      }
    });
  }

  // =========================================================
  // PARTICLES (Hearts, Roses, Sparkles!)
  // =========================================================
  const particles = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCanvas.style.width = `${window.innerWidth}px`;
    fxCanvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function burst(x, y, count = 26, emojis = ["💖", "✨", "🔥", "🌹", "🗿"]) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 7.5;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 3.2,
        life: 1,
        decay: 0.015 + Math.random() * 0.014,
        e: emojis[i % emojis.length],
        size: 16 + Math.random() * 14,
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.font = `${p.size}px Arial`;
      ctx.fillText(p.e, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // =========================================================
  // LINE PICKER & CONTROLS
  // =========================================================
  function filteredLines() {
    return category === "all" ? LINES : LINES.filter((l) => l.cat === category);
  }

  function currentLine() {
    const pool = filteredLines();
    return pool[lineIdx % pool.length];
  }

  function renderLine(autoPlay = false) {
    stopVO();
    const item = currentLine();
    lineTag.textContent = item.tag;
    lineText.textContent = `"${item.text}"`;
    lineSub.textContent = item.sub;
    const hasOverride = localOverrides.has(item.audioFile);
    voFileLabel.innerHTML = hasOverride
      ? `Slot: <code>${item.audioFile}</code> (local preview loaded ✓)`
      : `Slot: <code>${item.audioFile}</code>`;
    rizz += 17;
    rizzVal.textContent = `${rizz}+`;
    if (autoPlay) playCustomVO(item.audioFile, item.boomAtMs, true);
  }

  function showBanner(msg) {
    surpriseBanner.textContent = msg;
    surpriseBanner.classList.add("show");
    clearTimeout(showBanner._t);
    showBanner._t = setTimeout(() => surpriseBanner.classList.remove("show"), 3000);
  }

  // Test any local audio recording on the current line slot!
  voFileInput.addEventListener("change", () => {
    const file = voFileInput.files?.[0];
    if (!file) return;
    const item = currentLine();
    if (localOverrides.has(item.audioFile)) {
      URL.revokeObjectURL(localOverrides.get(item.audioFile));
    }
    localOverrides.set(item.audioFile, URL.createObjectURL(file));
    renderLine(false);
    playCustomVO(item.audioFile, item.boomAtMs, false);
    showBanner(`Loaded "${file.name}" into ${item.audioFile} ✓`);
    voFileInput.value = "";
  });

  document.querySelectorAll(".tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      category = tab.dataset.cat;
      lineIdx = 0;
      chime();
      renderLine(false);
    })
  );

  document.getElementById("btn-next").addEventListener("click", (e) => {
    lineIdx += 1;
    burst(e.clientX, e.clientY, 12, ["✨", "🗿", "💻"]);
    chime();
    renderLine(true);
  });

  document.getElementById("btn-play-vo").addEventListener("click", () => {
    const item = currentLine();
    playCustomVO(item.audioFile, item.boomAtMs, false);
  });

  document.getElementById("btn-surprise").addEventListener("click", () => {
    category = "all";
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.cat === "all"));
    lineIdx = Math.floor(Math.random() * LINES.length);
    burst(window.innerWidth * 0.5, window.innerHeight * 0.35, 40, ["🌹", "💖", "🔥", "🗿", "✨"]);
    showBanner("🗿 SIGMA RIZZ OVERDRIVE ACTIVATED!");
    sigmaBoom();
    renderLine(true);
  });

  document.getElementById("btn-sigma").addEventListener("click", (e) => {
    sigmaOn = !sigmaOn;
    document.documentElement.setAttribute("data-sigma", sigmaOn ? "on" : "off");
    e.currentTarget.classList.toggle("active", sigmaOn);
    if (sigmaOn) sigmaBoom();
  });

  document.getElementById("btn-voice").addEventListener("click", (e) => {
    voOn = !voOn;
    e.currentTarget.classList.toggle("active", voOn);
    e.currentTarget.textContent = voOn ? "🎙 VO: ON" : "🔇 VO: OFF";
    if (!voOn) stopVO();
  });

  document.getElementById("btn-sfx").addEventListener("click", (e) => {
    sfxOn = !sfxOn;
    e.currentTarget.classList.toggle("active", sfxOn);
    e.currentTarget.textContent = sfxOn ? "🔊 SFX: ON" : "🔇 SFX: OFF";
  });

  // Vibe picker
  document.querySelectorAll(".vibe-chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      document.querySelectorAll(".vibe-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      selectedVibe = chip.dataset.vibe;
      chime();
    })
  );

  // Runaway "No / Busy" Button!
  function dodge() {
    dodgeCount += 1;
    boing();
    const dx = (Math.random() - 0.5) * 220;
    const dy = (Math.random() - 0.5) * 80;
    btnNo.style.transform = `translate(${dx}px, ${dy}px) rotate(${(Math.random() - 0.5) * 18}deg)`;
    yesScale = Math.min(1.45, yesScale + 0.08);
    btnYes.style.transform = `scale(${yesScale})`;
    tauntEl.textContent = TAUNTS[dodgeCount % TAUNTS.length];
  }
  btnNo.addEventListener("mouseenter", dodge);
  btnNo.addEventListener("click", dodge);

  // YES -> Confetti + Sigma Fanfare + Optional Custom yes-merged.mp3 + Date Ticket!
  let inviteSummary = "";
  btnYes.addEventListener("click", () => {
    fanfare();
    burst(window.innerWidth * 0.35, window.innerHeight * 0.45, 38, ["💖", "🥂", "🌹", "✨"]);
    burst(window.innerWidth * 0.65, window.innerHeight * 0.45, 38, ["🔥", "🎉", "💖", "🗿"]);

    const day = dateDay.value || "This Friday";
    const time = dateTime.value || "18:30";
    inviteSummary =
`DATE CONFIRMED ✓ (PR #001 MERGED)
• Day:   ${day}
• Time:  ${time}
• Vibe:  ${selectedVibe}
• Status: No rollbacks allowed!`;

    ticketDetails.textContent = inviteSummary;
    modal.classList.remove("hidden");
    playCustomVO(YES_AUDIO_FILE, 0, true);
  });

  document.getElementById("btn-copy-ticket").addEventListener("click", (e) => {
    navigator.clipboard?.writeText(inviteSummary).catch(() => {});
    e.currentTarget.textContent = "Copied! ✓";
    chime();
    setTimeout(() => (e.currentTarget.textContent = "📋 Copy Invite Text"), 1800);
  });

  document.getElementById("btn-close-ticket").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  // Boot cleanly!
  renderLine(false);
})();
