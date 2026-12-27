(() => {
  "use strict";

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");

  let activeGallery = [];
  let activeIndex = 0;

  function renderLightbox() {
    if (!activeGallery.length || !lightboxImg) return;
    const shot = activeGallery[activeIndex];
    lightboxImg.src = shot.src;
    lightboxImg.alt = shot.title;
    if (lightboxCaption) lightboxCaption.textContent = `${shot.title} — ${shot.desc}`;
    if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${activeGallery.length}`;
  }

  function open(gallery, index) {
    if (!lightbox || !gallery.length) return;
    activeGallery = gallery;
    activeIndex = Math.max(0, Math.min(index, gallery.length - 1));
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function step(delta) {
    if (!activeGallery.length) return;
    activeIndex = (activeIndex + delta + activeGallery.length) % activeGallery.length;
    renderLightbox();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("lightbox-close")?.addEventListener("click", close);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => step(-1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => step(1));

    lightbox?.addEventListener("click", (ev) => {
      if (ev.target === lightbox) close();
    });

    document.addEventListener("keydown", (ev) => {
      if (!lightbox?.classList.contains("is-open")) return;
      if (ev.key === "Escape") close();
      if (ev.key === "ArrowLeft") step(-1);
      if (ev.key === "ArrowRight") step(1);
    });
  });

  window.PortfolioLightbox = { open, close, step };
})();
