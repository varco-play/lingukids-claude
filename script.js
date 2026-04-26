/* ===========================
   NAVBAR SCROLL
=========================== */
const navbar = document.getElementById('navbar');
const tickerWrap = document.querySelector('.ticker-wrap');
window.addEventListener('scroll', () => {
  const isScrolled = window.scrollY > 10;
  navbar.classList.toggle('scrolled', isScrolled);
  tickerWrap.classList.toggle('ticker-hidden', isScrolled);
}, { passive: true });

/* ===========================
   BURGER MENU
=========================== */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ===========================
   SCROLL REVEAL
=========================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===========================
   TESTIMONIALS SLIDER
=========================== */
const track = document.querySelector('.testimonials-track');
const dotsContainer = document.getElementById('testiDots');
const cards = document.querySelectorAll('.testi-card');
let activeIndex = 0;

cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Отзыв ${i + 1}`);
  dot.addEventListener('click', () => scrollToCard(i));
  dotsContainer.appendChild(dot);
});

function updateDots(index) {
  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
}

function scrollToCard(index) {
  activeIndex = index;
  const card = cards[index];
  track.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' });
  updateDots(index);
}

// drag-scroll
let isDown = false, startX, scrollLeft;
track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; track.style.cursor = 'grabbing'; });
track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
track.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.5;
});

track.addEventListener('scroll', () => {
  const center = track.scrollLeft + track.clientWidth / 2;
  let closest = 0, minDist = Infinity;
  cards.forEach((c, i) => {
    const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
    if (dist < minDist) { minDist = dist; closest = i; }
  });
  if (closest !== activeIndex) { activeIndex = closest; updateDots(closest); }
}, { passive: true });

// auto-advance
setInterval(() => {
  const next = (activeIndex + 1) % cards.length;
  scrollToCard(next);
}, 4500);

/* ===========================
   OWL EYES FOLLOW CURSOR
=========================== */
const pupils = document.querySelectorAll('.pupil');
document.addEventListener('mousemove', e => {
  pupils.forEach(pupil => {
    const eye = pupil.parentElement;
    const rect = eye.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
    const dist = 6;
    pupil.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
  });
}, { passive: true });

/* ===========================
   CONTACT FORM
=========================== */
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type=submit]');
  btn.disabled = true;
  btn.innerHTML = '<span>Отправляем...</span>';
  setTimeout(() => {
    form.style.display = 'none';
    successMsg.style.display = 'flex';
    successMsg.style.flexDirection = 'column';
    successMsg.style.alignItems = 'center';
  }, 1200);
});

/* ===========================
   SMOOTH ACTIVE NAV
=========================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

/* ===========================
   COUNTER ANIMATION
=========================== */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 30);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const text = el.textContent;
        if (text.includes('+')) animateCounter(el, parseInt(text), '+');
        else if (text.includes('%')) animateCounter(el, parseInt(text), '%');
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);
