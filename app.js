/* ==========================================================================
   AURA DENTAL — Single-Page Interaction & Calm Motion Controller
   Product #18 (demo16) | Zero Dependencies | Offline file:// Safe
   ========================================================================== */

(function () {
  'use strict';

  var THEME_KEY = 'aura_theme_v1';
  var VALID_THEMES = ['porcelain', 'warm-oat', 'twilight-calm'];
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Persistent 3-Theme Switcher */
  function applyTheme(theme) {
    if (VALID_THEMES.indexOf(theme) === -1) theme = 'porcelain';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btns = document.querySelectorAll('[data-theme-choice]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-theme-choice') === theme ? 'true' : 'false');
    }
  }

  function initThemes() {
    var saved = 'porcelain';
    try {
      saved = localStorage.getItem(THEME_KEY) || document.documentElement.getAttribute('data-theme') || 'porcelain';
    } catch (e) {}
    applyTheme(saved);
    var btns = document.querySelectorAll('[data-theme-choice]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        applyTheme(this.getAttribute('data-theme-choice'));
      });
    }
  }

  /* 2. Mobile Drawer Navigation */
  function initDrawer() {
    var toggle = document.getElementById('auraMenuBtn');
    var drawer = document.getElementById('auraDrawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () { setOpen(false); });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 3. Canopy Hero Subtle Parallax & Suite Image Curtain Reveal */
  function initScrollVisuals() {
    var canopy = document.getElementById('canopyFrame');
    if (canopy && !reducedMotion) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          var dy = Math.min(18, window.scrollY * 0.04);
          canopy.style.transform = 'translateY(' + dy.toFixed(1) + 'px)';
          ticking = false;
        });
      }, { passive: true });
    }

    var cards = document.querySelectorAll('.suite-card');
    if (cards.length && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.18 });
      for (var i = 0; i < cards.length; i++) obs.observe(cards[i]);
    } else {
      for (var j = 0; j < cards.length; j++) cards[j].classList.add('is-visible');
    }
  }

  /* 4. Breath-Cadence Scroll-Driven Philosophy Reveal */
  function initBreathReveal() {
    var section = document.getElementById('philosophy');
    var phrases = document.querySelectorAll('[data-breath-phrase]');
    var bar = document.getElementById('ceramicProgressFill');
    if (!section || !phrases.length) return;

    function updateBreath() {
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.72)));
      var clearCount = Math.max(1, Math.ceil(progress * phrases.length));
      for (var i = 0; i < phrases.length; i++) {
        phrases[i].classList.toggle('is-clear', i < clearCount);
      }
      if (bar) {
        bar.style.width = Math.round(20 + progress * 80) + '%';
      }
    }

    updateBreath();
    window.addEventListener('scroll', updateBreath, { passive: true });
  }

  /* 5. Treatment Menu Filter */
  function initTreatmentFilter() {
    var btns = document.querySelectorAll('[data-care-filter]');
    var cards = document.querySelectorAll('[data-care-cat]');
    if (!btns.length || !cards.length) return;

    function applyFilter(cat) {
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-care-filter') === cat ? 'true' : 'false');
      }
      for (var j = 0; j < cards.length; j++) {
        var match = cat === 'all' || cards[j].getAttribute('data-care-cat') === cat;
        cards[j].hidden = !match;
      }
    }

    for (var k = 0; k < btns.length; k++) {
      btns[k].addEventListener('click', function () {
        applyFilter(this.getAttribute('data-care-filter'));
      });
    }
    applyFilter('all');
  }

  /* 6. Interactive Smile & Preventive Care Plan Estimator + Enamel Shade Preview */
  function initCarePlanner() {
    var root = document.getElementById('carePlanner');
    if (!root) return;

    var state = {
      goal: 'preventive',
      comfort: 'aromatherapy',
      plan: 'single',
      shade: 2
    };

    var GOALS = {
      'preventive': { base: 290, visits: '1 calm 60-min hygiene visit', label: 'Guided Biofilm Therapy' },
      'whitening':  { base: 680, visits: '1 in-suite gentle mineral polish', label: 'Enamel-Safe Brightening' },
      'aligners':   { base: 3900, visits: '6–10 months clear aligner care', label: 'Clear Aligner Harmony' },
      'veneers':    { base: 5400, visits: '2 bespoke ceramic craft visits', label: 'Hand-Layered Porcelain Veneers' }
    };

    var COMFORT_ADD = {
      'standard': 0,
      'aromatherapy': 0,
      'sedation': 320
    };

    var SHADES = [
      { code: 'Natural Warm A2', fill: '#EFE6D6', rim: '#DFD2BC', note: 'Organic ivory warmth with natural translucency.' },
      { code: 'Soft Pearl B1',   fill: '#F6F1E6', rim: '#E6DEC9', note: 'Balanced bright pearl — our most requested subtle refresh.' },
      { code: 'Radiant Ivory BL3', fill: '#FCFBF7', rim: '#EAE6DB', note: 'Luminous ceramic clarity without artificial glare.' }
    ];

    var shadeSlider = document.getElementById('shadeSlider');
    var shadeLabel = document.getElementById('shadeLabel');
    var shadeNote = document.getElementById('shadeNote');
    var enamelShape = document.getElementById('svgEnamelContour');
    var priceOut = document.getElementById('carePriceOut');
    var planMetaOut = document.getElementById('carePlanMeta');

    function recalc() {
      var g = GOALS[state.goal] || GOALS['preventive'];
      var total = g.base + (COMFORT_ADD[state.comfort] || 0);
      var sh = SHADES[state.shade - 1] || SHADES[1];

      if (shadeLabel) shadeLabel.textContent = sh.code;
      if (shadeNote) shadeNote.textContent = sh.note;
      if (enamelShape) {
        enamelShape.setAttribute('fill', sh.fill);
        enamelShape.setAttribute('stroke', sh.rim);
      }

      if (priceOut) {
        if (state.plan === '6m') {
          priceOut.textContent = 'CHF ' + Math.round(total / 6).toLocaleString('en-US') + ' / mo';
        } else if (state.plan === '12m') {
          priceOut.textContent = 'CHF ' + Math.round(total / 12).toLocaleString('en-US') + ' / mo';
        } else {
          priceOut.textContent = 'CHF ' + total.toLocaleString('en-US');
        }
      }

      if (planMetaOut) {
        var comfortTxt = state.comfort === 'sedation' ? 'Gentle Sedation included' : 'Complimentary Spa Comfort Suite';
        var horizonTxt = state.plan === 'single' ? 'Single-payment total' : (state.plan === '6m' ? '6-month 0% care plan' : '12-month 0% care plan');
        planMetaOut.textContent = g.label + ' · ' + g.visits + ' · ' + comfortTxt + ' (' + horizonTxt + ')';
      }
    }

    function bindGroup(attr, key) {
      var btns = root.querySelectorAll('[' + attr + ']');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          state[key] = this.getAttribute(attr);
          for (var j = 0; j < btns.length; j++) {
            btns[j].setAttribute('aria-pressed', btns[j] === this ? 'true' : 'false');
          }
          recalc();
        });
      }
    }

    bindGroup('data-care-goal', 'goal');
    bindGroup('data-care-comfort', 'comfort');
    bindGroup('data-care-plan', 'plan');

    if (shadeSlider) {
      shadeSlider.addEventListener('input', function () {
        state.shade = parseInt(this.value, 10) || 2;
        recalc();
      });
    }

    recalc();
  }

  /* 7. Gentle First-Visit Booking Request Form */
  function initBookingForm() {
    var form = document.getElementById('auraBookingForm');
    var status = document.getElementById('auraBookingStatus');
    if (!form || !status) return;

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (document.getElementById('patientName') || {}).value || '';
      var email = (document.getElementById('patientEmail') || {}).value || '';
      var clinic = (document.getElementById('patientClinic') || {}).value || 'Zurich Seefeld';
      if (!name.trim() || !email.trim() || email.indexOf('@') === -1) {
        status.hidden = false;
        status.textContent = 'Please enter your name and a valid email address so our care coordinator can reply.';
        return;
      }
      var ref = 'AURA-' + String(Math.floor(2100 + Math.random() * 7800));
      status.hidden = false;
      status.textContent = 'Request ' + ref + ' confirmed for ' + name.trim() + ' at ' + clinic + '. Our care coordinator will send two quiet appointment windows within 2 business hours.';
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemes();
    initDrawer();
    initScrollVisuals();
    initBreathReveal();
    initTreatmentFilter();
    initCarePlanner();
    initBookingForm();
  });
})();
