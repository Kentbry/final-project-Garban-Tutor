/* Tiers: CPU 1 = i3/Ryzen 3, 2 = i5/Ryzen 5, 3 = i7/Ryzen 7, 4 = i9/Ryzen 9
          GPU 1 = GTX 1050 / RX 560, 2 = GTX 1660 / RTX 3050, 3 = RTX 3060 / RX 6700 XT, 4 = RTX 4070+
   Keys must match the ?game= value in the links on index.html. */
const GAMES = {
  wuwa: {
    name: "Wuthering Waves",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 150, text: "i5 (9th Gen) / Ryzen 7 2700, GTX 1060 / RX 570, 16GB RAM, 150GB" },
    rec: { cpu: 3, gpu: 2, ram: 16, storage: 150, text: "i7 (9th Gen) / Ryzen 7 3700, RTX 2060 / RX 5700 XT, 16GB RAM, 150GB" }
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
    min: { cpu: 2, gpu: 2, ram: 16, storage: 130, text: "i5-8400 / Ryzen 5 1600, GTX 1060 6GB / RX 580 8GB, 16GB RAM, 130GB (SSD recommended)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 130, text: "i7-9700 / Ryzen 5 5500, RTX 2060 / RX 5700 XT / Arc A750, 16GB RAM, 130GB SSD" }
  },
  mhw: {
    name: "Monster Hunter Wilds",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 75, text: "i5-10400 / Ryzen 5 3600, GTX 1660 / RX 5500 XT (8GB VRAM), 16GB RAM, 75GB SSD" },
    rec: { cpu: 2, gpu: 3, ram: 16, storage: 75, text: "i5-11600K / Ryzen 5 3600X, RTX 2060 Super / RX 6600 (8GB VRAM), 16GB RAM, 75GB SSD" }
  },
  stellarblade: {
    name: "Stellar Blade",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 75, text: "i5-7600K / Ryzen 5 1600X, GTX 1060 6GB / RX 580, 16GB RAM, 75GB (SSD recommended)" },
    rec: { cpu: 2, gpu: 3, ram: 16, storage: 75, text: "i5-8400 / Ryzen 5 3600X, RTX 2060 Super / RX 5700 XT, 16GB RAM, 75GB SSD" }
  },
  gta5: {
    name: "Grand Theft Auto V",
    min: { cpu: 2, gpu: 1, ram: 8, storage: 105, text: "i7-4770 / FX-9590, GTX 1630 / RX 6400, 8GB RAM, 105GB SSD (Enhanced)" },
    rec: { cpu: 2, gpu: 3, ram: 16, storage: 105, text: "i5-9600K / Ryzen 5 3600, RTX 3060 / RX 6600 XT, 16GB RAM, 105GB SSD (Enhanced)" }
  },
  bg3: {
    name: "Baldur's Gate 3",
    min: { cpu: 2, gpu: 2, ram: 8, storage: 150, text: "i5-4690 / FX 8350, GTX 970 / RX 480 (4GB+ VRAM), 8GB RAM, 150GB SSD" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 150, text: "i7-8700K / Ryzen 5 3600, RTX 2060 Super / RX 5700 XT / Arc A580 (8GB+ VRAM), 16GB RAM, 150GB SSD" }
  },
  witcher3: {
    name: "The Witcher 3",
    min: { cpu: 2, gpu: 2, ram: 12, storage: 70, text: "i5-8400 / Ryzen 5 2600, GTX 1660 6GB / RX 5500 XT 8GB, 12GB RAM, 70GB SSD (Remastered)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 70, text: "i7-8700K / Ryzen 5 3600X, RTX 2060 Super / RX 6600 XT, 16GB RAM, 70GB SSD (Remastered)" }
  },
  gow: {
    name: "God of War",
    min: { cpu: 1, gpu: 1, ram: 8, storage: 70, text: "i5-2500K / Ryzen 3 1200, GTX 960 4GB / R9 290X 4GB, 8GB RAM, 70GB" },
    rec: { cpu: 2, gpu: 2, ram: 8, storage: 70, text: "i5-6600K / Ryzen 5 2400G, GTX 1060 6GB / RX 570 4GB, 8GB RAM, 70GB" }
  },
  helldivers2: {
    name: "Helldivers 2",
    min: { cpu: 2, gpu: 1, ram: 8, storage: 100, text: "i7-4790K / Ryzen 5 1500X, GTX 1050 Ti / RX 470, 8GB RAM, 100GB HDD" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 100, text: "i7-9700K / Ryzen 7 3700X, RTX 2060, 16GB RAM, 100GB SSD" }
  },
  hogwarts: {
    name: "Hogwarts Legacy",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 85, text: "i5-6600 / Ryzen 5 1400, GTX 960 4GB / RX 470 4GB, 16GB RAM, 85GB (HDD supported, SSD recommended)" },
    rec: { cpu: 3, gpu: 3, ram: 16, storage: 85, text: "i7-8700 / Ryzen 5 3600, GTX 1080 Ti / RX 5700 XT / Arc A770, 16GB RAM, 85GB SSD" }
  },
  palworld: {
    name: "Palworld",
    min: { cpu: 2, gpu: 2, ram: 16, storage: 40, text: "i5-9400F, GTX 1660, 16GB RAM, 40GB SSD" },
    rec: { cpu: 2, gpu: 3, ram: 32, storage: 40, text: "i5-12400 / Ryzen 5 5600X, RTX 3060 Ti / RX 6700 XT, 32GB RAM, 40GB SSD" }
  }
};

