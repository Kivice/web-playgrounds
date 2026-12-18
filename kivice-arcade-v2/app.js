/* =========================================================
   @KIVICE v2 — Interactive Arcade Engine
   Dot-grid ripple + Gravity Drop physics + Draggable Stickers
   + 5-Color Lab + Confetti Party + Live Command Terminal!
   ========================================================= */
(() => {
  const html = document.documentElement;
  const dotCanvas = document.getElementById("dot-canvas");
  const dCtx = dotCanvas.getContext("2d");
  const fxCanvas = document.getElementById("fx-canvas");
  const fCtx = fxCanvas.getContext("2d");
  const stickerLayer = document.getElementById("sticker-layer");

  const btnGravity = document.getElementById("btn-gravity");
  const btnParty = document.getElementById("btn-party");
  const btnSound = document.getElementById("btn-sound");
  const btnTheme = document.getElementById("btn-theme");
  const swatches = Array.from(document.querySelectorAll(".swatch"));

  const termLog = document.getElementById("term-log");
  const termForm = document.getElementById("term-form");
  const termInput = document.getElementById("term-input");

  // Procedural Web Audio sound ticks
  let soundOn = true;
  let audioCtx = null;
  function blip(f1 = 420, f2 = 680, dur = 0.08, type = "triangle", vol = 0.06) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const t = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t);
      o.frequency.exponentialRampToValueAtTime(Math.max(50, f2), t + dur);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch {}
  }

  // Resize canvases
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [dotCanvas, fxCanvas].forEach((c) => {
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      c.style.width = `${window.innerWidth}px`;
      c.style.height = `${window.innerHeight}px`;
    });
    dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // Pointer tracking for interactive math dot-grid ripple
  let mx = -999;
  let my = -999;
  document.addEventListener("pointermove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  // Confetti particles
  const confetti = [];
  function burst(x, y, count = 28) {
    const accent = getComputedStyle(html).getPropertyValue("--accent").trim() || "#ff4f37";
    const colors = [accent, "#ff4f37", "#a3e635", "#8b5cf6", "#06b6d4", "#fbbf24"];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 3 + Math.random() * 8;
      confetti.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 3,
        s: 5 + Math.random() * 6,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.28,
        life: 1,
        c: colors[i % colors.length],
      });
    }
  }

  // Render dot-grid ripple + confetti
  function renderCanvas() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isDark = html.getAttribute("data-theme") === "dark";
    const accent = getComputedStyle(html).getPropertyValue("--accent").trim() || "#ff4f37";

    dCtx.clearRect(0, 0, w, h);
    const gap = 34;
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = gap / 2; x < w; x += gap) {
        const dx = x - mx;
        const dy = y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          const pull = (1 - dist / 130);
          const ox = x + (dx / (dist || 1)) * pull * 10;
          const oy = y + (dy / (dist || 1)) * pull * 10;
          dCtx.fillStyle = accent;
          dCtx.globalAlpha = 0.25 + pull * 0.72;
          dCtx.beginPath();
          dCtx.arc(ox, oy, 1.8 + pull * 3.2, 0, Math.PI * 2);
          dCtx.fill();
        } else {
          dCtx.fillStyle = isDark ? "rgba(255,255,255,0.12)" : "rgba(18,20,23,0.12)";
          dCtx.globalAlpha = 1;
          dCtx.beginPath();
          dCtx.arc(x, y, 1.5, 0, Math.PI * 2);
          dCtx.fill();
        }
      }
    }
    dCtx.globalAlpha = 1;

    fCtx.clearRect(0, 0, w, h);
    for (let i = confetti.length - 1; i >= 0; i--) {
      const p = confetti[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.rot += p.vr;
      p.life -= 0.018;
      if (p.life <= 0) {
        confetti.splice(i, 1);
        continue;
      }
      fCtx.save();
      fCtx.globalAlpha = p.life;
      fCtx.translate(p.x, p.y);
      fCtx.rotate(p.rot);
      fCtx.fillStyle = p.c;
      fCtx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.65);
      fCtx.restore();
    }
  }

  // 5-Color Accent Lab
  function setAccent(name) {
    html.setAttribute("data-accent", name);
    swatches.forEach((b) => b.classList.toggle("active", b.dataset.accent === name));
    blip(460, 740, 0.08);
  }
  swatches.forEach((b) =>
    b.addEventListener("click", (e) => {
      setAccent(b.dataset.accent);
      burst(e.clientX, e.clientY, 16);
    })
  );

  // Light/Dark toggle
  btnTheme.addEventListener("click", () => {
    html.setAttribute("data-theme", html.getAttribute("data-theme") === "dark" ? "light" : "dark");
    blip(320, 520, 0.08);
  });

  // Sound toggle
  btnSound.addEventListener("click", () => {
    soundOn = !soundOn;
    btnSound.textContent = soundOn ? "🔊" : "🔇";
    btnSound.setAttribute("aria-pressed", String(soundOn));
  });

  // Party button
  function throwParty() {
    const colors = ["coral", "lime", "violet", "cyan", "amber"];
    const next = colors[(colors.indexOf(html.getAttribute("data-accent")) + 1) % colors.length];
    setAccent(next);
    burst(window.innerWidth * 0.3, window.innerHeight * 0.35, 36);
    burst(window.innerWidth * 0.7, window.innerHeight * 0.35, 36);
    blip(523, 1046, 0.16, "triangle", 0.08);
  }
  btnParty.addEventListener("click", throwParty);

  // Draggable Sticker Dispenser
  let zTop = 50;
  function spawnSticker(label, startX, startY) {
    const el = document.createElement("div");
    el.className = "dropped-sticker";
    el.textContent = label;
    const x = startX ?? 120 + Math.random() * Math.max(120, window.innerWidth - 240);
    const y = startY ?? 120 + Math.random() * Math.max(100, window.innerHeight - 240);
    const rot = (Math.random() - 0.5) * 18;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.transform = `rotate(${rot}deg)`;
    el.style.zIndex = ++zTop;

    let dragging = false;
    let dx = 0;
    let dy = 0;
    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = ++zTop;
      const r = el.getBoundingClientRect();
      dx = e.clientX - r.left;
      dy = e.clientY - r.top;
      blip(380, 520, 0.05);
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      el.style.left = `${e.clientX - dx}px`;
      el.style.top = `${e.clientY - dy}px`;
    });
    el.addEventListener("pointerup", () => { dragging = false; });
    el.addEventListener("dblclick", () => {
      const r = el.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 16);
      el.remove();
      blip(620, 220, 0.09);
    });

    stickerLayer.appendChild(el);
    burst(x + 30, y + 12, 14);
    blip(420, 760, 0.09);
  }

  document.querySelectorAll(".sticker-seed").forEach((btn) =>
    btn.addEventListener("click", (e) => spawnSticker(btn.dataset.label, e.clientX - 30, e.clientY - 40))
  );

  // Project card click bounce / open link
  document.querySelectorAll(".idx-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (gravityOn) return;
      burst(e.clientX, e.clientY, 14);
      blip(320, 620, 0.08);
      if (card.dataset.url) {
        window.open(card.dataset.url, "_blank", "noopener");
      }
    });
  });

  // =========================================================
  // GRAVITY / "DROP THE INDEX!" 2D PHYSICS TOY
  // =========================================================
  let gravityOn = false;
  const bodies = [];

  function toggleGravity() {
    gravityOn = !gravityOn;
    document.body.classList.toggle("gravity-on", gravityOn);
    btnGravity.classList.toggle("active", gravityOn);
    btnGravity.textContent = gravityOn ? "🧲 Tidy Up!" : "☄ Drop Gravity";

    if (gravityOn) {
      bodies.length = 0;
      document.querySelectorAll(".phys-item").forEach((el) => {
        const b = {
          el,
          x: 0,
          y: 0,
          vx: (Math.random() - 0.5) * 8,
          vy: -2 - Math.random() * 5,
          rot: (Math.random() - 0.5) * 6,
          vr: (Math.random() - 0.5) * 0.45,
          dragging: false,
        };
        el._body = b;
        el.onpointerdown = (e) => {
          if (!gravityOn) return;
          b.dragging = true;
          b._lx = e.clientX;
          b._ly = e.clientY;
          el.setPointerCapture(e.pointerId);
        };
        el.onpointermove = (e) => {
          if (!b.dragging) return;
          b.vx = (e.clientX - b._lx) * 0.65;
          b.vy = (e.clientY - b._ly) * 0.65;
          b.x += e.clientX - b._lx;
          b.y += e.clientY - b._ly;
          b._lx = e.clientX;
          b._ly = e.clientY;
        };
        el.onpointerup = () => { b.dragging = false; };
        bodies.push(b);
      });
      blip(560, 140, 0.22, "sawtooth", 0.05);
    } else {
      document.querySelectorAll(".phys-item").forEach((el) => {
        el.style.transition = "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)";
        el.style.transform = "";
        setTimeout(() => { el.style.transition = ""; }, 580);
      });
      blip(220, 660, 0.16);
    }
  }
  btnGravity.addEventListener("click", toggleGravity);

  function stepPhysics() {
    if (gravityOn) {
      bodies.forEach((b) => {
        if (!b.dragging) {
          b.vy += 0.42;
          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.vr;

          const r = b.el.getBoundingClientRect();
          const floorLimit = window.innerHeight - r.bottom + b.y - 12;
          if (b.y > floorLimit) {
            b.y = floorLimit;
            b.vy *= -0.58;
            b.vx *= 0.88;
            b.vr *= 0.85;
          }
          if (r.left < 6) { b.x += 6 - r.left; b.vx = Math.abs(b.vx) * 0.7; }
          if (r.right > window.innerWidth - 6) { b.x -= r.right - (window.innerWidth - 6); b.vx = -Math.abs(b.vx) * 0.7; }
        }
        b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px) rotate(${b.rot.toFixed(1)}deg)`;
      });
    }
    renderCanvas();
    requestAnimationFrame(stepPhysics);
  }
  requestAnimationFrame(stepPhysics);

  // =========================================================
  // LIVE PLAYFUL TERMINAL
  // =========================================================
  const JOKES = [
    "Why do mathematicians hate forest fires? Too many natural logs.",
    "My RLHF rating for this joke is 4.9/5 — Source: I evaluated myself.",
    "Debugging is being the detective in a crime movie where you are also the murderer.",
  ];

  function printLine(txt, isAccent = false) {
    const div = document.createElement("div");
    div.className = `term-line ${isAccent ? "accent-text" : ""}`;
    div.textContent = txt;
    termLog.appendChild(div);
    termLog.scrollTop = termLog.scrollHeight;
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    termInput.value = "";
    printLine(`$ ${raw}`);
    const cmd = raw.toLowerCase();

    if (cmd === "help") {
      printLine("commands: help, whoami, joke, gravity, party, sticker, color <coral|lime|violet|cyan|amber>, clear", true);
    } else if (cmd === "whoami") {
      printLine("Philip Maina (@Kivice) — Year 3 Math & CS, AI Evaluator & Builder in Kirinyaga, KE.", true);
    } else if (cmd === "joke") {
      printLine(JOKES[Math.floor(Math.random() * JOKES.length)], true);
    } else if (cmd === "gravity") {
      toggleGravity();
      printLine(gravityOn ? "gravity ENGAGED — grab & fling anything!" : "tidying index back up...", true);
    } else if (cmd === "party") {
      throwParty();
      printLine("confetti deployed!!", true);
    } else if (cmd === "sticker") {
      spawnSticker("SHIP IT ★");
      printLine("peeled a fresh sticker!", true);
    } else if (cmd.startsWith("color ")) {
      const c = cmd.split(" ")[1];
      if (["coral", "lime", "violet", "cyan", "amber"].includes(c)) {
        setAccent(c);
        printLine(`accent → ${c}`, true);
      } else {
        printLine("try: color coral | lime | violet | cyan | amber");
      }
    } else if (cmd === "clear") {
      termLog.innerHTML = "";
    } else {
      printLine(`command not found: "${raw}" (type "help")`);
    }
    blip(360, 540, 0.05);
  });
})();
