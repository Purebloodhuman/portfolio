(function () {
  'use strict';

  /* -------- Theme: saved choice, else system preference -------- */
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var stored = null;

  try { stored = localStorage.getItem('theme'); } catch (e) { /* private mode */ }

  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  setTheme(stored || (prefersDark.matches ? 'dark' : 'light'));

  // Follow the system only while the user hasn't picked one explicitly.
  prefersDark.addEventListener('change', function (e) {
    if (!stored) setTheme(e.matches ? 'dark' : 'light');
  });

  toggle.addEventListener('click', function () {
    stored = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(stored);
    try { localStorage.setItem('theme', stored); } catch (e) { /* ignore */ }
  });

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  }

  /* -------- Mobile nav -------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');

  navToggle.addEventListener('click', function () {
    setNav(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  navMenu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setNav(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNav(false);
  });

  function setNav(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navMenu.classList.toggle('is-open', open);
  }

  /* -------- Header border once scrolled -------- */
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------- Reveal on scroll -------- */
  var revealables = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        // Small stagger so groups animate in sequence rather than as a block.
        entry.target.style.transitionDelay = (i * 60) + 'ms';
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealables.forEach(function (el) { observer.observe(el); });
  }

  /* -------- Footer year -------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
