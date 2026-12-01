export function renderAbout(container) {
  const section = document.createElement('section');
  section.className = 'section about';
  section.id = 'about';

  const infoItems = [
    { label: 'University', value: 'Mindoro State University' },
    { label: 'Degree', value: 'BS Information Technology' },
    { label: 'Years', value: '2022 – 2026' },
    { label: 'Honors', value: 'Magna Cum Laude' },
    { label: 'Award', value: 'Best Capstone — AgriExpert' },
    { label: 'Status', value: 'Open to Opportunities' },
  ];

  section.innerHTML = `
    <div class="container">
      <div class="section__header">
        <span class="section__label">// About Me</span>
        <h2 class="section__title">Getting to Know <span class="text-gradient">Angelica</span></h2>
        <p class="section__subtitle">A brief introduction to who I am and what drives me.</p>
      </div>

      <div class="about__grid">
        <div class="about__image-col animate-on-scroll">
          <div class="about__image-frame">
            <img src="assets/images/Alfonso.jpg" alt="Angelica L. Alfonso" loading="lazy">
          </div>
          <div class="about__image-accent"></div>
        </div>

        <div class="about__text animate-on-scroll">
          <h3>Software Developer &amp; IT Graduate</h3>
          <p>
            I am Angelica L. Alfonso, a Bachelor of Science in Information Technology
            graduate from <strong>Mindoro State University</strong> (2022–2026). I graduated
            <strong>Magna Cum Laude</strong>, was recognized as
            <strong>Outstanding IT Student of the Year</strong>, and received the
            <strong>Best Capstone Award</strong> for AgriExpert.
          </p>
          <p>
            I have experience as a Software Developer building web and mobile features
            with Laravel, Vue, and Flutter. I care about clean interfaces, reliable
            integrations, and technology that makes a practical difference for users—
            and I'm open to new opportunities where I can grow and contribute.
          </p>

          <div class="about__info-grid">
            ${infoItems.map(item => `
              <div class="about__info-item">
                <span class="about__info-label">${item.label}</span>
                <span class="about__info-value">${item.value}</span>
              </div>
            `).join('')}
          </div>

          <div class="about__actions">
            <a href="#contact" class="btn btn--primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Contact Me
            </a>
            <a href="assets/resume/ALFONSO_ANGELICA_RESUME.pdf" class="btn btn--outline" download>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  container.appendChild(section);
}
