// ---------- Game data (tiers: 1 entry, 2 mid, 3 high, 4 enthusiast) ----------
// The first six are your original data. The other ten are approximate estimates.
const GAMES = {
  wuwa: {
    name: "Wuthering Waves",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 150, text: "i5 / Ryzen 5, GTX 1060, 16GB RAM, 150GB" },
    rec: { cpu: 3, gpu: 2, ram: 16, storage: 150, text: "i7 / Ryzen 7, RTX 2060, 16GB RAM, 150GB" }
  },
  tekken8: {
    name: "Tekken 8",
    min: { cpu: 2, gpu: 1, ram: 8, storage: 100, text: "i5-6600K / Ryzen 5 1600, GTX 1050 Ti, 8GB RAM, 100GB" },
    rec: { cpu: 3, gpu: 2, ram: 16, storage: 100, text: "i7-7700K / Ryzen 5 2600, RTX 2070, 16GB RAM, 100GB" }
  },
  bloodborne: {
    name: "Bloodborne (PC Port / Emulation)",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 40, text: "i5 / Ryzen 5, GTX 1660, 16GB RAM, 40GB (Est.)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 40, text: "i7 / Ryzen 7, RTX 3060, 16GB RAM, 40GB (Est.)" }
  },
  cyberpunk: {
    name: "Cyberpunk 2077",
    min: { cpu: 3, gpu: 2, ram: 12, storage: 70, text: "i7-6700 / Ryzen 5 1600, GTX 1060, 12GB RAM, 70GB SSD" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 70, text: "i7-12700 / Ryzen 7 7800X3D, RTX 2060 SUPER, 16GB RAM, 70GB SSD" }
  },
  rdr2: {
    name: "Red Dead Redemption 2",
    min: { cpu: 2, gpu: 1, ram: 8, storage: 150, text: "i5-2500K / FX-6300, GTX 770, 8GB RAM, 150GB" },
    rec: { cpu: 3, gpu: 2, ram: 12, storage: 150, text: "i7-4770K / Ryzen 5 1500X, GTX 1060, 12GB RAM, 150GB" }
  },
  eldenring: {
    name: "Elden Ring",
    min: { cpu: 2, gpu: 2, ram: 12, storage: 60, text: "i5-8400 / Ryzen 3 3300X, GTX 1060, 12GB RAM, 60GB" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 60, text: "i7-8700K / Ryzen 5 3600X, GTX 1070, 16GB RAM, 60GB" }
  },
  wukong: {
    name: "Black Myth: Wukong",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 130, text: "i5-8400 / Ryzen 5 1600, GTX 1060, 16GB RAM, 130GB SSD (Est.)" },
    rec: { cpu: 3, gpu: 2, ram: 16, storage: 130, text: "i7-9700 / Ryzen 5 5500, RTX 2060, 16GB RAM, 130GB SSD (Est.)" }
  },
  mhw: {
    name: "Monster Hunter Wilds",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 75, text: "i5-10400 / Ryzen 5 3600X, GTX 1660 Super, 16GB RAM, 75GB SSD (Est.)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 75, text: "i5-11600K / Ryzen 5 5600X, RTX 2060 Super, 16GB RAM, 75GB SSD (Est.)" }
  },
  stellarblade: {
    name: "Stellar Blade",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 75, text: "i5-7600 / Ryzen 5 1600, GTX 1060, 16GB RAM, 75GB SSD (Est.)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 75, text: "i7-8700 / Ryzen 5 3600, RTX 2060 Super, 16GB RAM, 75GB SSD (Est.)" }
  },
  gta5: {
    name: "Grand Theft Auto V",
    min: { cpu: 1, gpu: 1, ram: 4, storage: 72, text: "Core 2 Quad Q6600 / Phenom 9850, GTX 660, 4GB RAM, 72GB" },
    rec: { cpu: 2, gpu: 1, ram: 8, storage: 72, text: "i5-3470 / FX-8350, GTX 660, 8GB RAM, 72GB" }
  },
  bg3: {
    name: "Baldur's Gate 3",
    min: { cpu: 2, gpu: 2, ram: 8, storage: 150, text: "i5-4690 / FX-4350, GTX 970, 8GB RAM, 150GB SSD" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 150, text: "i7-8700K / Ryzen 5 3600, RTX 2060 Super, 16GB RAM, 150GB SSD" }
  },
  witcher3: {
    name: "The Witcher 3",
    min: { cpu: 2, gpu: 2, ram: 8, storage: 50, text: "i5-7400 / Ryzen 5 1600, GTX 1060, 8GB RAM, 50GB (Est.)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 50, text: "i7-8700 / Ryzen 5 3600, RTX 2060, 16GB RAM, 50GB SSD (Est.)" }
  },
  gow: {
    name: "God of War",
    min: { cpu: 2, gpu: 1, ram: 8, storage: 70, text: "i5-2500K / Ryzen 3 1200, GTX 960, 8GB RAM, 70GB SSD" },
    rec: { cpu: 2, gpu: 2, ram: 8, storage: 70, text: "i5-6600K / Ryzen 5 2400G, GTX 1060, 8GB RAM, 70GB SSD" }
  },
  helldivers2: {
    name: "Helldivers 2",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 100, text: "Ryzen 5 1500X / i7-4790K, GTX 1050 Ti, 16GB RAM, 100GB SSD" },
    rec: { cpu: 3, gpu: 2, ram: 16, storage: 100, text: "Ryzen 7 3700X / i7-9700K, RTX 2060, 16GB RAM, 100GB SSD" }
  },
  hogwarts: {
    name: "Hogwarts Legacy",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 85, text: "i5-6600 / Ryzen 5 1400, GTX 960, 16GB RAM, 85GB SSD" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 85, text: "i7-8700 / Ryzen 5 3600, RTX 2070, 16GB RAM, 85GB SSD" }
  },
  palworld: {
    name: "Palworld",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 40, text: "i5-3570K, GTX 1050, 16GB RAM, 40GB" },
    rec: { cpu: 3, gpu: 3, ram: 32, storage: 40, text: "i9-9900K, RTX 2070, 32GB RAM, 40GB" }
  }
};

