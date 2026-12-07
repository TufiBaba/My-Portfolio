/* ═══════════════════════════════════════════════════════════
   BURAK TUFAN — Portfolio Interactions & Project Rendering
   (Proje verileri projects-data.js dosyasından yüklenir.)
═══════════════════════════════════════════════════════════ */

/* ── FLOATING LIFEBLOOD SPORES ──────────────────────────── */
function initLifebloodSpores() {
  const container = document.getElementById('lifeblood-spores');
  if (!container) return;

  const sporeConfigs = [
    { left: 6,  size: 5, dur: 19, delay: -3,  drift: 28,  op: 0.55, warm: false },
    { left: 14, size: 3, dur: 24, delay: -11, drift: -22, op: 0.42, warm: false },
    { left: 22, size: 6, dur: 21, delay: -7,  drift: 34,  op: 0.50, warm: false },
    { left: 31, size: 4, dur: 17, delay: -14, drift: -18, op: 0.45, warm: false },
    { left: 42, size: 3, dur: 26, delay: -5,  drift: 20,  op: 0.38, warm: false },
    { left: 53, size: 5, dur: 20, delay: -16, drift: -30, op: 0.48, warm: false },
    { left: 64, size: 4, dur: 23, delay: -9,  drift: 24,  op: 0.50, warm: true  },
    { left: 72, size: 6, dur: 18, delay: -2,  drift: -24, op: 0.56, warm: false },
    { left: 79, size: 4, dur: 25, delay: -13, drift: 18,  op: 0.46, warm: true  },
    { left: 86, size: 5, dur: 21, delay: -6,  drift: -28, op: 0.52, warm: false },
    { left: 93, size: 3, dur: 16, delay: -10, drift: 22,  op: 0.48, warm: true  },
    { left: 18, size: 4, dur: 28, delay: -19, drift: 30,  op: 0.36, warm: false },
    { left: 48, size: 3, dur: 22, delay: -1,  drift: -16, op: 0.40, warm: false },
    { left: 68, size: 5, dur: 27, delay: -21, drift: 26,  op: 0.44, warm: false },
    { left: 89, size: 6, dur: 24, delay: -15, drift: -20, op: 0.52, warm: false }
  ];

  const frag = document.createDocumentFragment();
  sporeConfigs.forEach(cfg => {
    const dot = document.createElement('span');
    dot.className = cfg.warm ? 'spore warm' : 'spore';
    dot.style.left = `${cfg.left}%`;
    dot.style.width = `${cfg.size}px`;
    dot.style.height = `${cfg.size}px`;
    dot.style.setProperty('--dur', `${cfg.dur}s`);
    dot.style.setProperty('--delay', `${cfg.delay}s`);
    dot.style.setProperty('--drift', `${cfg.drift}px`);
    dot.style.setProperty('--op', String(cfg.op));
    frag.appendChild(dot);
  });
  container.appendChild(frag);
}

/* ── SCROLL REVEAL ──────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${idx * 0.06}s`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

function observeReveals(root = document) {
  root.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}

/* ── PROJECT CARD RENDERING & ARCHIVE FILTERS ───────────── */
function createProjectCard(project, { eager = false, immediate = false } = {}) {
  const article = document.createElement('article');
  article.className = immediate ? 'project-card reveal visible' : 'project-card reveal';
  article.setAttribute('role', 'button');
  article.setAttribute('tabindex', '0');
  article.dataset.project = project.id;
  article.setAttribute('aria-label', `${project.title} proje detaylarını aç`);

  const tagsMarkup = (project.cardTags || [])
    .map(tag => `<span class="ptag">${tag}</span>`)
    .join('');

  article.innerHTML = `
    <div class="pc-media">
      <img src="${project.cardImage || project.image}"
           alt="${project.cardImageAlt || project.imageAlt || project.title}"
           loading="${eager ? 'eager' : 'lazy'}">
      <div class="pc-media-badges">
        <span class="pc-engine-pill">${project.cardEngine || project.engine}</span>
        ${project.cardGenre ? `<span class="pc-genre-pill">${project.cardGenre}</span>` : ''}
      </div>
    </div>
    <div class="pc-body">
      <div class="pc-head">
        <h3 class="pc-name">${project.title}</h3>
        <span class="pc-arrow" aria-hidden="true">&rarr;</span>
      </div>
      <p class="pc-desc">${project.cardDesc || project.tagline}</p>
      <div class="pc-tags">${tagsMarkup}</div>
      <span class="pc-cta">Detayları ve ekran görüntülerini incele &rarr;</span>
    </div>
  `;

  article.addEventListener('click', () => openModal(project.id));
  article.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(project.id);
    }
  });

  return article;
}

