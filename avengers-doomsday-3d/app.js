/* =========================================================
   AVENGERS: DOOMSDAY — Three.js 3D Arcane Plot Map
   Auto-playing timeline + 2x speed + Climax bursts +
   Gaussian blur -> Battleworld focus -> God Emperor Doom
   ========================================================= */
(() => {
  const scenes = window.DoomData.scenes;
  const lands = window.DoomData.lands;

  // DOM refs
  const container = document.getElementById("three-container");
  const fxCanvas = document.getElementById("fx-overlay");
  const fxCtx = fxCanvas.getContext("2d");
  const climaxVignette = document.getElementById("climax-vignette");

  const sceneActEl = document.getElementById("scene-act");
  const sceneTitleEl = document.getElementById("scene-title");
  const sceneDescEl = document.getElementById("scene-desc");
  const sceneMascotsEl = document.getElementById("scene-mascots");
  const climaxBadgeEl = document.getElementById("climax-badge");

  const timelineFill = document.getElementById("timeline-fill");
  const timelineMarkers = document.getElementById("timeline-markers");
  const timelineTrack = document.getElementById("timeline-track");
  const timelineSceneLabel = document.getElementById("timeline-scene-label");
  const timelineStatus = document.getElementById("timeline-status");

  const btnPhaseMovie = document.getElementById("btn-phase-movie");
  const btnPhaseBw = document.getElementById("btn-phase-battleworld");
  const btnPhaseDoom = document.getElementById("btn-phase-doom");
  const btnSurprise = document.getElementById("btn-surprise");
  const btnSound = document.getElementById("btn-sound");

  const btnPrev = document.getElementById("btn-prev");
  const btnPlay = document.getElementById("btn-play");
  const btnNext = document.getElementById("btn-next");
  const btnNextClimax = document.getElementById("btn-next-climax");
  const speedBtns = Array.from(document.querySelectorAll(".speed-btn"));

  const landPinsEl = document.getElementById("land-pins");
  const landCard = document.getElementById("land-card");
  const btnCloseLand = document.getElementById("btn-close-land");
  const landName = document.getElementById("land-name");
  const landThreat = document.getElementById("land-threat");
  const landOdds = document.getElementById("land-odds");
  const landPrediction = document.getElementById("land-prediction");
  const landMascots = document.getElementById("land-mascots");
  const bwHint = document.getElementById("bw-hint");
  const hexToast = document.getElementById("hex-toast");

  // State
  let appMode = "movie"; // 'movie' | 'battleworld' | 'doom'
  let currentIdx = 0;
  let sceneElapsed = 0;
  let isPlaying = true;
  let playbackSpeed = 2; // Default 2x as requested!
  let lastFrame = performance.now();
  let pointerX = 0;
  let pointerY = 0;
  let toastTimer = null;
  let doomAutoRevealTimer = null;
  let hexIdx = 0;

  // FX lightning / particles
  const bolts = [];
  const sparks = [];

  function resizeFx() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCanvas.style.width = `${window.innerWidth}px`;
    fxCanvas.style.height = `${window.innerHeight}px`;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFx();

  function spawnLightning(count = 3, gold = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      const pts = [];
      let x = w * (0.15 + Math.random() * 0.7);
      let y = 0;
      pts.push({ x, y });
      while (y < h) {
        x += (Math.random() - 0.5) * 90;
        y += 38 + Math.random() * 55;
        pts.push({ x, y });
      }
      bolts.push({ pts, life: 1, color: gold ? "#f5d061" : "#00ff88" });
    }
  }

  function spawnSparks(cx, cy, count = 34, gold = false) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 8.5;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 2 + Math.random() * 4.5,
        life: 1,
        decay: 0.018 + Math.random() * 0.02,
        color: i % 3 === 0 || gold ? "#f5d061" : "#00ff88",
      });
    }
  }

  function drawFx() {
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      b.life -= 0.065;
      if (b.life <= 0) {
        bolts.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = b.life;
      fxCtx.strokeStyle = b.color;
      fxCtx.shadowColor = b.color;
      fxCtx.shadowBlur = 22;
      fxCtx.lineWidth = 3.2;
      fxCtx.beginPath();
      b.pts.forEach((p, idx) => (idx === 0 ? fxCtx.moveTo(p.x, p.y) : fxCtx.lineTo(p.x, p.y)));
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.96;
      s.vy *= 0.96;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = s.life;
      fxCtx.fillStyle = s.color;
      fxCtx.shadowColor = s.color;
      fxCtx.shadowBlur = 12;
      fxCtx.beginPath();
      fxCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }
  }

  function showToast(msg, dur = 3400) {
    hexToast.textContent = msg;
    hexToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => hexToast.classList.remove("show"), dur);
  }

  // =========================================================
  // THREE.JS SCENE SETUP
  // =========================================================
  const threeScene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 140);
  camera.position.set(0, 0.4, 9.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xd2ffe8, 0.85);
  threeScene.add(ambientLight);
  const doomPoint = new THREE.PointLight(0x00ff88, 3.2, 40);
  doomPoint.position.set(0, 1.5, 6);
  threeScene.add(doomPoint);
  const goldRim = new THREE.PointLight(0xf5d061, 1.8, 35);
  goldRim.position.set(-4, 3, 4);
  threeScene.add(goldRim);

  // Floating emerald arcane particles
  const pCount = 520;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 44;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 34 - 4;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x00ff88,
    size: 0.11,
    transparent: true,
    opacity: 0.72,
  });
  const particleField = new THREE.Points(pGeo, pMat);
  threeScene.add(particleField);

  // Rotating Doom Arcane Rune Rings behind active card
  const runeGroup = new THREE.Group();
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(3.2, 0.045, 16, 96),
    new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.65 })
  );
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(3.65, 0.03, 12, 80),
    new THREE.MeshBasicMaterial({ color: 0xf5d061, transparent: true, opacity: 0.5, wireframe: true })
  );
  runeGroup.add(ring1, ring2);
  runeGroup.position.set(0, 0, -0.7);
  threeScene.add(runeGroup);

  // Dynamic 3D Card Canvas Texture Generator (with mascot portraits!)
  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawWrapped(c, text, x, y, maxW, lineH) {
    const words = text.split(" ");
    let line = "";
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (c.measureText(test).width > maxW && i > 0) {
        c.fillText(line.trim(), x, cy);
        line = words[i] + " ";
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line.trim()) c.fillText(line.trim(), x, cy);
  }

  async function createCardTexture(sceneObj, index) {
    const cw = 720;
    const ch = 440;
    const cv = document.createElement("canvas");
    cv.width = cw;
    cv.height = ch;
    const c = cv.getContext("2d");

    // Deep emerald glass card background
    const grad = c.createLinearGradient(0, 0, cw, ch);
    if (sceneObj.isClimax) {
      grad.addColorStop(0, "#0b2d1b");
      grad.addColorStop(0.55, "#061d12");
      grad.addColorStop(1, "#2a2007");
    } else {
      grad.addColorStop(0, "#08291a");
      grad.addColorStop(1, "#03120b");
    }
    roundRect(c, 12, 12, cw - 24, ch - 24, 34);
    c.fillStyle = grad;
    c.fill();

    // Glowing border
    c.lineWidth = sceneObj.isClimax ? 9 : 6;
    c.strokeStyle = sceneObj.isClimax ? "#f5d061" : "#00ff88";
    c.shadowColor = sceneObj.isClimax ? "#f5d061" : "#00ff88";
    c.shadowBlur = 22;
    c.stroke();
    c.shadowBlur = 0;

    // Subtle arcane corner arcs
    c.strokeStyle = "rgba(0, 255, 136, 0.28)";
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(cw - 48, 52, 72, Math.PI * 0.6, Math.PI * 1.3);
    c.stroke();

    // Act badge
    c.fillStyle = sceneObj.isClimax ? "#f5d061" : "#00ff88";
    c.font = "800 22px Cinzel, Georgia, serif";
    c.fillText(sceneObj.act, 44, 62);

    // Climax pill
    if (sceneObj.isClimax) {
      roundRect(c, cw - 210, 34, 168, 38, 19);
      c.fillStyle = "#f5d061";
      c.fill();
      c.fillStyle = "#1d1400";
      c.font = "800 20px Fredoka, Arial, sans-serif";
      c.fillText("★ CLIMAX ★", cw - 190, 60);
    }

    // Scene title
    c.fillStyle = "#ffffff";
    c.font = "800 38px Fredoka, Arial, sans-serif";
    c.fillText(sceneObj.title, 44, 118);

    // Description
    c.fillStyle = "#d5f9e6";
    c.font = "700 22px Nunito, Arial, sans-serif";
    drawWrapped(c, sceneObj.desc, 44, 162, cw - 88, 30);

    // Mascot lineup tray at bottom
    roundRect(c, 36, 266, cw - 72, 128, 22);
    c.fillStyle = "rgba(0, 255, 136, 0.08)";
    c.fill();
    c.strokeStyle = "rgba(0, 255, 136, 0.32)";
    c.lineWidth = 2;
    c.stroke();

    const imgs = await Promise.all(sceneObj.cast.map((id) => window.Mascots.loadImage(id)));
    const slotW = (cw - 110) / Math.max(imgs.length, 1);
    imgs.forEach((img, i) => {
      const mx = 55 + slotW * i + slotW / 2;
      const my = 318;
      // Glowing mascot halo
      c.beginPath();
      c.arc(mx, my, 42, 0, Math.PI * 2);
      c.fillStyle = "rgba(4, 24, 15, 0.92)";
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = window.Mascots.get(sceneObj.cast[i]).color || "#00ff88";
      c.stroke();
      if (img) c.drawImage(img, mx - 38, my - 38, 76, 76);

      c.fillStyle = "#ecfff5";
      c.font = "700 15px Fredoka, Arial, sans-serif";
      c.textAlign = "center";
      c.fillText(window.Mascots.get(sceneObj.cast[i]).name, mx, 382);
      c.textAlign = "left";
    });

    // Subtle index watermark
    c.fillStyle = "rgba(0,255,136,0.22)";
    c.font = "900 18px Cinzel, serif";
    c.fillText(`TIMELINE NODE #${index + 1}`, 44, ch - 24);

    const tex = new THREE.CanvasTexture(cv);
    tex.needsUpdate = true;
    return tex;
  }

  // Build 3D Cards arranged along an immersive arc in Z/X space
  const cardMeshes = [];
  const cardGroup = new THREE.Group();
  threeScene.add(cardGroup);

  const cardGeo = new THREE.PlaneGeometry(5.6, 3.42);
  const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(5.66, 3.48, 0.08));

  scenes.forEach((sc, idx) => {
    const placeholderMat = new THREE.MeshBasicMaterial({
      color: 0x062417,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(cardGeo, placeholderMat);
    const angle = (idx / scenes.length) * Math.PI * 2;
    const basePos = new THREE.Vector3(Math.sin(idx * 1.1) * 5.4, Math.cos(idx * 0.9) * 1.1, -idx * 8.2);
    mesh.position.copy(basePos);
    mesh.userData = { index: idx, basePos, angle };

    const edge = new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({
        color: sc.isClimax ? 0xf5d061 : 0x00ff88,
        transparent: true,
        opacity: 0.65,
      })
    );
    mesh.add(edge);
    cardGroup.add(mesh);
    cardMeshes.push(mesh);

    // Paint rich mascot card asynchronously
    createCardTexture(sc, idx).then((tex) => {
      mesh.material = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: idx === 0 ? 1 : 0.72,
        side: THREE.DoubleSide,
      });
    });
  });

  // Glowing emerald path line connecting all 3D plot cards
  const pathPts = cardMeshes.map((m) => m.userData.basePos.clone());
  const pathGeo = new THREE.BufferGeometry().setFromPoints(pathPts);
  const pathLine = new THREE.Line(
    pathGeo,
    new THREE.LineBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.48 })
  );
  cardGroup.add(pathLine);

  // Raycaster so clicking any 3D card jumps straight to it!
  const raycaster = new THREE.Raycaster();
  const mouseNdc = new THREE.Vector2();
  renderer.domElement.addEventListener("click", (e) => {
    if (appMode !== "movie") return;
    mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouseNdc, camera);
    const hits = raycaster.intersectObjects(cardMeshes, false);
    if (hits.length) {
      goToScene(hits[0].object.userData.index, true);
    }
  });

  // =========================================================
  // TIMELINE MARKERS & SCENE HUD
  // =========================================================
  scenes.forEach((sc, idx) => {
    const dot = document.createElement("span");
    dot.className = `tl-dot ${sc.isClimax ? "climax" : ""}`;
    dot.style.left = `${(idx / (scenes.length - 1)) * 100}%`;
    dot.title = sc.title;
    timelineMarkers.appendChild(dot);
  });

  function updateSceneHud() {
    const sc = scenes[currentIdx];
    sceneActEl.textContent = sc.act;
    sceneTitleEl.textContent = sc.title;
    sceneDescEl.textContent = sc.desc;
    sceneMascotsEl.innerHTML = window.Mascots.renderChips(sc.cast);
    climaxBadgeEl.classList.toggle("hidden", !sc.isClimax);
    timelineSceneLabel.textContent = `Scene ${currentIdx + 1} / ${scenes.length} — ${sc.title}`;
  }

  function triggerClimaxEffect() {
    climaxVignette.classList.add("flash");
    setTimeout(() => climaxVignette.classList.remove("flash"), 520);
    spawnLightning(4, true);
    spawnSparks(window.innerWidth / 2, window.innerHeight * 0.45, 42, true);
    window.DoomAudio.climaxHit();
  }

  function goToScene(idx, playSound = false) {
    currentIdx = (idx + scenes.length) % scenes.length;
    sceneElapsed = 0;
    updateSceneHud();

    const sc = scenes[currentIdx];
    if (sc.isClimax) {
      triggerClimaxEffect();
    } else if (playSound) {
      window.DoomAudio.sceneAdvance();
    }
  }

  // =========================================================
  // PHASE SWITCHING: Movie -> Battleworld -> God Emperor Doom
  // =========================================================
  function setAppMode(nextMode) {
    appMode = nextMode;
    clearTimeout(doomAutoRevealTimer);
    document.body.classList.remove("mode-movie", "mode-battleworld", "mode-doom");
    document.body.classList.add(`mode-${nextMode}`);

    btnPhaseMovie.classList.toggle("active", nextMode === "movie");
    btnPhaseBw.classList.toggle("active", nextMode === "battleworld");
    btnPhaseDoom.classList.toggle("active", nextMode === "doom");

    bwHint.classList.toggle("hidden", nextMode !== "battleworld");
    if (nextMode !== "battleworld") landCard.classList.add("hidden");

    if (nextMode === "battleworld") {
      timelineStatus.textContent = "BATTLEWORLD FOCUS";
      window.DoomAudio.portalOpen();
      spawnLightning(3, false);
      spawnSparks(window.innerWidth / 2, window.innerHeight / 2, 48, false);
    } else if (nextMode === "doom") {
      timelineStatus.textContent = "GOD EMPEROR DOOM";
      window.DoomAudio.doomReveal();
      spawnLightning(5, true);
      spawnSparks(window.innerWidth / 2, window.innerHeight * 0.42, 60, true);
    } else {
      timelineStatus.textContent = isPlaying ? `AUTO-PLAYING (${playbackSpeed}×)` : "PAUSED";
    }
  }

  // Build Clickable Battleworld Land Pins
  lands.forEach((land) => {
    const btn = document.createElement("button");
    btn.className = "land-pin";
    btn.type = "button";
    btn.style.left = `${land.x}%`;
    btn.style.top = `${land.y}%`;
    btn.innerHTML = `<span class="pin-orb"></span><span class="pin-tag">${land.name}</span>`;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".land-pin").forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
      landName.textContent = land.name;
      landThreat.textContent = `Threat: ${land.threat}`;
      landOdds.textContent = `Secret Wars Odds: ${land.odds}`;
      landPrediction.textContent = land.prediction;
      landMascots.innerHTML = window.Mascots.renderChips(land.cast);
      landCard.classList.remove("hidden");
      window.DoomAudio.chime();
      spawnSparks(
        btn.getBoundingClientRect().left + 10,
        btn.getBoundingClientRect().top + 10,
        24,
        false
      );
    });
    landPinsEl.appendChild(btn);
  });

  btnCloseLand.addEventListener("click", () => {
    landCard.classList.add("hidden");
    document.querySelectorAll(".land-pin").forEach((el) => el.classList.remove("selected"));
  });

  // =========================================================
  // CONTROLS & SURPRISE ME
  // =========================================================
  btnPhaseMovie.addEventListener("click", () => setAppMode("movie"));
  btnPhaseBw.addEventListener("click", () => setAppMode("battleworld"));
  btnPhaseDoom.addEventListener("click", () => setAppMode("doom"));

  btnPlay.addEventListener("click", () => {
    isPlaying = !isPlaying;
    btnPlay.textContent = isPlaying ? "⏸" : "▶";
    timelineStatus.textContent = isPlaying ? `AUTO-PLAYING (${playbackSpeed}×)` : "PAUSED";
  });

  btnPrev.addEventListener("click", () => {
    setAppMode("movie");
    goToScene(currentIdx - 1, true);
  });

  btnNext.addEventListener("click", () => {
    setAppMode("movie");
    goToScene(currentIdx + 1, true);
  });

  btnNextClimax.addEventListener("click", () => {
    setAppMode("movie");
    for (let step = 1; step <= scenes.length; step++) {
      const idx = (currentIdx + step) % scenes.length;
      if (scenes[idx].isClimax) {
        goToScene(idx, true);
        return;
      }
    }
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playbackSpeed = Number(btn.dataset.speed) || 1;
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (appMode === "movie") {
        timelineStatus.textContent = isPlaying ? `AUTO-PLAYING (${playbackSpeed}×)` : "PAUSED";
      }
      window.DoomAudio.chime();
    });
  });

  timelineTrack.addEventListener("click", (e) => {
    const r = timelineTrack.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setAppMode("movie");
    goToScene(Math.round(frac * (scenes.length - 1)), true);
  });

  btnSound.addEventListener("click", () => {
    const on = window.DoomAudio.toggle();
    btnSound.textContent = on ? "🔊" : "🔇";
    btnSound.setAttribute("aria-pressed", String(on));
  });

  btnSurprise.addEventListener("click", () => {
    window.DoomAudio.hexBurst();
    spawnLightning(5, Math.random() > 0.45);
    spawnSparks(window.innerWidth / 2, window.innerHeight * 0.42, 52, true);
    const prophecy = window.DoomData.hexProphecies[hexIdx % window.DoomData.hexProphecies.length];
    hexIdx += 1;
    showToast(prophecy, 3800);

    const roll = hexIdx % 3;
    if (roll === 0) {
      setAppMode("doom");
    } else if (roll === 1) {
      setAppMode("battleworld");
      // Auto-select a random land prediction!
      const pins = document.querySelectorAll(".land-pin");
      if (pins.length) pins[Math.floor(Math.random() * pins.length)].click();
    } else {
      setAppMode("movie");
      const climaxes = scenes.map((s, i) => (s.isClimax ? i : -1)).filter((i) => i >= 0);
      goToScene(climaxes[Math.floor(Math.random() * climaxes.length)], true);
    }
  });

  document.addEventListener("pointermove", (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    resizeFx();
  });

  // =========================================================
  // MAIN 60FPS ANIMATION LOOP
  // =========================================================
  const targetCam = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(80, now - lastFrame);
    lastFrame = now;
    const t = now * 0.001;

    // Auto-play movie sequencer (2x default!)
    if (appMode === "movie" && isPlaying) {
      const sc = scenes[currentIdx];
      sceneElapsed += dt * playbackSpeed;
      const overallProgress = ((currentIdx + Math.min(1, sceneElapsed / sc.duration)) / scenes.length) * 100;
      timelineFill.style.width = `${overallProgress}%`;

      if (sceneElapsed >= sc.duration) {
        if (currentIdx === scenes.length - 1) {
          // Movie ends -> transition cleanly to Battleworld focus -> then God Emperor Doom!
          setAppMode("battleworld");
          showToast("🌍 Battleworld is in focus! Click any land — or await God Emperor Doom...", 4200);
          doomAutoRevealTimer = setTimeout(() => {
            if (appMode === "battleworld") {
              setAppMode("doom");
              showToast("👑 God Emperor Doom has claimed the throne! Click 'Battleworld' anytime to explore lands.", 4400);
            }
          }, 5200);
        } else {
          goToScene(currentIdx + 1, false);
        }
      }
    }

    // Smooth 3D camera glide toward active scene card
    const activeMesh = cardMeshes[currentIdx];
    const ap = activeMesh.userData.basePos;
    const isClimax = scenes[currentIdx].isClimax;
    const zoomDist = isClimax ? 6.95 : 8.1;

    targetCam.set(
      ap.x + pointerX * 0.65,
      ap.y + 0.25 - pointerY * 0.45,
      ap.z + zoomDist
    );
    camera.position.lerp(targetCam, 0.065);
    lookTarget.set(ap.x, ap.y, ap.z);
    camera.lookAt(lookTarget);

    // Move & spin Doom Rune Rings behind the active card
    runeGroup.position.lerp(new THREE.Vector3(ap.x, ap.y, ap.z - 0.55), 0.08);
    ring1.rotation.z += isClimax ? 0.028 : 0.011;
    ring2.rotation.z -= isClimax ? 0.021 : 0.008;
    const ringScale = isClimax ? 1.15 + Math.sin(t * 6) * 0.06 : 1 + Math.sin(t * 2) * 0.02;
    runeGroup.scale.setScalar(ringScale);

    // Card gentle float & active highlight
    cardMeshes.forEach((m, idx) => {
      const active = idx === currentIdx;
      const targetScale = active ? (scenes[idx].isClimax ? 1.1 : 1.04) : 0.86;
      const curS = m.scale.x + (targetScale - m.scale.x) * 0.08;
      m.scale.setScalar(curS);
      m.position.y = m.userData.basePos.y + Math.sin(t * 1.6 + idx) * (active ? 0.14 : 0.08);
      m.rotation.y = Math.sin(t * 0.6 + idx) * (active ? 0.055 : 0.14) + pointerX * 0.06;
      if (m.material && m.material.opacity !== undefined) {
        const targetOp = active ? 1 : 0.42;
        m.material.opacity += (targetOp - m.material.opacity) * 0.08;
      }
    });

    particleField.rotation.y += 0.0009;
    particleField.position.y = Math.sin(t * 0.4) * 0.4;

    renderer.render(threeScene, camera);
    drawFx();
  }

  // Boot!
  updateSceneHud();
  timelineStatus.textContent = `AUTO-PLAYING (${playbackSpeed}×)`;
  requestAnimationFrame(animate);
})();
