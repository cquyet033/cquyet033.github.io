(() => {
  "use strict";

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let activeGallery = [];
  let activeIndex = 0;
  let isVideoMode = false;

  function stopVideo() {
    if (!lightboxVideo) return;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
  }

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
    isVideoMode = false;
    stopVideo();
    lightboxVideo?.classList.add("is-hidden");
    lightboxImg?.classList.remove("is-hidden");
    prevBtn?.classList.remove("is-hidden");
    nextBtn?.classList.remove("is-hidden");
    activeGallery = gallery;
    activeIndex = Math.max(0, Math.min(index, gallery.length - 1));
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openVideo(video) {
    if (!lightbox || !lightboxVideo || !video?.src) return;
    isVideoMode = true;
    activeGallery = [];
    lightboxImg?.classList.add("is-hidden");
    prevBtn?.classList.add("is-hidden");
    nextBtn?.classList.add("is-hidden");
    lightboxVideo.classList.remove("is-hidden");
    lightboxVideo.poster = video.poster || "";
    lightboxVideo.src = video.src;
    if (lightboxCaption) lightboxCaption.textContent = `${video.title} — ${video.desc}`;
    if (lightboxCounter) lightboxCounter.textContent = "DEMO VIDEO";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxVideo.play().catch(() => {});
  }

  function close() {
    if (!lightbox) return;
    stopVideo();
    isVideoMode = false;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function step(delta) {
    if (isVideoMode || !activeGallery.length) return;
    activeIndex = (activeIndex + delta + activeGallery.length) % activeGallery.length;
    renderLightbox();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("lightbox-close")?.addEventListener("click", close);
    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    lightbox?.addEventListener("click", (ev) => {
      if (ev.target === lightbox) close();
    });

    document.addEventListener("keydown", (ev) => {
      if (!lightbox?.classList.contains("is-open")) return;
      if (ev.key === "Escape") close();
      if (!isVideoMode && ev.key === "ArrowLeft") step(-1);
      if (!isVideoMode && ev.key === "ArrowRight") step(1);
    });
  });

  window.PortfolioLightbox = { open, openVideo, close, step };
})();