function initProjectsSection() {
  const grid = document.getElementById('projects-grid');
  if (!grid || typeof PROJECTS === 'undefined') return;

  const mode = grid.dataset.projectsMode || 'all';
  const countEl = document.getElementById('projects-count');
  const filtersEl = document.getElementById('projects-filters');

  let activeEngine = 'all';

  function updateCount(shownCount, totalCount) {
    if (!countEl) return;
    if (activeEngine === 'all') {
      countEl.textContent = `Toplam ${totalCount} Proje`;
    } else {
      countEl.textContent = `${activeEngine} · ${shownCount} / ${totalCount} Proje`;
    }
  }

  function renderGrid({ immediate = false } = {}) {
    let list;
    if (mode === 'featured') {
      const featured = PROJECTS.filter(p => p.featured);
      list = featured.length ? featured : PROJECTS;
    } else {
      list = activeEngine === 'all'
        ? PROJECTS
        : PROJECTS.filter(p => p.engine === activeEngine);
    }

    grid.innerHTML = '';
    const frag = document.createDocumentFragment();
    list.forEach((project, idx) => {
      frag.appendChild(createProjectCard(project, { eager: idx < 2, immediate }));
    });
    grid.appendChild(frag);

    if (!immediate) {
      observeReveals(grid);
    }

    updateCount(list.length, PROJECTS.length);
  }

  // Otomatik motor filtresi: 2 veya daha fazla farklı motor varsa filtre çubuğunu oluştur
  if (mode === 'all' && filtersEl) {
    const engines = [...new Set(PROJECTS.map(p => p.engine).filter(Boolean))];
    if (engines.length > 1) {
      const options = [
        { key: 'all', label: `Tümü (${PROJECTS.length})` },
        ...engines.map(eng => ({
          key: eng,
          label: `${eng} (${PROJECTS.filter(p => p.engine === eng).length})`
        }))
      ];

      filtersEl.innerHTML = '';
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = opt.key === 'all' ? 'filter-pill active' : 'filter-pill';
        btn.dataset.filter = opt.key;
        btn.setAttribute('aria-pressed', opt.key === 'all' ? 'true' : 'false');
        btn.textContent = opt.label;

        btn.addEventListener('click', () => {
          if (activeEngine === opt.key) return;
          activeEngine = opt.key;
          filtersEl.querySelectorAll('.filter-pill').forEach(pill => {
            const isActive = pill.dataset.filter === activeEngine;
            pill.classList.toggle('active', isActive);
            pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
          });
          renderGrid({ immediate: true });
        });

        filtersEl.appendChild(btn);
      });
    } else {
      filtersEl.style.display = 'none';
    }
  }

  renderGrid();
}

/* ── PROJECT MODAL & LIGHTBOX ───────────────────────────── */
const backdrop   = document.getElementById('modal-backdrop');
const modalInner = document.getElementById('modal-inner');
const closeBtn   = document.getElementById('modal-close');

const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightbox-img');
const lightboxText    = document.getElementById('lightbox-text');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxClose   = document.getElementById('lightbox-close');
const lightboxPrev    = document.getElementById('lightbox-prev');
const lightboxNext    = document.getElementById('lightbox-next');

let activeGallery = [];
let activeGalleryIdx = 0;
let lastFocusedEl = null;

