export function renderHero(container) {
  const section = document.createElement('section');
  section.className = 'hero';
  section.id = 'home';

  section.innerHTML = `
    <div class="hero__bg">
      <div class="hero__gradient hero__gradient--primary"></div>
      <div class="hero__gradient hero__gradient--accent"></div>
    </div>

    <div class="container hero__inner">
      <div class="hero__content">
        <p class="hero__greeting">Hello, I'm</p>
        <h1 class="hero__title">
          <span class="hero__name text-gradient">Angelica</span>
        </h1>
        <p class="hero__tagline">BS Information Technology Graduate</p>
        <p class="hero__description">
          A passionate IT graduate from the Class of 2026, dedicated to crafting 
          clean, efficient, and user-centric digital solutions. Ready to turn ideas 
          into impactful technology.
        </p>
        <div class="hero__actions">
          <a href="#projects" class="btn btn--primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            View Projects
          </a>
          <a href="#contact" class="btn btn--outline">
            Get In Touch
          </a>
        </div>
      </div>

      <div class="hero__visual">
        <div class="hero__image-wrapper">
          <div class="hero__image-ring"></div>
          <div class="hero__image-ring hero__image-ring--outer"></div>
          <img class="hero__image" src="assets/images/Alfonso.jpg" alt="Profile photo" loading="lazy">
        </div>
      </div>
    </div>

    <div class="hero__scroll-hint">
      <span>Scroll Down</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
    </div>
  `;

  container.appendChild(section);
}
