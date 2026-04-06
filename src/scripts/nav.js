/**
 * nav.js — Navigation behaviour
 * - Adds .nav--scrolled class on scroll
 * - Mobile hamburger toggle
 * - Highlights active section link on scroll
 */

(function () {
  'use strict';

  const nav         = document.getElementById('nav');
  const menuToggle  = document.querySelector('.nav__menu-toggle');
  const navLinks    = document.querySelector('.nav__links');
  const sectionLinks = document.querySelectorAll('.nav__links a[href^="#"]');

  /* ── Scrolled state ─────────────────────────────────── */
  function handleScroll() {
    if (window.scrollY > 20) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
    highlightActiveSection();
  }

  /* ── Active section highlight ───────────────────────── */
  function highlightActiveSection() {
    let current = '';
    const sections = document.querySelectorAll('section[id], header[id]');

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    sectionLinks.forEach(function (link) {
      link.removeAttribute('aria-current');
      if (link.getAttribute('href') === '#' + current) {
        link.setAttribute('aria-current', 'section');
      }
    });
  }

  /* ── Mobile menu toggle ─────────────────────────────── */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      navLinks.classList.toggle('is-open', !isOpen);
    });

    // Close on link click
    sectionLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        menuToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      }
    });
  }

  /* ── Init ────────────────────────────────────────────── */
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

})();
