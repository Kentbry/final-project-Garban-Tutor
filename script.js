const GAMES = {
  wuwa: {
    name: "Wuthering Waves",
    min: { cpu: 2, gpu: 1, ram: 16, storage: 30, text: "i5 / Ryzen 5, GTX 1060, 16GB RAM, 30GB" },
    rec: { cpu: 3, gpu: 2, ram: 16, storage: 30, text: "i7 / Ryzen 7, RTX 2060, 16GB RAM, 30GB" }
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
  }
};

const gameSelect = document.getElementById("game-select");
const specForm = document.getElementById("spec-form");

function updateRequirementsDisplay(gameKey) {
  const game = GAMES[gameKey];
  if (!game) return;
  document.getElementById("min-specs").textContent = game.min.text;
  document.getElementById("rec-specs").textContent = game.rec.text;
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

const verdictHeading = document.getElementById("verdict-heading");

if (verdictHeading) {
  const saved = JSON.parse(localStorage.getItem("gamespecData"));
  const game = saved ? GAMES[saved.gameKey] : null;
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

    if (meetsRec) {
      verdictBox.dataset.state = "rec";
      verdictHeading.textContent = "Meets recommended requirements";
      document.getElementById("verdict-summary").textContent = "Your PC can run this game smoothly at recommended settings.";
    } else if (meetsMin) {
      verdictBox.dataset.state = "min";
      verdictHeading.textContent = "Meets minimum requirements";
      document.getElementById("verdict-summary").textContent = "Your PC can run this game, though you may need medium or low settings.";
    } else {
      const low = parts.filter((p) => !p.pass).map((p) => p.label).join(", ");
      verdictBox.dataset.state = "low";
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