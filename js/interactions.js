/**
 * Interactions — Le Carnot Wimereux
 * Scroll reveals, FAQ accordion, gallery lightbox, form validation
 */
(function () {
  'use strict';

  /* ============================================
     SCROLL REVEAL
     ============================================ */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      elements.forEach(function (el) { el.classList.add('revealed'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================
     FAQ ACCORDION
     ============================================ */
  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;

        var isOpen = item.classList.contains('open');

        // Close all items
        document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          openItem.classList.remove('open');
          var q = openItem.querySelector('.faq-question');
          if (q) {
            q.setAttribute('aria-expanded', 'false');
          }
        });

        // Open clicked item if it was closed
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ============================================
     FORM VALIDATION
     ============================================ */
  function sanitizeInput(value) {
    // Basic XSS prevention: strip HTML tags
    return String(value).replace(/<[^>]*>/g, '').trim();
  }

  function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function validatePhone(phone) {
    // Allow empty (optional) or basic phone format
    if (!phone) return true;
    var re = /^[+]?[\d\s\-().]{7,20}$/;
    return re.test(phone);
  }

  function showError(input, errorEl, message) {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('show');
    }
  }

  function clearError(input, errorEl) {
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    if (errorEl) {
      errorEl.classList.remove('show');
    }
  }

  function initForms() {
    document.querySelectorAll('[data-validate-form]').forEach(function (form) {
      // Real-time validation on blur
      form.querySelectorAll('[data-validate]').forEach(function (input) {
        input.addEventListener('blur', function () {
          validateField(input);
        });
        input.addEventListener('input', function () {
          if (input.classList.contains('error')) {
            validateField(input);
          }
        });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;

        form.querySelectorAll('[data-validate]').forEach(function (input) {
          if (!validateField(input)) {
            valid = false;
          }
        });

        if (valid) {
          handleFormSuccess(form);
        }
      });
    });
  }

  function validateField(input) {
    var rule    = input.getAttribute('data-validate');
    var value   = sanitizeInput(input.value);
    var errorEl = document.getElementById(input.getAttribute('aria-describedby') || '');
    var label   = input.getAttribute('placeholder') || 'Ce champ';

    if (rule === 'required' || rule === 'email' || rule === 'phone') {
      if (!value) {
        showError(input, errorEl, label + ' est requis.');
        return false;
      }
    }

    if (rule === 'email') {
      if (!validateEmail(value)) {
        showError(input, errorEl, 'Adresse email invalide.');
        return false;
      }
    }

    if (rule === 'phone') {
      if (!validatePhone(value)) {
        showError(input, errorEl, 'Numéro de téléphone invalide.');
        return false;
      }
    }

    if (rule === 'minlength') {
      var min = parseInt(input.getAttribute('minlength') || '10', 10);
      if (value.length < min) {
        showError(input, errorEl, 'Minimum ' + min + ' caractères requis.');
        return false;
      }
    }

    clearError(input, errorEl);
    return true;
  }

  function handleFormSuccess(form) {
    var successEl = form.querySelector('.form-success');

    // Disable submit button
    var submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoyé ✓';
    }

    // Show success message
    if (successEl) {
      successEl.classList.add('show');
      successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Reset form after delay (optional, for demo)
    setTimeout(function () {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.getAttribute('data-original-text') || 'Envoyer';
      }
      if (successEl) successEl.classList.remove('show');
    }, 5000);
  }

  /* ============================================
     LIGHTBOX (Gallery)
     ============================================ */
  function initLightbox() {
    var items = document.querySelectorAll('[data-lightbox]');
    if (!items.length) return;

    // Build lightbox DOM
    var lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Visionneuse d\'images');
    lightbox.innerHTML = [
      '<div class="lightbox-overlay"></div>',
      '<div class="lightbox-content">',
      '  <button class="lightbox-close" aria-label="Fermer">',
      '    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/></svg>',
      '  </button>',
      '  <button class="lightbox-prev" aria-label="Image précédente">',
      '    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 19l-7-7 7-7"/></svg>',
      '  </button>',
      '  <div class="lightbox-img-wrap"><img src="" alt="" class="lightbox-img"/></div>',
      '  <button class="lightbox-next" aria-label="Image suivante">',
      '    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7"/></svg>',
      '  </button>',
      '  <p class="lightbox-caption"></p>',
      '</div>'
    ].join('');

    // Inline styles for lightbox
    var style = document.createElement('style');
    style.textContent = [
      '#lightbox{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;}',
      '#lightbox.open{display:flex;}',
      '.lightbox-overlay{position:absolute;inset:0;background:rgba(10,20,30,0.92);}',
      '.lightbox-content{position:relative;z-index:1;max-width:90vw;max-height:90vh;display:flex;flex-direction:column;align-items:center;gap:16px;}',
      '.lightbox-img-wrap{max-width:80vw;max-height:75vh;overflow:hidden;border-radius:8px;}',
      '.lightbox-img{max-width:80vw;max-height:75vh;object-fit:contain;display:block;}',
      '.lightbox-close{position:fixed;top:20px;right:20px;width:44px;height:44px;background:rgba(255,255,255,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;border:1px solid rgba(255,255,255,0.2);cursor:pointer;transition:background 200ms;}',
      '.lightbox-close:hover{background:rgba(255,255,255,0.2);}',
      '.lightbox-close svg,.lightbox-prev svg,.lightbox-next svg{width:20px;height:20px;}',
      '.lightbox-prev,.lightbox-next{position:fixed;top:50%;transform:translateY(-50%);width:44px;height:44px;background:rgba(255,255,255,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;border:1px solid rgba(255,255,255,0.2);cursor:pointer;transition:background 200ms;}',
      '.lightbox-prev{left:20px;}.lightbox-next{right:20px;}',
      '.lightbox-prev:hover,.lightbox-next:hover{background:rgba(255,255,255,0.2);}',
      '.lightbox-caption{color:rgba(255,255,255,0.65);font-size:14px;text-align:center;}'
    ].join('');
    document.head.appendChild(style);
    document.body.appendChild(lightbox);

    var img     = lightbox.querySelector('.lightbox-img');
    var caption = lightbox.querySelector('.lightbox-caption');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn  = lightbox.querySelector('.lightbox-prev');
    var nextBtn  = lightbox.querySelector('.lightbox-next');
    var overlay  = lightbox.querySelector('.lightbox-overlay');

    var currentIndex = 0;
    var itemsArray   = Array.from(items);

    function openLightbox(index) {
      currentIndex = index;
      var item = itemsArray[currentIndex];
      img.src = item.getAttribute('data-lightbox') || item.querySelector('img')?.src || '';
      img.alt = item.getAttribute('data-caption') || item.querySelector('img')?.alt || '';
      caption.textContent = item.getAttribute('data-caption') || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      itemsArray[currentIndex].focus();
    }

    function showPrev() {
      currentIndex = (currentIndex - 1 + itemsArray.length) % itemsArray.length;
      openLightbox(currentIndex);
    }

    function showNext() {
      currentIndex = (currentIndex + 1) % itemsArray.length;
      openLightbox(currentIndex);
    }

    itemsArray.forEach(function (item, i) {
      item.setAttribute('tabindex', '0');
      item.style.cursor = 'pointer';
      item.addEventListener('click', function () { openLightbox(i); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(i);
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowLeft')   showPrev();
      if (e.key === 'ArrowRight')  showNext();
    });
  }

  /* ============================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10) || 72;
        var top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ============================================
     HERO PARALLAX (subtle)
     ============================================ */
  function initParallax() {
    var heroBg = document.querySelector('.hero-bg-img');
    if (!heroBg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function onScroll() {
      var y = window.scrollY;
      heroBg.style.transform = 'translateY(' + (y * 0.3) + 'px)';
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ============================================
     COUNTER ANIMATION
     ============================================ */
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el  = entry.target;
        var end = parseInt(el.getAttribute('data-count'), 10);
        var dur = 1800;
        var start = 0;
        var step  = Math.ceil(end / (dur / 16));
        var timer = setInterval(function () {
          start += step;
          if (start >= end) {
            el.textContent = end;
            clearInterval(timer);
          } else {
            el.textContent = start;
          }
        }, 16);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  /* ============================================
     INIT
     ============================================ */
  function init() {
    initScrollReveal();
    initFAQ();
    initForms();
    initLightbox();
    initSmoothScroll();
    initParallax();
    initCounters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
