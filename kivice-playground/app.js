/* =========================================================
   @KIVICE — Interactive Index Playground Engine
   Scramble hovers, RLHF bio easter egg, floating previews,
   3-color swatches, view-transition theme wipe, Cmd+K!
   ========================================================= */
(() => {
  const html = document.documentElement;
  const toastEl = document.getElementById("toast");
  const sparkCanvas = document.getElementById("spark-canvas");
  const ctx = sparkCanvas.getContext("2d");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  // Spark particle burst
  const sparks = [];
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sparkCanvas.width = window.innerWidth * dpr;
    sparkCanvas.height = window.innerHeight * dpr;
    sparkCanvas.style.width = `${window.innerWidth}px`;
    sparkCanvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function burst(x, y, count = 18) {
    const accent = getComputedStyle(html).getPropertyValue("--accent").trim() || "#10b981";
    const pop = getComputedStyle(html).getPropertyValue("--accent-pop").trim() || "#f97316";
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 6;
      sparks.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.5,
        r: 2 + Math.random() * 3.5,
        life: 1,
        color: i % 2 === 0 ? accent : pop,
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.18;
      s.life -= 0.032;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Live EAT (UTC+3) clock
  const clockEl = document.getElementById("eat-clock");
  function tickClock() {
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Nairobi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      clockEl.textContent = `${fmt.format(new Date())} EAT`;
    } catch {
      clockEl.textContent = new Date().toTimeString().slice(0, 8) + " EAT";
    }
  }
  tickClock();
  setInterval(tickClock, 1000);

  // Accent Swatch Switcher (saved in localStorage)
  const swatches = Array.from(document.querySelectorAll(".swatch"));
  function setAccent(accent) {
    html.setAttribute("data-accent", accent);
    swatches.forEach((b) => b.classList.toggle("active", b.dataset.accent === accent));
    try { localStorage.setItem("kivice-play-accent", accent); } catch {}
    showToast(`Accent switched → ${accent}`);
  }
  swatches.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      setAccent(btn.dataset.accent);
      burst(e.clientX, e.clientY, 16);
    })
  );
  try {
    const savedAccent = localStorage.getItem("kivice-play-accent");
    if (savedAccent) {
      html.setAttribute("data-accent", savedAccent);
      swatches.forEach((b) => b.classList.toggle("active", b.dataset.accent === savedAccent));
    }
  } catch {}

  // Theme Toggle with Circular View-Transition Ripple
  const btnTheme = document.getElementById("btn-theme");
  function toggleTheme(e) {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const apply = () => html.setAttribute("data-theme", next);

    if (!document.startViewTransition || !e) {
      apply();
      return;
    }
    const x = e.clientX ?? window.innerWidth - 40;
    const y = e.clientY ?? 30;
    const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
        { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  }
  btnTheme.addEventListener("click", toggleTheme);

  // Math / Debug Inspector Grid toggle
  const btnGrid = document.getElementById("btn-grid");
  const coordsEl = document.getElementById("debug-coords");
  function toggleGrid() {
    const on = document.body.classList.toggle("grid-on");
    btnGrid.classList.toggle("active", on);
    showToast(on ? "Debug Grid ON" : "Debug Grid OFF");
  }
  btnGrid.addEventListener("click", toggleGrid);
  document.addEventListener("pointermove", (e) => {
    if (document.body.classList.contains("grid-on")) {
      coordsEl.textContent = `x: ${String(Math.round(e.clientX)).padStart(4, "0")} | y: ${String(Math.round(e.clientY)).padStart(4, "0")}`;
    }
  });

  // Monospace Scramble-Decode Hover
  const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#/*+-";
  function attachScramble(el) {
    const original = el.dataset.scramble || el.textContent.trim();
    let timer = null;
    el.addEventListener("mouseenter", () => {
      let frame = 0;
      clearInterval(timer);
      timer = setInterval(() => {
        const out = original
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < frame / 2) return original[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");
        el.textContent = out;
        frame += 1;
        if (frame >= original.length * 2 + 2) {
          el.textContent = original;
          clearInterval(timer);
        }
      }, 24);
    });
  }
  document.querySelectorAll("[data-scramble]").forEach(attachScramble);

  // Magnetic pull on buttons
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });

  // RLHF Bio Easter Egg
  const BIOS = [
    { ver: "v1.0 (Honest)", tok: "42 tokens • 0.12s", text: "I turn messy real-world problems into clean code—across TypeScript, Flutter, and Python—while stress-testing AI models so they hallucinate less than your favorite group chat." },
    { ver: "v1.1 (Dramatic)", tok: "39 tokens • 0.08s", text: "Forged in late-night calculus lectures in Kirinyaga, I ship mobile apps, interrogate rogue LLMs, and respectfully glare at unhandled exceptions until they apologize." },
    { ver: "v2.0 (Mildly Unhinged)", tok: "44 tokens • 0.05s", text: "I definitely never test in production, my regex always works on the first try, and I personally trained every AI model to stop recommending jQuery in 2026." },
    { ver: "v9.9 (Hallucinated)", tok: "51 tokens • 0.02s", text: "I invented semicolons in 1994, solved P = NP during a coffee break, and currently manage 14 billion Flutter widgets using pure positive energy." },
  ];
  let bioIdx = 0;
  let upCount = 12;
  const bioVer = document.getElementById("bio-version");
  const bioTok = document.getElementById("bio-tokens");
  const bioText = document.getElementById("bio-text");
  const upEl = document.getElementById("up-count");
  const rlhfNote = document.getElementById("rlhf-note");

  document.getElementById("btn-thumbs-up").addEventListener("click", (e) => {
    upCount += 1;
    upEl.textContent = upCount;
    rlhfNote.textContent = "Logged! Reward signal +1.0 ✓";
    burst(e.clientX, e.clientY, 20);
  });

  document.getElementById("btn-thumbs-down").addEventListener("click", () => {
    bioIdx = (bioIdx + 1) % BIOS.length;
    const b = BIOS[bioIdx];
    bioVer.textContent = b.ver;
    bioTok.textContent = b.tok;
    bioText.textContent = b.text;
    rlhfNote.textContent = "Re-sampled response!";
  });

  // Copy Email
  const btnCopy = document.getElementById("btn-copy-email");
  btnCopy.addEventListener("click", (e) => {
    navigator.clipboard?.writeText("hello@kivice.github.io").catch(() => {});
    btnCopy.textContent = "Copied! ✓";
    burst(e.clientX, e.clientY, 22);
    showToast("Email copied to clipboard");
    setTimeout(() => (btnCopy.textContent = "Copy Email"), 1800);
  });

  // Projects Index + Floating Preview Card
  const PROJECTS = [
    { num: "01", title: "Ubaridi", stack: "Flutter / Python / API", year: "2026", tag: "MOBILE", art: "[ UBARIDI • APP ]", desc: "Real-world mobile app engineered for reliability and crisp user experience." },
    { num: "02", title: "WiFi Billing System", stack: "FastAPI / Postgres / RADIUS", year: "2026", tag: "SYSTEMS", art: "[ CAPTIVE • M-PESA ]", desc: "Four-plane hotspot billing architecture with Daraja STK, double-entry ledger & FreeRADIUS." },
    { num: "03", title: "LLM Evaluation Suite", stack: "RLHF / QA / Python", year: "2025", tag: "AI EVAL", art: "[ QA • RUBRIC ]", desc: "Structured multimodal evaluation workflows catching subtle reasoning & hallucination bugs." },
    { num: "04", title: "Kivice Index v2", stack: "HTML / CSS / JS", year: "2026", tag: "WEB", art: "[ @KIVICE • INDEX ]", desc: "This minimal editorial index enhanced with hidden micro-interactions and live color themes." },
  ];

  const listEl = document.getElementById("project-list");
  const floater = document.getElementById("preview-floater");
  const pfTag = document.getElementById("pf-tag");
  const pfYear = document.getElementById("pf-year");
  const pfArt = document.getElementById("pf-art");
  const pfDesc = document.getElementById("pf-desc");

  PROJECTS.forEach((p) => {
    const row = document.createElement("div");
    row.className = "index-row";
    row.innerHTML = `
      <span class="row-num mono">${p.num}</span>
      <span class="row-title" data-scramble="${p.title}">${p.title}</span>
      <span class="row-stack mono">${p.stack}</span>
      <span class="row-year mono">${p.year}</span>
    `;
    attachScramble(row.querySelector(".row-title"));
    row.addEventListener("pointerenter", () => {
      pfTag.textContent = p.tag;
      pfYear.textContent = p.year;
      pfArt.textContent = p.art;
      pfDesc.textContent = p.desc;
      floater.classList.add("show");
    });
    row.addEventListener("pointermove", (e) => {
      const fx = Math.min(window.innerWidth - 280, e.clientX + 20);
      const fy = Math.min(window.innerHeight - 230, e.clientY - 40);
      floater.style.left = `${fx}px`;
      floater.style.top = `${fy}px`;
    });
    row.addEventListener("pointerleave", () => floater.classList.remove("show"));
    row.addEventListener("click", (e) => {
      burst(e.clientX, e.clientY, 16);
      showToast(`Previewed ${p.title}`);
    });
    listEl.appendChild(row);
  });

  // Mini RLHF Evaluation Game
  const EVALS = [
    {
      prompt: 'Prompt: "Explain recursion in one sentence."',
      a: "Recursion is a function that solves a big problem by calling itself on a smaller version until it hits a base case.",
      b: "Recursion is when you put a dictionary inside a microwave and hope Python prints a bagel.",
      correct: "a",
    },
    {
      prompt: 'Prompt: "Best way to fix a production database bug?"',
      a: "Drop the table immediately so there are zero bugs left in the data.",
      b: "Reproduce safely in staging, inspect logs/transactions, apply a targeted migration, and verify with tests.",
      correct: "b",
    },
    {
      prompt: 'Prompt: "Why is idempotency important for payments?"',
      a: "So duplicate callbacks or retries never double-charge or double-fulfill the same order.",
      b: "Because idempotency is a cool word that makes JSON load 20% faster.",
      correct: "a",
    },
  ];
  let evalIdx = 0;
  let score = 0;
  let answered = false;

  const evalPrompt = document.getElementById("eval-prompt");
  const evalA = document.getElementById("eval-a");
  const evalB = document.getElementById("eval-b");
  const evalFeedback = document.getElementById("eval-feedback");
  const evalScore = document.getElementById("eval-score");

  function renderEval() {
    const q = EVALS[evalIdx];
    answered = false;
    evalPrompt.textContent = q.prompt;
    evalA.textContent = `A) ${q.a}`;
    evalB.textContent = `B) ${q.b}`;
    evalA.className = "eval-choice";
    evalB.className = "eval-choice";
    evalFeedback.textContent = "Pick the stronger AI response (like RLHF).";
  }

  [evalA, evalB].forEach((btn) =>
    btn.addEventListener("click", (e) => {
      if (answered) return;
      answered = true;
      const pick = btn.dataset.pick;
      const q = EVALS[evalIdx];
      if (pick === q.correct) {
        score += 1;
        btn.classList.add("correct");
        evalFeedback.textContent = "✓ Spot on! Good human preference signal.";
        burst(e.clientX, e.clientY, 20);
      } else {
        btn.classList.add("wrong");
        (q.correct === "a" ? evalA : evalB).classList.add("correct");
        evalFeedback.textContent = "✗ Haha, that one hallucinated—nice try!";
      }
      evalScore.textContent = `Score: ${Math.min(score, EVALS.length)} / ${EVALS.length}`;
    })
  );

  document.getElementById("btn-next-eval").addEventListener("click", () => {
    evalIdx = (evalIdx + 1) % EVALS.length;
    if (evalIdx === 0) score = 0;
    renderEval();
    evalScore.textContent = `Score: ${score} / ${EVALS.length}`;
  });
  renderEval();

  // Surprise Me button (cycles accent + sparks + toggles fun states!)
  document.getElementById("btn-surprise").addEventListener("click", (e) => {
    const accents = ["mint", "cobalt", "tangerine"];
    const cur = html.getAttribute("data-accent");
    const next = accents[(accents.indexOf(cur) + 1) % accents.length];
    setAccent(next);
    burst(e.clientX, e.clientY, 32);
    if (Math.random() > 0.5) toggleGrid();
  });

  // Scroll-linked active index rail
  const railItems = Array.from(document.querySelectorAll(".rail-item"));
  const sections = railItems.map((a) => document.getElementById(a.dataset.target));
  window.addEventListener("scroll", () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let activeId = sections[0]?.id;
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= y) activeId = sec.id;
    });
    railItems.forEach((a) => a.classList.toggle("active", a.dataset.target === activeId));
  });

  // Cmd+K Command Palette
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");

  const COMMANDS = [
    { label: "Toggle Light / Dark Ripple", hint: "theme", run: () => toggleTheme() },
    { label: "Switch Accent → Signal Mint", hint: "mint", run: () => setAccent("mint") },
    { label: "Switch Accent → Cobalt Ink", hint: "cobalt", run: () => setAccent("cobalt") },
    { label: "Switch Accent → Tangerine Pop", hint: "tangerine", run: () => setAccent("tangerine") },
    { label: "Toggle Math / Debug Grid", hint: "grid", run: toggleGrid },
    { label: "Trigger RLHF Bio Rewrite", hint: "bio", run: () => document.getElementById("btn-thumbs-down").click() },
    { label: "Jump to 02 / Projects", hint: "work", run: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to 04 / Sandbox", hint: "lab", run: () => document.getElementById("sandbox").scrollIntoView({ behavior: "smooth" }) },
  ];

  function renderCmds(filter = "") {
    const q = filter.trim().toLowerCase();
    cmdList.innerHTML = "";
    COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q)).forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "cmd-item";
      btn.type = "button";
      btn.innerHTML = `<span>${c.label}</span><span class="mono muted">${c.hint}</span>`;
      btn.addEventListener("click", () => {
        c.run();
        closeCmd();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmd() {
    cmdBackdrop.classList.remove("hidden");
    cmdInput.value = "";
    renderCmds();
    setTimeout(() => cmdInput.focus(), 20);
  }
  function closeCmd() {
    cmdBackdrop.classList.add("hidden");
  }

  document.getElementById("btn-cmd").addEventListener("click", openCmd);
  cmdBackdrop.addEventListener("click", (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });
  cmdInput.addEventListener("input", () => renderCmds(cmdInput.value));
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdBackdrop.classList.contains("hidden") ? openCmd() : closeCmd();
    } else if (e.key === "Escape") {
      closeCmd();
    }
  });
})();
