// ── THEME TOGGLE ──
const themeBtn = document.getElementById('themeToggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
  body.classList.add('light-mode');
  themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  themeBtn.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ── AVATAR TYPING EFFECT ──
const avTyping = document.getElementById('avTyping');
const avPhrases = [
  'open to learn...',
  'exploring data...',
  'building projects...',
  'solving problems...',
  'available for internship!'
];
let avPhrase = 0, avChar = 0, avDeleting = false;

function typeAvatar() {
  const current = avPhrases[avPhrase];
  if (!avDeleting) {
    avTyping.textContent = current.slice(0, ++avChar);
    if (avChar === current.length) { avDeleting = true; setTimeout(typeAvatar, 1600); return; }
  } else {
    avTyping.textContent = current.slice(0, --avChar);
    if (avChar === 0) { avDeleting = false; avPhrase = (avPhrase + 1) % avPhrases.length; }
  }
  setTimeout(typeAvatar, avDeleting ? 45 : 85);
}
typeAvatar();


// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.skill-card, .learn-card, .college-card, .hobby-card, .contact-item, .section-header');

reveals.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

reveals.forEach((el, i) => {
  el.dataset.delay = (i % 6) * 80;
  observer.observe(el);
});

// ── ACTIVE NAV LINK on SCROLL ──
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (active) active.style.color = 'var(--accent-purple)';
    }
  });
}, { passive: true });

// ── NAVBAR BACKGROUND on SCROLL ──
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = body.classList.contains('light-mode')
      ? 'rgba(240,241,255,0.97)'
      : 'rgba(13,14,26,0.97)';
  } else {
    navbar.style.background = '';
  }
}, { passive: true });

// ── HOBBY ACCORDION (one open at a time) ──
document.querySelectorAll('.hobby-card').forEach(card => {
  card.addEventListener('click', () => {
    const isOpen = card.classList.contains('open');
    document.querySelectorAll('.hobby-card').forEach(c => c.classList.remove('open'));
    if (!isOpen) card.classList.add('open');
  });
});

// ── HIRE ME BUTTON ──
document.querySelector('.hire-btn').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ── CONTACT FORM ──
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = '✅ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #10b981, #3b82f6)';
  setTimeout(() => {
    btn.textContent = 'Send Message 🚀';
    btn.style.background = '';
    form.reset();
  }, 3000);
});

// ── SKILL BAR ANIMATION on SCROLL ──
const skillBars = document.querySelectorAll('.skill-fill, .progress-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const w = el.style.getPropertyValue('--w');
      el.style.width = '0%';
      requestAnimationFrame(() => {
        setTimeout(() => { el.style.width = w; }, 100);
      });
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => {
  bar.style.width = '0%';
  barObserver.observe(bar);
});

// ── TYPING EFFECT on HERO ──
const heroH1 = document.querySelector('.hero-text h1');
const originalHTML = heroH1.innerHTML;
// Simple entrance animation
heroH1.style.opacity = '0';
heroH1.style.transform = 'translateY(20px)';
setTimeout(() => {
  heroH1.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  heroH1.style.opacity = '1';
  heroH1.style.transform = 'translateY(0)';
}, 200);
