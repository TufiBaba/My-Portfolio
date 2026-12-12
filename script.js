// Respect reduced-motion: gameplay clips stay on their poster frame.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
}

// Click any .zoomable image to view it full screen; the figure's caption comes along.
const english = document.documentElement.lang === 'en';
const lightbox = document.createElement('dialog');
lightbox.className = 'lightbox';
lightbox.setAttribute('aria-label', english ? 'Image preview' : 'Görsel önizleme');
lightbox.innerHTML = `
  <button class="lightbox-close" type="button">${english ? 'Close' : 'Kapat'} ✕</button>
  <div class="lightbox-inner">
    <img alt="">
    <p class="lightbox-caption"></p>
  </div>`;
document.body.append(lightbox);

const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');

function openLightbox(img) {
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  lightboxImg.classList.toggle('pixel', img.classList.contains('pixel'));
  lightboxImg.style.background = img.classList.contains('map') ? '#07122b' : '';
  const caption = img.closest('figure')?.querySelector('figcaption');
  lightboxCaption.textContent = caption ? caption.textContent : img.alt;
  lightbox.showModal();
}

document.querySelectorAll('img.zoomable').forEach(img => {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.addEventListener('click', () => openLightbox(img));
  img.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(img);
    }
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => {
  if (e.target === lightbox || e.target.classList.contains('lightbox-inner')) lightbox.close();
});
