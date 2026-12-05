// ============================================================================
// MAIN.JS — Catálogo Digital Automático, Pestañas, Filtros y Lightbox
// Proyecto: Patasola: El Inicio de la Leyenda (Kienan)
// ============================================================================

let openLightboxWithGroup = null;

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initCopyItchioUrl();
  initScriptReader();
  initLightbox();
  initCatalogShowcase();
  renderGallery("all");
  initGalleryFilters();
  initDiagramTabs();
  initRequirementsSection();
  initAPASection();
});

// 1. Menú móvil accesible con backdrop y resaltado automático de sección activa
function initNavigation() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("nav-drawer");
  const backdrop = document.getElementById("nav-backdrop");
  const links = document.querySelectorAll(".nav-link");

  function setMenuState(open) {
    if (!menuBtn || !drawer || !backdrop) return;
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", () => setMenuState(false));
  }

  links.forEach(link => {
    link.addEventListener("click", () => setMenuState(false));
  });

  const sections = document.querySelectorAll("main > section[id]");
  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 130;
    sections.forEach(sec => {
      const id = sec.getAttribute("id");
      const navItem = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!navItem) return;
      const active = pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight;
      navItem.classList.toggle("active", active);
    });
  }, { passive: true });
}

// 2. Copiar enlaces oficiales (itch.io y video de YouTube)
function initCopyItchioUrl() {
  const bindCopy = (btnId, url) => {
    const btn = document.getElementById(btnId);
    if (!btn || !url) return;

    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(url).then(() => {
        const span = btn.querySelector("span");
        const prev = span ? span.textContent : "Copiar enlace";
        if (span) span.textContent = "Enlace copiado";
        btn.classList.add("copied");
        setTimeout(() => {
          if (span) span.textContent = prev;
          btn.classList.remove("copied");
        }, 2000);
      });
    });
  };

  bindCopy("copy-itch-url-btn", PROJECT_DATA.itchioUrl);
  bindCopy("copy-video-url-btn", PROJECT_DATA.youtubeUrl);
}