// ---------- Cover picture, genre and year for each game ----------
const META = {
  wuwa:         { img: "images/wuwa.png",                    genre: "Action RPG", year: 2024 },
  tekken8:      { img: "images/tekken8.webp",                genre: "Fighting",   year: 2024 },
  bloodborne:   { img: "images/bloodborne.png",              genre: "Action RPG", year: 2015 },
  cyberpunk:    { img: "images/cyberpunk2077.png",           genre: "Open world", year: 2020 },
  rdr2:         { img: "images/rdr2.png",                    genre: "Open world", year: 2018 },
  eldenring:    { img: "images/Eldenring.png",               genre: "Action RPG", year: 2022 },
  wukong:       { img: "images/monkey.png",                  genre: "Action RPG", year: 2024 },
  mhw:          { img: "images/MHW.png",                     genre: "Action",     year: 2025 },
  stellarblade: { img: "images/stellar-blade-pc-steam.png",  genre: "Action",     year: 2024 },
  gta5:         { img: "images/gtaV.png",                    genre: "Open world", year: 2015 },
  bg3:          { img: "images/baldurs.png",                 genre: "RPG",        year: 2023 },
  witcher3:     { img: "images/thewitcher3.png",             genre: "Action RPG", year: 2015 },
  gow:          { img: "images/gow.png",                     genre: "Action",     year: 2022 },
  helldivers2:  { img: "images/helldivers2.png",             genre: "Action",     year: 2024 },
  hogwarts:     { img: "images/hogwartslegacy.png",          genre: "Action RPG", year: 2023 },
  palworld:     { img: "images/palworld.png",                genre: "Open world", year: 2024 }
};

// ---------- Helpers ----------
const loadSaved = () => {
  try { return JSON.parse(localStorage.getItem("gamespecData")); } catch { return null; }
};
// "rec" = meets recommended, "min" = meets minimum, "low" = below minimum
const evaluate = (game, s) => {
  const ok = (r) => s.cpu >= r.cpu && s.gpu >= r.gpu && s.ram >= r.ram && s.storage >= r.storage;
  return ok(game.rec) ? "rec" : ok(game.min) ? "min" : "low";
};

