/* =========================================================
   MISS MINUTES RAGEBOT — App Controller
   ========================================================= */
(() => {
  const chatLog = document.getElementById("chat-log");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const rageModeSelect = document.getElementById("rage-mode");
  const hallucinationEl = document.getElementById("hallucination-pct");
  const surpriseToast = document.getElementById("surprise-toast");

  const btnDvd = document.getElementById("btn-dvd");
  const btnSurprise = document.getElementById("btn-surprise");
  const btnSound = document.getElementById("btn-sound");
  const btnClear = document.getElementById("btn-clear");
  const btnSwirl = document.getElementById("btn-swirl");
  const btnWalk = document.getElementById("btn-walk");
  const promptChips = document.getElementById("prompt-chips");

  let isResponding = false;
  let toastTimer = null;
  let idleDvdTimer = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Minimal safe formatting for **bold** and `code`
  function formatMessage(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, '<code style="background:#ffe4cc;padding:1px 5px;border-radius:6px;border:1.5px solid #2a1200;">$1</code>');
  }

  function showToast(text, duration = 3200) {
    surpriseToast.textContent = text;
    surpriseToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => surpriseToast.classList.remove("show"), duration);
  }

  function scrollBottom() {
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function addMessage(role, text, meta = null) {
    const row = document.createElement("div");
    row.className = `msg ${role}`;

    const label = document.createElement("div");
    label.className = "msg-label";
    label.textContent = role === "user" ? "You" : "Miss Minutes";
    row.appendChild(label);

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.innerHTML = formatMessage(text);
    row.appendChild(bubble);

    if (meta) {
      const metaRow = document.createElement("div");
      metaRow.className = "msg-meta";

      const conf = document.createElement("span");
      conf.className = "meta-tag confidence";
      conf.textContent = `Confidence: ${meta.confidence}`;
      metaRow.appendChild(conf);

      const acc = document.createElement("span");
      acc.className = "meta-tag";
      acc.textContent = `Accuracy: ${meta.accuracy}`;
      metaRow.appendChild(acc);

      const src = document.createElement("span");
      src.className = "meta-tag";
      src.textContent = meta.source;
      metaRow.appendChild(src);

      row.appendChild(metaRow);
    }

    chatLog.appendChild(row);
    scrollBottom();
    return { row, bubble };
  }

  function addTypingIndicator() {
    const row = document.createElement("div");
    row.className = "msg bot";
    const label = document.createElement("div");
    label.className = "msg-label";
    label.textContent = "Miss Minutes is fabricating nonsense...";
    row.appendChild(label);

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    row.appendChild(bubble);

    chatLog.appendChild(row);
    scrollBottom();
    return row;
  }

  function resetIdleTimer() {
    clearTimeout(idleDvdTimer);
    // Gently auto-launch DVD screensaver after 45s of total inactivity
    idleDvdTimer = setTimeout(() => {
      if (!isResponding && window.MascotEngine.getMode() === "center") {
        window.MascotEngine.setMode("dvd");
      }
    }, 45000);
  }

  function sendPrompt(rawText) {
    const text = rawText.trim();
    if (!text || isResponding) return;

    resetIdleTimer();
    isResponding = true;
    chatInput.value = "";
    window.CartoonAudio.send();
    addMessage("user", text);

    const mode = rageModeSelect.value;
    const reply = window.RageBrain.generateReply(text, mode);
    hallucinationEl.textContent = reply.hallucinationPct;

    // Miss Minutes hops off center and walks around the background while responding!
    const wasDvd = window.MascotEngine.getMode() === "dvd";
    if (!wasDvd) {
      window.MascotEngine.setMode("walk");
    }
    window.MascotEngine.setTalking(true);
    window.MascotEngine.say("Oh honey, I'm coming for you...", 1800);

    const typingRow = addTypingIndicator();

    // Brief comedic "thinking" pause while she walks around
    setTimeout(() => {
      typingRow.remove();
      const { row, bubble } = addMessage("bot", "");
      let i = 0;
      const total = reply.text.length;
      const chunk = total > 180 ? 4 : 3;

      const timer = setInterval(() => {
        i = Math.min(total, i + chunk);
        bubble.innerHTML = formatMessage(reply.text.slice(0, i));
        scrollBottom();
        if (i % 9 === 0) window.CartoonAudio.replyBlip();

        if (i >= total) {
          clearInterval(timer);
          // Append fake confidence / source badges
          const metaRow = document.createElement("div");
          metaRow.className = "msg-meta";
          metaRow.innerHTML = `
            <span class="meta-tag confidence">Confidence: ${reply.confidence}</span>
            <span class="meta-tag">Accuracy: ${reply.accuracy}</span>
            <span class="meta-tag">${escapeHtml(reply.source)}</span>
          `;
          row.appendChild(metaRow);
          scrollBottom();

          // Finish responding — stop talking and return to spotlight after a beat
          window.MascotEngine.setTalking(false);
          setTimeout(() => {
            if (!isResponding && window.MascotEngine.getMode() === "walk") {
              window.MascotEngine.setMode("center");
            }
          }, 900);
          isResponding = false;
          resetIdleTimer();
        }
      }, 24);
    }, 950);
  }

  // Event listeners
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendPrompt(chatInput.value);
  });

  promptChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    sendPrompt(chip.dataset.prompt || chip.textContent);
  });

  btnDvd.addEventListener("click", () => {
    resetIdleTimer();
    const current = window.MascotEngine.getMode();
    window.MascotEngine.setMode(current === "dvd" ? "center" : "dvd");
  });

  btnSwirl.addEventListener("click", () => {
    resetIdleTimer();
    window.MascotEngine.playSwirlStunt();
  });

  btnWalk.addEventListener("click", () => {
    resetIdleTimer();
    const current = window.MascotEngine.getMode();
    if (current === "walk") {
      window.MascotEngine.setMode("center");
    } else {
      window.MascotEngine.setMode("walk");
      window.MascotEngine.say("Just stretchin' my clock legs!", 2000);
      window.CartoonAudio.pop();
    }
  });

  btnSound.addEventListener("click", () => {
    const on = window.CartoonAudio.toggle();
    btnSound.textContent = on ? "🔊" : "🔇";
    btnSound.setAttribute("aria-pressed", String(on));
  });

  btnClear.addEventListener("click", () => {
    chatLog.innerHTML = "";
    window.CartoonAudio.pop();
    window.MascotEngine.say("Timeline wiped! Still my fault? Never!", 2200);
    addMessage(
      "bot",
      "Clean slate, sug'r! Ask me **literally anything** and I promise to give you the most confidently wrong answer you've heard all week.",
      { confidence: "132%", accuracy: "0.0%", source: "Source: Trust me" }
    );
  });

  // Surprise Me button — random chaos!
  let surpriseIdx = 0;
  btnSurprise.addEventListener("click", () => {
    resetIdleTimer();
    window.CartoonAudio.surprise();
    const roll = surpriseIdx % 4;
    surpriseIdx += 1;

    if (roll === 0) {
      // Aim straight at a DVD corner!
      window.MascotEngine.forceCornerDash();
      showToast("💿 Corner-dash launched! Watch the edges!");
    } else if (roll === 1) {
      // Wild swirl stunt + confetti burst + fake fact
      window.MascotEngine.playSwirlStunt();
      window.MascotEngine.confettiBurst(38);
      showToast(window.RageBrain.randomSurpriseFact());
    } else if (roll === 2) {
      // Drops an unhinged unsolicited ragebait message straight into chat
      const fact = window.RageBrain.randomSurpriseFact();
      addMessage("bot", `**UNSOLICITED UPDATE:** ${fact} I will be taking **zero** follow-up questions.`, {
        confidence: "147%",
        accuracy: "0.0%",
        source: "Verified by: A haunted toaster",
      });
      window.MascotEngine.say("You're welcome for that!", 2000);
      showToast("🚨 Breaking Hallucination dropped in chat!");
    } else {
      // Confetti party + walk lap
      window.MascotEngine.setMode("walk");
      window.MascotEngine.confettiBurst(50);
      window.MascotEngine.say("Victory lap for being wrong!", 2400);
      showToast("🎉 Random victory lap initiated!");
      setTimeout(() => {
        if (!isResponding && window.MascotEngine.getMode() === "walk") {
          window.MascotEngine.setMode("center");
        }
      }, 4200);
    }
  });

  // Greeting message on load
  addMessage(
    "bot",
    "Well hey y'all! I'm **Miss Minutes**, your 100% confident, 0% accurate orange clock chatbot. Ask me a math question, argue with me, click me to **swirl & fly around**, or smash **DVD Bounce** to chase the corners!",
    { confidence: "118%", accuracy: "0.1%", source: "Source: I made it up in 1923" }
  );

  resetIdleTimer();
  document.addEventListener("pointerdown", resetIdleTimer);
  document.addEventListener("keydown", resetIdleTimer);
})();
