// ─── HAMBURGER MENU ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Cerrar al hacer click en un link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
}

// ─── GALLERY CROSSFADE (solo desktop) ─────────────────
function initGalleryFade() {
  const slots = document.querySelectorAll('.galeria-crossfade .galeria-slot');
  if (!slots.length) return;

  setInterval(() => {
    slots.forEach(slot => {
      const imgs = slot.querySelectorAll('.fade-img');
      if (imgs.length < 2) return;
      const activeIdx = [...imgs].findIndex(img => img.classList.contains('fade-img--active'));
      imgs[activeIdx].classList.remove('fade-img--active');
      imgs[(activeIdx + 1) % imgs.length].classList.add('fade-img--active');
    });
  }, 4000);
}

document.addEventListener('DOMContentLoaded', initGalleryFade);

// ─── MENU CAROUSEL ARROWS (solo desktop) ──────────────
const menuCarousel = document.querySelector('.menu-cards');
const prevBtn      = document.querySelector('.menu-arrow--prev');
const nextBtn      = document.querySelector('.menu-arrow--next');

if (menuCarousel && prevBtn && nextBtn) {
  const scrollByCard = () => menuCarousel.querySelector('.menu-card').offsetWidth + 16;

  prevBtn.addEventListener('click', () => {
    menuCarousel.scrollBy({ left: -scrollByCard(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    menuCarousel.scrollBy({ left: scrollByCard(), behavior: 'smooth' });
  });
}

// ─── MUSIC BUTTON ─────────────────────────────────────
const musicBtn = document.getElementById('music-btn');
const bgMusic  = document.getElementById('bg-music');

if (musicBtn && bgMusic) {
  bgMusic.volume = 0.2;
  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicBtn.classList.add('playing');
    } else {
      bgMusic.pause();
      musicBtn.classList.remove('playing');
    }
  });
}
