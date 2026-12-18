/* =========================================================
   For Mwalimu — Silent, Calm Buildup -> Climax Date Reveal
   Zero SFX. Zero loud reactions on Q1–Q5.
   Full celebration blossoms only when the date emerges!
   ========================================================= */
(() => {
  const QUESTIONS = [
    {
      tag: "Slide 01 • Biology",
      icon: "🧬",
      text: "Excuse me Mwalimu, kwani lungs zangu zimepewa suspension? Ju ukipita tu hivi respiration yangu inashindwa ni lesson gani.",
      sub: "Hii si asthma, ni wewe tu.",
      detail: "Heart rate: 142 bpm. Hypothesis: uko tu sawa sana.",
      a: "Yeah, sawa",
      b: "Wacha jokes",
    },
    {
      tag: "Slide 02 • Chemistry",
      icon: "⚗️",
      text: "Wewe ni reagent ya upendo — ukikaribia tu, roho yangu inalipuka kama Coca-Cola na Mentos kwa canteen.",
      sub: "Zero goggles zinaweza zuia hii chemistry.",
      detail: "Warning: Hii reaction iko hot kuliko mandazi ya saa nne.",
      a: "Yeah, uko serious?",
      b: "Haya next",
    },
    {
      tag: "Slide 03 • Physics",
      icon: "🍎",
      text: "Kwani marks zangu zote zimeenda wapi? Oh, ziko kwa macho yako. Hata Newton angekua mwanafunzi wako angeanguka CAT 1.",
      sub: "Hii gravity haiko kwa syllabus.",
      detail: "F = m × tabasamu yako.",
      a: "Yeah, okay",
      b: "Umeenda sana 😂",
    },
    {
      tag: "Slide 04 • Campus Life",
      icon: "📚",
      text: "Bila wewe, maisha yangu ni lab report ya 'ERROR: NO CONCLUSION.' Hata HELB ikichelewa, wewe ndio investment yangu ya maisha.",
      sub: "Sijali syllabus, najali wewe.",
      detail: "Teacher's remark: Uko na 100/100 kwa roho yangu.",
      a: "Yeah, smooth",
      b: "Maliza story",
    },
    {
      tag: "Slide 05 • Final Exam",
      icon: "♡",
      text: "Sasa Mwalimu wacha tukue real… weka red pen chini, achana na marking scheme — twende chipo mwitu ama coffee date?",
      sub: "Hakuna homework. Ni mimi na wewe tu.",
      detail: "P.S. Nilikaa chini nika-code hii yote ju unastahili effort.",
      a: "Yeah, show me",
      b: "Okay, let's see",
    },
  ];

  const NO_TAUNTS = [
    "Aje sasa Mwalimu?",
    "That button seems shy.",
    "Try the pink one instead.",
    "Still thinking?",
  ];

  let idx = 0;
  let chosenVibe = "Coffee & Laughs";
  let noDodges = 0;
  let yesScale = 1;

  // DOM
  const counterEl = document.getElementById("counter");
  const progressFill = document.getElementById("progress-fill");
  const quizStage = document.getElementById("quiz-stage");
  const qTag = document.getElementById("q-tag");
  const qIcon = document.getElementById("q-icon");
  const qText = document.getElementById("q-text");
  const qSub = document.getElementById("q-sub");
  const qDetail = document.getElementById("q-detail");
  const btnA = document.getElementById("btn-a");
  const btnB = document.getElementById("btn-b");

  const revealBeat = document.getElementById("reveal-beat");
  const dateStage = document.getElementById("date-stage");
  const dateDay = document.getElementById("date-day");
  const dateTime = document.getElementById("date-time");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const noNote = document.getElementById("no-note");

  const modal = document.getElementById("receipt-modal");
  const receiptText = document.getElementById("receipt-text");
  const canvas = document.getElementById("climax-canvas");
  const ctx = canvas.getContext("2d");

  // Default day to upcoming Saturday
  const now = new Date();
  const toSat = (6 - now.getDay() + 7) % 7 || 7;
  dateDay.value = new Date(now.getTime() + toSat * 86400000).toISOString().slice(0, 10);

  // Render quiet question — ZERO reactions!
  function renderQ() {
    const q = QUESTIONS[idx];
    qTag.textContent = q.tag;
    qIcon.textContent = q.icon || "♡";
    qText.textContent = q.text;
    qSub.textContent = q.sub;
    qDetail.textContent = q.detail || "";
    btnA.textContent = q.a;
    btnB.textContent = q.b;
    counterEl.textContent = `${idx + 1} / ${QUESTIONS.length}`;
    progressFill.style.width = `${((idx + 1) / QUESTIONS.length) * 100}%`;
  }

  function advance() {
    if (idx < QUESTIONS.length - 1) {
      // Quiet, clean fade transition only — save the fireworks for the climax!
      quizStage.classList.add("fading");
      setTimeout(() => {
        idx += 1;
        renderQ();
        quizStage.classList.remove("fading");
      }, 220);
    } else {
      // Pause beat -> THEN THE CLIMAX!
      quizStage.classList.add("hidden");
      revealBeat.classList.remove("hidden");
      setTimeout(triggerClimax, 1150);
    }
  }

  btnA.addEventListener("click", advance);
  btnB.addEventListener("click", advance);

  // =========================================================
  // CLIMAX CONFETTI & PETAL BURST (Visual Only, No SFX)
  // =========================================================
  const petals = [];
  let animating = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function spawnBurst(cx, cy, count = 80) {
    const colors = ["#e05378", "#f28aa7", "#e9b44c", "#2f6f4e", "#ffd6e0", "#b7e4c7"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 10;
      petals.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.008 + Math.random() * 0.007,
      });
    }
    if (!animating) {
      animating = true;
      requestAnimationFrame(draw);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rot += p.vr;
      p.life -= p.decay;
      if (p.life <= 0) {
        petals.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (petals.length > 0) {
      requestAnimationFrame(draw);
    } else {
      animating = false;
    }
  }

  function triggerClimax() {
    revealBeat.classList.add("hidden");
    document.body.classList.add("climax");
    counterEl.textContent = "Unlocked";
    dateStage.classList.remove("hidden");
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 110);
    setTimeout(() => spawnBurst(window.innerWidth * 0.25, window.innerHeight * 0.35, 55), 260);
    setTimeout(() => spawnBurst(window.innerWidth * 0.75, window.innerHeight * 0.35, 55), 420);
  }

  // Vibe chips
  document.querySelectorAll(".vibe").forEach((v) =>
    v.addEventListener("click", () => {
      document.querySelectorAll(".vibe").forEach((x) => x.classList.remove("active"));
      v.classList.add("active");
      chosenVibe = v.dataset.vibe;
    })
  );

  // Subtle runaway No button
  function dodge() {
    noDodges += 1;
    btnNo.style.transform = `translate(${(Math.random() - 0.5) * 140}px, ${(Math.random() - 0.5) * 44}px)`;
    yesScale = Math.min(1.28, yesScale + 0.05);
    btnYes.style.transform = `scale(${yesScale})`;
    noNote.textContent = NO_TAUNTS[noDodges % NO_TAUNTS.length];
  }
  btnNo.addEventListener("mouseenter", dodge);
  btnNo.addEventListener("click", dodge);

  // Confirm Date -> Extra confetti burst + receipt!
  let summary = "";
  btnYes.addEventListener("click", () => {
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 95);
    summary =
`It's a date, Mwalimu.
Day:  ${dateDay.value || "This Saturday"}
Time: ${dateTime.value || "17:30"}
Plan: ${chosenVibe}`;
    receiptText.textContent = summary;
    modal.classList.remove("hidden");
  });

  document.getElementById("btn-copy").addEventListener("click", (e) => {
    navigator.clipboard?.writeText(summary).catch(() => {});
    e.currentTarget.textContent = "Copied";
    setTimeout(() => (e.currentTarget.textContent = "Copy for WhatsApp"), 1800);
  });

  document.getElementById("btn-close").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  renderQ();
})();
