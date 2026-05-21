/**
 * Menage Aide — Script principal
 * Configuration WhatsApp : numéro de test +1 (438) 340-7583
 */
const CONFIG = {
  whatsappNumber: '14383407583',
  defaultMessage: 'Bonjour, je souhaite obtenir une soumission pour vos services d\'entretien ménager et de jardinage.',
  siteUrl: 'https://www.menageaide.ca',
  /* API base de données XAMPP — enregistrement des réservations */
  apiUrl: 'api/submit-reservation.php',
  /* Formspree — https://formspree.io/f/xzdllnpg */
  formspreeId: 'xzdllnpg',
  /* Google Analytics 4 — remplacez G-XXXXXXX par votre ID de mesure */
  ga4MeasurementId: 'G-XXXXXXX',
  /* Elfsight Google Reviews — remplacez XXXXXX par votre ID widget (vide = carrousel local) */
  elfsightAppId: ''
};

// Initialisation principale lorsque le DOM est prêt
// Toutes les fonctions d'interaction et d'animation sont démarrées ici.
document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initLazyIframes();
  initAnalytics();
  initWhatsApp();
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initAnimatedCounters();
  initGallery();
  initLightbox();
  initServiceMap();
  initReservationForm();
  initPriceEstimator();
  initGoogleReviews();
  initTestimonialsCarousel();
  initFAQ();
  initBackToTop();
  initActiveNav();
});

/** Charge les iframes (Google Maps) uniquement quand visibles */
function initLazyIframes() {
  const iframes = document.querySelectorAll('iframe[data-src]');
  if (!iframes.length) return;

  const loadIframe = iframe => {
    iframe.src = iframe.dataset.src;
    iframe.removeAttribute('data-src');
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          loadIframe(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '150px' });
    iframes.forEach(iframe => observer.observe(iframe));
  } else {
    iframes.forEach(loadIframe);
  }
}

/**
 * Génère un lien WhatsApp avec message encodé.
 * @param {string} [message] Texte du message à envoyer.
 * @returns {string} URL complète vers WhatsApp.
 */
