/**
 * Main — Le Carnot Wimereux
 * Entry point, page-specific initializations
 */
(function () {
  'use strict';

  /** Fade in body after initial load */
  function initPageEnter() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    window.addEventListener('load', function () {
      document.body.style.opacity = '1';
    });
  }

  /** Add current year to copyright elements */
  function initCopyrightYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /** Booking link: open in new tab with rel security */
  function initExternalLinks() {
    document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
      if (!link.getAttribute('rel')) {
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  /** Back to top button */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /** Init */
  function init() {
    initPageEnter();
    initCopyrightYear();
    initExternalLinks();
    initBackToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
