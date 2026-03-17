/**
 * Shared Components — Le Carnot Wimereux
 * Injects shared navbar and footer into all pages
 */
(function () {
  'use strict';

  var NAVBAR_HTML = [
    '<a href="#main-content" class="skip-link">Aller au contenu principal</a>',

    '<nav class="navbar" id="navbar" role="navigation" aria-label="Navigation principale">',
    '  <div class="container">',

    '    <!-- Logo -->',
    '    <a href="index.html" class="nav-logo" aria-label="Le Carnot Wimereux - Accueil">',
    '      <span class="nav-logo-name">Le Carnot</span>',
    '      <span class="nav-logo-sub">Wimereux ★★★</span>',
    '    </a>',

    '    <!-- Desktop links -->',
    '    <ul class="nav-links" role="list">',

    '      <li class="nav-item">',
    '        <a href="index.html" class="nav-link">Accueil</a>',
    '      </li>',

    '      <li class="nav-item">',
    '        <a href="hotel.html" class="nav-link" aria-haspopup="true">',
    '          L\'Hôtel',
    '          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>',
    '        </a>',
    '        <div class="nav-dropdown" role="menu">',
    '          <a href="hotel.html" role="menuitem">L\'Hôtel</a>',
    '          <a href="chambres.html" role="menuitem">Les Chambres</a>',
    '          <a href="photos.html" role="menuitem">Photos</a>',
    '        </div>',
    '      </li>',

    '      <li class="nav-item">',
    '        <a href="restaurant.html" class="nav-link">Restaurant</a>',
    '      </li>',

    '      <li class="nav-item">',
    '        <a href="seminaires.html" class="nav-link">Séminaires</a>',
    '      </li>',

    '      <li class="nav-item">',
    '        <a href="offres.html" class="nav-link">Offres</a>',
    '      </li>',

    '      <li class="nav-item">',
    '        <a href="le-carnot.html" class="nav-link">À propos</a>',
    '      </li>',

    '    </ul>',

    '    <!-- Actions -->',
    '    <div class="nav-actions">',
    '      <button class="theme-toggle" data-theme-toggle aria-label="Passer au mode sombre" aria-pressed="false" type="button">',
    '        <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">',
    '          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>',
    '        </svg>',
    '        <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">',
    '          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>',
    '        </svg>',
    '      </button>',
    '      <a href="contact.html" class="btn-nav">Réserver</a>',
    '    </div>',

    '    <!-- Burger -->',
    '    <button class="nav-burger" id="nav-burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav-mobile" type="button">',
    '      <span></span>',
    '      <span></span>',
    '      <span></span>',
    '    </button>',

    '  </div>',
    '</nav>',

    '<!-- Mobile Menu -->',
    '<div class="nav-mobile" id="nav-mobile" aria-hidden="true" role="dialog" aria-label="Menu mobile">',
    '  <ul class="nav-mobile-links" role="list">',
    '    <li><a href="index.html" class="nav-mobile-link">Accueil</a></li>',
    '    <li><a href="hotel.html" class="nav-mobile-link">L\'Hôtel</a></li>',
    '    <li><a href="chambres.html" class="nav-mobile-link">Les Chambres</a></li>',
    '    <li><a href="restaurant.html" class="nav-mobile-link">Restaurant &amp; Brasserie</a></li>',
    '    <li><a href="seminaires.html" class="nav-mobile-link">Séminaires</a></li>',
    '    <li><a href="offres.html" class="nav-mobile-link">Offres spéciales</a></li>',
    '    <li><a href="photos.html" class="nav-mobile-link">Photos</a></li>',
    '    <li><a href="actualites.html" class="nav-mobile-link">Actualités</a></li>',
    '    <li><a href="avis.html" class="nav-mobile-link">Avis clients</a></li>',
    '    <li><a href="le-carnot.html" class="nav-mobile-link">À propos</a></li>',
    '    <li><a href="faq.html" class="nav-mobile-link">FAQ</a></li>',
    '  </ul>',
    '  <div class="nav-mobile-cta">',
    '    <a href="contact.html" class="btn btn-primary btn-lg">Réserver une chambre</a>',
    '    <a href="reservation-restaurant.html" class="btn btn-outline btn-lg">Réserver au restaurant</a>',
    '  </div>',
    '  <div style="margin-top:24px;padding:0 4px;">',
    '    <button class="theme-toggle" data-theme-toggle style="width:100%;height:44px;border-radius:8px;border:1.5px solid var(--border-color);justify-content:center;gap:8px;font-size:14px;font-weight:500;color:var(--text-primary);" type="button">',
    '      <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:18px;height:18px;position:relative;opacity:1;transform:none;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',
    '      <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:18px;height:18px;position:relative;opacity:0;transform:none;display:none;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',
    '      <span class="theme-label">Mode sombre</span>',
    '    </button>',
    '  </div>',
    '</div>'
  ].join('\n');

  var FOOTER_HTML = [
    '<footer class="footer" role="contentinfo">',
    '  <div class="container">',

    '    <!-- Footer grid -->',
    '    <div class="footer-grid">',

    '      <!-- Brand column -->',
    '      <div class="footer-brand">',
    '        <a href="index.html" class="footer-logo" aria-label="Le Carnot - Accueil">',
    '          <span class="footer-logo-name">Le Carnot</span>',
    '          <span class="footer-logo-sub">Hôtel Villa Des 2 Caps ★★★</span>',
    '        </a>',
    '        <p class="footer-desc">',
    '          Hôtel de charme 3 étoiles et Brasserie Le Carnot au cœur de Wimereux,',
    '          sur la Côte d\'Opale. Belle Époque, accueil chaleureux, cuisine du terroir.',
    '        </p>',
    '        <div>',
    '          <div class="footer-contact-item">',
    '            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    '            <span>12, Rue Carnot<br>62930 Wimereux, France</span>',
    '          </div>',
    '          <div class="footer-contact-item">',
    '            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>',
    '            <a href="tel:+33321324104">+33 (0)3 21 32 41 04</a>',
    '          </div>',
    '          <div class="footer-contact-item">',
    '            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
    '            <a href="mailto:contact@lecarnot.com">contact@lecarnot.com</a>',
    '          </div>',
    '        </div>',
    '        <div class="footer-social">',
    '          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Facebook">',
    '            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    '          </a>',
    '          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Instagram">',
    '            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
    '          </a>',
    '          <a href="https://www.tripadvisor.fr" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="TripAdvisor">',
    '            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm4.5-14.5c-1.381 0-2.566.631-3.376 1.617C12.497 8.393 11.312 8 10 8a4.5 4.5 0 00-4.5 4.5A4.5 4.5 0 0010 17a4.477 4.477 0 002.938-1.093l.562.593.5-.5-.5-.593C14.044 16.324 14.979 17 16 17a4.5 4.5 0 004.5-4.5A4.5 4.5 0 0016 8h.5zm-6.5 7c-1.38 0-2.5-1.12-2.5-2.5S8.62 10 10 10s2.5 1.12 2.5 2.5S11.38 15 10 15zm6-2.5c0 1.38-1.12 2.5-2.5 2.5S11 13.88 11 12.5 12.12 10 13.5 10 16 11.12 16 12.5z"/></svg>',
    '          </a>',
    '        </div>',
    '      </div>',

    '      <!-- L\'Hôtel column -->',
    '      <div class="footer-col">',
    '        <h4>L\'Hôtel</h4>',
    '        <ul class="footer-links">',
    '          <li><a href="hotel.html">L\'Hôtel</a></li>',
    '          <li><a href="chambres.html">Les Chambres</a></li>',
    '          <li><a href="photos.html">Photos</a></li>',
    '          <li><a href="offres.html">Offres spéciales</a></li>',
    '          <li><a href="le-carnot.html">Notre histoire</a></li>',
    '        </ul>',
    '      </div>',

    '      <!-- Restaurant column -->',
    '      <div class="footer-col">',
    '        <h4>Restaurant</h4>',
    '        <ul class="footer-links">',
    '          <li><a href="restaurant.html">La Brasserie</a></li>',
    '          <li><a href="restaurant.html#petit-dejeuner">Petit-déjeuner</a></li>',
    '          <li><a href="reservation-restaurant.html">Réserver une table</a></li>',
    '          <li><a href="seminaires.html">Séminaires</a></li>',
    '          <li><a href="avis.html">Avis clients</a></li>',
    '        </ul>',
    '      </div>',

    '      <!-- Infos column -->',
    '      <div class="footer-col">',
    '        <h4>Informations</h4>',
    '        <ul class="footer-links">',
    '          <li><a href="contact.html">Contact</a></li>',
    '          <li><a href="actualites.html">Actualités</a></li>',
    '          <li><a href="faq.html">FAQ</a></li>',
    '          <li><a href="mentions-legales.html">Mentions légales</a></li>',
    '          <li><a href="politique-confidentialite.html">Politique de confidentialité</a></li>',
    '        </ul>',
    '      </div>',

    '    </div>',

    '    <!-- Footer bottom -->',
    '    <div class="footer-bottom">',
    '      <p class="footer-copyright">',
    '        &copy; <span data-year></span> Hôtel Villa Des 2 Caps — Le Carnot, Wimereux.',
    '        Tous droits réservés.',
    '      </p>',
    '      <nav class="footer-legal" aria-label="Liens légaux">',
    '        <a href="mentions-legales.html">Mentions légales</a>',
    '        <a href="politique-confidentialite.html">Confidentialité</a>',
    '        <a href="contact.html">Contact</a>',
    '      </nav>',
    '    </div>',

    '  </div>',
    '</footer>',

    '<!-- Back to top -->',
    '<button id="back-to-top" ',
    '  aria-label="Retour en haut de page"',
    '  style="position:fixed;bottom:24px;right:24px;z-index:200;width:44px;height:44px;background:var(--color-navy);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-lg);opacity:0;transform:translateY(16px);transition:opacity 0.3s,transform 0.3s;pointer-events:none;"',
    '>',
    '  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:20px;height:20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>',
    '</button>'
  ].join('\n');

  // Inject back-to-top show class
  var BACK_TO_TOP_STYLE = [
    '<style>',
    '#back-to-top.show{opacity:1!important;transform:translateY(0)!important;pointer-events:auto!important;}',
    '#back-to-top:hover{background:var(--color-navy-dark)!important;transform:translateY(-2px)!important;}',
    '</style>'
  ].join('');

  function inject() {
    // Inject navbar
    var navPlaceholder = document.getElementById('navbar-placeholder');
    if (navPlaceholder) {
      navPlaceholder.outerHTML = NAVBAR_HTML;
    }

    // Inject footer
    var footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = FOOTER_HTML;
    }

    // Inject back-to-top style
    document.head.insertAdjacentHTML('beforeend', BACK_TO_TOP_STYLE);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
}());
