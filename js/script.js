document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const prev = carousel.parentElement.querySelector("[data-carousel-prev]");
  const next = carousel.parentElement.querySelector("[data-carousel-next]");
  if (!track || !prev || !next) return;
  const step = () => {
    const card = track.querySelector(".process-card");
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "0");
    return card ? card.getBoundingClientRect().width + gap : carousel.clientWidth;
  };
  prev.addEventListener("click", () => carousel.scrollBy({left:-step(), behavior:"smooth"}));
  next.addEventListener("click", () => carousel.scrollBy({left:step(), behavior:"smooth"}));
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      carousel.scrollBy({left:(e.key === "ArrowRight" ? 1 : -1) * step(), behavior:"smooth"});
    }
  });
});
