const checkIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
`;

const experiences = [
  {
    company: 'iNNsite IT Solutions',
    duration: 'May 2026 – Present',
    role: 'Software Developer',
    summary:
      'Building and shipping user-facing web and mobile features while collaborating with backend and cross-functional teammates on integrations, releases, and delivery tracking.',
    bullets: [
      'Build and integrate user-facing web (<strong>Laravel</strong>, <strong>Vue</strong>) and mobile (<strong>Flutter</strong>) features, coordinating branch merges and code changes via <strong>Git</strong> and <strong>Bitbucket</strong>.',
      'Partner with backend developers on <strong>REST API</strong> integrations and request/response payload validations to prevent data mismatches and keep client-server state reliable.',
      'Package <strong>APK</strong> builds for testing and release cycles while verifying web UI and feature behaviour during development to catch defects early.',
      'Track feature progress, blockers, and release milestones in <strong>Monday.com</strong> alongside cross-functional team members.',
    ],
    tags: [
      'Laravel',
      'Vue',
      'Flutter',
      'REST APIs',
      'Git',
      'Bitbucket',
      'Monday.com',
    ],
  },
  {
    company: 'iNNsite IT Solutions',
    duration: 'February 2026 – April 2026',
    role: 'Software Engineering Intern',
    summary:
      'Supported front-end and mobile development during internship, focusing on UI consistency, design-to-code delivery, and collaborative Git workflows.',
    bullets: [
      'Refactored legacy UI components into a centralized, streamlined Component Library (<strong>Global Elements UI Kit</strong>), reducing technical debt and improving visual consistency.',
      'Translated complex, high-fidelity <strong>Adobe XD</strong> wireframe specifications into precise, responsive, and pixel-perfect front-end code.',
      'Managed advanced <strong>Git</strong> workflows, resolving complex merge conflicts and maintaining code synchronization across multiple feature branches.',
      'Configured and optimized cross-platform mobile development environments utilizing <strong>Ionic</strong>, <strong>Android Studio</strong>, and <strong>ADB</strong> for stable wireless debugging and deployment.',
      'Collaborated closely with QA testers and utilized Agile project management tools (<strong>Monday.com</strong>) to accelerate bug resolution and ensure production-level data integrity.',
    ],
    tags: [
      'Component Library',
      'Adobe XD',
      'Ionic',
      'Android Studio',
      'Git',
      'Agile',
      'Monday.com',
    ],
  },
];

export function renderExperience(container) {
  const section = document.createElement('section');
  section.className = 'section experience';
  section.id = 'experience';

  section.innerHTML = `
    <div class="container">
      <div class="section__header">
        <span class="section__label">// Experience</span>
        <h2 class="section__title">Work <span class="text-gradient">Exposure</span></h2>
        <p class="section__subtitle">Professional roles and internship experience from my resume.</p>
      </div>

      <div class="experience__list">
        ${experiences.map(renderExperienceCard).join('')}
      </div>
    </div>
  `;

  container.appendChild(section);
}

function renderExperienceCard(exp) {
  return `
    <article class="experience__card animate-on-scroll">
      <div class="experience__meta">
        <span class="experience__pill"><strong>Company:</strong> ${exp.company}</span>
        <span class="experience__pill"><strong>Duration:</strong> ${exp.duration}</span>
        <span class="experience__pill"><strong>Role:</strong> ${exp.role}</span>
      </div>

      <p class="experience__summary">${exp.summary}</p>

      <ul class="experience__bullets">
        ${exp.bullets
          .map(
            (bullet) => `
          <li class="experience__bullet">
            <span class="experience__check">${checkIcon}</span>
            <span>${bullet}</span>
          </li>
        `
          )
          .join('')}
      </ul>

      <div class="experience__tags">
        ${exp.tags.map((tag) => `<span class="experience__tag">${tag}</span>`).join('')}
      </div>
    </article>
  `;
}