/* ---------- Home page: top games slider, genre filter & search ---------- */
const slider = document.querySelector(".slider");
if (slider) {
  const slides = Array.from(slider.querySelectorAll(".slide"));
  const prevBtn = slider.querySelector(".prev");
  const nextBtn = slider.querySelector(".next");
  const countEl = slider.querySelector(".count");
  let currentIndex = Math.max(0, slides.findIndex((s) => s.classList.contains("active")));

  function renderSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });
    if (countEl) {
      countEl.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
  }

  renderSlide(currentIndex);
  prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));
}

const chips = Array.from(document.querySelectorAll(".chip"));
const gameCards = Array.from(document.querySelectorAll(".game-card"));
const searchForm = document.getElementById("game-search-form");
const searchInput = document.getElementById("game-search-input");
const noResultsMsg = document.getElementById("no-results-msg");

if (chips.length || gameCards.length || searchForm) {
  let activeGenre = "all";

  function filterCatalog() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    gameCards.forEach((card) => {
      const cardGenre = card.dataset.genre || "";
      const title = (card.querySelector("h3")?.textContent || "").toLowerCase();
      const matchesGenre = activeGenre === "all" || cardGenre === activeGenre;
      const matchesQuery = !query || title.includes(query);
      const isMatch = matchesGenre && matchesQuery;
      card.hidden = !isMatch;
      if (isMatch) visibleCount += 1;
    });

    if (noResultsMsg) {
      noResultsMsg.hidden = visibleCount > 0;
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeGenre = chip.dataset.genre || "all";
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      filterCatalog();
    });
  });

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    filterCatalog();
  });

  searchInput?.addEventListener("input", filterCatalog);
}

/* ---------- Spec checker page ---------- */
/* ---------- Spec checker page ---------- */
const gameSelect = document.getElementById("game-select");
const specForm = document.getElementById("spec-form");

function updateRequirementsDisplay(gameKey) {
  const minEl = document.getElementById("min-specs");
  const recEl = document.getElementById("rec-specs");
  if (!minEl || !recEl) return;

  const game = GAMES[gameKey];
  if (!game) {
    minEl.textContent = "Select a game to view minimum specs.";
    recEl.textContent = "Select a game to view recommended specs.";
    return;
  }
  minEl.textContent = game.min.text;
  recEl.textContent = game.rec.text;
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

  specForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const gameKey = gameSelect.value;
    const cpu = Number(document.getElementById("cpu-select").value);
    const gpu = Number(document.getElementById("gpu-select").value);
    const ram = Number(document.getElementById("ram-input").value);
    const storage = Number(document.getElementById("storage-input").value);

    if (!gameKey || !GAMES[gameKey] || !cpu || !gpu || !ram || !storage) return;

    const userCheck = {
      gameKey,
      cpu,
      gpu,
      ram,
      storage
    };
    localStorage.setItem("gamespecData", JSON.stringify(userCheck));
    window.location.href = "results.html";
  });
}

/* ---------- Results page ---------- */
const verdictHeading = document.getElementById("verdict-heading");

if (verdictHeading) {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem("gamespecData"));
  } catch {
    saved = null;
  }

  const game = saved && saved.gameKey ? GAMES[saved.gameKey] : null;
  const verdictBox = verdictHeading.closest(".verdict");

  if (!saved || !game) {
    verdictHeading.textContent = "No PC specs found";
    document.getElementById("verdict-summary").textContent = "Please select a game and enter your specs first.";
  } else {
    document.getElementById("result-game-title").textContent = `Results for ${game.name}`;

    const meetsRec =
      saved.cpu >= game.rec.cpu &&
      saved.gpu >= game.rec.gpu &&
      saved.ram >= game.rec.ram &&
      saved.storage >= game.rec.storage;

    const meetsMin =
      saved.cpu >= game.min.cpu &&
      saved.gpu >= game.min.gpu &&
      saved.ram >= game.min.ram &&
      saved.storage >= game.min.storage;

    // Per-part data: your value, min, rec, and where each sits on the gauge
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

    if (verdictBox) {
      if (meetsRec) {
        verdictBox.dataset.state = "rec";
      } else if (meetsMin) {
        verdictBox.dataset.state = "min";
      } else {
        verdictBox.dataset.state = "low";
      }
    }

    if (meetsRec) {
      verdictHeading.textContent = "Meets recommended requirements";
      document.getElementById("verdict-summary").textContent = "Your PC can run this game smoothly at recommended settings.";
    } else if (meetsMin) {
      verdictHeading.textContent = "Meets minimum requirements";
      document.getElementById("verdict-summary").textContent = "Your PC can run this game, though you may need medium or low settings.";
    } else {
      const low = parts.filter((p) => !p.pass).map((p) => p.label).join(", ");
      verdictHeading.textContent = "Below minimum requirements";
      document.getElementById("verdict-summary").textContent = `Below the minimum: ${low}. Upgrading ${parts.filter((p) => !p.pass).length > 1 ? "these parts" : "this part"} is what would change the result.`;
    }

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
  }
}