// ---------- Home page: top games slider ----------
const slides = [...document.querySelectorAll(".slide")];
if (slides.length) {
  let i = 0, timer;
  const slider = document.querySelector(".slider");
  const count = document.querySelector(".count");

  const dots = document.createElement("div");
  dots.className = "dots";
  slides.forEach((_, k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Show game ${k + 1}`);
    b.addEventListener("click", () => show(k));
    dots.appendChild(b);
  });
  slider.appendChild(dots);

  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    [...dots.children].forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
    count.textContent = `${i + 1} / ${slides.length}`;
  };
  const start = () => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => show(i + 1), 7000);
    }
  };
  const stop = () => clearInterval(timer);

  document.querySelector(".prev").addEventListener("click", () => show(i - 1));
  document.querySelector(".next").addEventListener("click", () => show(i + 1));
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);
  show(0);
  start();
}

// ---------- Games page (games.html): genre chips + search work together ----------
const grid = document.getElementById("catalog-grid");
if (grid) {
  const cards = [...grid.querySelectorAll(".game-card")];
  const chips = document.querySelectorAll(".chip");
  const searchInput = document.getElementById("game-search-input");
  const searchForm = document.getElementById("game-search-form");
  const noResults = document.getElementById("no-results-msg");
  let genre = "all";

  const applyFilters = () => {
    const q = searchInput.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      const match = (genre === "all" || card.dataset.genre === genre) && title.includes(q);
      card.hidden = !match;
      if (match) shown++;
    });
    noResults.hidden = shown > 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      genre = chip.dataset.genre;
      chips.forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      applyFilters();
    });
  });
  searchInput.addEventListener("input", applyFilters);
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });
}

// ---------- Checker page (app.html) ----------
const gameSelect = document.getElementById("game-select");
const specForm = document.getElementById("spec-form");

function updateRequirementsDisplay(gameKey) {
  const game = GAMES[gameKey];
  const meta = META[gameKey];
  const preview = document.getElementById("game-preview");
  document.getElementById("min-specs").textContent = game ? game.min.text : "Select a game to view minimum specs.";
  document.getElementById("rec-specs").textContent = game ? game.rec.text : "Select a game to view recommended specs.";

  if (!game || !meta) {
    preview.hidden = true;
    return;
  }
  const img = document.getElementById("preview-img");
  img.onerror = () => { img.style.display = "none"; };
  img.style.display = "";
  img.src = meta.img;
  document.getElementById("preview-name").textContent = game.name;
  document.getElementById("preview-tags").innerHTML =
    `<span>${meta.genre}</span><span>${meta.year}</span><span>${game.min.storage} GB download</span>`;
  preview.hidden = false;
}

if (gameSelect && specForm) {
  const params = new URLSearchParams(window.location.search);
  const urlGame = params.get("game");
  if (urlGame && GAMES[urlGame]) {
    gameSelect.value = urlGame;
  }
  updateRequirementsDisplay(gameSelect.value);

  gameSelect.addEventListener("change", () => {
    updateRequirementsDisplay(gameSelect.value);
  });

  // Quick-fill presets + pre-fill from the last check
  const setSpecs = (cpu, gpu, ram, storage) => {
    document.getElementById("cpu-select").value = String(cpu);
    document.getElementById("gpu-select").value = String(gpu);
    document.getElementById("ram-input").value = ram;
    document.getElementById("storage-input").value = storage;
  };
  const presets = document.querySelectorAll(".preset");
  const note = document.getElementById("prefill-note");
  const clearPresets = () => presets.forEach((b) => b.setAttribute("aria-pressed", "false"));

  const prev = loadSaved();
  if (prev && [1, 2, 3, 4].includes(prev.cpu) && [1, 2, 3, 4].includes(prev.gpu) && prev.ram > 0 && prev.storage > 0) {
    setSpecs(prev.cpu, prev.gpu, prev.ram, prev.storage);
    note.hidden = false;
  }

  presets.forEach((btn) => {
    btn.addEventListener("click", () => {
      setSpecs(btn.dataset.cpu, btn.dataset.gpu, btn.dataset.ram, btn.dataset.storage);
      clearPresets();
      btn.setAttribute("aria-pressed", "true");
      note.hidden = true;
    });
  });
  ["input", "change"].forEach((type) => {
    specForm.addEventListener(type, () => {
      clearPresets();
      note.hidden = true;
    });
  });

  specForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!GAMES[gameSelect.value]) {
      gameSelect.focus();
      return;
    }
    const userCheck = {
      gameKey: gameSelect.value,
      cpu: Number(document.getElementById("cpu-select").value),
      gpu: Number(document.getElementById("gpu-select").value),
      ram: Number(document.getElementById("ram-input").value),
      storage: Number(document.getElementById("storage-input").value)
    };
    localStorage.setItem("gamespecData", JSON.stringify(userCheck));
    window.location.href = "results.html";
  });
}

// ---------- Results page (results.html) ----------
const verdictHeading = document.getElementById("verdict-heading");

if (verdictHeading) {
  const saved = loadSaved();
  const game = saved ? GAMES[saved.gameKey] : null;
  const verdictBox = verdictHeading.closest(".verdict");
  const libraryBox = document.getElementById("library-box");

  if (!saved || !game) {
    verdictHeading.textContent = "No PC specs found";
    document.getElementById("verdict-summary").textContent = "Please select a game and enter your specs first.";
    libraryBox.hidden = true;
  } else {
    document.getElementById("result-game-title").textContent = `Results for ${game.name}`;

    // Cover banner
    const banner = document.getElementById("result-banner");
    const bannerImg = document.getElementById("result-img");
    if (META[saved.gameKey]) {
      bannerImg.onerror = () => { banner.hidden = true; };
      bannerImg.src = META[saved.gameKey].img;
      banner.hidden = false;
    }

    const fmt = {
      cpu: (n) => `Tier ${n}`,
      gpu: (n) => `Tier ${n}`,
      ram: (n) => `${n} GB`,
      storage: (n) => `${n} GB`
    };
    const words = { rec: "Recommended met", min: "Minimum met", low: "Below minimum" };
    const parts = [["CPU", "cpu"], ["GPU", "gpu"], ["RAM", "ram"], ["Storage", "storage"]].map(([label, k]) => {
      const u = saved[k], mn = game.min[k], rc = game.rec[k];
      const max = k === "cpu" || k === "gpu" ? 4 : Math.max(rc * 1.5, u);
      const pct = (x) => Math.min(100, (x / max) * 100).toFixed(1) + "%";
      return { label, k, u, mn, rc, pass: u >= mn, state: u >= rc ? "rec" : u >= mn ? "min" : "low", v: pct(u), pmn: pct(mn), prc: pct(rc) };
    });

    // Verdict
    const state = evaluate(game, saved);
    const lowParts = parts.filter((p) => !p.pass);
    verdictBox.dataset.state = state;
    verdictHeading.textContent = {
      rec: "Meets recommended requirements",
      min: "Meets minimum requirements",
      low: "Below minimum requirements"
    }[state];
    document.getElementById("verdict-summary").textContent = {
      rec: "Your PC can run this game smoothly at recommended settings.",
      min: "Your PC can run this game, though you may need medium or low settings.",
      low: `Below the minimum: ${lowParts.map((p) => p.label).join(", ")}. Upgrading ${lowParts.length > 1 ? "these parts" : "this part"} is what would change the result.`
    }[state];

    // Per-part gauges
    document.getElementById("breakdown-list").innerHTML = parts
      .map(
        (p) => `
        <div class="part" data-state="${p.state}">
          <div class="part-top">
            <div><b>${p.label}</b><span class="you">${fmt[p.k](p.u)}</span></div>
            <span class="status">${words[p.state]}</span>
          </div>
          <div class="gauge" style="--v:${p.v};--mn:${p.pmn};--rc:${p.prc}"><i></i></div>
          <p class="part-note">Minimum ${fmt[p.k](p.mn)}, recommended ${fmt[p.k](p.rc)}</p>
        </div>`
      )
      .join("");

    // What else can this PC run?
    const groups = { rec: [], min: [], low: [] };
    Object.entries(GAMES).forEach(([key, g]) => {
      if (key !== saved.gameKey) groups[evaluate(g, saved)].push([key, g]);
    });
    const titles = {
      rec: "Runs at recommended settings",
      min: "Runs, with lower settings",
      low: "Below minimum for now"
    };
    document.getElementById("library").innerHTML = ["rec", "min", "low"]
      .filter((s) => groups[s].length)
      .map(
        (s) => `
        <div class="lib-group" data-state="${s}">
          <h3>${titles[s]} <span>${groups[s].length}</span></h3>
          <div class="lib-list">
            ${groups[s]
              .map(
                ([key, g]) => `
              <a class="lib-item" href="app.html?game=${key}">
                <span class="lib-thumb"><img src="${META[key].img}" alt="" onerror="this.style.display='none'"></span>
                <span class="lib-name">${g.name}</span>
              </a>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }
}