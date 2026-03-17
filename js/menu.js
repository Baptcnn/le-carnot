/**
 * Menu — Le Carnot Wimereux
 * Handles mobile burger menu, dropdowns, and scroll behavior
 */
(function () {
  'use strict';

  var burger, navMobile, navbar, body;

  /** Toggle mobile menu */
  function toggleMobileMenu() {
    var isOpen = navMobile.classList.contains('open');
    navMobile.classList.toggle('open', !isOpen);
    burger.classList.toggle('open', !isOpen);

    // Manage body scroll
    body.style.overflow = isOpen ? '' : 'hidden';

    // Update accessibility
    burger.setAttribute('aria-expanded', String(!isOpen));
    navMobile.setAttribute('aria-hidden', String(isOpen));
  }

  /** Close mobile menu */
  function closeMobileMenu() {
    navMobile.classList.remove('open');
    burger.classList.remove('open');
    body.style.overflow = '';
    burger.setAttribute('aria-expanded', 'false');
    navMobile.setAttribute('aria-hidden', 'true');
  }

  /** Scroll handler: add/remove scrolled class */
  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /** Highlight active link based on current URL */
  function highlightActiveLink() {
    var path = window.location.pathname.replace(/\/$/, '') || '/';
    var links = document.querySelectorAll('.nav-link, .nav-mobile-link, .footer-links a');

    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;

      // Normalize href
      var normalizedHref = href.replace(/\/$/, '') || '/';

      if (normalizedHref === path || (path === '/' && normalizedHref === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else if (normalizedHref !== '/' && normalizedHref !== 'index.html' && path.startsWith(normalizedHref)) {
        link.classList.add('active');
      }
    });
  }

  /** Mobile sub-menu accordion */
  function initMobileAccordion() {
    document.querySelectorAll('.nav-mobile-parent').forEach(function (item) {
      var trigger = item.querySelector('.nav-mobile-parent-trigger');
      var sub = item.querySelector('.nav-mobile-sub');
      if (!trigger || !sub) return;

      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var isOpen = sub.classList.contains('open');
        // Close all subs first
        document.querySelectorAll('.nav-mobile-sub').forEach(function (s) {
          s.classList.remove('open');
        });
        if (!isOpen) {
          sub.classList.add('open');
        }
      });
    });
  }

  /** Keyboard accessibility for dropdowns */
  function initDropdownKeyboard() {
    document.querySelectorAll('.nav-item').forEach(function (item) {
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          var dropdown = item.querySelector('.nav-dropdown');
          if (dropdown) {
            dropdown.style.visibility = 'hidden';
            dropdown.style.opacity = '0';
          }
          item.querySelector('.nav-link')?.focus();
        }
      });
    });
  }

  /** Init */
  function init() {
    burger    = document.getElementById('nav-burger');
    navMobile = document.getElementById('nav-mobile');
    navbar    = document.getElementById('navbar');
    body      = document.body;

    if (burger && navMobile) {
      burger.addEventListener('click', toggleMobileMenu);

      // Close on outside click
      document.addEventListener('click', function (e) {
        if (navMobile.classList.contains('open') &&
            !navMobile.contains(e.target) &&
            !burger.contains(e.target)) {
          closeMobileMenu();
        }
      });

      // Close on Escape
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMobileMenu();
      });

      // Close when a mobile link is clicked
      navMobile.querySelectorAll('a:not(.nav-mobile-parent-trigger)').forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
      });
    }

    // Scroll handling
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on init

    // Active links
    highlightActiveLink();

    // Mobile accordion
    initMobileAccordion();

    // Dropdown keyboard
    initDropdownKeyboard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