function openModal(key) {
  if (!backdrop || typeof projectData === 'undefined') return;
  const d = projectData[key];
  if (!d) return;

  lastFocusedEl = document.activeElement;

  document.getElementById('modal-engine').textContent   = d.engine;
  document.getElementById('modal-platform').textContent = d.platform;
  document.getElementById('modal-title').textContent    = d.title;
  document.getElementById('modal-tagline').textContent  = d.tagline;
  document.getElementById('modal-about').textContent    = d.about;

  const bannerWrap = document.getElementById('modal-banner');
  const bannerImg  = document.getElementById('modal-banner-img');
  if (d.image) {
    bannerImg.src = d.image;
    bannerImg.alt = d.imageAlt || d.title;
    bannerWrap.style.display = 'block';
  } else {
    bannerWrap.style.display = 'none';
  }

  document.getElementById('modal-arch').innerHTML = d.arch.map(a => `
    <div class="arch-item">
      <span class="arch-label">${a.label}</span>
      <p class="arch-desc">${a.desc}</p>
    </div>
  `).join('');

  activeGallery = d.gallery || [];
  const galleryEl = document.getElementById('modal-gallery');
  galleryEl.className = `gallery-grid ${d.galleryMode || 'landscape'}`;
  galleryEl.innerHTML = activeGallery.map((item, idx) => `
    <button type="button" class="gallery-card ${item.layout || 'is-landscape'}" data-idx="${idx}">
      <div class="gallery-thumb">
        <img src="${item.thumb}" alt="${item.caption}" loading="lazy">
      </div>
      <span class="gallery-caption">${item.caption}</span>
    </button>
  `).join('');

  galleryEl.querySelectorAll('.gallery-card').forEach(btn => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.dataset.idx));
    });
  });

  document.getElementById('modal-software').innerHTML =
    d.software.map(s => `<span class="tag">${s}</span>`).join('');

  document.getElementById('modal-features').innerHTML =
    d.features.map(f => `<li>${f}</li>`).join('');

  document.getElementById('modal-roles').innerHTML =
    d.roles.map(r => `<span class="tag">${r}</span>`).join('');

  const st = document.getElementById('modal-status');
  st.textContent = d.status;
  st.className   = 'status-badge' + (d.status === 'Tamamlandı' ? ' completed' : '');

  modalInner.scrollTop = 0;
  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('open');
  document.body.classList.add('modal-open');
  closeBtn.focus();
}

function closeModal() {
  if (!backdrop) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  modalInner.scrollTop = 0;
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

function openLightbox(idx) {
  if (!lightbox || !activeGallery.length) return;
  activeGalleryIdx = (idx + activeGallery.length) % activeGallery.length;
  renderLightbox();
  lightbox.setAttribute('aria-hidden', 'false');
  lightbox.classList.add('open');
  lightboxClose.focus();
}

function renderLightbox() {
  const item = activeGallery[activeGalleryIdx];
  if (!item) return;
  lightboxImg.src = item.full || item.thumb;
  lightboxImg.alt = item.caption;
  lightboxCounter.textContent = `${activeGalleryIdx + 1} / ${activeGallery.length}`;
  lightboxText.textContent = item.caption;
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  closeBtn.focus();
}

function stepLightbox(delta) {
  if (!activeGallery.length) return;
  activeGalleryIdx = (activeGalleryIdx + delta + activeGallery.length) % activeGallery.length;
  renderLightbox();
}

/* ── EVENT LISTENERS ────────────────────────────────────── */
if (closeBtn && backdrop) {
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal();
  });
}

if (lightbox && lightboxClose && lightboxPrev && lightboxNext) {
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext.addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', e => {
  if (lightbox && lightbox.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
    return;
  }
  if (e.key === 'Escape' && backdrop && backdrop.classList.contains('open')) {
    closeModal();
  }
});

/* ── SMOOTH SCROLL ──────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ── ACTIVE NAV LINK ON SCROLL (ANA SAYFA) ──────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

if (sections.length && navLinks.length) {
  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 130) {
        current = sec.id;
      }
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      current = 'contact';
    }
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

/* ── INIT ───────────────────────────────────────────────── */
initLifebloodSpores();
initProjectsSection();
observeReveals();

// İsteğe bağlı doğrudan proje linki desteği (?project=tower-ascent)
const requestedProject = new URLSearchParams(window.location.search).get('project');
if (requestedProject && typeof projectData !== 'undefined' && projectData[requestedProject]) {
  openModal(requestedProject);
}
