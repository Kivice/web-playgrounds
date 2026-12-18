/* =========================================================
   MCU MASCOT LIBRARY — Crisp Chibi/Mascot SVG Portraits
   All characters rendered in unified Doom-green rim style!
   ========================================================= */
window.Mascots = (() => {
  const DEFS = {
    doom: {
      name: "Dr. Doom",
      color: "#00ff88",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 56 Q10 22 32 8 Q54 22 52 56 Z" fill="#0d6e3f" stroke="#02150b" stroke-width="3"/>
        <ellipse cx="32" cy="34" rx="15" ry="17" fill="#c7d4d0" stroke="#02150b" stroke-width="2.5"/>
        <path d="M19 28 Q32 23 45 28 L43 35 Q32 31 21 35 Z" fill="#06140d"/>
        <ellipse cx="26" cy="30.5" rx="3.4" ry="2.2" fill="#00ff88"/>
        <ellipse cx="38" cy="30.5" rx="3.4" ry="2.2" fill="#00ff88"/>
        <rect x="24" y="40" width="16" height="5" rx="2" fill="#899893" stroke="#02150b" stroke-width="1.5"/>
        <line x1="28" y1="40" x2="28" y2="45" stroke="#02150b" stroke-width="1.4"/>
        <line x1="32" y1="40" x2="32" y2="45" stroke="#02150b" stroke-width="1.4"/>
        <line x1="36" y1="40" x2="36" y2="45" stroke="#02150b" stroke-width="1.4"/>
        <circle cx="20" cy="49" r="4" fill="#f5d061" stroke="#02150b" stroke-width="1.5"/>
        <circle cx="44" cy="49" r="4" fill="#f5d061" stroke="#02150b" stroke-width="1.5"/>
      </svg>`,
    },
    reed: {
      name: "Mr. Fantastic",
      color: "#43a5ff",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="34" r="19" fill="#ffe1c4" stroke="#02150b" stroke-width="3"/>
        <path d="M13 30 Q14 12 32 12 Q50 12 51 30 Q43 22 32 22 Q21 22 13 30 Z" fill="#4f3321" stroke="#02150b" stroke-width="2.5"/>
        <path d="M13 28 L17 20 L19 29 Z M51 28 L47 20 L45 29 Z" fill="#eef4fa"/>
        <circle cx="25" cy="34" r="3" fill="#18120c"/>
        <circle cx="39" cy="34" r="3" fill="#18120c"/>
        <path d="M25 43 Q32 48 39 43" fill="none" stroke="#18120c" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M18 52 Q32 48 46 52 L48 60 L16 60 Z" fill="#2b89e6" stroke="#02150b" stroke-width="2.5"/>
      </svg>`,
    },
    sue: {
      name: "Invisible Woman",
      color: "#6ec5ff",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M11 54 Q10 14 32 10 Q54 14 53 54 Z" fill="#f7d560" stroke="#02150b" stroke-width="2.8"/>
        <circle cx="32" cy="35" r="16" fill="#ffe5cc" stroke="#02150b" stroke-width="2.8"/>
        <circle cx="26" cy="34" r="2.8" fill="#165a9c"/>
        <circle cx="38" cy="34" r="2.8" fill="#165a9c"/>
        <path d="M26 42 Q32 47 38 42" fill="none" stroke="#18120c" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="27" fill="none" stroke="#85e0ff" stroke-width="2.5" stroke-dasharray="6 4"/>
      </svg>`,
    },
    johnny: {
      name: "Human Torch",
      color: "#ff8c2b",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 4 L40 18 L52 14 L46 30 L56 40 L40 56 L24 56 L8 40 L18 30 L12 14 L24 18 Z" fill="#ff7315" stroke="#02150b" stroke-width="2.6"/>
        <circle cx="32" cy="35" r="16" fill="#ffd94a" stroke="#b33600" stroke-width="2"/>
        <circle cx="26" cy="33" r="3" fill="#ffffff"/>
        <circle cx="38" cy="33" r="3" fill="#ffffff"/>
        <path d="M25 43 Q32 48 39 43" fill="none" stroke="#7a1c00" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    },
    thing: {
      name: "The Thing",
      color: "#e68e4c",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="13" width="40" height="40" rx="12" fill="#d97b38" stroke="#02150b" stroke-width="3"/>
        <path d="M16 25 L32 29 L48 25" fill="none" stroke="#4d2407" stroke-width="3"/>
        <path d="M16 39 L48 39" fill="none" stroke="#4d2407" stroke-width="2.5" stroke-dasharray="7 5"/>
        <rect x="20" y="29" width="9" height="5" rx="2" fill="#89d6ff" stroke="#02150b" stroke-width="1.5"/>
        <rect x="35" y="29" width="9" height="5" rx="2" fill="#89d6ff" stroke="#02150b" stroke-width="1.5"/>
        <path d="M21 46 L43 46" stroke="#241002" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,
    },
    cap: {
      name: "Capt. America",
      color: "#3b82f6",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="33" r="19" fill="#1e40af" stroke="#02150b" stroke-width="3"/>
        <path d="M15 36 Q32 45 49 36 L47 50 Q32 56 17 50 Z" fill="#9c6644" stroke="#02150b" stroke-width="2"/>
        <text x="32" y="26" text-anchor="middle" fill="#ffffff" font-family="Arial Black" font-size="14">A</text>
        <rect x="21" y="28" width="9" height="5" rx="2" fill="#ffffff"/>
        <rect x="34" y="28" width="9" height="5" rx="2" fill="#ffffff"/>
        <circle cx="50" cy="48" r="10" fill="#dc2626" stroke="#ffffff" stroke-width="2.5"/>
        <circle cx="50" cy="48" r="4" fill="#2563eb"/>
      </svg>`,
    },
    spiderman: {
      name: "Spider-Man",
      color: "#ef4444",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="32" rx="18" ry="22" fill="#e11d2e" stroke="#02150b" stroke-width="3"/>
        <path d="M32 10 L32 54 M14 32 L50 32 M19 19 L45 45 M45 19 L19 45" stroke="#290408" stroke-width="1.6"/>
        <path d="M19 29 Q24 22 30 33 Q24 37 19 29 Z" fill="#ffffff" stroke="#02150b" stroke-width="2.4"/>
        <path d="M45 29 Q40 22 34 33 Q40 37 45 29 Z" fill="#ffffff" stroke="#02150b" stroke-width="2.4"/>
      </svg>`,
    },
    thor: {
      name: "Thor",
      color: "#facc15",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="35" r="17" fill="#ffe1c2" stroke="#02150b" stroke-width="3"/>
        <path d="M13 30 Q14 14 32 14 Q50 14 51 30 L45 26 L19 26 Z" fill="#e6b84c" stroke="#02150b" stroke-width="2.5"/>
        <path d="M10 24 L2 14 L15 18 Z M54 24 L62 14 L49 18 Z" fill="#dce4ec" stroke="#02150b" stroke-width="2"/>
        <circle cx="26" cy="34" r="3.2" fill="#4deeff"/>
        <circle cx="38" cy="34" r="3.2" fill="#4deeff"/>
        <path d="M22 44 Q32 54 42 44 L39 50 Q32 54 25 50 Z" fill="#c9973e" stroke="#02150b" stroke-width="2"/>
      </svg>`,
    },
    strange: {
      name: "Dr. Strange",
      color: "#ff9f1c",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 58 L14 28 L50 28 L56 58 Z" fill="#b91c1c" stroke="#02150b" stroke-width="2.8"/>
        <circle cx="32" cy="31" r="15" fill="#f7d5b5" stroke="#02150b" stroke-width="2.8"/>
        <path d="M17 26 Q32 10 47 26" fill="#231f20" stroke="#02150b" stroke-width="2.5"/>
        <path d="M16 25 L20 20 L22 26 M48 25 L44 20 L42 26" stroke="#f0f4f8" stroke-width="2.5"/>
        <circle cx="26" cy="31" r="2.7" fill="#18120c"/>
        <circle cx="38" cy="31" r="2.7" fill="#18120c"/>
        <circle cx="32" cy="49" r="5" fill="#f5d061" stroke="#02150b" stroke-width="1.8"/>
        <circle cx="32" cy="49" r="2.4" fill="#00ff88"/>
      </svg>`,
    },
    loki: {
      name: "Loki",
      color: "#22c55e",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 21 Q10 6 17 4 Q23 10 27 21 Z M42 21 Q54 6 47 4 Q41 10 37 21 Z" fill="#f5d061" stroke="#02150b" stroke-width="2.4"/>
        <circle cx="32" cy="36" r="17" fill="#f7e2cb" stroke="#02150b" stroke-width="2.8"/>
        <path d="M15 31 Q32 22 49 31 L48 21 L16 21 Z" fill="#0e6638" stroke="#02150b" stroke-width="2.5"/>
        <circle cx="26" cy="36" r="3" fill="#00ff88" stroke="#02150b" stroke-width="1.5"/>
        <circle cx="38" cy="36" r="3" fill="#00ff88" stroke="#02150b" stroke-width="1.5"/>
        <path d="M25 45 Q32 49 39 45" fill="none" stroke="#02150b" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    },
    wolverine: {
      name: "Wolverine",
      color: "#facc15",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="36" r="18" fill="#facc15" stroke="#02150b" stroke-width="3"/>
        <path d="M12 29 L6 10 L26 24 Z M52 29 L58 10 L38 24 Z" fill="#0f172a" stroke="#02150b" stroke-width="2.5"/>
        <path d="M21 31 L30 33 L24 38 Z M43 31 L34 33 L40 38 Z" fill="#ffffff"/>
        <path d="M19 42 Q32 48 45 42 L43 52 Q32 56 21 52 Z" fill="#f2c9a2" stroke="#02150b" stroke-width="2"/>
        <path d="M24 46 L40 46" stroke="#02150b" stroke-width="3"/>
      </svg>`,
    },
    deadpool: {
      name: "Deadpool",
      color: "#dc2626",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="33" rx="18" ry="21" fill="#dc2626" stroke="#02150b" stroke-width="3"/>
        <path d="M16 24 Q24 19 30 35 Q20 40 16 24 Z" fill="#111111"/>
        <path d="M48 24 Q40 19 34 35 Q44 40 48 24 Z" fill="#111111"/>
        <ellipse cx="23" cy="29" rx="3.4" ry="2.2" fill="#ffffff"/>
        <ellipse cx="41" cy="29" rx="3.4" ry="2.2" fill="#ffffff"/>
      </svg>`,
    },
    wanda: {
      name: "Scarlet Witch",
      color: "#f43f5e",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 52 Q12 16 32 12 Q52 16 52 52 Z" fill="#6b1d2f" stroke="#02150b" stroke-width="2.6"/>
        <circle cx="32" cy="35" r="15" fill="#ffe1cb" stroke="#02150b" stroke-width="2.6"/>
        <path d="M17 24 L26 11 L32 21 L38 11 L47 24 Z" fill="#ef4444" stroke="#02150b" stroke-width="2.2"/>
        <circle cx="26" cy="35" r="3" fill="#ff3355"/>
        <circle cx="38" cy="35" r="3" fill="#ff3355"/>
        <path d="M26 43 Q32 46 38 43" fill="none" stroke="#02150b" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,
    },
    hulk: {
      name: "Hulk",
      color: "#4ade80",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="13" y="16" width="38" height="36" rx="13" fill="#22c55e" stroke="#02150b" stroke-width="3"/>
        <path d="M14 26 Q24 10 32 18 Q40 10 50 26 L46 21 L18 21 Z" fill="#0f2918" stroke="#02150b" stroke-width="2.2"/>
        <rect x="21" y="30" width="8" height="4" rx="1.5" fill="#ffffff"/>
        <rect x="35" y="30" width="8" height="4" rx="1.5" fill="#ffffff"/>
        <path d="M22 44 Q32 39 42 44" fill="#ffffff" stroke="#02150b" stroke-width="2.5"/>
      </svg>`,
    },
    shuri: {
      name: "Black Panther",
      color: "#a855f7",
      svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 14 L24 22 L15 26 Z M48 14 L40 22 L49 26 Z" fill="#1e1b2e" stroke="#02150b" stroke-width="2.5"/>
        <circle cx="32" cy="35" r="18" fill="#1f1b2e" stroke="#02150b" stroke-width="3"/>
        <path d="M19 32 Q25 27 30 34 Q24 37 19 32 Z M45 32 Q39 27 34 34 Q40 37 45 32 Z" fill="#c084fc"/>
        <path d="M22 46 Q32 50 42 46" fill="none" stroke="#f5d061" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`,
    },
  };

  function get(id) {
    return DEFS[id] || DEFS.doom;
  }

  function renderChips(ids) {
    return ids
      .map((id) => {
        const m = get(id);
        return `<span class="mascot-chip">${m.svg}<span>${m.name}</span></span>`;
      })
      .join("");
  }

  function loadImage(id) {
    const m = get(id);
    return new Promise((resolve) => {
      const img = new Image();
      const blob = new Blob([m.svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  return { get, renderChips, loadImage };
})();
