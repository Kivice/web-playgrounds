/* =========================================================
   @KIVICE v3 — UNHINGED ENGINE
   Runaway button + Barrel roll + Retro popups + Rave mode
   + Comic Sans panic + Emoji trail + Emergency "Fix It"!
   ========================================================= */
(() => {
  const sanityEl = document.getElementById("sanity-val");
  const trailLayer = document.getElementById("trail-layer");
  const popupLayer = document.getElementById("popup-layer");
  const fxCanvas = document.getElementById("fx-canvas");
  const ctx = fxCanvas.getContext("2d");

  const btnHire = document.getElementById("btn-hire");
  const btnReject = document.getElementById("btn-reject");
  const tauntEl = document.getElementById("taunt");

  let sanity = 100;
  let hireScale = 1;
  let dodges = 0;

  function dropSanity(amount) {
    sanity = Math.max(-99, sanity - amount);
    sanityEl.textContent = `${sanity}%`;
    sanityEl.parentElement.style.background =
      sanity > 60 ? "#ffe600" : sanity > 20 ? "#ff6b00" : "#ff2e88";
    sanityEl.parentElement.style.color = sanity > 20 ? "#111" : "#fff";
  }

  // Confetti canvas
  const confetti = [];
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

  function burst(x, y, count = 34) {
    const cols = ["#ff2e88", "#ffe600", "#00e5ff", "#00e676", "#ff6b00"];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 3.5 + Math.random() * 9;
      confetti.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 3.5,
        s: 6 + Math.random() * 7,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.35,
        life: 1,
        c: cols[i % cols.length],
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = confetti.length - 1; i >= 0; i--) {
      const p = confetti[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.rot += p.vr;
      p.life -= 0.017;
      if (p.life <= 0) {
        confetti.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.65);
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Cursor Emoji Trail (more unhinged as sanity drops!)
  const EMOJIS = ["🔥", "⚡", "🐛", "☕", "∫", "🚀", "💥", "✨"];
  let lastTrail = 0;
  document.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastTrail < (document.body.classList.contains("rave-mode") ? 35 : 95)) return;
    lastTrail = now;
    const dot = document.createElement("span");
    dot.className = "trail-dot";
    dot.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    trailLayer.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  });

  // Runaway "No Thanks" Button Gag
  const TAUNTS = [
    "Nice try! 😂",
    "Nope, wrong button!",
    "Skill issue detected.",
    "Button went to grab coffee.",
    "Just click HIRE already!",
    "RLHF penalized that click.",
  ];
  function dodge() {
    dodges += 1;
    dropSanity(8);
    const rx = (Math.random() - 0.35) * 260;
    const ry = (Math.random() - 0.5) * 90;
    btnReject.style.transform = `translate(${rx}px, ${ry}px) rotate(${(Math.random() - 0.5) * 24}deg)`;
    hireScale = Math.min(1.42, hireScale + 0.06);
    btnHire.style.transform = `scale(${hireScale})`;
    tauntEl.textContent = TAUNTS[dodges % TAUNTS.length];
  }
  btnReject.addEventListener("mouseenter", dodge);
  btnReject.addEventListener("click", dodge);

  btnHire.addEventListener("click", (e) => {
    burst(e.clientX, e.clientY, 55);
    tauntEl.textContent = "CORRECT CHOICE! ✓ Best decision all week.";
    spawnPopup("SYSTEM APPROVED ✓", "Congratulations! You passed the vibe check with a 148% RLHF score.", "WOOHOO!");
  });

  // Retro Win98-style meme popups
  const POPUPS = [
    ["ERROR 404", "Bugs not found. (Okay maybe 1 hiding in CSS.)", "SUSPICIOUS"],
    ["WARNING", "Too much creative energy detected in Kirinyaga.", "ALLOW IT"],
    ["TIMELINE ALERT", "Philip shipped another toy before finishing lunch.", "RESPECT"],
    ["HR NOTICE", "Please consider pressing the green 'Fix It' button... or don't.", "NOPE"],
  ];

  function spawnPopup(title, body, btnText) {
    const el = document.createElement("div");
    el.className = "meme-popup";
    el.style.left = `${40 + Math.random() * Math.max(80, window.innerWidth - 340)}px`;
    el.style.top = `${110 + Math.random() * Math.max(80, window.innerHeight - 280)}px`;
    el.innerHTML = `
      <div class="mp-bar"><span>${title}</span><button class="mp-close" type="button">×</button></div>
      <div class="mp-body">${body}<button class="mp-btn" type="button">${btnText}</button></div>
    `;
    const kill = () => {
      const r = el.getBoundingClientRect();
      burst(r.left + 120, r.top + 60, 18);
      el.remove();
    };
    el.querySelector(".mp-close").addEventListener("click", kill);
    el.querySelector(".mp-btn").addEventListener("click", kill);
    popupLayer.appendChild(el);
  }

  document.getElementById("btn-popups").addEventListener("click", () => {
    dropSanity(15);
    POPUPS.slice(0, 2).forEach(() => {
      const p = POPUPS[Math.floor(Math.random() * POPUPS.length)];
      spawnPopup(p[0], p[1], p[2]);
    });
  });

  // Barrel Roll!
  document.getElementById("btn-roll").addEventListener("click", () => {
    dropSanity(12);
    document.body.classList.remove("barrel-roll");
    void document.body.offsetWidth;
    document.body.classList.add("barrel-roll");
    setTimeout(() => document.body.classList.remove("barrel-roll"), 900);
    burst(window.innerWidth / 2, window.innerHeight * 0.4, 30);
  });

  // Rave Mode
  document.getElementById("btn-rave").addEventListener("click", () => {
    const on = document.body.classList.toggle("rave-mode");
    if (on) {
      dropSanity(25);
      burst(window.innerWidth / 2, window.innerHeight / 3, 50);
    }
  });

  // Comic Sans toggle
  document.getElementById("btn-comic").addEventListener("click", () => {
    document.body.classList.toggle("comic-mode");
    dropSanity(10);
  });

  // Mystery Card
  document.getElementById("uc-mystery").addEventListener("click", (e) => {
    dropSanity(25);
    burst(e.clientX, e.clientY, 55);
    document.body.classList.add("rave-mode");
    const p = POPUPS[Math.floor(Math.random() * POPUPS.length)];
    spawnPopup("I TOLD YOU NOT TO!", "Welcome to maximum chaos. Press 'Fix It' when your boss walks by.", "ACCEPT FATE");
  });

  // Emergency "Fix It" Panic Button
  document.getElementById("btn-fix").addEventListener("click", () => {
    sanity = 100;
    hireScale = 1;
    dodges = 0;
    sanityEl.textContent = "100%";
    sanityEl.parentElement.style.background = "#ffe600";
    sanityEl.parentElement.style.color = "#111";
    document.body.classList.remove("rave-mode", "comic-mode", "barrel-roll");
    btnReject.style.transform = "";
    btnHire.style.transform = "";
    tauntEl.textContent = "Crisis averted. Act natural.";
    popupLayer.innerHTML = "";
  });

  // Clickable project cards
  document.querySelectorAll(".ucard[data-url]").forEach((card) => {
    card.addEventListener("click", () => window.open(card.dataset.url, "_blank", "noopener"));
  });
})();
