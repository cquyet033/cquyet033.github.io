(() => {
  "use strict";

  const ARROW_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
  const PLAY_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>`;
  const STORAGE_KEY = "portfolio_lang";

  const caseListEl = document.getElementById("projects-root");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const langBtns = Array.from(document.querySelectorAll(".lang-btn"));
  const toastEl = document.getElementById("toast");

  let currentLang = "en";
  let activeFilter = "all";

  const getDict = (lang) => (window.PORTFOLIO_I18N || {})[lang] || (window.PORTFOLIO_I18N || {}).en || {};
  const getProjects = (lang) =>
    lang === "vi" && window.PORTFOLIO_PROJECTS_VI ? window.PORTFOLIO_PROJECTS_VI : window.PORTFOLIO_PROJECTS_EN || [];

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add("is-visible");
    window.clearTimeout(showToast.tid);
    showToast.tid = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function renderGalleryBoard(project, dict) {
    const first = project.gallery[0];
    const isPortrait = project.layout === "portrait";
    const tileCls = isPortrait ? "thumb-tile thumb-tile--portrait" : "thumb-tile";
    const thumbs = project.gallery
      .map(
        (shot, idx) =>
          `<button type="button" class="${tileCls} ${idx === 0 ? "is-active" : ""}" data-shot="${idx}" aria-label="${shot.title}"><img src="${shot.src}" alt="${shot.title}" loading="lazy" /></button>`
      )
      .join("");

    const noteHtml = `
      <div class="stage-note">
        <div>
          <div class="stage-note-title" data-stage-title="true">${first.title}</div>
          <div class="stage-note-desc" data-stage-desc="true">${first.desc}</div>
        </div>
        <span class="zoom-chip">${dict.zoomChip || "Click to enlarge"}</span>
      </div>`;

    const primaryHtml = `<div class="${isPortrait ? "portrait-primary" : "landscape-primary"}" role="button" tabindex="0" data-zoom="true" aria-label="${first.title}"><img src="${first.src}" alt="${first.title}" data-stage-img="true" /></div>`;

    const gridMod = project.gallery.length > 6 ? (isPortrait ? " portrait-thumbs--grid4" : " landscape-thumbs--grid4") : "";
    if (isPortrait) {
      return `<div class="gallery-board" data-gallery="${project.id}"><div class="portrait-showcase">${primaryHtml}<div class="portrait-side">${noteHtml}<div class="portrait-thumbs${gridMod}">${thumbs}</div></div></div></div>`;
    }
    return `<div class="gallery-board" data-gallery="${project.id}"><div class="landscape-showcase">${primaryHtml}${noteHtml}<div class="landscape-thumbs${gridMod}">${thumbs}</div></div></div>`;
  }

  function renderCaseChapter(project, dict) {
    const demoBtn = project.demoVideo
      ? `<button type="button" class="btn btn-ink" data-play-demo="${project.id}">${PLAY_SVG} ${project.demoVideo.label}</button>`
      : "";
    const linksHtml =
      demoBtn +
      (project.links || [])
        .map((l) => `<a class="btn ${l.primary ? "btn-ink" : "btn-outline"}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ${ARROW_SVG}</a>`)
        .join("");
    const specsHtml = project.specs
      .map((r) => `<div class="spec-row"><span class="spec-label">${r.label}</span><span class="spec-value">${r.value}</span></div>`)
      .join("");
    const bulletsHtml = project.highlights.map((h) => `<li>${h}</li>`).join("");

    return `
      <article class="case-chapter reveal is-visible" id="project-${project.id}" data-category="${project.category}">
        <div class="case-header">
          <div class="case-num" aria-hidden="true">${project.index}</div>
          <div class="case-title-group">
            <div class="case-kicker">${project.kicker}</div>
            <h3 class="case-title">${project.title}</h3>
            <p class="case-lead">${project.tagline}</p>
          </div>
          ${linksHtml ? `<div class="case-links">${linksHtml}</div>` : ""}
        </div>
        ${renderGalleryBoard(project, dict)}
        <div class="case-details-grid">
          <div>
            <h4 class="detail-heading">${dict.detailArch || "Architecture &amp; Direct Contributions"}</h4>
            <ul class="eng-list">${bulletsHtml}</ul>
          </div>
          <aside class="spec-sheet" aria-label="${project.title}">
            <h4 class="detail-heading">${dict.detailSpecs || "Technical Specifications"}</h4>
            ${specsHtml}
            <div class="spec-stack">${project.stackText}</div>
          </aside>
        </div>
      </article>`;
  }

  function bindGalleries(projects) {
    const byId = new Map(projects.map((p) => [p.id, p]));
    document.querySelectorAll("[data-play-demo]").forEach((btn) => {
      const project = byId.get(btn.dataset.playDemo);
      if (project?.demoVideo) {
        btn.addEventListener("click", () => window.PortfolioLightbox?.openVideo(project.demoVideo));
      }
    });
    document.querySelectorAll("[data-gallery]").forEach((board) => {
      const project = byId.get(board.dataset.gallery);
      if (!project) return;

      let current = 0;
      const imgEl = board.querySelector("[data-stage-img]");
      const titleEl = board.querySelector("[data-stage-title]");
      const descEl = board.querySelector("[data-stage-desc]");
      const zoomEl = board.querySelector("[data-zoom]");
      const thumbs = Array.from(board.querySelectorAll("[data-shot]"));

      const setShot = (idx) => {
        const shot = project.gallery[idx];
        if (!shot || !imgEl) return;
        current = idx;
        imgEl.src = shot.src;
        imgEl.alt = shot.title;
        if (titleEl) titleEl.textContent = shot.title;
        if (descEl) descEl.textContent = shot.desc;
        thumbs.forEach((btn, i) => btn.classList.toggle("is-active", i === idx));
      };

      thumbs.forEach((btn) => btn.addEventListener("click", () => setShot(Number(btn.dataset.shot))));
      if (zoomEl) {
        const trigger = () => window.PortfolioLightbox?.open(project.gallery, current);
        zoomEl.addEventListener("click", trigger);
        zoomEl.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            trigger();
          }
        });
      }
    });
  }

  function applyFilter(filter) {
    activeFilter = filter;
    filterTabs.forEach((t) => t.classList.toggle("is-active", t.dataset.filter === filter));
    document.querySelectorAll(".case-chapter").forEach((chapter) => {
      chapter.classList.toggle("is-hidden", filter !== "all" && chapter.dataset.category !== filter);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "vi" ? "vi" : "en";
    const dict = getDict(currentLang);
    document.documentElement.lang = currentLang;
    if (dict.docTitle) document.title = dict.docTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (dict[el.dataset.i18n] !== undefined) el.textContent = dict[el.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      if (dict[el.dataset.i18nHtml] !== undefined) el.innerHTML = dict[el.dataset.i18nHtml];
    });
    document.querySelectorAll("[data-pdf-link]").forEach((a) => {
      const target = a.dataset.pdfLink === "cv" ? dict.cvPdf : dict.portfolioPdf;
      if (target) a.setAttribute("href", target);
    });
    langBtns.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.lang === currentLang));

    const projects = getProjects(currentLang);
    if (caseListEl && projects.length) {
      caseListEl.innerHTML = projects.map((p) => renderCaseChapter(p, dict)).join("");
      bindGalleries(projects);
      applyFilter(activeFilter);
    }

    try { window.localStorage.setItem(STORAGE_KEY, currentLang); } catch { /* ignore */ }
  }

  function bindControls() {
    filterTabs.forEach((tab) => tab.addEventListener("click", () => applyFilter(tab.dataset.filter)));
    langBtns.forEach((btn) => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));
    document.querySelectorAll("[data-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        document.getElementById(`project-${card.dataset.jump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
      const dict = getDict(currentLang);
      try {
        await navigator.clipboard.writeText("cquyet033@gmail.com");
        showToast(dict.toastCopied || "Copied email: cquyet033@gmail.com");
      } catch {
        showToast(dict.toastFallback || "Email: cquyet033@gmail.com");
      }
    });
  }

  function bindReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    let saved = "en";
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "vi" || stored === "en") saved = stored;
    } catch { /* ignore */ }
    bindControls();
    applyLanguage(saved);
    bindReveal();
  });
})();
