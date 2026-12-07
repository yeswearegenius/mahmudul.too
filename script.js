const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = [...document.querySelectorAll('.nav-link')];

// Restore the visitor's theme preference.
const savedTheme = localStorage.getItem('mh-theme');
if (savedTheme === 'light') body.classList.add('light');
function updateThemeIcon() {
  themeToggle.innerHTML = body.classList.contains('light')
    ? '<i data-lucide="moon"></i>'
    : '<i data-lucide="sun"></i>';
  if (window.lucide) lucide.createIcons();
}
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  localStorage.setItem('mh-theme', body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
});

// Mobile navigation.
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});
navItems.forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
}));

// Reveal sections and animate skill bars when they enter view.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    entry.target.querySelectorAll('.skill-track span').forEach(bar => {
      bar.style.width = `${bar.dataset.level}%`;
    });
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Highlight the navigation item for the visible section.
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

// Contact form: prepare a prefilled email. No backend is configured in this static site.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
  const bodyText = [
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Phone: ${data.get('phone') || 'Not provided'}`,
    '',
    'Message:',
    data.get('message')
  ].join('\n');
  document.getElementById('formNote').textContent = 'Your email app should open with the message prepared. Please send it from there.';
  window.location.href = `mailto:munofficieel@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
if (window.lucide) lucide.createIcons();
