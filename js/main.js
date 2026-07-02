/* JK Associates – Main JS */

// ── NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── PARTICLES
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 20}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;
    container.appendChild(p);
  }
})();

// ── INTERSECTION OBSERVER – fade-up animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.animate-fade-up').forEach(el => observer.observe(el));

// staggered cards
function observeCards(selector, baseDelay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.transitionDelay = `${baseDelay + i * 0.08}s`;
    observer.observe(el);
  });
}
observeCards('.service-card', 0.05);
observeCards('.review-card', 0.05);
observeCards('.why-card', 0.05);
observeCards('.info-card', 0.05);
observeCards('.blog-card', 0.1);

// trigger hero animations immediately
document.querySelectorAll('.hero .animate-fade-up').forEach(el => {
  setTimeout(() => el.classList.add('in-view'), 100);
});

// ── COUNTER ANIMATION
function animateCount(el) {
  const target = +el.getAttribute('data-target');
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ── CONTACT FORM → WhatsApp redirect
const WHATSAPP_NUMBER = '917293423701'; // 91 = India country code
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const inputs = form.querySelectorAll('input, select, textarea');
    const name    = inputs[0].value.trim();
    const phone   = inputs[1].value.trim();
    const email   = inputs[2].value.trim();
    const service = inputs[3].value;
    const message = inputs[4].value.trim();

    const text = [
      `*New Enquiry – JK Associates*`,
      ``,
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      email   ? `*Email:* ${email}`   : null,
      service ? `*Service:* ${service}` : null,
      message ? `*Message:* ${message}` : null,
    ].filter(Boolean).join('\n');

    const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waURL, '_blank');

    formSuccess.style.display = 'block';
    form.reset();
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  });
}

// ── SMOOTH SCROLL for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── ACTIVE NAV HIGHLIGHT on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navItems.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--primary-light)' : '';
  });
}, { passive: true });
