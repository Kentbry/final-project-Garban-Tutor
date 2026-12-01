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