function getWhatsAppLink(message) {
  const encoded = encodeURIComponent(message || CONFIG.defaultMessage);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encoded}`;
}

/** Envoie un événement GA4 si Analytics est configuré */
function trackEvent(name, params = {}) {
  if (typeof gtag === 'function') gtag('event', name, params);
}

/** Charge Google Analytics 4 lorsque ga4MeasurementId est configuré */
function initAnalytics() {
  const id = CONFIG.ga4MeasurementId;
  if (!id || id === 'G-XXXXXXX') return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);
}

function initWhatsApp() {
  const floatBtn = document.getElementById('whatsapp-float');
  if (floatBtn) floatBtn.href = getWhatsAppLink();

  document.querySelectorAll('[data-whatsapp]').forEach(btn => {
    if (btn.dataset.waBound) return;
    btn.dataset.waBound = '1';
    btn.addEventListener('click', e => {
      e.preventDefault();
      trackEvent('click_whatsapp', { event_category: 'conversion', event_label: btn.dataset.whatsapp || 'default' });
      window.open(getWhatsAppLink(), '_blank', 'noopener,noreferrer');
    });
  });
}

/** Créneaux horaires disponibles (réservation simple) */
const CRENEAUX = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

/** Mini-simulateur de prix selon la superficie */
function initPriceEstimator() {
  const input = document.getElementById('superficie');
  const output = document.getElementById('estimation');
  if (!input || !output) return;

  const calculate = () => {
    const sqft = parseInt(input.value, 10);
    if (!sqft || sqft < 300) {
      output.textContent = t('estimator.min');
      return;
    }
    const base = 50;
    const rate = 0.15;
    const total = Math.round(base + sqft * rate);
    output.textContent = t('estimator.result', { price: total.toLocaleString(currentLang === 'en' ? 'en-CA' : 'fr-CA') });
  };

  input.addEventListener('input', calculate);
  document.addEventListener('languageChanged', calculate);
  calculate();
}

/** Widget Elfsight pour avis Google — masque le carrousel si configuré */
function initGoogleReviews() {
  const embed = document.getElementById('google-reviews-elfsight');
  const fallback = document.getElementById('testimonials-fallback');
  const appId = CONFIG.elfsightAppId;
  if (!embed || !appId || appId === 'XXXXXX') return;

  const widget = embed.querySelector('[data-elfsight-app-lazy]');
  if (widget) widget.className = `elfsight-app-${appId}`;

  embed.hidden = false;
  if (fallback) fallback.hidden = true;

  if (!document.querySelector('script[src*="elfsight.com/platform"]')) {
    const script = document.createElement('script');
    script.src = 'https://static.elfsight.com/platform/platform.js';
    script.async = true;
    document.body.appendChild(script);
  }
}

/**
 * Ajoute une ombre au header quand l'utilisateur fait défiler la page.
 * Améliore la lisibilité du menu fixe en mode défilement.
 */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/**
 * Gère l'ouverture et la fermeture du menu mobile hamburger.
 * Ferme le menu lorsque l'utilisateur clique sur un lien de navigation.
 */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!hamburger || !nav) return;

  const links = nav.querySelectorAll('.nav__link');

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Anime les éléments marqués avec la classe .reveal lorsqu'ils entrent dans la zone visible.
 * Utilise IntersectionObserver pour de bonnes performances.
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/**
 * Anime les compteurs de statistiques dans la section À propos.
 * Le comptage démarre la première fois que la section est visible.
 */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-card__number');
  let animated = false;

  const animateCounter = el => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    const update = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('fr-CA') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(animateCounter);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.about__stats');
  if (statsSection) observer.observe(statsSection);
}

/**
 * Gère les filtres de la galerie et masque/affiche les éléments selon la catégorie.
 */
function initGallery() {
  const filters = document.querySelectorAll('.gallery__filter');
  const items = document.querySelectorAll('.gallery__item');
  const beforeAfterItems = document.querySelectorAll('.before-after');
  const beforeAfterGrid = document.getElementById('before-after-grid');

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => {
        f.classList.remove('active');
        f.setAttribute('aria-pressed', 'false');
      });
      filter.classList.add('active');
      filter.setAttribute('aria-pressed', 'true');
      const category = filter.dataset.filter;

      items.forEach(item => {
        const match = category === 'all' || item.dataset.category === category;
        item.classList.toggle('hidden', !match);
      });

      beforeAfterItems.forEach(item => {
        const match = category === 'all' || category === 'avant-apres';
        item.classList.toggle('hidden', !match);
      });

      if (beforeAfterGrid) {
        beforeAfterGrid.style.display = (category === 'menage' || category === 'jardinage') ? 'none' : 'grid';
      }
    });
  });
}

/** Carte interactive des zones desservies */
function initServiceMap() {
  const regions = document.querySelectorAll('.service-map__region');
  const areas = document.querySelectorAll('.service-map__area');
  if (!regions.length) return;

  function highlightZone(zoneId) {
    regions.forEach(r => r.classList.toggle('active', r.dataset.zone === zoneId));
    areas.forEach(a => a.classList.toggle('active', a.dataset.zone === zoneId));
  }

  regions.forEach(region => {
    region.addEventListener('mouseenter', () => highlightZone(region.dataset.zone));
    region.addEventListener('focus', () => highlightZone(region.dataset.zone));
    region.addEventListener('mouseleave', () => highlightZone(null));
    region.addEventListener('blur', () => highlightZone(null));
    region.addEventListener('click', () => highlightZone(region.dataset.zone));
  });

  areas.forEach(area => {
    area.addEventListener('mouseenter', () => highlightZone(area.dataset.zone));
    area.addEventListener('mouseleave', () => highlightZone(null));
  });
}

/**
 * Active la lightbox pour afficher une image en grand lorsqu'elle est cliquée.
 * Permet également de fermer la lightbox par clic, bouton ou touche Échap.
 */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox__img');
  const closeBtn = lightbox.querySelector('.lightbox__close');
  if (!lightboxImg || !closeBtn) return;

  let lastFocusedElement = null;

  function openLightbox(item) {
    const img = item.querySelector('img');
    if (!img) return;
    lastFocusedElement = item;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    closeBtn.tabIndex = 0;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.getAttribute('aria-hidden') === 'true') return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
    closeBtn.tabIndex = -1;
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  closeBtn.tabIndex = -1;

  document.querySelectorAll('.gallery__item').forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') {
      e.preventDefault();
      closeLightbox();
    }
    if (e.key === 'Tab' && lightbox.getAttribute('aria-hidden') === 'false') {
      e.preventDefault();
      closeBtn.focus();
    }
  });
}

/**
 * Valide le formulaire de réservation côté client et prépare un message WhatsApp.
 * Le message contient toutes les informations saisies par l'utilisateur.
 */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  if (CONFIG.formspreeId && CONFIG.formspreeId !== 'VOTRE_ID') {
    form.action = `https://formspree.io/f/${CONFIG.formspreeId}`;
  }

  const statusEl = document.getElementById('form-status');
  const dateEl = document.getElementById('res-date');
  if (dateEl) dateEl.min = new Date().toISOString().split('T')[0];

  const fields = {
    nom: { el: document.getElementById('res-nom'), error: document.getElementById('error-nom'), validate: v => v.trim().length >= 2 || t('err.name') },
    telephone: { el: document.getElementById('res-telephone'), error: document.getElementById('error-telephone'), validate: v => /^[\d\s\-().+]{10,}$/.test(v.replace(/\s/g, '')) || t('err.phone') },
    courriel: { el: document.getElementById('res-courriel'), error: document.getElementById('error-courriel'), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || t('err.email') },
    adresse: { el: document.getElementById('res-adresse'), error: document.getElementById('error-adresse'), validate: v => v.trim().length >= 5 || t('err.address') },
    service: { el: document.getElementById('res-service'), error: document.getElementById('error-service'), validate: v => v !== '' || t('err.service') },
    date_souhaitee: {
      el: dateEl,
      error: document.getElementById('error-date'),
      validate: v => {
        if (!v) return t('err.date');
        const today = new Date().toISOString().split('T')[0];
        return v >= today || t('err.date');
      }
    },
    heure_souhaitee: {
      el: document.getElementById('res-heure'),
      error: document.getElementById('error-heure'),
      validate: v => CRENEAUX.includes(v) || t('err.time')
    }
  };

  function validateField(key) {
    const { el, error, validate } = fields[key];
    if (!el || !error) return false;
    const result = validate(el.value);
    if (result === true) {
      el.classList.remove('error');
      el.setAttribute('aria-invalid', 'false');
      error.textContent = '';
      return true;
    }
    el.classList.add('error');
    el.setAttribute('aria-invalid', 'true');
    error.textContent = result;
    return false;
  }

  Object.keys(fields).forEach(key => {
    const el = fields[key].el;
    if (!el) return;
    el.addEventListener('blur', () => validateField(key));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(key);
    });
    if (el.tagName === 'SELECT') {
      el.addEventListener('change', () => {
        if (el.classList.contains('error')) validateField(key);
      });
    }
  });

  async function submitToDatabase(data) {
    if (!CONFIG.apiUrl) return { ok: true, skipped: true };

    try {
      const res = await fetch(CONFIG.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      return { ok: res.ok && !!json.ok, skipped: false, id: json.id };
    } catch {
      return { ok: false, skipped: false };
    }
  }

  async function submitToFormspree() {
    const id = CONFIG.formspreeId;
    if (!id || id === 'VOTRE_ID') return { ok: true, skipped: true };

    const body = new FormData(form);
    body.set('_subject', 'Nouvelle demande — Menage Aide');
    body.set('email', fields.courriel.el.value.trim());
    body.set('_replyto', fields.courriel.el.value.trim());

    try {
      const res = await fetch(`https://formspree.io/f/${id}`, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' }
      });
      return { ok: res.ok, skipped: false };
    } catch {
      return { ok: false, skipped: false };
    }
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let valid = true;
    Object.keys(fields).forEach(key => { if (!validateField(key)) valid = false; });
    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const nom = fields.nom.el.value.trim();
    const tel = fields.telephone.el.value.trim();
    const email = fields.courriel.el.value.trim();
    const adresse = fields.adresse.el.value.trim();
    const service = fields.service.el.value;
    const dateSouhaitee = fields.date_souhaitee.el.value;
    const heureSouhaitee = fields.heure_souhaitee.el.value;
    const message = document.getElementById('res-message').value.trim();

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    const dbResult = await submitToDatabase({
      nom, telephone: tel, courriel: email, adresse, service,
      date_souhaitee: dateSouhaitee, heure_souhaitee: heureSouhaitee, message
    });
    const formspreeResult = await submitToFormspree();

    let whatsappMsg = `Bonjour,\n\nJe souhaite réserver un service.\n\nNom : ${nom}\nTéléphone : ${tel}\nCourriel : ${email}\nAdresse : ${adresse}\nService : ${service}\nDate souhaitée : ${dateSouhaitee}\nHeure souhaitée : ${heureSouhaitee}`;

    if (message) whatsappMsg += `\n\nMessage : ${message}`;
    whatsappMsg += '\n\nMerci.';

    trackEvent('form_submit', { event_category: 'conversion', event_label: service });
    window.open(getWhatsAppLink(whatsappMsg), '_blank', 'noopener,noreferrer');

    if (statusEl) {
      if (dbResult.ok) {
        statusEl.textContent = formspreeResult.ok && !formspreeResult.skipped
          ? t('form.status.ok')
          : t('form.status.db.ok');
      } else if (formspreeResult.ok && !formspreeResult.skipped) {
        statusEl.textContent = t('form.status.fail');
      } else if (formspreeResult.skipped) {
        statusEl.textContent = t('form.status.db.fail');
      } else {
        statusEl.textContent = t('form.status.fail');
      }
      statusEl.hidden = false;
    }

    if (submitBtn) submitBtn.disabled = false;
  });
}

