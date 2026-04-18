(() => {
  'use strict';

  // Mobile nav toggle
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      links.classList.toggle('is-open', !open);
    });

    // Close menu when a link is tapped
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        links.classList.remove('is-open');
      });
    });
  }

  // Auto-update footer year
  const yr = document.getElementById('year');
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Gentle form UX: show a lightweight thank-you if Formspree redirects here
  const form = document.querySelector('.contact__form');
  if (form) {
    form.addEventListener('submit', e => {
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = 'Sending…';
        btn.disabled = true;
      }
      // Native submission continues — Formspree handles the redirect / response.
    });
  }
})();
