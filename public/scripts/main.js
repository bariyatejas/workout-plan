/**
 * main.js — Page-level interactivity
 * - Intersection Observer fade-in for sections
 * - Macro bar fill animation on scroll into view
 */

(function () {
  'use strict';

  /* ── Fade-in sections on scroll ─────────────────────── */
  const fadeTargets = document.querySelectorAll(
    '.phase-block, .skill-category, .day-card, .recovery-card, .nutrition-panel'
  );

  // Inject base transition styles
  fadeTargets.forEach(function (el) {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, idx) {
        if (entry.isIntersecting) {
          // Stagger delay based on order within parent
          const siblings = Array.from(entry.target.parentElement.children);
          const position = siblings.indexOf(entry.target);
          const delay    = Math.min(position * 60, 360);

          setTimeout(function () {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px',
    });

    fadeTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    fadeTargets.forEach(function (el) {
      el.style.opacity   = '1';
      el.style.transform = 'translateY(0)';
    });
  }

  /* ── Macro bar animation ─────────────────────────────── */
  const macroBars = document.querySelectorAll('.macro-row__fill');

  // Store target widths then reset to 0
  const targetWidths = [];
  macroBars.forEach(function (bar) {
    targetWidths.push(bar.style.width);
    bar.style.width      = '0%';
    bar.style.transition = 'width 0.8s ease';
  });

  if ('IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const idx = Array.from(macroBars).indexOf(bar);
          setTimeout(function () {
            bar.style.width = targetWidths[idx];
          }, idx * 120);
          barObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });

    macroBars.forEach(function (bar) {
      barObserver.observe(bar);
    });
  } else {
    macroBars.forEach(function (bar, idx) {
      bar.style.width = targetWidths[idx];
    });
  }

})();
