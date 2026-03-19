export function renderExperience(container) {
  const section = document.createElement('section');
  section.className = 'section experience';
  section.id = 'experience';

  section.innerHTML = `
    <div class="container">
      <div class="section__header">
        <span class="section__label">// Experience</span>
        <h2 class="section__title">On-the-Job Training <span class="text-gradient">OJT</span></h2>
        <p class="section__subtitle">Mobile publishing support and front-end development during my OJT.</p>
      </div>

      <article class="experience__card animate-on-scroll">
        <div class="experience__meta">
          <span class="experience__pill"><strong>Company:</strong> iNNsite IT Solutions</span>
          <span class="experience__pill"><strong>Duration:</strong> February - April 2026</span>
          <span class="experience__pill"><strong>Role:</strong> Front-end / Mobile Support</span>
        </div>

        <p class="experience__summary">
          I worked on mobile development tasks and helped with publishing and release preparation through
          <strong>Google Play Console</strong>. I also handled front-end development using <strong>Laravel</strong> and
          <strong>Vue</strong> to build responsive and user-friendly interfaces.
        </p>

        <ul class="experience__bullets">
          <li class="experience__bullet">
            <span class="experience__check">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span>Mobile development support and release preparation using <strong>Google Play Console</strong>.</span>
          </li>
          <li class="experience__bullet">
            <span class="experience__check">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span>Front-end implementation using <strong>Laravel</strong> + <strong>Vue</strong>.</span>
          </li>
          <li class="experience__bullet">
            <span class="experience__check">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span>Collaboration and version control with <strong>Git</strong> and <strong>Bitbucket</strong>.</span>
          </li>
        </ul>

        <div class="experience__tags">
          <span class="experience__tag">Tools: Cursor</span>
          <span class="experience__tag">Tools: VS Code</span>
          <span class="experience__tag">Tools: Visual Studio</span>
          <span class="experience__tag">Tools: Android Studio</span>
          <span class="experience__tag">Tools: Git</span>
          <span class="experience__tag">Tools: Bitbucket</span>
          <span class="experience__tag">Tools: Figma</span>
          <span class="experience__tag">Tools: Postman</span>
          <span class="experience__tag">Frontend: Laravel</span>
          <span class="experience__tag">Frontend: Vue</span>
        </div>
      </article>
    </div>
  `;

  container.appendChild(section);
}

