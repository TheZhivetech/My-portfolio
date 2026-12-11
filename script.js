// ---------- Element references ----------
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-links a');

// ---------- Mobile menu ----------
function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu after clicking any link
links.forEach(link => link.addEventListener('click', closeMenu));

// ---------- Scroll effects ----------
window.addEventListener('scroll', () => {
  // Sticky header background
  header.classList.toggle('scrolled', window.scrollY > 50);

  // Back-to-top button
  toTop.classList.toggle('show', window.scrollY > 500);

  // Highlight the active menu link
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Reveal-on-scroll animation ----------
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item, i) => {
  item.style.transitionDelay = (i % 3) * 0.1 + 's'; // small stagger
  revealObserver.observe(item);
});

// ---------- Animated number counters ----------
const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    let value = 0;
    const step = Math.max(1, Math.ceil(target / 50));
    const timer = setInterval(() => {
      value += step;
      if (value >= target) { value = target; clearInterval(timer); }
      el.textContent = value;
    }, 30);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

counters.forEach(c => counterObserver.observe(c));

// ---------- Image fallback (if a free image fails to load) ----------
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
});

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();