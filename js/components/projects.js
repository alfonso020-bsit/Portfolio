const projectsData = [
  {
    title: 'AgriExpert',
    description: 'A Rice Pest and Disease Detection, Management and Expert Collaboration Web Application Using Convolutional Neural Network.',
    tags: ['Front-end: Web App', 'Back-end: Django (Python)', 'Database: Supabase', 'ML: CNN', 'Tools: Cursor', 'Tools: VS Code', 'Tools: Git', 'Tools: Postman'],
    image: 'assets/images/AgriExpert.jpg',
    repoUrl: 'https://github.com/alfonso020-bsit/agriexpertnewrepo.git',
  },
  {
    title: 'CrediLink',
    description: 'An Ionic-Based Mobile Application for Vendor Debt Tracking, Balance Monitoring, and Smart Notification Management.',
    tags: ['Mobile: Ionic + Angular', 'Tools: Android Studio', 'Tools: Git', 'Tools: Bitbucket', 'Tools: Postman', 'Tools: VS Code'],
    image: 'assets/images/CrediLink.jpg',
    repoUrl: 'https://github.com/alfonso020-bsit/CrediLink.git',
  },
  {
    title: 'SmartMill',
    description: "A Web-Based Rice Inventory, Sales, Ordering, and Scheduling System for Mortel's Farmer Center Ricemill.",
    tags: ['Front-end: Web', 'Back-end: Laravel (PHP)', 'Database: MySQL', 'Tools: VS Code', 'Tools: Postman', 'Tools: Git'],
    image: null,
    repoUrl: 'https://github.com/alfonso020-bsit/SmartMill.git',
  },
  {
    title: 'E-GMRC',
    description: 'An Educational Interactive System in Teaching Good Moral and Right Conduct Subject for young learners.',
    tags: ['Front-end: HTML/CSS/JS', 'Tools: Figma', 'Tools: Git', 'Tools: VS Code'],
    image: null,
    repoUrl: '#',
  },
  {
    title: 'AgriSync',
    description: "A Desktop Application for Inventory Management and POS Operations in Mortel's Farmers Ricemill.",
    tags: ['Desktop: C# (.NET)', 'Front-end: Windows UI', 'Tools: Visual Studio', 'Tools: Git', 'Tools: Bitbucket'],
    image: null,
    repoUrl: '#',
  },
  {
    title: "Dayot's Hardware Hub",
    description: 'A WordPress-based project for a hardware business, focused on product browsing and customer inquiries.',
    tags: ['Front-end: WordPress', 'Back-end: PHP', 'Tools: Figma', 'Tools: Postman', 'Tools: Git', 'Tools: Bitbucket'],
    image: null,
    repoUrl: '#',
  }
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
        <p class="section__subtitle">A selection of projects I've built during my studies and personal time.</p>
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
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__description">${project.description}</p>
        <div class="project-card__tags">
          ${project.tags.map(tag => `<span class="project-card__tag">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}