// 3. Lector de Guion Literario
function initScriptReader() {
  const container = document.getElementById("script-acts-container");
  const tabs = document.querySelectorAll(".script-tab-btn");
  if (!container) return;

  function renderAct(actFilter) {
    const acts = actFilter === "all"
      ? PROJECT_DATA.scriptActs
      : PROJECT_DATA.scriptActs.filter(a => a.id === actFilter);

    container.innerHTML = acts.map(act => `
      <div class="act-group">
        <div class="act-banner">
          <h4>${act.title}</h4>
          <p>${act.subtitle}</p>
        </div>
        <div class="scenes-grid">
          ${act.scenes.map(sc => `
            <article class="scene-card ${sc.dialogues ? "full-span" : ""}">
              <div class="scene-head">
                <span class="scene-num">${sc.number}</span>
                <h5 class="scene-loc">${sc.heading}</h5>
              </div>
              <p class="scene-desc">${sc.action}</p>
              ${sc.sfx ? `<div class="scene-sfx">Ambiente / Sonido: ${sc.sfx}</div>` : ""}
              ${sc.dialogues ? `
                <div class="dialogue-stack">
                  ${sc.dialogues.map(d => `
                    <div class="dialogue-box">
                      <span class="dialogue-speaker">${d.speaker}</span>
                      <span class="dialogue-note">${d.parenthetical}</span>
                      <p>“${d.line}”</p>
                    </div>
                  `).join("")}
                </div>
              ` : ""}
            </article>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  renderAct("acto-1");

  tabs.forEach(btn => {
    btn.addEventListener("click", () => {
      tabs.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderAct(btn.dataset.act);
    });
  });
}

// 4. Catálogo Digital Editorial con Deslizamiento Suave Automático (19 páginas PDF)
function initCatalogShowcase() {
  const showcase = document.getElementById("catalog-showcase");
  const chaptersBar = document.getElementById("catalog-chapters-bar");
  const viewport = document.getElementById("catalog-viewport");
  const track = document.getElementById("catalog-track");
  const thumbsStrip = document.getElementById("catalog-thumbs-strip");
  const prevBtn = document.getElementById("catalog-prev-btn");
  const nextBtn = document.getElementById("catalog-next-btn");
  const playPauseBtn = document.getElementById("catalog-playpause-btn");
  const playPauseLabel = document.getElementById("catalog-playpause-label");
  const zoomBtn = document.getElementById("catalog-zoom-btn");
  const progressFill = document.getElementById("catalog-progress-fill");

  const indicatorEl = document.getElementById("catalog-page-indicator");
  const categoryEl = document.getElementById("catalog-page-category");
  const titleEl = document.getElementById("catalog-page-title");
  const summaryEl = document.getElementById("catalog-page-summary");

  if (!showcase || !track || !thumbsStrip || !chaptersBar) return;

  const pages = PROJECT_DATA.catalogPages;
  const chapters = PROJECT_DATA.catalogChapters;
  const SLIDE_DURATION_MS = 5500;

  let activeIndex = 0;
  let elapsedMs = 0;
  let lastFrameTime = performance.now();
  let isManuallyPaused = false;
  let isPointerInside = false;
  let isVisibleOnScreen = false;

  // Renderizar índice de capítulos
  chaptersBar.innerHTML = chapters.map(ch => `
    <button type="button" class="chapter-pill-btn" data-chapter="${ch.id}" data-start="${ch.startPage - 1}">
      ${ch.label}
    </button>
  `).join("");

  // Renderizar láminas 16:9 del catálogo
  track.innerHTML = pages.map((p, idx) => `
    <figure class="catalog-slide ${idx === 0 ? "is-active" : ""}" data-index="${idx}">
      <img src="${p.img}" alt="Página ${p.num} — ${p.title}" loading="${idx < 3 ? "eager" : "lazy"}" draggable="false">
    </figure>
  `).join("");

  // Renderizar tira de miniaturas
  thumbsStrip.innerHTML = pages.map((p, idx) => `
    <button type="button" class="catalog-thumb-btn ${idx === 0 ? "active" : ""}" data-thumb="${idx}" aria-label="Ir a la página ${p.num}: ${p.title}">
      <img src="${p.img}" alt="" loading="lazy" draggable="false">
      <span class="catalog-thumb-num">${String(p.num).padStart(2, "0")}</span>
    </button>
  `).join("");

  const slideEls = Array.from(track.querySelectorAll(".catalog-slide"));
  const thumbBtns = Array.from(thumbsStrip.querySelectorAll(".catalog-thumb-btn"));
  const chapterBtns = Array.from(chaptersBar.querySelectorAll(".chapter-pill-btn"));

  function updateTrackPosition() {
    if (!slideEls.length) return;
    const targetSlide = slideEls[activeIndex];
    const firstSlide = slideEls[0];
    const offset = targetSlide.offsetLeft - firstSlide.offsetLeft;
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;
  }

  function centerActiveThumb() {
    const activeThumb = thumbBtns[activeIndex];
    if (!activeThumb) return;
    const targetLeft = activeThumb.offsetLeft - (thumbsStrip.clientWidth / 2) + (activeThumb.clientWidth / 2);
    thumbsStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }

  function goToPage(index, resetTimer = true) {
    activeIndex = (index + pages.length) % pages.length;
    const current = pages[activeIndex];

    slideEls.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeIndex);
    });

    thumbBtns.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeIndex);
    });

    chapterBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.chapter === current.chapter);
    });

    if (indicatorEl) {
      indicatorEl.textContent = `${String(current.num).padStart(2, "0")} / ${pages.length}`;
    }
    if (categoryEl) categoryEl.textContent = current.category;
    if (titleEl) titleEl.textContent = current.title;
    if (summaryEl) summaryEl.textContent = current.summary;

    updateTrackPosition();
    centerActiveThumb();

    if (resetTimer) {
      elapsedMs = 0;
      if (progressFill) progressFill.style.transform = "scaleX(0)";
    }
  }

  // Abrir catálogo en Lightbox
  function openCurrentInLightbox() {
    if (!openLightboxWithGroup) return;
    const group = pages.map(p => ({
      src: p.img,
      title: `Libro de Producción (${String(p.num).padStart(2, "0")}/${pages.length}) — ${p.title}`,
      desc: p.summary
    }));
    openLightboxWithGroup(group, activeIndex);
  }

  // Eventos de clic en láminas (si clica una adyacente avanza a ella; si clica la activa la amplía)
  slideEls.forEach((el, idx) => {
    el.addEventListener("click", () => {
      if (idx === activeIndex) {
        openCurrentInLightbox();
      } else {
        goToPage(idx, true);
      }
    });
  });

  thumbBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => goToPage(idx, true));
  });

  chapterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const startIdx = parseInt(btn.dataset.start, 10) || 0;
      goToPage(startIdx, true);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => goToPage(activeIndex - 1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => goToPage(activeIndex + 1, true));
  if (zoomBtn) zoomBtn.addEventListener("click", openCurrentInLightbox);

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      isManuallyPaused = !isManuallyPaused;
      playPauseBtn.classList.toggle("paused", isManuallyPaused);
      playPauseBtn.setAttribute("aria-pressed", String(isManuallyPaused));
      if (playPauseLabel) {
        playPauseLabel.textContent = isManuallyPaused ? "Reanudar auto-avance" : "Auto-avance activo";
      }
    });
  }

  // Pausa inteligente al posar el cursor encima del escenario
  if (viewport) {
    viewport.addEventListener("mouseenter", () => { isPointerInside = true; });
    viewport.addEventListener("mouseleave", () => { isPointerInside = false; });

    // Soporte táctil Swipe en móviles y tablets
    let touchStartX = 0;
    let touchDeltaX = 0;

    viewport.addEventListener("touchstart", (e) => {
      isPointerInside = true;
      touchStartX = e.touches[0].clientX;
      touchDeltaX = 0;
    }, { passive: true });

    viewport.addEventListener("touchmove", (e) => {
      touchDeltaX = e.touches[0].clientX - touchStartX;
    }, { passive: true });

    viewport.addEventListener("touchend", () => {
      isPointerInside = false;
      if (Math.abs(touchDeltaX) > 42) {
        if (touchDeltaX < 0) {
          goToPage(activeIndex + 1, true);
        } else {
          goToPage(activeIndex - 1, true);
        }
      }
    });
  }

  // Solo activar auto-avance cuando el catálogo es visible en pantalla
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisibleOnScreen = entry.isIntersecting;
      });
    }, { threshold: 0.25 });
    observer.observe(showcase);
  } else {
    isVisibleOnScreen = true;
  }

  // Recálculo exacto al redimensionar pantalla
  if ("ResizeObserver" in window && viewport) {
    const ro = new ResizeObserver(() => updateTrackPosition());
    ro.observe(viewport);
  } else {
    window.addEventListener("resize", updateTrackPosition);
  }

  // Motor fluido de auto-deslizamiento a 60 FPS
  const lightboxModal = document.getElementById("lightbox-modal");
  function tick(now) {
    const dt = Math.min(100, now - lastFrameTime);
    lastFrameTime = now;

    const lightboxOpen = lightboxModal && lightboxModal.classList.contains("open");
    const shouldAdvance = isVisibleOnScreen && !isManuallyPaused && !isPointerInside && !lightboxOpen;

    if (shouldAdvance) {
      elapsedMs += dt;
      const ratio = Math.min(1, elapsedMs / SLIDE_DURATION_MS);
      if (progressFill) {
        progressFill.style.transform = `scaleX(${ratio})`;
      }
      if (elapsedMs >= SLIDE_DURATION_MS) {
        goToPage(activeIndex + 1, true);
      }
    }

    requestAnimationFrame(tick);
  }

  goToPage(0, true);
  requestAnimationFrame((t) => {
    lastFrameTime = t;
    requestAnimationFrame(tick);
  });
}

