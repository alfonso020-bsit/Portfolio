const skillsData = {
  'Frontend': [
    { name: 'HTML5', icon: '🌐' },
    { name: 'CSS3', icon: '🎨' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'Vue', icon: '🟩' },
    { name: 'Laravel + Vue', icon: '🧩' },
    { name: 'WordPress', icon: '📰' },
    { name: 'Bootstrap', icon: '📐' },
    { name: 'Tailwind CSS', icon: '💨' },
  ],
  'Backend': [
    { name: 'PHP', icon: '🐘' },
    { name: 'Laravel', icon: '🔺' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'Django', icon: '🟢' },
    { name: 'Java', icon: '☕' },
    { name: 'MySQL', icon: '🗄️' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Supabase', icon: '🧊' },
  ],
  'Tools': [
    { name: 'Cursor', icon: '✨' },
    { name: 'VS Code', icon: '💻' },
    { name: 'Visual Studio', icon: '🟣' },
    { name: 'Android Studio', icon: '🤖' },
    { name: 'Git', icon: '📦' },
    { name: 'Bitbucket', icon: '🧰' },
    { name: 'Figma', icon: '🎯' },
    { name: 'Postman', icon: '📮' },
    { name: 'Google Play Console', icon: '📱' },
  ],
};

export function renderSkills(container) {
  const section = document.createElement('section');
  section.className = 'section skills';
  section.id = 'skills';

  const categories = Object.keys(skillsData);

  section.innerHTML = `
    <div class="container">
      <div class="section__header">
        <span class="section__label">// My Skills</span>
        <h2 class="section__title">Technologies & <span class="text-gradient">Tools</span></h2>
        <p class="section__subtitle">The technologies I've been working with throughout my studies and projects.</p>
      </div>

      <div class="skills__tabs">
        ${categories.map((cat, i) => `
          <button class="skills__tab ${i === 0 ? 'active' : ''}" data-category="${cat}">${cat}</button>
        `).join('')}
      </div>

      <div class="skills__carousel animate-on-scroll" id="skillsCarousel" aria-label="Skills carousel">
        <div class="skills__viewport" id="skillsViewport" tabindex="0" aria-label="Swipe to browse skills" data-highlight-index="0">
          <div class="skills__track" id="skillsTrack">
            ${renderSkillCards(categories[0])}
          </div>
        </div>
      </div>
    </div>
  `;

  container.appendChild(section);
  initSkillsTabs();
  initSkillsCarousel();
}

function renderSkillCards(category) {
  return skillsData[category].map(skill => `
    <div class="skill-card skills__slide">
      <div class="skill-card__icon">${skill.icon}</div>
      <div class="skill-card__name">${skill.name}</div>
    </div>
  `).join('');
}

function initSkillsTabs() {
  const tabs = document.querySelectorAll('.skills__tab');
  const track = document.getElementById('skillsTrack');
  const viewport = document.getElementById('skillsViewport');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      track.style.opacity = '0';
      track.style.transform = 'translateY(10px)';

      setTimeout(() => {
        track.innerHTML = renderSkillCards(tab.dataset.category);
        track.style.opacity = '1';
        track.style.transform = 'translateY(0)';
        viewport.scrollLeft = 0;
        viewport.dataset.highlightIndex = '0';
        requestAnimationFrame(() => {
          markActiveSlideByIndex(viewport, 0);
        });
      }, 200);
    });
  });
}

function initSkillsCarousel() {
  const viewport = document.getElementById('skillsViewport');
  const carousel = document.getElementById('skillsCarousel');

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isAutoplaying = !prefersReducedMotion;
  let timer = null;

  // keyboard support
  viewport.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    scrollBySlides(viewport, dir);
  });

  // pause on hover/focus/touch; resume when leaving
  const pause = () => {
    isAutoplaying = false;
    stopAutoplay();
  };
  const resume = () => {
    if (prefersReducedMotion) return;
    isAutoplaying = true;
    startAutoplay();
  };

  carousel.addEventListener('mouseenter', () => pause());
  carousel.addEventListener('mouseleave', () => resume());
  viewport.addEventListener('focusin', () => pause());
  viewport.addEventListener('focusout', () => resume());
  viewport.addEventListener('touchstart', () => pause(), { passive: true });
  viewport.addEventListener('touchend', () => resume(), { passive: true });

  function startAutoplay() {
    stopAutoplay();
    if (!isAutoplaying) return;
    timer = window.setInterval(() => {
      advanceHighlightToNext(viewport);
    }, 2600);
  }

  function stopAutoplay() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  // mouse drag support for desktop (so carousel is still controllable without buttons)
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    pause();
    startX = e.pageX;
    startScrollLeft = viewport.scrollLeft;
  });
  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    resume();
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    viewport.scrollLeft = startScrollLeft - dx;
  });

  // Highlight order: always 0 (leftmost) → 1 → 2 → ... → end, independent of scroll
  viewport.scrollLeft = 0;
  requestAnimationFrame(() => {
    markActiveSlideByIndex(viewport, 0);
    if (isAutoplaying) startAutoplay();
  });
}

