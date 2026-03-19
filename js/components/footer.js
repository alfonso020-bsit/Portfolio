export function renderFooter(container) {
  const footer = document.createElement('footer');
  footer.className = 'footer';

  const year = new Date().getFullYear();

  footer.innerHTML = `
    <div class="container footer__inner">
      <div class="footer__brand">A<span>.</span></div>
      <p class="footer__copyright">&copy; ${year} Angelica. All rights reserved.</p>
      <div class="footer__links">
        <a href="#home" class="footer__link">Home</a>
        <a href="#about" class="footer__link">About</a>
        <a href="#projects" class="footer__link">Projects</a>
        <a href="#experience" class="footer__link">Experience</a>
        <a href="#contact" class="footer__link">Contact</a>
      </div>
    </div>
  `;

  container.appendChild(footer);
}