/**
 * Initialise le carrousel des témoignages et la navigation par points.
 * Le carrousel avance automatiquement et se met en pause au survol.
 */
function initTestimonialsCarousel() {
  const fallback = document.getElementById('testimonials-fallback');
  if (!fallback || fallback.hidden) return;

  const track = document.getElementById('carousel-track');
  const dotsContainer = document.getElementById('carousel-dots');
  if (!track || !dotsContainer) return;

  const slides = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let interval;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.classList.add('carousel__dot');
    dot.setAttribute('aria-label', `Témoignage ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.carousel__dot');

  function goTo(index) {
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() { goTo((current + 1) % slides.length); }

  function startAutoplay() { interval = setInterval(next, 5000); }
  function stopAutoplay() { clearInterval(interval); }

  startAutoplay();
  track.parentElement.addEventListener('mouseenter', stopAutoplay);
  track.parentElement.addEventListener('mouseleave', startAutoplay);
}

/**
 * Gère l'ouverture et la fermeture des éléments FAQ en mode accordéon.
 * Un seul élément reste ouvert à la fois.
 */
function initFAQ() {
  const items = document.querySelectorAll('.accordion__item');

  items.forEach(item => {
    const trigger = item.querySelector('.accordion__trigger');
    const content = item.querySelector('.accordion__content');
    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      items.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
        i.querySelector('.accordion__content').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/**
 * Affiche le bouton de retour en haut et remonte doucement vers le haut de la page.
 */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Met en surbrillance un seul lien de navigation à la fois (scroll + clic).
 */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'), 10) || 80;
  let clickLock = false;
  let clickLockTimer;

  function setActive(id) {
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
    });
  }

  function getSectionFromScroll() {
    const scrollY = window.scrollY;
    let currentId = sections[0]?.id || 'accueil';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerOffset - 20;
      if (scrollY >= sectionTop) {
        currentId = section.id;
      }
    });

    return currentId;
  }

  function updateActiveFromScroll() {
    if (clickLock) return;
    setActive(getSectionFromScroll());
  }

  function unlockAfterNavigation() {
    clickLock = false;
    setActive(getSectionFromScroll());
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      clickLock = true;
      setActive(id);
      clearTimeout(clickLockTimer);
      clickLockTimer = setTimeout(unlockAfterNavigation, 900);
    });
  });

  window.addEventListener('scroll', updateActiveFromScroll, { passive: true });

  if ('onscrollend' in window) {
    window.addEventListener('scrollend', unlockAfterNavigation, { passive: true });
  }

  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (id) {
      clickLock = true;
      setActive(id);
      clearTimeout(clickLockTimer);
      clickLockTimer = setTimeout(unlockAfterNavigation, 900);
    }
  });

  if (location.hash) {
    setActive(location.hash.slice(1));
  } else {
    updateActiveFromScroll();
  }
}
