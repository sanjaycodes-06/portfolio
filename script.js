// ----- Mobile menu -----
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

// ----- Active nav link and back-to-top button -----
const sections = document.querySelectorAll('main section');
const links = menu.querySelectorAll('a');
const topBtn = document.getElementById('top');

function onScroll() {
  let current = 'home';
  sections.forEach(s => {
    if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s.id;
  });
  // The last section may be too short to reach the line above
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = 'contact';

  links.forEach(a => {
    const active = a.hash === '#' + current;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  topBtn.classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ----- Scroll reveal -----
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll('h2, .card, .prose').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ----- Contact form validation -----
const form = document.getElementById('form');
const fields = form.querySelectorAll('input, textarea');
const statusText = document.getElementById('status');

function validate(field) {
  const value = field.value.trim();
  let error = '';
  if (!value) error = 'Please enter your ' + field.id + '.';
  else if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Enter an email like name@example.com.';
  else if (field.id === 'message' && value.length < 10) error = 'Write at least 10 characters.';
  document.getElementById(field.id + '-err').textContent = error;
  field.setAttribute('aria-invalid', Boolean(error));
  field.setAttribute('aria-describedby', field.id + '-err');
  return !error;
}
fields.forEach(f => f.addEventListener('input', () => {
  if (f.getAttribute('aria-invalid') === 'true') validate(f);
}));

form.addEventListener('submit', e => {
  e.preventDefault();
  const invalid = [...fields].filter(f => !validate(f));
  if (invalid.length) {
    statusText.textContent = '';
    invalid[0].focus();
    return;
  }
  const [name, email, subject, message] = [...fields].map(f => f.value.trim());
  const body = `${message}\n\nFrom: ${name} (${email})`;
  window.location.href = `mailto:sksanjay8667@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  statusText.textContent = 'Now press Send in your email app. If nothing opened, email me directly.';
});

// ----- Footer year -----
document.getElementById('year').textContent = new Date().getFullYear();

// ----- Version 2: type out the job title once -----
const typed = document.getElementById('typed');

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const title = typed.textContent;
  let count = 0;
  typed.textContent = '';
  typed.classList.add('typing');

  const timer = setInterval(() => {
    typed.textContent = title.slice(0, ++count);
    if (count === title.length) {
      clearInterval(timer);
      typed.classList.remove('typing');
    }
  }, 70);
}