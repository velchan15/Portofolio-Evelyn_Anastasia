/* ── 1. ACTIVE NAV HIGHLIGHT ON CLICK & SCROLL ── */
window.setActiveNav = function(el) {
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  if (el) el.classList.add('active');
};

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 140;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
});

/* ── 2. LIGHTBOX (Gambar & PDF) ── */
window.openLightbox = function(src, caption) {
  const lb    = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbPdf = document.getElementById('lightbox-pdf');
  const lbCap = document.getElementById('lightbox-caption');
  const isPdf = src.toLowerCase().endsWith('.pdf');

  if (isPdf) {
    lbImg.style.display = 'none';
    lbPdf.src = src;
    lbPdf.style.display = 'block';
  } else {
    lbPdf.style.display = 'none';
    lbPdf.src = '';
    lbImg.src = src;
    lbImg.style.display = 'block';
  }

  lbCap.textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeLightbox = function() {
  const lb    = document.getElementById('lightbox');
  const lbPdf = document.getElementById('lightbox-pdf');
  lb.classList.remove('open');
  lbPdf.src = '';
  document.getElementById('lightbox-img').src = '';
  document.body.style.overflow = '';
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

const lbElem = document.getElementById('lightbox');
if (lbElem) {
  lbElem.addEventListener('click', function(e) {
    if (e.target === this) closeLightbox();
  });
}

/* ── 3. CAROUSEL ABOUT ── */
let slideIndex = 0;
window.moveSlide = function(n) {
  const wrapper = document.getElementById('about-carousel');
  const slides = document.getElementsByClassName('carousel-item');
  if (!slides.length || !wrapper) return;

  slideIndex += n;
  if (slideIndex >= slides.length) slideIndex = 0;
  if (slideIndex < 0) slideIndex = slides.length - 1;

  wrapper.style.transform = `translateX(${-slideIndex * 100}%)`;
};

setInterval(() => moveSlide(1), 3500);

/* ── 4. AUTO-LOAD BLOG FROM FIREBASE ── */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (window._loadBlog) window._loadBlog();
  }, 300);
});