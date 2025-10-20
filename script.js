// Accessible mobile nav
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('primary-navigation');
navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  if (navList.hasAttribute('hidden')) {
    navList.removeAttribute('hidden');
  } else {
    navList.setAttribute('hidden', '');
  }
});

// Simple client-side validation
const form = document.getElementById('contactForm');
const nameEl = document.getElementById('name');
const emailEl = document.getElementById('email');
const messageEl = document.getElementById('message');

function showError(el, msg){
  const id = el.id + 'Error';
  const node = document.getElementById(id);
  node.textContent = msg;
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

function validateEmail(email){
  // strict-ish regex but safe for client side
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  // name
  if (!nameEl.value.trim() || nameEl.value.trim().length < 2){
    showError(nameEl, 'Please enter your name (min 2 chars).');
    ok = false;
  } else {
    showError(nameEl, '');
  }
  // email
  if (!emailEl.value.trim() || !validateEmail(emailEl.value.trim())){
    showError(emailEl, 'Please enter a valid email address.');
    ok = false;
  } else {
    showError(emailEl, '');
  }
  // message
  if (!messageEl.value.trim() || messageEl.value.trim().length < 10){
    showError(messageEl, 'Please enter a message (min 10 chars).');
    ok = false;
  } else {
    showError(messageEl, '');
  }

  const status = document.getElementById('formStatus');

  if (!ok){
    status.textContent = 'Please fix the errors above and try again.';
    status.style.color = '#ffb3a7';
    return;
  }

  // Simulate form submission (client-only demo)
  status.textContent = 'Sending...';
  status.style.color = '';
  setTimeout(() => {
    status.textContent = 'Thanks! Your message has been recorded (demo).';
    status.style.color = 'var(--accent-2)';
    form.reset();
  }, 900);
});

// Improve keyboard accessibility: close nav when link clicked
document.querySelectorAll('.nav-list a').forEach(a => {
  a.addEventListener('click', () => {
    if (!navList.hasAttribute('hidden')){
      navList.setAttribute('hidden','');
      navToggle.setAttribute('aria-expanded','false');
    }
  });
});
