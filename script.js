/* ═══════════════════════════════════════════════════════════
   BURAK TUFAN — Portfolio Interactions & Project Data
═══════════════════════════════════════════════════════════ */

const projectData = {
  'tower-ascent': {
    engine: 'Unity',
    platform: 'Android · Dikey Mobil',
    title: 'Tower Ascent',
    tagline:
      '35 el yapımı dikey kule, çok evreli boss savaşları, kalıcı yetenek ilerlemesi ve yükselen lavlı Sonsuz Kule moduyla mobil 2D platformer.',
    image: 'images/TowerAscent/showcase/cover.png',
    imageAlt: 'Tower Ascent — Ana Menü, Kule Tırmanışı ve Fırtına Gözcüsü',
    about:
      'Tower Ascent, dikey mobil ekran ve dokunmatik kontroller için sıfırdan tasarlanmış tek oyunculu bir 2D platformer projesidir. Pastel ve okunaklı görsel yönüyle 35 el yapımı kulelik kampanya boyunca hareketli, kaybolan ve zıplatıcı platformlar, anahtarlı kapılar ve yapışkan duvarlar üzerinden giderek derinleşen bir ustalık eğrisi sunar. Normal kulelerde düşmek can yerine yükseklik kaybettirirken, zirve karşılaşmalarında saldırı telegraflarını okuyarak yalnızca savunmasız anlarda bosslara hasar verilir.',
    arch: [
      {
        label: '35 El Yapımı Kule & Risk–Ödül Kurgusu',
        desc:
          'Dar dikey formatta kurgulanan 35 kulelik kampanya boyunca mekanikler oyuncuya kademeli olarak tanıtılır. Güvenli ana rotalar ile daha yüksek ustalık isteyen ancak zaman ve mesafe avantajı sağlayan isteğe bağlı kestirme yollar dengeli biçimde bir arada sunulur.'
      },
      {
        label: 'Çok Evreli Boss Karşılaşmaları',
        desc:
          'Çakıl Koruyucusu, Rüzgâr Mührü Koruyucusu, iki evreli ara boss Fırtına Gözcüsü ve final bossu Son Muhafız; okunabilir saldırı telegrafları ve yalnızca savunmasız evrede üstten basma (stomp) mekaniği üzerine tasarlanmıştır.'
      },
      {
        label: 'Kalıcı Yetenek İlerlemesi & Sonsuz Kule',
        desc:
          'Kampanya boyunca açılan Çift Zıplama ve Duvar Tutunma/Zıplama yetenekleri önceki kulelerde de kullanılabilerek tekrar oynanabilirlik sağlar. Final boss zaferi sonrasında açılan Sonsuz Kule modu ise yükselen lav baskısı altında rekor odaklı bir deneyim sunar.'
      },
      {
        label: 'Oyuncu Deneyimi & Erişilebilirlik',
        desc:
          'Dikey mobil kullanıma uygun dokunmatik kontroller, oyuncuyu bunaltmayan bağlamsal öğretici kartlar, Yardım menüsü ve kalıcı Türkçe/İngilizce dil desteğiyle akıcı bir kullanıcı deneyimi hedeflenmiştir.'
      }
    ],
    galleryMode: 'mixed',
    gallery: [
      {
        thumb: 'images/TowerAscent/4.2.png',
        full: 'images/TowerAscent/4.2.png',
        caption: 'Fırtına Gözcüsü — Boss Konsept, Evreler & Saldırı Efekt Sayfası',
        layout: 'is-sheet span-7'
      },
      {
        thumb: 'images/TowerAscent/4.1.png',
        full: 'images/TowerAscent/4.1.png',
        caption: 'Çakıl Koruyucusu — Telegraf & Stomp Hedefi',
        layout: 'is-sheet is-sheet-square span-5'
      },
      {
        thumb: 'images/TowerAscent/showcase/menu.png',
        full: 'images/TowerAscent/01-ana-menu.png',
        caption: 'Ana Menü — Pastel Minimalist Arayüz',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/level-select.png',
        full: 'images/TowerAscent/02-bolum-sec.png',
        caption: 'Bölüm Seçimi — Dinamik İlerleme Haritası',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/tower-climb.png',
        full: 'images/TowerAscent/09-kule-22-ziplatan-platform.png',
        caption: 'Kule 22 — Hareketli & Zıplatıcı Platformlar',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/fading-platforms.png',
        full: 'images/TowerAscent/11-kule-34-kaybolan-platformlar.png',
        caption: 'Kule 34 — Kaybolan Platformlar',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/boss-storm.png',
        full: 'images/TowerAscent/06-boss-firtina-gozcusu.png',
        caption: 'Fırtına Gözcüsü — Boss Arenası',
        layout: 'is-portrait'
      },
      {
        thumb: 'images/TowerAscent/showcase/boss-final.png',
        full: 'images/TowerAscent/07-final-boss-son-muhafiz.png',
        caption: 'Son Muhafız — Final Boss Fırtına Evresi',
        layout: 'is-portrait'
      }
    ],
    software: ['Unity', 'C#'],
    features: [
      '35 el yapımı dikey kampanya kulesi',
      '4 farklı boss karşılaşması ve çok evreli savaşlar',
      'Kalıcı Çift Zıplama ve Duvar Zıplaması yetenek ilerlemesi',
      'Yükselen lav mekaniğine sahip Sonsuz Kule modu',
      'Bağlamsal öğretici kartlar ve Yardım sistemi',
      'Türkçe ve İngilizce dil desteği'
    ],
    roles: ['Game Design', 'Level Design', 'Sistem Tasarımı', 'UI / UX'],
    status: 'Geliştirme Aşamasında'
  },

  'ashen-desert': {
    engine: 'Unity',
    platform: 'PC · Klavye & Gamepad',
    title: 'Ashen Desert',
    tagline:
      'Hollow Knight ve Blasphemous esinli; keskin kontroller, yüksek riskli parry savaşları ve birbirine bağlı bölgelerle kurgulanan 2D pixel art micro-vania.',
    image: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
    imageAlt: 'Ashen Desert — Kırık Ay altında Kül Çölü',
    about:
      'Ashen Desert; yüksek risk–yüksek çeviklik, hissedilebilir yetenek gelişimi ve taktiksel tılsım (charm) adaptasyonu ilkeleri üzerine kurulu bir 2D aksiyon platformer / micro-vania oyunudur. Oyuncu; karanlık Açılış Mağarası\'ndan çıkıp kırık ayın altındaki Kül Çölü\'ne ve Mühürlü Şehir\'e uzanan birbirine bağlı bölgelerde ilerlerken, yalnızca reflekslerini ve doğru zamanlamasını kullanarak zorlu düşmanların üstesinden gelir.',
    arch: [
      {
        label: 'Çekirdek Hareket & Yüksek Riskli Savaş',
        desc:
          'Anında tepki veren keskin platform kontrolleri, Coyote Time ve Jump Buffer toleranslarıyla desteklenir. Yere kilitlenen yüksek riskli Parry mekaniği, doğru zamanlamada düşmanı sersemleterek taktiksel ve ödüllendirici bir savaş ritmi oluşturur.'
      },
      {
        label: 'Micro-Vania Dünya Yapısı & Kestirmeler',
        desc:
          'Açılış Mağarası, Kül Çölü ve Mühürlü Şehir; kırılabilir gizli duvarlar, keşifle bulunan can parçaları, ritmik giyotin geçitleri ve boss sonrası açılan iki yönlü kestirme yollarla bütünleşik bir dünya oluşturur.'
      },
      {
        label: 'Düşman Tasarımı & Ara Boss: Baş Cellat',
        desc:
          'Parry mekaniğini doğal biçimde öğreten Kül Cellatı ve iki fazlı ara boss Baş Cellat, net görsel ve işitsel telegraflarla oyuncunun saldırı desenlerini okuyup tepki vermesini teşvik eder; boss zaferi Dash yeteneğini açar.'
      },
      {
        label: 'Atmosfer & Görsel Yön',
        desc:
          'El yapımı pixel art sahneler; hacimsel mağara ışık hüzmeleri, yönlü 2D gölgelendirme ve bölgelere özel gün batımı/mağara ışık profilleriyle derinlikli bir atmosfer kazanır.'
      }
    ],
    galleryMode: 'landscape',
    gallery: [
      {
        thumb: 'images/AshenDesert/02_magara_isik_huzmeleri.png',
        full: 'images/AshenDesert/02_magara_isik_huzmeleri.png',
        caption: 'Açılış Mağarası — Hacimsel Işık Hüzmeleri & Gölgeler',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
        full: 'images/AshenDesert/03_kul_colu_kirik_ay.png',
        caption: 'Kül Çölü — Kırık Ay, Harabeler ve Gün Batımı Paleti',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/06_muhurlu_sehir_cellat.png',
        full: 'images/AshenDesert/06_muhurlu_sehir_cellat.png',
        caption: 'Mühürlü Şehir — Kül Cellatı ile Parry Karşılaşması',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/07_muhurlu_sehir_giyotinler.png',
        full: 'images/AshenDesert/07_muhurlu_sehir_giyotinler.png',
        caption: 'Giyotin Geçidi — Ritmik Tuzak Tasarımı',
        layout: 'is-landscape'
      },
      {
        thumb: 'images/AshenDesert/08_bas_cellat_telegraf.png',
        full: 'images/AshenDesert/08_bas_cellat_telegraf.png',
        caption: 'Ara Boss: Baş Cellat — İki Fazlı Boss Arenası & Saldırı Telegrafı',
        layout: 'is-landscape span-full'
      }
    ],
    software: ['Unity', 'C#', 'Aseprite'],
    features: [
      'Keskin 2D platform kontrolleri (Coyote Time & Jump Buffer)',
      'Yüksek riskli Parry, Dash ve yönlü kılıç saldırıları',
      'Keşif odaklı can parçaları ve kaynakla iyileşme sistemi',
      'Birbirine bağlı bölgeler, gizli duvarlar ve kestirmeler',
      'Ritmik giyotin tuzakları ve 2 fazlı Baş Cellat boss savaşı',
      'Atmosferik 2D ışıklandırma ve el yapımı pixel art'
    ],
    roles: ['Game Design', 'Level Design', 'Savaş Tasarımı', 'Prototipleme'],
    status: 'Oynanabilir Demo'
  }
};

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
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  modalInner.scrollTop = 0;
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

function openLightbox(idx) {
  if (!activeGallery.length) return;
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
document.querySelectorAll('.project-card[data-project]').forEach(card => {
  const key = card.dataset.project;
  card.addEventListener('click', () => openModal(key));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(key);
    }
  });
});

closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', e => {
  if (e.target === backdrop) closeModal();
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => stepLightbox(-1));
lightboxNext.addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
    return;
  }
  if (e.key === 'Escape' && backdrop.classList.contains('open')) {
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

/* ── ACTIVE NAV LINK ON SCROLL ──────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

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

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── INIT ───────────────────────────────────────────────── */
initLifebloodSpores();
