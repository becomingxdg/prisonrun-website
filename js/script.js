/* =========================================
   PRISON RUN
   ========================================= */

/* Carousel: each button scrolls by one card plus the gap */
document.querySelectorAll("[data-carousel]").forEach((root) => {
    const track = root.querySelector(".carousel");

    const step = () => {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return track.firstElementChild.offsetWidth + gap;
    };

    root.querySelector("[data-carousel-prev]").addEventListener("click", () => {
        track.scrollBy({ left: -step() });
    });

    root.querySelector("[data-carousel-next]").addEventListener("click", () => {
        track.scrollBy({ left: step() });
    });
});

/* Hero video: don't autoplay for people who ask for reduced motion */
const heroVideo = document.querySelector(".hero-video");

if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
}
