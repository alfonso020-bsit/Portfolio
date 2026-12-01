const projectsData = [
  {
    title: 'AgriExpert',
    role: 'Lead Developer · 2025',
    description:
      'A rice pest and disease detection, management, and expert collaboration web application using Convolutional Neural Networks. Includes real-time outbreak monitoring and a consultation interface connecting farmers with experts.',
    tags: ['CNN / Deep Learning', 'Django (Python)', 'Supabase', 'Web App', 'Git'],
    image: 'assets/images/AgriExpert.jpg',
    repoUrl: 'https://github.com/alfonso020-bsit/agriexpertnewrepo.git',
    award: 'Best Capstone',
  },
  {
    title: 'CrediLink',
    role: 'Mobile Developer · 2025',
    description:
      'An Ionic-based cross-platform mobile application for vendor debt tracking and balance monitoring, with POS features for real-time financial synchronization and smart notification management.',
    tags: ['Ionic', 'Angular', 'Mobile', 'Android Studio', 'Git'],
    image: 'assets/images/CrediLink.jpg',
    repoUrl: 'https://github.com/alfonso020-bsit/CrediLink.git',
  },
  {
    title: 'SmartMill',
    role: 'Web Developer · 2024',
    description:
      "An automated web-based inventory and sales system for Mortel's Farmer Center Ricemill, designed to reduce manual data-entry errors and provide instant visibility into warehouse levels and sales trends.",
    tags: ['Laravel (PHP)', 'MySQL', 'Inventory', 'Reporting', 'Git'],
    image: null,
    repoUrl: 'https://github.com/alfonso020-bsit/SmartMill.git',
  },
  {
    title: 'AgriEase',
    role: 'AI Developer · 2024',
    description:
      'An AI-driven image analysis tool focused on early symptom recognition for plant pathology, using high-resolution image processing to give farmers actionable prevention strategies.',
    tags: ['AI / Image Analysis', 'Plant Pathology', 'Python'],
    image: null,
    repoUrl: '#',
  },
  {
    title: 'E-GMRC',
    role: 'Front-end Developer',
    description:
      'An educational interactive system for teaching Good Moral and Right Conduct to young learners.',
    tags: ['HTML/CSS/JS', 'Figma', 'Git'],
    image: null,
    repoUrl: '#',
  },
  {
    title: 'AgriSync',
    role: 'Desktop Developer',
    description:
      "A desktop application for inventory management and POS operations in Mortel's Farmers Ricemill.",
    tags: ['C# (.NET)', 'Windows UI', 'Visual Studio', 'Git'],
    image: null,
    repoUrl: '#',
  },
  {
    title: "Dayot's Hardware Hub",
    role: 'WordPress Developer',
    description:
      'A WordPress-based project for a hardware business, focused on product browsing and customer inquiries.',
    tags: ['WordPress', 'PHP', 'Figma', 'Git'],
    image: null,
    repoUrl: '#',
  },
];

export function renderProjects(container) {
  const section = document.createElement('section');
  section.className = 'section projects';
  section.id = 'projects';

  section.innerHTML = `
    <div class="container">
      <div class="section__header">
        <span class="section__label">// My Work</span>
        <h2 class="section__title">Featured <span class="text-gradient">Projects</span></h2>
        <p class="section__subtitle">Key academic and development projects from my studies and professional work.</p>
      </div>

      <div class="projects__grid">
        ${projectsData.map(project => renderProjectCard(project)).join('')}
      </div>
    </div>
  `;

  container.appendChild(section);
}

function renderProjectCard(project) {
  const imageHtml = project.image
    ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
    : `<div class="project-card__image-placeholder">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
       </div>`;

  const repoLink = project.repoUrl && project.repoUrl !== '#'
    ? `<a href="${project.repoUrl}" class="project-card__overlay-link" aria-label="View code on GitHub" target="_blank" rel="noopener">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
       </a>`
    : '';

  return `
    <article class="project-card animate-on-scroll">
      <div class="project-card__image">
        ${imageHtml}
        <div class="project-card__overlay">
          ${repoLink}
        </div>
      </div>
      <div class="project-card__body">
        <div class="project-card__heading">
          <h3 class="project-card__title">${project.title}</h3>
          ${project.award ? `<span class="project-card__award">${project.award}</span>` : ''}
        </div>
        ${project.role ? `<p class="project-card__role">${project.role}</p>` : ''}
        <p class="project-card__description">${project.description}</p>
        <div class="project-card__tags">
          ${project.tags.map(tag => `<span class="project-card__tag">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}
