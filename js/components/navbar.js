export function renderNavbar(container) {
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.id = 'navbar';

  nav.innerHTML = `
    <div class="container navbar__inner">
      <a href="#home" class="navbar__logo">A<span>.</span></a>
      <div class="navbar__overlay" id="navOverlay"></div>
      <ul class="navbar__menu" id="navMenu">
        ${links.map(l => `<li><a href="${l.href}" class="navbar__link">${l.label}</a></li>`).join('')}
        <li><a href="#contact" class="navbar__cta">Let's Talk</a></li>
      </ul>
      <button class="navbar__toggle" id="navToggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;

  container.prepend(nav);
  initNavbar();
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const overlay = document.getElementById('navOverlay');
  const links = menu.querySelectorAll('.navbar__link');

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  overlay.addEventListener('click', closeMenu);

  links.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    highlightActiveSection(links);
  });

  function closeMenu() {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function highlightActiveSection(links) {
  const sections = document.querySelectorAll('.section, .hero');
  let current = '';

  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
