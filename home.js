// Top games slider
const slides = [...document.querySelectorAll(".slide")];
if (slides.length) {
  let i = 0, timer;
  const slider = document.querySelector(".slider");
  const count = document.querySelector(".count");

  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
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
  start();
}

// Genre chips filter the latest games
const chips = document.querySelectorAll(".chip");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
    const genre = chip.dataset.genre;
    document.querySelectorAll("#games .game-card").forEach((card) => {
      card.hidden = genre !== "all" && card.dataset.genre !== genre;
    });
  });
});