// 5. Galería Multimedia Filtrable
function renderGallery(category) {
  const grid = document.getElementById("gallery-grid");
  const countBadge = document.getElementById("gallery-count-badge");
  if (!grid) return;

  const items = category === "all"
    ? PROJECT_DATA.galleryItems
    : PROJECT_DATA.galleryItems.filter(item => item.category === category);

  if (countBadge) {
    countBadge.textContent = `${items.length} de ${PROJECT_DATA.galleryItems.length} piezas gráficas`;
  }

  grid.innerHTML = items.map(item => `
    <figure class="gallery-item" data-lightbox-img="${item.img}" data-lightbox-title="${item.title}" data-lightbox-desc="${item.desc}">
      <div class="gallery-thumb ${item.paperBg ? "paper-surface" : ""}">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <span class="gallery-cat-pill">${item.badge}</span>
      </div>
      <figcaption class="gallery-body">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </figcaption>
    </figure>
  `).join("");
}

function initGalleryFilters() {
  const btns = document.querySelectorAll(".gallery-filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });
}

// 6. Pestañas de Diagramas Técnicos
function initDiagramTabs() {
  const btns = document.querySelectorAll(".diagram-tab-btn");
  const panels = document.querySelectorAll(".diagram-panel");

  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.diagtab;
      btns.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(targetId);
      if (target) target.classList.add("active");
    });
  });
}

