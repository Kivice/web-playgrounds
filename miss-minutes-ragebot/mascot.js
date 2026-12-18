/* =========================================================
   High-Resolution Animated Miss Minutes Mascot
   States:
   - center (idle bobbing, eye-tracking, blinking, waving)
   - stunt (swirl / fly-out / fly-in / boomerang on click)
   - walk (walks around the background while AI responds)
   - dvd (Blu-ray / DVD screensaver corner-bouncing!)
   ========================================================= */
window.MascotEngine = (() => {
  const actor = document.getElementById("mascot-actor");
  const spinner = document.getElementById("mascot-spinner");
  const svgWrap = document.getElementById("mascot-svg-wrap");
  const bubble = document.getElementById("mascot-bubble");
  const fxCanvas = document.getElementById("fx-canvas");
  const ctx = fxCanvas.getContext("2d");

  const cornerBanner = document.getElementById("corner-banner");
  const cornerText = document.getElementById("corner-text");
  const cornerCountEl = document.getElementById("corner-count");
  const statusTextEl = document.getElementById("status-text");

  // Palette swaps on DVD bounces (orange & white cartoon variations)
  const DVD_PALETTES = [
    { outer: "#FF6B1A", rim: "#FF8A2B", face: "#FFFDF7", glow: "#FFC38F" },
    { outer: "#E85405", rim: "#FF9F45", face: "#FFFFFF", glow: "#FFD4A8" },
    { outer: "#FF821C", rim: "#FFA84C", face: "#FFF5E6", glow: "#FFE1B8" },
    { outer: "#D94800", rim: "#FF6B1A", face: "#FFFDF7", glow: "#FFB573" },
    { outer: "#FF5E14", rim: "#FF9B54", face: "#FFFFFF", glow: "#FFCFA3" },
  ];

  let state = "center"; // 'center' | 'walk' | 'dvd'
  let isStunting = false;
  let stuntIndex = 0;
  let bubbleTimer = null;
  let bannerTimer = null;
  let cornerHits = 0;
  let paletteIdx = 0;

  // Position & velocity
  let posX = 0;
  let posY = 0;
  let vx = 3.2;
  let vy = 2.55;
  let facing = 1; // 1 = right, -1 = left

  // Walk waypoints
  let walkTarget = { x: 0, y: 0 };
  let walkStepCount = 0;

  // Confetti / sparks particles
  const particles = [];

  // Build crisp high-resolution vector Miss Minutes SVG
  function buildSVG() {
    return `
    <svg id="miss-minutes-svg" viewBox="0 0 240 260" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miss Minutes animated cartoon clock">
      <defs>
        <radialGradient id="mm-body-grad" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFA54F" />
          <stop offset="55%" stop-color="#FF6B1A" />
          <stop offset="100%" stop-color="#E04F00" />
        </radialGradient>
        <radialGradient id="mm-face-grad" cx="42%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="78%" stop-color="#FFF5E6" />
          <stop offset="100%" stop-color="#FFE1BF" />
        </radialGradient>
        <linearGradient id="mm-shoe-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FF8A2B" />
          <stop offset="100%" stop-color="#D94B00" />
        </linearGradient>
      </defs>

      <!-- Subtle aura ring -->
      <circle cx="120" cy="118" r="92" fill="#FFE1C2" opacity="0.45" />

      <!-- Cartoon Legs & Shoes -->
      <g class="leg-left">
        <path d="M98 188 Q90 214 92 232" fill="none" stroke="#2A1200" stroke-width="11" stroke-linecap="round" />
        <path d="M98 188 Q90 214 92 232" fill="none" stroke="#FF6B1A" stroke-width="5" stroke-linecap="round" />
        <!-- Left glove-style vintage cartoon shoe -->
        <path d="M72 238 C72 224 96 220 105 228 C110 233 108 244 96 244 L78 244 C73 244 72 241 72 238 Z"
              fill="url(#mm-shoe-grad)" stroke="#2A1200" stroke-width="4.5" stroke-linejoin="round" />
        <ellipse cx="86" cy="231" rx="7" ry="3" fill="#FFFDF7" opacity="0.7" transform="rotate(-12 86 231)" />
      </g>

      <g class="leg-right">
        <path d="M142 188 Q150 214 148 232" fill="none" stroke="#2A1200" stroke-width="11" stroke-linecap="round" />
        <path d="M142 188 Q150 214 148 232" fill="none" stroke="#FF6B1A" stroke-width="5" stroke-linecap="round" />
        <!-- Right shoe -->
        <path d="M135 228 C144 220 168 224 168 238 C168 241 167 244 162 244 L144 244 C132 244 130 233 135 228 Z"
              fill="url(#mm-shoe-grad)" stroke="#2A1200" stroke-width="4.5" stroke-linejoin="round" />
        <ellipse cx="154" cy="231" rx="7" ry="3" fill="#FFFDF7" opacity="0.7" transform="rotate(12 154 231)" />
      </g>

      <!-- Rubber-hose Arms & White Cartoon Gloves -->
      <g class="arm-left">
        <path d="M46 130 Q20 140 24 166 Q26 178 38 176" fill="none" stroke="#2A1200" stroke-width="11" stroke-linecap="round" />
        <path d="M46 130 Q20 140 24 166 Q26 178 38 176" fill="none" stroke="#FF6B1A" stroke-width="5" stroke-linecap="round" />
        <!-- Left glove on hip -->
        <g transform="translate(36, 174) rotate(-14)">
          <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke="#2A1200" stroke-width="4" />
          <ellipse cx="10" cy="-3" rx="6" ry="4.5" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.5" />
          <ellipse cx="8" cy="5" rx="5.5" ry="4" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.5" />
          <path d="M-7 -4 L-1 -1 M-6 2 L0 3" stroke="#2A1200" stroke-width="2.2" stroke-linecap="round" />
        </g>
      </g>

      <g class="arm-right">
        <path d="M194 128 Q224 114 220 82" fill="none" stroke="#2A1200" stroke-width="11" stroke-linecap="round" />
        <path d="M194 128 Q224 114 220 82" fill="none" stroke="#FF6B1A" stroke-width="5" stroke-linecap="round" />
        <!-- Right waving white glove -->
        <g transform="translate(219, 76) rotate(12)">
          <rect x="-11" y="-6" width="22" height="19" rx="10" fill="#FFFFFF" stroke="#2A1200" stroke-width="4" />
          <ellipse cx="-10" cy="-4" rx="5" ry="9" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.5" transform="rotate(-32 -10 -4)" />
          <ellipse cx="-3" cy="-12" rx="4.2" ry="9" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.5" transform="rotate(-10 -3 -12)" />
          <ellipse cx="5" cy="-12" rx="4.2" ry="9" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.5" transform="rotate(8 5 -12)" />
          <ellipse cx="12" cy="-7" rx="4" ry="7.5" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.5" transform="rotate(26 12 -7)" />
          <path d="M-4 3 L-2 8 M2 3 L3 8" stroke="#2A1200" stroke-width="2" stroke-linecap="round" />
        </g>
      </g>

      <!-- Vintage Alarm Bell Ears / Top Finial -->
      <path d="M120 26 L120 14" stroke="#2A1200" stroke-width="6" stroke-linecap="round" />
      <circle cx="120" cy="13" r="8" fill="#FF8A2B" stroke="#2A1200" stroke-width="4" />

      <!-- Outer Orange Clock Case -->
      <circle id="mm-outer" cx="120" cy="118" r="83" fill="url(#mm-body-grad)" stroke="#2A1200" stroke-width="6" />
      <!-- Inner rim highlight -->
      <circle id="mm-rim" cx="120" cy="118" r="73" fill="none" stroke="#FFC38F" stroke-width="5" opacity="0.7" />
      <!-- Glossy crescent highlight on outer rim -->
      <path d="M62 72 A72 72 0 0 1 118 46" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.55" />

      <!-- Cream / White Clock Face -->
      <circle id="mm-face" cx="120" cy="118" r="66" fill="url(#mm-face-grad)" stroke="#2A1200" stroke-width="4.5" />

      <!-- Bold Vintage Clock Tick Marks -->
      <g stroke="#2A1200" stroke-linecap="round">
        <line x1="120" y1="60" x2="120" y2="71" stroke-width="5" />
        <line x1="120" y1="165" x2="120" y2="176" stroke-width="5" />
        <line x1="62" y1="118" x2="73" y2="118" stroke-width="5" />
        <line x1="167" y1="118" x2="178" y2="118" stroke-width="5" />

        <line x1="149" y1="68" x2="145" y2="75" stroke-width="3.2" />
        <line x1="170" y1="89" x2="163" y2="93" stroke-width="3.2" />
        <line x1="170" y1="147" x2="163" y2="143" stroke-width="3.2" />
        <line x1="149" y1="168" x2="145" y2="161" stroke-width="3.2" />
        <line x1="91" y1="168" x2="95" y2="161" stroke-width="3.2" />
        <line x1="70" y1="147" x2="77" y2="143" stroke-width="3.2" />
        <line x1="70" y1="89" x2="77" y2="93" stroke-width="3.2" />
        <line x1="91" y1="68" x2="95" y2="75" stroke-width="3.2" />
      </g>

      <!-- Clock Hands (subtle behind face features, spin wildly when thinking!) -->
      <g opacity="0.92">
        <line class="hand-hour" x1="120" y1="118" x2="94" y2="92" stroke="#E04F00" stroke-width="6.5" stroke-linecap="round" />
        <line class="hand-minute" x1="120" y1="118" x2="152" y2="78" stroke="#FF6B1A" stroke-width="4.8" stroke-linecap="round" />
        <circle cx="120" cy="118" r="5.5" fill="#2A1200" />
      </g>

      <!-- Rosy Orange Cheeks -->
      <ellipse cx="78" cy="128" rx="11" ry="6.5" fill="#FF9E57" opacity="0.55" />
      <ellipse cx="162" cy="128" rx="11" ry="6.5" fill="#FF9E57" opacity="0.55" />

      <!-- Sassy Eyelashes & Eyebrows -->
      <path d="M80 79 Q94 70 108 80" fill="none" stroke="#2A1200" stroke-width="4.2" stroke-linecap="round" />
      <path d="M132 80 Q146 70 160 79" fill="none" stroke="#2A1200" stroke-width="4.2" stroke-linecap="round" />

      <!-- Normal Expressive Eyes (with tracking pupils!) -->
      <g class="eyes-normal">
        <!-- Left eye -->
        <ellipse cx="96" cy="104" rx="14" ry="18" fill="#FFFFFF" stroke="#2A1200" stroke-width="4" />
        <path d="M81 94 L73 89 M84 89 L78 82" stroke="#2A1200" stroke-width="3" stroke-linecap="round" />
        <g id="pupil-left">
          <ellipse cx="99" cy="105" rx="6.8" ry="9.5" fill="#2A1200" />
          <circle cx="101.5" cy="100.5" r="3" fill="#FFFFFF" />
        </g>

        <!-- Right eye -->
        <ellipse cx="144" cy="104" rx="14" ry="18" fill="#FFFFFF" stroke="#2A1200" stroke-width="4" />
        <path d="M159 94 L167 89 M156 89 L162 82" stroke="#2A1200" stroke-width="3" stroke-linecap="round" />
        <g id="pupil-right">
          <ellipse cx="141" cy="105" rx="6.8" ry="9.5" fill="#2A1200" />
          <circle cx="143.5" cy="100.5" r="3" fill="#FFFFFF" />
        </g>

        <!-- Eyelids for blinking -->
        <g class="eyelids">
          <ellipse cx="96" cy="104" rx="14" ry="18" fill="#FFE8CF" stroke="#2A1200" stroke-width="4" />
          <path d="M83 106 Q96 113 109 106" fill="none" stroke="#2A1200" stroke-width="3.5" stroke-linecap="round" />
          <ellipse cx="144" cy="104" rx="14" ry="18" fill="#FFE8CF" stroke="#2A1200" stroke-width="4" />
          <path d="M131 106 Q144 113 157 106" fill="none" stroke="#2A1200" stroke-width="3.5" stroke-linecap="round" />
        </g>
      </g>

      <!-- Dizzy Spiral Eyes during Swirl Stunt -->
      <g class="eyes-dizzy">
        <g class="dizzy-spin-l">
          <circle cx="96" cy="104" r="14" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.8" />
          <path d="M96 104 m0 -2 a2 2 0 1 1 -2 2 a4.5 4.5 0 1 1 4.5 4.5 a7.5 7.5 0 1 1 -7.5 -7.5" fill="none" stroke="#FF6B1A" stroke-width="3" stroke-linecap="round" />
        </g>
        <g class="dizzy-spin-r">
          <circle cx="144" cy="104" r="14" fill="#FFFFFF" stroke="#2A1200" stroke-width="3.8" />
          <path d="M144 104 m0 -2 a2 2 0 1 1 -2 2 a4.5 4.5 0 1 1 4.5 4.5 a7.5 7.5 0 1 1 -7.5 -7.5" fill="none" stroke="#FF6B1A" stroke-width="3" stroke-linecap="round" />
        </g>
      </g>

      <!-- Expressive Smug Smile -->
      <g class="mouth-smile">
        <path d="M90 138 Q120 162 150 136" fill="none" stroke="#2A1200" stroke-width="4.8" stroke-linecap="round" />
        <path d="M87 137 Q90 133 93 135 M147 134 Q151 132 153 136" fill="none" stroke="#2A1200" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- Talking / Laughing Open Mouth -->
      <g class="mouth-talk" style="display:none;">
        <path d="M96 136 Q120 134 144 136 Q139 164 120 164 Q101 164 96 136 Z" fill="#2A1200" stroke="#2A1200" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M106 155 Q120 147 134 155 Q128 162 120 162 Q112 162 106 155 Z" fill="#FF6B1A" />
        <path d="M102 138 Q120 141 138 138" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" />
      </g>
    </svg>`;
  }

  svgWrap.innerHTML = buildSVG();
  const pupilL = document.getElementById("pupil-left");
  const pupilR = document.getElementById("pupil-right");
  const mmOuter = document.getElementById("mm-outer");
  const mmRim = document.getElementById("mm-rim");
  const mmFace = document.getElementById("mm-face");

  // Canvas resizing
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCanvas.style.width = `${window.innerWidth}px`;
    fxCanvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", () => {
    resizeCanvas();
    if (state === "center") snapToCenter(true);
  });

  function getActorSize() {
    const r = actor.getBoundingClientRect();
    return { w: r.width || 240, h: r.height || 270 };
  }

  function getCenterCoords() {
    const { w, h } = getActorSize();
    const x = window.innerWidth / 2 - w / 2;
    const header = document.querySelector(".topbar");
    const headerBottom = header ? header.getBoundingClientRect().bottom : 72;
    const topSafe = headerBottom + 36; // breathing room for the speech bubble
    const chatPanel = document.querySelector(".chat-panel");
    const dockHeight = chatPanel ? chatPanel.getBoundingClientRect().height + 36 : Math.min(window.innerHeight * 0.42, 360);
    const available = Math.max(160, window.innerHeight - topSafe - dockHeight);
    const y = topSafe + (available - h) * 0.42;
    return { x, y: Math.max(topSafe - 6, y) };
  }

  function applyPos(x, y, flip = facing) {
    posX = x;
    posY = y;
    facing = flip;
    actor.style.left = `${x}px`;
    actor.style.top = `${y}px`;
    svgWrap.style.transform = `scaleX(${flip})`;
  }

  function snapToCenter(instant = false) {
    const c = getCenterCoords();
    if (instant) {
      actor.style.transition = "none";
      applyPos(c.x, c.y, 1);
    } else {
      actor.style.transition = "left 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)";
      applyPos(c.x, c.y, 1);
      setTimeout(() => {
        if (state === "center") actor.style.transition = "none";
      }, 560);
    }
  }

  function setStatus(msg) {
    if (statusTextEl) statusTextEl.textContent = msg;
  }

  function say(text, duration = 2400) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      bubble.classList.remove("show");
    }, duration);
  }

  // Confetti & cartoon spark burst
  function spawnBurst(x, y, count = 22, big = false) {
    const colors = ["#FF6B1A", "#FF8A2B", "#FFC38F", "#FFFFFF", "#E85405", "#2A1200"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = (big ? 5.5 : 3) + Math.random() * (big ? 9.5 : 5);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (big ? 3.2 : 1.5),
        size: (big ? 7 : 5) + Math.random() * (big ? 8 : 5),
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.3,
        life: 1,
        decay: (big ? 0.014 : 0.028) + Math.random() * 0.015,
        shape: i % 3 === 0 ? "circle" : i % 3 === 1 ? "rect" : "star",
      });
    }
  }

  function spawnDust(x, y) {
    particles.push({
      x: x + (Math.random() - 0.5) * 26,
      y: y + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -0.6 - Math.random() * 1.2,
      size: 6 + Math.random() * 6,
      color: "#FFE1BF",
      rot: 0,
      vrot: 0,
      life: 0.85,
      decay: 0.032,
      shape: "circle",
    });
  }

  function drawStar(cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  function renderParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.shape === "circle" && p.color === "#FFE1BF" ? -0.02 : 0.24;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      } else {
        drawStar(0, 0, p.size * 0.72);
      }
      ctx.restore();
    }
  }

  // Palette swap for DVD bounce
  function cyclePalette() {
    paletteIdx = (paletteIdx + 1) % DVD_PALETTES.length;
    const pal = DVD_PALETTES[paletteIdx];
    mmOuter.setAttribute("fill", pal.outer);
    mmRim.setAttribute("stroke", pal.glow);
    mmFace.setAttribute("fill", pal.face);
  }

  function restorePalette() {
    mmOuter.setAttribute("fill", "url(#mm-body-grad)");
    mmRim.setAttribute("stroke", "#FFC38F");
    mmFace.setAttribute("fill", "url(#mm-face-grad)");
  }

  function triggerCornerCelebration(x, y) {
    cornerHits += 1;
    cornerCountEl.textContent = cornerHits;
    const quip = window.RageBrain.randomCornerQuip();
    cornerText.textContent = quip;
    cornerBanner.classList.add("show");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => cornerBanner.classList.remove("show"), 2600);

    document.body.classList.remove("shake");
    void document.body.offsetWidth;
    document.body.classList.add("shake");

    spawnBurst(x, y, 42, true);
    say("CORNER HIT!! 🎉", 2200);
    window.CartoonAudio.cornerHit();
  }

  // Eye tracking toward pointer
  document.addEventListener("pointermove", (e) => {
    if (actor.classList.contains("is-dizzy")) return;
    const rect = actor.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(4.2, Math.hypot(dx, dy) / 70);
    const ox = Math.cos(angle) * dist * facing;
    const oy = Math.sin(angle) * dist;
    pupilL.setAttribute("transform", `translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`);
    pupilR.setAttribute("transform", `translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`);
  });

  // Blinking loop
  function scheduleBlink() {
    const wait = 2400 + Math.random() * 3400;
    setTimeout(() => {
      if (!actor.classList.contains("is-dizzy")) {
        actor.classList.add("is-blinking");
        setTimeout(() => actor.classList.remove("is-blinking"), 135);
      }
      scheduleBlink();
    }, wait);
  }
  scheduleBlink();

  // Pick a new background walk destination
  function pickWalkTarget() {
    const { w, h } = getActorSize();
    const marginX = 24;
    const minY = 82;
    const maxY = Math.max(minY + 40, window.innerHeight - h - 28);
    walkTarget = {
      x: marginX + Math.random() * Math.max(60, window.innerWidth - w - marginX * 2),
      y: minY + Math.random() * (maxY - minY),
    };
  }

  // Public state switchers
  function setMode(nextMode) {
    state = nextMode;
    actor.classList.remove("mode-center", "mode-walk", "mode-dvd");
    actor.classList.add(`mode-${nextMode}`);
    actor.style.transition = "none";

    const dvdBtn = document.getElementById("btn-dvd");
    if (dvdBtn) dvdBtn.classList.toggle("active", nextMode === "dvd");

    if (nextMode === "center") {
      restorePalette();
      snapToCenter(false);
      setStatus("Idle & ready to lie to you");
    } else if (nextMode === "walk") {
      restorePalette();
      pickWalkTarget();
      setStatus("Walking around while making stuff up...");
    } else if (nextMode === "dvd") {
      // Pick nice diagonal speed like a classic Blu-ray / DVD player
      const spdX = 3.2 + Math.random() * 0.9;
      const spdY = 2.6 + Math.random() * 0.8;
      vx = (Math.random() > 0.5 ? 1 : -1) * spdX;
      vy = (Math.random() > 0.5 ? 1 : -1) * spdY;
      setStatus("DVD Screensaver Mode — hunting corners!");
      say("No disk inserted! Watching for corners...", 2200);
      window.CartoonAudio.boing();
    }
  }

  // Choreographed Swirl / Fly-Out / Fly-In stunts on click!
  function playSwirlStunt() {
    if (isStunting) return;
    const returnMode = state === "dvd" ? "dvd" : "center";
    if (state === "dvd") setMode("center");

    isStunting = true;
    actor.classList.add("is-stunting", "is-dizzy", "is-flying", "is-thinking");
    window.CartoonAudio.swirl();
    say(window.RageBrain.randomClickQuip(), 2100);
    setStatus("Performing chrono-swirl stunt!");

    const c = getCenterCoords();
    spawnBurst(c.x + 120, c.y + 120, 20, false);

    const stuntType = stuntIndex % 3;
    stuntIndex += 1;

    if (stuntType === 0) {
      // Swirl 720° -> Fly OUT right -> swoop back IN from left!
      const anim = spinner.animate(
        [
          { transform: "scale(1) rotate(0deg) translate(0, 0)", opacity: 1 },
          { transform: "scale(1.16) rotate(360deg) translate(0, -18px)", opacity: 1, offset: 0.28 },
          { transform: "scale(0.55) rotate(900deg) translate(680px, -120px)", opacity: 0.2, offset: 0.5 },
          { transform: "scale(0.55) rotate(1080deg) translate(-680px, 60px)", opacity: 0.2, offset: 0.58 },
          { transform: "scale(1.18) rotate(1440deg) translate(22px, -10px)", opacity: 1, offset: 0.84 },
          { transform: "scale(0.92, 1.08) rotate(1440deg) translate(0, 0)", opacity: 1, offset: 0.93 },
          { transform: "scale(1) rotate(1440deg) translate(0, 0)", opacity: 1 },
        ],
        { duration: 1550, easing: "cubic-bezier(0.34, 1.25, 0.64, 1)" }
      );
      setTimeout(() => window.CartoonAudio.flyOut(), 420);
      setTimeout(() => window.CartoonAudio.flyIn(), 880);
      anim.onfinish = finishStunt;
    } else if (stuntType === 1) {
      // Rocket straight up -> pop out bottom-left corner -> land with bounce!
      const anim = spinner.animate(
        [
          { transform: "scale(1.15, 0.82) translate(0, 14px) rotate(0deg)", opacity: 1 },
          { transform: "scale(0.75, 1.32) translate(0, -560px) rotate(-360deg)", opacity: 0.15, offset: 0.38 },
          { transform: "scale(0.6) translate(-460px, -420px) rotate(-540deg)", opacity: 0.15, offset: 0.52 },
          { transform: "scale(1.12) translate(0, -18px) rotate(-720deg)", opacity: 1, offset: 0.82 },
          { transform: "scale(1.22, 0.82) translate(0, 8px) rotate(-720deg)", opacity: 1, offset: 0.91 },
          { transform: "scale(1) translate(0, 0) rotate(-720deg)", opacity: 1 },
        ],
        { duration: 1500, easing: "cubic-bezier(0.28, 1.3, 0.58, 1)" }
      );
      setTimeout(() => window.CartoonAudio.flyOut(), 260);
      setTimeout(() => window.CartoonAudio.flyIn(), 840);
      anim.onfinish = finishStunt;
    } else {
      // Boomerang tornado spin!
      const anim = spinner.animate(
        [
          { transform: "scale(1) rotate(0deg) translate(0,0)" },
          { transform: "scale(0.42) rotate(540deg) translate(-520px, -90px)", opacity: 0.35, offset: 0.34 },
          { transform: "scale(1.28) rotate(1080deg) translate(0, -24px)", opacity: 1, offset: 0.62 },
          { transform: "scale(0.48) rotate(1440deg) translate(520px, -70px)", opacity: 0.35, offset: 0.78 },
          { transform: "scale(1) rotate(1800deg) translate(0, 0)", opacity: 1 },
        ],
        { duration: 1650, easing: "ease-in-out" }
      );
      anim.onfinish = finishStunt;
    }

    function finishStunt() {
      isStunting = false;
      actor.classList.remove("is-stunting", "is-dizzy", "is-flying", "is-thinking");
      spawnBurst(posX + 120, posY + 120, 14, false);
      if (returnMode === "dvd") setMode("dvd");
      else setStatus("Idle & ready to lie to you");
    }
  }

  // Main 60fps animation loop for Walk mode, DVD bounce, and particles
  function tick() {
    const { w, h } = getActorSize();

    if (state === "walk" && !isStunting) {
      const dx = walkTarget.x - posX;
      const dy = walkTarget.y - posY;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) {
        pickWalkTarget();
      } else {
        const speed = 2.9;
        const stepX = (dx / dist) * speed;
        const stepY = (dy / dist) * speed;
        const nextFlip = stepX >= 0 ? 1 : -1;
        applyPos(posX + stepX, posY + stepY, nextFlip);
        walkStepCount += 1;
        if (walkStepCount % 11 === 0) {
          spawnDust(posX + w / 2, posY + h - 22);
        }
      }
    } else if (state === "dvd" && !isStunting) {
      const minX = 2;
      const minY = 66;
      const maxX = Math.max(minX + 10, window.innerWidth - w - 2);
      const maxY = Math.max(minY + 10, window.innerHeight - h - 2);

      let nx = posX + vx;
      let ny = posY + vy;
      let hitX = false;
      let hitY = false;

      if (nx <= minX) {
        nx = minX;
        vx = Math.abs(vx);
        hitX = true;
      } else if (nx >= maxX) {
        nx = maxX;
        vx = -Math.abs(vx);
        hitX = true;
      }

      if (ny <= minY) {
        ny = minY;
        vy = Math.abs(vy);
        hitY = true;
      } else if (ny >= maxY) {
        ny = maxY;
        vy = -Math.abs(vy);
        hitY = true;
      }

      applyPos(nx, ny, vx >= 0 ? 1 : -1);

      if (hitX || hitY) {
        cyclePalette();
        const nearX = nx <= minX + 42 || nx >= maxX - 42;
        const nearY = ny <= minY + 42 || ny >= maxY - 42;
        const isCorner = (hitX && hitY) || (hitX && nearY) || (hitY && nearX);

        if (isCorner) {
          triggerCornerCelebration(nx + w / 2, ny + h / 2);
        } else {
          spawnBurst(
            hitX ? (nx === minX ? minX + 14 : maxX + w - 14) : nx + w / 2,
            hitY ? (ny === minY ? minY + 14 : maxY + h - 14) : ny + h / 2,
            8,
            false
          );
          window.CartoonAudio.boing();
        }
      }
    }

    renderParticles();
    requestAnimationFrame(tick);
  }

  // Click Miss Minutes to trigger swirl/fly-out/fly-in!
  actor.addEventListener("click", () => {
    playSwirlStunt();
  });
  actor.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playSwirlStunt();
    }
  });

  // Boot centered!
  snapToCenter(true);
  setTimeout(() => say("Hey y'all! Click me!", 2800), 650);
  requestAnimationFrame(tick);

  return {
    say,
    setMode,
    getMode: () => state,
    playSwirlStunt,
    setTalking(active) {
      actor.classList.toggle("is-talking", active);
      actor.classList.toggle("is-thinking", active);
    },
    forceCornerDash() {
      // Fun surprise: launch DVD mode aimed right toward a corner!
      setMode("dvd");
      const { w, h } = getActorSize();
      const targetCornerRight = Math.random() > 0.5;
      const startX = window.innerWidth / 2 - w / 2;
      const startY = window.innerHeight / 2 - h / 2;
      applyPos(startX, startY, targetCornerRight ? 1 : -1);
      const maxX = window.innerWidth - w - 2;
      const maxY = window.innerHeight - h - 2;
      const destX = targetCornerRight ? maxX : 2;
      const destY = Math.random() > 0.5 ? maxY : 66;
      const dx = destX - startX;
      const dy = destY - startY;
      const len = Math.hypot(dx, dy) || 1;
      vx = (dx / len) * 6.2;
      vy = (dy / len) * 6.2;
      say("GOING FOR THE CORNER!!", 2000);
    },
    confettiBurst(count = 36) {
      spawnBurst(window.innerWidth / 2, window.innerHeight * 0.36, count, true);
    },
  };
})();
