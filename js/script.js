/* =========================================
   PRISON RUN — CAROUSEL
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".carousel-wrap").forEach((wrap) => {
        const carousel = wrap.querySelector(".carousel");
        const prev = wrap.querySelector("[data-carousel-prev]");
        const next = wrap.querySelector("[data-carousel-next]");

        if (!carousel) return;

        const getStep = () => {
            const card = carousel.querySelector(".process-card");

            if (!card) {
                return carousel.clientWidth * 0.8;
            }

            const track = carousel.querySelector(".carousel-track");
            const styles = window.getComputedStyle(track);
            const gap = parseFloat(styles.columnGap || styles.gap) || 0;

            return card.getBoundingClientRect().width + gap;
        };

        prev?.addEventListener("click", () => {
            carousel.scrollBy({
                left: -getStep(),
                behavior: "smooth"
            });
        });

        next?.addEventListener("click", () => {
            carousel.scrollBy({
                left: getStep(),
                behavior: "smooth"
            });
        });
    });
});
