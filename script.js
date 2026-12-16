(function () {
  'use strict';

  function enableJsMode() {
    document.documentElement.classList.add('js');
  }

  function prefersReducedMotion() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function revealAll(nodes) {
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.add('is-visible');
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) {
      return;
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      revealAll(nodes);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        var el = entry.target;
        var delay = parseInt(el.dataset.revealDelay, 10) || 0;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });

    Array.prototype.forEach.call(nodes, function (node) {
      observer.observe(node);
    });
  }

  function showHostname() {
    var el = document.querySelector('[data-hostname]');
    if (!el) {
      return;
    }
    el.textContent = window.location.hostname || 'localhost (file:// or no hostname)';
  }

  function init() {
    enableJsMode();
    showHostname();
    initScrollReveal();
  }

  if (document.readyState !== 'loading') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
