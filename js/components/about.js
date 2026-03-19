export function renderAbout(container) {
  const section = document.createElement('section');
  section.className = 'section about';
  section.id = 'about';

  const infoItems = [
    { label: 'Degree', value: 'BS Information Technology' },
    { label: 'Batch', value: 'Class of 2026' },
    { label: 'Focus', value: 'Web Development' },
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
            <img src="assets/images/Alfonso.jpg" alt="Profile photo" loading="lazy">
          </div>
          <div class="about__image-accent"></div>
        </div>

        <div class="about__text animate-on-scroll">
          <h3>A Future-Ready IT Professional</h3>
          <p>
            I am a Bachelor of Science in Information Technology graduate from the 
            Class of 2026. Throughout my academic journey, I have developed a strong 
            foundation in software development, web technologies, and problem-solving.
          </p>
          <p>
            My passion lies in creating intuitive, responsive, and accessible digital 
            experiences. I believe that technology, when thoughtfully applied, can 
            make a meaningful difference in people's lives.
          </p>

          <div class="about__info-grid">
            ${infoItems.map(item => `
              <div class="about__info-item">
                <span class="about__info-label">${item.label}</span>
                <span class="about__info-value">${item.value}</span>
              </div>
            `).join('')}
          </div>

          <a href="#contact" class="btn btn--primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Contact Me
          </a>
        </div>
      </div>
    </div>
  `;

  container.appendChild(section);
}