// 7. Matriz Compacta y Responsiva de Requerimientos
function initRequirementsSection() {
  const tbody = document.getElementById("requirements-tbody");
  const countEl = document.getElementById("req-count-text");
  const searchInput = document.getElementById("req-search-input");
  const catBtns = document.querySelectorAll(".req-filter-btn");
  const toggleBtn = document.getElementById("toggle-reqs-btn");
  if (!tbody) return;

  let currentCat = "all";
  let currentQuery = "";
  let expanded = false;
  const INITIAL_LIMIT = 6;

  function updateTable() {
    const q = currentQuery.trim().toLowerCase();
    const filtered = PROJECT_DATA.requirements.filter(r => {
      const matchCat = currentCat === "all" || r.category === currentCat;
      const matchQ = !q ||
        r.id.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.req.toLowerCase().includes(q) ||
        r.criteria.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const isFiltered = currentCat !== "all" || q.length > 0;
    const visible = (expanded || isFiltered) ? filtered : filtered.slice(0, INITIAL_LIMIT);

    if (countEl) {
      countEl.textContent = `Mostrando ${visible.length} de ${filtered.length} requerimientos`;
    }

    if (toggleBtn) {
      if (isFiltered || filtered.length <= INITIAL_LIMIT) {
        toggleBtn.style.display = "none";
      } else {
        toggleBtn.style.display = "inline-flex";
        toggleBtn.textContent = expanded
          ? "Contraer matriz de requerimientos (Mostrar 6)"
          : `Mostrar los ${filtered.length} requerimientos completos`;
      }
    }

    tbody.innerHTML = visible.map(r => `
      <tr>
        <td data-label="ID"><span class="req-code ${r.id.startsWith("RNF") ? "rnf" : "rf"}">${r.id}</span></td>
        <td data-label="Categoría"><span class="req-cat">${r.category}</span></td>
        <td data-label="Elemento"><strong>${r.title}</strong></td>
        <td data-label="Requerimiento">${r.req}</td>
        <td data-label="Criterio de Aceptación">${r.criteria}</td>
      </tr>
    `).join("");
  }

  updateTable();

  catBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      catBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCat = btn.dataset.reqcat;
      updateTable();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentQuery = e.target.value;
      updateTable();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      expanded = !expanded;
      updateTable();
    });
  }
}

// 8. Referencias Bibliográficas APA con vista inicial compacta
function initAPASection() {
  const listEl = document.getElementById("apa-references-list");
  const toggleBtn = document.getElementById("toggle-apa-btn");
  if (!listEl) return;

  let showAll = false;
  const INITIAL_APA = 5;

  function render() {
    const items = showAll
      ? PROJECT_DATA.apaReferences
      : PROJECT_DATA.apaReferences.slice(0, INITIAL_APA);

    listEl.innerHTML = items.map(ref => `
      <li class="apa-entry">
        <p class="apa-cite">${ref.citation}</p>
        <span class="apa-meta">Aporte al proyecto: ${ref.note}</span>
      </li>
    `).join("");

    if (toggleBtn) {
      toggleBtn.textContent = showAll
        ? "Contraer lista bibliográfica (Mostrar 5)"
        : `Ver las ${PROJECT_DATA.apaReferences.length} referencias bibliográficas completas`;
    }
  }

  render();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      showAll = !showAll;
      render();
    });
  }
}

// 9. Visor Lightbox con soporte de grupos, Anterior / Siguiente y teclado
function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const imgEl = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const descEl = document.getElementById("lightbox-desc");
  const counterEl = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!modal || !imgEl) return;

  let currentGroup = [];
  let currentIndex = 0;

  function showSlide(idx) {
    if (!currentGroup.length) return;
    currentIndex = (idx + currentGroup.length) % currentGroup.length;
    const item = currentGroup[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.title;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (counterEl) {
      counterEl.textContent = currentGroup.length > 1
        ? `${currentIndex + 1} / ${currentGroup.length}`
        : "";
    }
    const showNav = currentGroup.length > 1 ? "flex" : "none";
    if (prevBtn) prevBtn.style.display = showNav;
    if (nextBtn) nextBtn.style.display = showNav;
  }

  openLightboxWithGroup = function (group, startIdx) {
    currentGroup = group;
    showSlide(startIdx || 0);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  document.body.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox-img]");
    if (!trigger) return;

    const parentGrid = trigger.closest(".gallery-grid");
    const triggers = parentGrid
      ? Array.from(parentGrid.querySelectorAll("[data-lightbox-img]"))
      : [trigger];

    const group = triggers.map(el => ({
      src: el.getAttribute("data-lightbox-img"),
      title: el.getAttribute("data-lightbox-title") || "Pieza Gráfica",
      desc: el.getAttribute("data-lightbox-desc") || ""
    }));

    const startIdx = Math.max(0, triggers.indexOf(trigger));
    openLightboxWithGroup(group, startIdx);
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    imgEl.src = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });
}
