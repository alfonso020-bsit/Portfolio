export function renderContact(container) {
  const section = document.createElement('section');
  section.className = 'section contact';
  section.id = 'contact';

  section.innerHTML = `
    <div class="container">
      <div class="section__header">
        <span class="section__label">// Get In Touch</span>
        <h2 class="section__title">Let's Work <span class="text-gradient">Together</span></h2>
        <p class="section__subtitle">Have a project in mind or just want to say hi? I'd love to hear from you.</p>
      </div>

      <div class="contact__grid">
        <div class="contact__info animate-on-scroll">
          <p class="contact__info-text">
            I'm currently open to new opportunities and collaborations. 
            Whether you have a question or just want to connect, feel free to reach out!
          </p>

          <div class="contact__details">
            <div class="contact__detail">
              <div class="contact__detail-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <div class="contact__detail-label">Email</div>
                <a class="contact__detail-value" href="mailto:alfonsoangelica120@gmail.com">alfonsoangelica120@gmail.com</a>
              </div>
            </div>

            <div class="contact__detail">
              <div class="contact__detail-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <div class="contact__detail-label">Phone</div>
                <a class="contact__detail-value" href="tel:+639777273401">(+63) 977 727 3401</a>
              </div>
            </div>

            <div class="contact__detail">
              <div class="contact__detail-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div class="contact__detail-label">Location</div>
                <div class="contact__detail-value">Victoria, Oriental Mindoro</div>
              </div>
            </div>
          </div>

          <div class="contact__socials">
            <a href="https://github.com/alfonso020-bsit" class="contact__social-link" aria-label="GitHub" target="_blank" rel="noopener">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
            <a href="https://linkedin.com/in/angelica-alfonso-a2734737b" class="contact__social-link" aria-label="LinkedIn" target="_blank" rel="noopener">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://www.facebook.com/alfnsanglcl" class="contact__social-link" aria-label="Facebook" target="_blank" rel="noopener">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        <form class="contact__form animate-on-scroll" id="contactForm" action="https://formsubmit.co/alfonsoangelica120@gmail.com" method="POST">
          <input type="hidden" name="_subject" value="New message from portfolio website">
          <input type="hidden" name="_captcha" value="false">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="http://localhost:3000/#contact">
          <div class="form-row">
            <div class="form-group">
              <input type="text" class="form-group__input" name="name" placeholder="Your Name" required>
            </div>
            <div class="form-group">
              <input type="email" class="form-group__input" name="email" id="contactEmail" placeholder="Your Email" required>
            </div>
          </div>
          <div class="form-group">
            <input type="text" class="form-group__input" name="subject" placeholder="Subject">
          </div>
          <div class="form-group">
            <textarea class="form-group__textarea" name="message" placeholder="Your Message" required></textarea>
          </div>
          <button type="submit" class="btn btn--primary btn--lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            Send Message
          </button>
        </form>
      </div>
    </div>
  `;

  container.appendChild(section);
  initContactForm();
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', () => {
    const emailInput = form.querySelector('#contactEmail');
    if (emailInput && emailInput.value.trim()) {
      let replyTo = form.querySelector('input[name="_replyto"]');
      if (!replyTo) {
        replyTo = document.createElement('input');
        replyTo.type = 'hidden';
        replyTo.name = '_replyto';
        form.appendChild(replyTo);
      }
      replyTo.value = emailInput.value.trim();
    }
  });
}
