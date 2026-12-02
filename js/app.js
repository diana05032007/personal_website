/*
  Diana Ryskulbekova — portfolio
  Vanilla JS: i18n, theme, burger menu, scroll reveal.
  No frameworks, no dependencies.
*/
(function () {
  'use strict';

  var STORAGE_KEY_LANG = 'portfolio-lang';
  var STORAGE_KEY_THEME = 'portfolio-theme';
  var SUPPORTED_LANGS = ['kk', 'ru', 'en'];
  var FALLBACK_LANG = 'ru';
  var translations = {};
  var currentLang = FALLBACK_LANG;

  /*
    Fetch the JSON dictionary for a language code.
    Returns the parsed object, or null if the file is missing/invalid.
  */
  function loadTranslations(lang) {
    return fetch('i18n/' + lang + '.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .catch(function () {
        return null;
      });
  }

  /*
    Apply a dictionary to the DOM.
    data-i18n        -> sets textContent
    data-i18n-aria   -> sets aria-label
  */
  function applyTranslations(dict) {
    if (!dict) {
      return;
    }

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        textNodes[i].textContent = dict[key];
      }
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ariaNodes.length; j++) {
      var ariaKey = ariaNodes[j].getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(dict, ariaKey)) {
        ariaNodes[j].setAttribute('aria-label', dict[ariaKey]);
      }
    }

    /* Page title and meta description switch with the language too. */
    if (dict.pageTitle) {
      document.title = dict.pageTitle;
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict.metaDescription) {
      meta.setAttribute('content', dict.metaDescription);
    }
  }

  /* Read the saved language from localStorage, falling back to ru. */
  function getInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (error) {
      /* localStorage can be unavailable in private mode; ignore */
    }
    return FALLBACK_LANG;
  }

  /*
    Switch the whole page to the given language:
    update text, <html lang>, active button state and localStorage.
  */
  function setLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) {
      lang = FALLBACK_LANG;
    }
    currentLang = lang;

    loadTranslations(lang).then(function (dict) {
      if (dict) {
        translations[lang] = dict;
        applyTranslations(dict);
      }
      document.documentElement.setAttribute('lang', lang);
      updateLangButtons();
    });

    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch (error) {
      /* ignore storage errors */
    }
  }

  /* Highlight the language button matching the active language. */
  function updateLangButtons() {
    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute('data-lang') === currentLang;
      buttons[i].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  /* Read the saved theme, or follow the system preference on first visit. */
  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY_THEME);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (error) {
      /* ignore storage errors */
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  /* Apply the theme by setting data-theme on <html>. */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (error) {
      /* ignore storage errors */
    }
  }

  /* Toggle between light and dark theme. */
  function toggleTheme() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
  }

  /* Open/close the mobile navigation and update aria-expanded. */
  function toggleMenu(forceClose) {
    var nav = document.getElementById('siteNav');
    var burger = document.getElementById('menuToggle');
    if (!nav || !burger) {
      return;
    }
    var shouldOpen = !forceClose && !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', shouldOpen);
    burger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  }

  /*
    Fade-in on scroll: watch every .reveal element and add .is-visible
    the first time it enters the viewport.
  */
  function initRevealAnimations() {
    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var elements = document.querySelectorAll('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      for (var i = 0; i < elements.length; i++) {
        elements[i].classList.add('is-visible');
      }
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    for (var j = 0; j < elements.length; j++) {
      observer.observe(elements[j]);
    }
  }

  /* Wire up events and restore saved preferences. */
  function init() {
    setTheme(getInitialTheme());

    var themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }

    var menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', function () {
        toggleMenu(false);
      });
    }

    /* Close the burger menu after clicking any anchor link inside it. */
    var navLinks = document.querySelectorAll('.site-nav a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        toggleMenu(true);
      });
    }

    var langButtons = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < langButtons.length; j++) {
      langButtons[j].addEventListener('click', function (event) {
        setLanguage(event.currentTarget.getAttribute('data-lang'));
      });
    }

    setLanguage(getInitialLang());
    initRevealAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
