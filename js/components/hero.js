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
        <p class="hero__tagline">Software Developer · Magna Cum Laude</p>
        <p class="hero__description">
          BS Information Technology graduate from Mindoro State University and
          Best Capstone awardee for AgriExpert. Experienced in building web and
          mobile products with Laravel, Vue, and Flutter—open to new opportunities.
        </p>
        <div class="hero__actions">
          <a href="#projects" class="btn btn--primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            View Projects
          </a>
          <a href="assets/resume/ALFONSO_ANGELICA_RESUME.pdf" class="btn btn--outline" download>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download Resume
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