/** Advance highlight to the next slide in order (0 → 1 → … → last → 0). Scroll first so the next slide is fully visible before we highlight. */
function advanceHighlightToNext(viewport) {
  const slides = Array.from(viewport.querySelectorAll('.skills__slide'));
  if (slides.length === 0) return;
  const current = parseInt(viewport.dataset.highlightIndex || '0', 10) % slides.length;
  const nextIndex = (current + 1) % slides.length;
  scrollToSlide(viewport, slides, nextIndex);
  viewport.dataset.highlightIndex = String(nextIndex);
  markActiveSlideByIndex(viewport, nextIndex);
  if (shouldScrollEarlyAtThirdCard(nextIndex)) {
    setTimeout(() => applyEarlyScroll(viewport, nextIndex), SCROLL_EARLY_DELAY_MS);
  }
}

/** Run the early scroll (move viewport so the 3rd/6th/9th card is at the left) after the delay. */
function applyEarlyScroll(viewport, index) {
  const slides = viewport.querySelectorAll('.skills__slide');
  if (!slides[index]) return;
  const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  const targetLeft = Math.max(0, Math.min(slides[index].offsetLeft, maxScroll));
  viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
}

/** Set highlight by slide index (0 = leftmost). No scroll involved in which one is active. */
function markActiveSlideByIndex(viewport, index) {
  const slides = Array.from(viewport.querySelectorAll('.skills__slide'));
  slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
}

/** Inset (px) so we scroll a bit early and never cut the slide by borders/rounding. */
const SLIDE_VISIBLE_INSET = 3;
/** Scroll to the right early at the 3rd, 6th, 9th card (indices 2, 5, 8, …) so that card is fully visible, not cut. */
const SCROLL_EARLY_EVERY_NTH = 3;
/** Delay (ms) after highlighting the 3rd/6th/9th card before the early scroll runs. */
const SCROLL_EARLY_DELAY_MS = 800;

/** True if the slide is fully visible in the viewport with a small margin (not cut off). */
function isSlideFullyVisible(viewport, slide) {
  const scrollLeft = viewport.scrollLeft;
  const slideLeft = slide.offsetLeft;
  const slideRight = slide.offsetLeft + slide.offsetWidth;
  const viewRight = scrollLeft + viewport.clientWidth;
  return slideLeft >= scrollLeft + SLIDE_VISIBLE_INSET && slideRight <= viewRight - SLIDE_VISIBLE_INSET;
}

/** When true, we're at the 3rd, 6th, 9th card (index 2, 5, 8) — scroll the viewport early so the next card is in view. */
function shouldScrollEarlyAtThirdCard(index) {
  return (index + 1) % SCROLL_EARLY_EVERY_NTH === 0;
}

/** Scroll only when the slide at index is not fully visible; at 3rd/6th/9th card always scroll right so the next card is fully visible. */
function scrollToSlide(viewport, slides, index) {
  const slide = slides[index];
  if (!slide) return;

  const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  const viewWidth = viewport.clientWidth;

  let targetLeft = viewport.scrollLeft;

  if (shouldScrollEarlyAtThirdCard(index)) {
    // Early scroll is done after SCROLL_EARLY_DELAY_MS in advanceHighlightToNext / scrollBySlides
    return;
  } else {
    if (isSlideFullyVisible(viewport, slide)) return;
    const slideLeft = slide.offsetLeft;
    const slideRight = slide.offsetLeft + slide.offsetWidth;
    const minScrollToShowSlide = Math.max(0, slideRight - viewWidth + SLIDE_VISIBLE_INSET);
    const maxScrollToShowSlide = Math.min(Math.max(0, slideLeft - SLIDE_VISIBLE_INSET), maxScroll);
    if (slideRight > viewport.scrollLeft + viewWidth - SLIDE_VISIBLE_INSET) {
      targetLeft = minScrollToShowSlide;
    } else if (slideLeft < viewport.scrollLeft + SLIDE_VISIBLE_INSET) {
      targetLeft = maxScrollToShowSlide;
    }
    targetLeft = Math.max(0, Math.min(targetLeft, maxScroll));
  }

  viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
}

function scrollBySlides(viewport, dir) {
  const slides = Array.from(viewport.querySelectorAll('.skills__slide'));
  if (slides.length === 0) return;
  const current = parseInt(viewport.dataset.highlightIndex || '0', 10) % slides.length;
  const nextIndex = (current + dir + slides.length) % slides.length;
  scrollToSlide(viewport, slides, nextIndex);
  viewport.dataset.highlightIndex = String(nextIndex);
  markActiveSlideByIndex(viewport, nextIndex);
  if (shouldScrollEarlyAtThirdCard(nextIndex)) {
    setTimeout(() => applyEarlyScroll(viewport, nextIndex), SCROLL_EARLY_DELAY_MS);
  }
}
