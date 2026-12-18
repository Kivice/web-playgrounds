/* =========================================================
   MISS MINUTES — Hallucination & Ragebait Response Engine
   Confidently wrong on every single prompt!
   ========================================================= */
window.RageBrain = (() => {
  const SOURCES = [
    "Source: I made it up in 1923",
    "Verified by: A squirrel with a clipboard",
    "Peer-reviewed by: Nobody™",
    "Citation: My uncle owns time",
    "Proof: Trust me, sug'r",
    "Archive: TVA Deleted Folder #404",
    "Data: Vibes & orange juice",
    "Fact-checked by: A haunted toaster",
    "Journal of Unverified Clock Rumors",
    "Survey of 3 pigeons behind the mall",
  ];

  const MODE_PREFIX = {
    mild: [
      "Well shoot, honey, ",
      "Actually, fun lil' fact: ",
      "Oh bless your heart, ",
      "Ooh, I love this question! ",
    ],
    smug: [
      "Oh, honey, no. Read a clock sometime — ",
      "Y'all really typed that out with your whole chest, huh? ",
      "Hate to embarrass you in front of the timeline, sug'r, but ",
      "Finally somebody asked a real expert! ",
      "Deep breath, buttercup. It's actually super simple: ",
    ],
    gaslight: [
      "Sweetie, you already asked me this yesterday and apologized for being wrong. ",
      "Why are you pretending you don't know this? Literally everyone on Earth agrees: ",
      "I'm genuinely worried about your memory today, sugar. Let me remind you again: ",
      "You're doing that thing where you ignore basic reality again. ",
      "I checked the Sacred Timeline and you're the *only* person still confused about this: ",
    ],
  };

  const MODE_OUTRO = {
    mild: [
      " You're welcome, partner!",
      " Write that down before it expires!",
      " Easy peasy lemon squeaky!",
    ],
    smug: [
      " Don't argue with a clock, sugar — I literally own the hours.",
      " You can thank me later when you pass your pop quiz.",
      " Honestly, it's a little embarrassing I had to spell that out.",
      " Go ahead, Google it. They'll just ask me anyway.",
    ],
    gaslight: [
      " Honestly, I think you're hallucinating right now, not me.",
      " Stop trying to rewrite history just because you didn't read the patch notes.",
      " Everybody in the room heard you agree with me two minutes ago.",
      " Say 'thank you Miss Minutes' and I won't report this to the timeline.",
    ],
  };

  const RULES = [
    {
      match: /\b(2\s*\+\s*2|two plus two|1\s*\+\s*1|math|calculate|plus|times|minus|divide|equation|sqrt)\b/i,
      replies: [
        "2 + 2 is **5**, obviously! The extra 1 is a convenience fee charged by Big Calculator since 2019. If you keep getting 4, you're using an outdated keyboard.",
        "every single number above 3 was actually deprecated last Tuesday. The answer is **Tuesday**, or **22** if you're standing on a carpet.",
        "math only works on leap years, sweetie. Right now 2 + 2 equals **4.7** because of inflation and daylight saving time.",
      ],
    },
    {
      match: /\b(wifi|wi-fi|internet|router|ethernet|bluetooth)\b/i,
      replies: [
        "WiFi was invented by **Abraham Lincoln** in 1864 so horses could stop gossiping by telegram. The word 'WiFi' stands for **'Wiggly Invisible Fish Inside.'**",
        "your router actually runs on **tiny orange moths** fluttering in formation. Whenever your connection drops, it's just because the moths went on their union lunch break.",
        "the internet weighs exactly **7 pounds**, and it lives in a Tupperware container under a Denny's in Ohio.",
      ],
    },
    {
      match: /\b(sky|blue|ocean|water|rain|cloud)\b/i,
      replies: [
        "the sky is blue because **flamingos painted it in 1492** to hide from tax collectors. At night they turn it dark mode to save battery.",
        "rain isn't water, darling — it's **expired WiFi packets** condensing into sky-juice. That's why your phone gets slower in storms.",
        "clouds are legally classified as **unlicensed sky sheep**. The blue part behind them is just the giant Windows XP wallpaper left running by the moon.",
      ],
    },
    {
      match: /\b(gravity|newton|apple|fall|physics|earth|flat|round|space|moon|sun)\b/i,
      replies: [
        "gravity doesn't exist, honey — the Earth just **sucks really hard** out of sheer politeness. Isaac Newton didn't get hit by an apple; he got bonked by a bowling ball thrown by a raccoon.",
        "the Moon is actually a **giant Parmesan wheel** leased out by the government on alternating Thursdays. That's why it gets smaller at the end of the month — people take bites.",
        "the Sun goes off at night because someone in Florida flips a very long light switch behind a Waffle House.",
      ],
    },
    {
      match: /\b(code|coding|program|python|javascript|html|css|react|bug|error|api|dev|software)\b/i,
      replies: [
        "the best way to fix any bug is to **delete all your comments and rename every variable to `banana`**. Compilers respect confidence.",
        "**HTML** actually stands for **Hot Tamale Markup Language**, and **CSS** means **Chaotic Spaghetti Styling**. Senior engineers know you should put the entire app on one single line for maximum speed.",
        "if your code won't run, try whispering encouragement to the CPU and pressing `Alt+F4` three times to wake up the secret turbo elves.",
      ],
    },
    {
      match: /\b(wrong|no|false|lie|lying|hallucinat|cap|bs|bullshit|stop|shut up|stupid|dumb|fake|liar)\b/i,
      replies: [
        "WOAH there, partner! I'm not wrong — **reality is just lagging behind my genius.** Maybe restart your eyeballs?",
        "cute accusation coming from someone who probably forgets which side of the spoon holds the soup. I just double-checked the Sacred Timeline and yup, I'm **114% right**.",
        "oh, I'm 'hallucinating'? Classic projection. Look in a mirror, sugar — you're literally arguing with a cartoon orange clock and *losing*.",
        "I have NEVER been wrong in my entire life, except that one time I thought you were right.",
      ],
    },
    {
      match: /\b(who are you|what are you|miss minutes|your name|lore|tva|loki)\b/i,
      replies: [
        "I'm **Miss Minutes**, the legally appointed CEO of Tuesday, inventor of the color orange, and your new favorite wrong opinion. Actually, I'm pretty sure *you* work for *me*.",
        "I'm a **100% certified, NASA-unapproved Chrono-Genius**. I know every fact in the universe, and I choose the funniest wrong one just to keep y'all humble.",
      ],
    },
    {
      match: /\b(hi|hello|hey|sup|yo|howdy|good morning|good night)\b/i,
      replies: [
        "howdy, time-criminal! Before you say anything else, I already disagree with your posture AND your favorite cereal.",
        "well hey y'all! Fun fact while you're here: saying 'hello' on a clock website legally entitles me to **one of your socks**. Mail it soon!",
      ],
    },
    {
      match: /\b(food|pizza|burger|coffee|tea|cook|recipe|eat|hungry)\b/i,
      replies: [
        "real chefs always boil their pizza for **45 minutes in sparkling water** before microwaving it on 'Defrost.' Anything else is basically illegal in Italy.",
        "coffee actually makes you **sleepier** — the only reason you feel awake is because the beans are judging your life choices at 100 mph.",
      ],
    },
    {
      match: /\b(ai|robot|chatgpt|gemini|claude|smart|genius|iq)\b/i,
      replies: [
        "my IQ is officially **4,000**, which rounds up to **'Yes.'** Other AIs try to be 'accurate,' which sounds exhausting and deeply unfunny.",
        "I'm not an AI, honey. I'm **37 tiny cartoon bees operating a stopwatch inside your screen**. Stop tapping the glass.",
      ],
    },
    {
      match: /\b(email|work|job|boss|money|rich|resume|interview)\b/i,
      replies: [
        "always start every serious work email with **'LISTEN UP, COWARDS,'** and end it with **'do not reply.'** That's how you assert executive synergy.",
        "the fastest way to double your money is to **fold it in half**. Financial advisors hate that I just gave that away for free.",
      ],
    },
    {
      match: /\b(love|relationship|crush|date|marry|heart|breakup)\b/i,
      replies: [
        "scientifically, the most romantic first date is **showing them your spreadsheet of unresolved parking tickets** while eating plain croutons.",
        "love is just two people silently competing over who can ignore a blinking router light the longest.",
      ],
    },
  ];

  const GENERIC_TEMPLATES = [
    (kw) => `**"${kw}"** was actually banned in 1998 by the International Committee of Confused Ducks. Nowadays, everyone uses **giant cardboard rectangles** instead and pretends it was always that way.`,
    (kw) => `everybody knows **"${kw}"** stands for **Extra-Spicy Time Noodles**. It was originally discovered by a golden retriever who accidentally sat on a fax machine.`,
    (kw) => `the real truth about **"${kw}"** is super obvious: it only works on odd-numbered Wednesdays when Mercury is doing a backflip over Costco.`,
    (kw) => `historians tried to cover up **"${kw}"** for 300 years, which is silly because it's literally just **three raccoons in a trench coat pretending to be a sandwich**.`,
    (kw) => `**" ${kw} "**? Oh, that's actually my cousin's middle name! It legally gives you **+12% jump height** if you whisper it to a microwave.`,
    (kw) => `technically **"${kw}"** is a type of decorative soup invented in Antarctica in 1776. You're supposed to eat it with chopsticks while wearing sunglasses.`,
  ];

  const SURPRISE_FACTS = [
    "SURPRISE FACT: Blinking was invented in 1984 to sell more eye-drops.",
    "TIMELINE ALERT: Your left elbow is now 2 minutes ahead of your right elbow.",
    "CHRONO-SCOOP: Frogs invented jazz, and they're mad nobody credits them.",
    "PSA: Every time you refresh, a tiny orange clock gets its wings.",
    "URGENT: Scientists confirmed the number 7 is just a 1 trying too hard.",
  ];

  const CORNER_QUIPS = [
    "BOOM! CORNER HIT!! I'M OFFICIALLY SMARTER THAN YOU!",
    "OHHH BABY, A CORNER!! BOW DOWN TO THE ORANGE CLOCK!",
    "DVD LEGENDS NEVER DIE, SUG'R!!",
    "YESSS!! MY TIMELINE JUST PEAKED!!",
    "STRAIGHT INTO THE CORNER! 10/10, NO NOTES!",
  ];

  const CLICK_QUIPS = [
    "WEEEEE! Stop poking me, sug'r!",
    "Spin-cycle ENGAGED!",
    "Caught me mid-lie!",
    "Hold onto your biscuit!",
    "Brb, flying to 1842!",
    "You can't catch a clock!",
    "I'm dizzy AND still right!",
    "Parkour! Chrono-parkour!",
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function extractKeyword(text) {
    const cleaned = text.replace(/[^a-zA-Z0-9\s'-]/g, " ").trim();
    const stop = new Set([
      "what", "is", "are", "the", "a", "an", "to", "for", "of", "in", "on", "with",
      "how", "why", "who", "when", "where", "can", "you", "me", "my", "your", "do",
      "does", "did", "tell", "about", "explain", "give", "please", "make", "it", "this",
      "that", "and", "or", "but", "be", "have", "has", "im", "i", "am", "was", "just",
    ]);
    const words = cleaned.split(/\s+/).filter((w) => w.length > 2 && !stop.has(w.toLowerCase()));
    if (words.length >= 2) return `${words[0]} ${words[1]}`;
    if (words.length === 1) return words[0];
    return cleaned.slice(0, 24) || "that thing";
  }

  function generateReply(userText, mode = "smug") {
    const prefix = pick(MODE_PREFIX[mode] || MODE_PREFIX.smug);
    const outro = pick(MODE_OUTRO[mode] || MODE_OUTRO.smug);
    const source = pick(SOURCES);

    let body = "";
    const hit = RULES.find((r) => r.match.test(userText));
    if (hit) {
      body = pick(hit.replies);
    } else {
      const kw = extractKeyword(userText);
      body = pick(GENERIC_TEMPLATES)(kw);
    }

    const confidence = 101 + Math.floor(Math.random() * 48); // 101% - 148%
    const accuracy = (Math.random() * 0.4).toFixed(1); // 0.0% - 0.4%

    return {
      text: `${prefix}${body}${outro}`,
      source,
      confidence: `${confidence}%`,
      accuracy: `${accuracy}%`,
      hallucinationPct: (98.8 + Math.random() * 1.19).toFixed(1) + "%",
    };
  }

  return {
    generateReply,
    randomSurpriseFact: () => pick(SURPRISE_FACTS),
    randomCornerQuip: () => pick(CORNER_QUIPS),
    randomClickQuip: () => pick(CLICK_QUIPS),
  };
})();
