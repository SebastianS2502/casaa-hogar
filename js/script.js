/* ═══════════════════════════════════════════════════════
   LA CASA DEL FUTBOLISTA — script.js
   ═══════════════════════════════════════════════════════ */

/* ── DARK MODE ──────────────────────────────────────── */
const darkToggle = document.getElementById('darkToggle');
const body       = document.body;

const saved = localStorage.getItem('theme');
if (saved === 'dark') body.classList.add('dark');

darkToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

/* ── NAVBAR SCROLL ──────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── MOBILE BURGER ──────────────────────────────────── */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── SCROLL REVEAL ──────────────────────────────────── */
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const delay = el.dataset.delay || 0;
    setTimeout(() => el.classList.add('visible'), delay);
    revealObs.unobserve(el);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.gallery, .nosotros-grid').forEach(parent => {
  parent.querySelectorAll('[data-reveal]').forEach((child, i) => {
    child.dataset.delay = i * 90;
  });
});

revealEls.forEach(el => revealObs.observe(el));

/* ── COUNTER ANIMATION ──────────────────────────────── */
const counters    = document.querySelectorAll('.stat-num');
let   countersRan = false;

const statsSection = document.querySelector('.nosotros-stats');
if (statsSection) {
  const counterObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersRan) {
      countersRan = true;
      counters.forEach(counter => animateCounter(counter));
      counterObs.disconnect();
    }
  }, { threshold: 0.4 });
  counterObs.observe(statsSection);
}

function animateCounter(el) {
  const target   = +el.dataset.target;
  const duration = 1600;
  const start    = performance.now();

  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ── PLAYER MODAL ───────────────────────────────────── */
const overlay        = document.getElementById('modalOverlay');
const modalClose     = document.getElementById('modalClose');
const modalImg       = document.getElementById('modalImg');
const modalNom       = document.getElementById('modalNombre');
const modalPos       = document.getElementById('modalPosicion');
const modalEdad      = document.getElementById('modalEdad');
const modalNum       = document.getElementById('modalNumero');
const modalPie       = document.getElementById('modalPie');
const modalBio       = document.getElementById('modalBio');
const modalGoles     = document.getElementById('modalGoles');
const modalAsist     = document.getElementById('modalAsistencias');
const modalPartidos  = document.getElementById('modalPartidos');

function openModal(card) {
  modalImg.src              = card.dataset.img;
  modalImg.alt              = card.dataset.nombre;
  modalNom.textContent      = card.dataset.nombre;
  modalPos.textContent      = card.dataset.posicion;
  modalEdad.textContent     = card.dataset.edad + ' años';
  modalNum.textContent      = '#' + card.dataset.numero;
  modalPie.textContent      = card.dataset.pie;
  modalBio.textContent      = card.dataset.bio;
  modalGoles.textContent    = card.dataset.goles;
  modalAsist.textContent    = card.dataset.asistencias;
  modalPartidos.textContent = card.dataset.partidos;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.player-card').forEach(card => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') openModal(card);
  });
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
});

modalClose.addEventListener('click', closeModal);

overlay.addEventListener('click', e => {
  if (e.target === overlay) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── ACTIVE SECTION IN NAV ──────────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(s => sectionObs.observe(s));