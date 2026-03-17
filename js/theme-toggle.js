/**
 * Theme Toggle — Le Carnot Wimereux
 * Light / Dark mode with localStorage persistence
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'lecarnot-theme';
  const DARK        = 'dark';
  const LIGHT       = 'light';

  /** Read saved or system preference */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === DARK || saved === LIGHT) return saved;
    } catch (_) { /* localStorage unavailable */ }

    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? DARK
      : LIGHT;
  }

  /** Apply theme to <html> element */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) { /* ignore */ }
  }

  /** Toggle between light and dark */
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || LIGHT;
    applyTheme(current === DARK ? LIGHT : DARK);
    updateAriaLabels();
  }

  /** Update aria-labels on all toggle buttons */
  function updateAriaLabels() {
    const isDark = document.documentElement.getAttribute('data-theme') === DARK;
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', isDark ? 'Passer au mode clair' : 'Passer au mode sombre');
      btn.setAttribute('aria-pressed', String(isDark));
    });
  }

  /** Init */
  function init() {
    // Apply immediately to avoid flash
    applyTheme(getInitialTheme());

    // Bind all toggle buttons after DOM ready
    document.addEventListener('DOMContentLoaded', function () {
      document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
        btn.addEventListener('click', toggleTheme);
      });
      updateAriaLabels();
    });

    // Listen for OS-level preference changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        // Only auto-switch if user has no saved preference
        try {
          if (!localStorage.getItem(STORAGE_KEY)) {
            applyTheme(e.matches ? DARK : LIGHT);
            updateAriaLabels();
          }
        } catch (_) {
          applyTheme(e.matches ? DARK : LIGHT);
        }
      });
    }
  }

  init();
}());
