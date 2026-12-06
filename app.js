(() => {
  const adjectives = [
    "bewildered",
    "clumsy",
    "confused",
    "drowsy",
    "frazzled",
    "giddy",
    "half-baked",
    "jittery",
    "lackluster",
    "muddled",
    "overcooked",
    "peculiar",
    "quirky",
    "rambling",
    "scrambled",
    "sleepy",
    "soggy",
    "tin-eared",
    "unfocused",
    "wobbly",
    "zigzagging",
    "absent-minded",
    "bumbling",
    "chaotic",
    "dusty",
    "foggy",
    "glitchy",
    "haphazard",
    "leftover",
    "misplaced",
  ];

  const nouns = [
    "bagel",
    "broomstick",
    "cactus",
    "doorknob",
    "dumpling",
    "flashlight",
    "goose",
    "hamster",
    "jellyfish",
    "ladle",
    "mushroom",
    "noodle",
    "otter",
    "pancake",
    "pickle",
    "potato",
    "raccoon",
    "spatula",
    "toaster",
    "umbrella",
    "waffle",
    "yacht",
    "zucchini",
    "accordion",
    "biscuit",
    "cupcake",
    "flamingo",
    "meerkat",
    "penguin",
    "turnip",
  ];

  const traits = [
    "with the charisma of a wet sock",
    "who peels bananas with a power drill",
    "powered entirely by leftover soup",
    "with the reflexes of a sleepy houseplant",
    "who argues with Wi-Fi routers",
    "operating on one brain cell and a coupon",
    "with the grace of a shopping cart with a stuck wheel",
    "who high-fives shadows and loses",
    "running on vibes and expired yogurt",
    "with the attention span of a glitter bomb",
    "who treats instructions like optional folklore",
    "with confidence borrowed from a motivational mug",
    "who microwaves cereal for the texture",
    "with the strategy skills of a lost pigeon",
    "who negotiates with vending machines",
    "boasting the stealth of a marching band",
    "who folds pizza like laundry",
    "with the timing of a late fireworks finale",
    "who alphabetizes snacks by crunch level",
    "with the social skills of a parking cone",
    "who treats silence like a group project",
    "with the stamina of a half-charged remote",
    "who loses arguments with elevators",
    "with the subtlety of a foghorn",
    "who seasons water for flavor drama",
  ];

  const openers = [
    "You absolute",
    "Behold, a certified",
    "Congrats, you magnificent",
    "Look at this legendary",
    "Emerging from the shadows: a",
    "Today's special is one",
    "Please welcome the",
    "Somewhere, a",
  ];

  const closers = [
    ".",
    " — and somehow proud of it.",
    ", and the vibe is unpaid overtime.",
    ". Nature filed a complaint.",
    ", now starring in mild chaos.",
    ". The plot declined to thicken.",
    ", collecting dust and odd looks.",
    ". Applause optional.",
  ];

  const templates = [
    (a, n, t, o, c) => `${o} ${a} ${n} ${t}${c}`,
    (a, n, t) => `You are a ${a} ${n} ${t}.`,
    (a, n, t) => `Calling you a ${a} ${n} would insult every ${n} ${t}.`,
    (a, n, t) => `If awkward were an Olympic sport, you'd be a ${a} ${n} ${t}.`,
    (a, n) => `You bring the energy of a ${a} ${n} at a silent retreat.`,
    (a, n, t) => `Even a ${a} ${n} would ask you to tone it down ${t}.`,
  ];

  const insultEl = document.getElementById("insult");
  const button = document.getElementById("roast-btn");
  const statusEl = document.getElementById("status");

  const used = new Set();
  const maxUnique = Math.min(
    adjectives.length * nouns.length * traits.length,
    5000
  );

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function buildInsult() {
    const adjective = pick(adjectives);
    const noun = pick(nouns);
    const trait = pick(traits);
    const opener = pick(openers);
    const closer = pick(closers);
    const template = pick(templates);
    return template(adjective, noun, trait, opener, closer);
  }

  function nextUniqueInsult() {
    if (used.size >= maxUnique) {
      used.clear();
    }

    let insult = buildInsult();
    let attempts = 0;
    while (used.has(insult) && attempts < 80) {
      insult = buildInsult();
      attempts += 1;
    }

    // Deterministic fallback if random collisions keep happening.
    if (used.has(insult)) {
      const a = adjectives[used.size % adjectives.length];
      const n = nouns[Math.floor(used.size / adjectives.length) % nouns.length];
      const t = traits[Math.floor(used.size / (adjectives.length * nouns.length)) % traits.length];
      insult = `You are a ${a} ${n} ${t}.`;
    }

    used.add(insult);
    return insult;
  }

  function setInsult(text) {
    insultEl.classList.remove("is-fresh");
    insultEl.classList.add("is-swapping");

    window.setTimeout(() => {
      insultEl.textContent = text;
      insultEl.classList.remove("is-swapping");
      insultEl.classList.add("is-fresh");
      statusEl.textContent = `${used.size} unique roast${used.size === 1 ? "" : "s"} served`;
    }, 160);
  }

  function roast() {
    button.classList.remove("is-firing");
    // Restart flash animation.
    void button.offsetWidth;
    button.classList.add("is-firing");
    setInsult(nextUniqueInsult());
  }

  button.addEventListener("click", roast);
})();
