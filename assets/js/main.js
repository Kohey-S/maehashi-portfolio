/* =====================================================================
   前橋佑樹 / Official Portfolio — main.js
   Vanilla JS only. No external libraries.
   Progressive enhancement: the page is fully usable without JS.
   ===================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js'); // enables JS-only reveal styles

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

    /* ---------- Mobile navigation ---------- */
    var header = document.getElementById('siteHeader');
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('primaryNav');

    function openNav() {
      nav.classList.add('is-open');
      header.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'メニューを閉じる');
    }
    function closeNav() {
      nav.classList.remove('is-open');
      header.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'メニューを開く');
    }
    function isOpen() { return nav.classList.contains('is-open'); }

    if (toggle && nav && header) {
      toggle.addEventListener('click', function () {
        isOpen() ? closeNav() : openNav();
      });

      // close on nav-link click
      nav.addEventListener('click', function (e) {
        var t = e.target;
        if (t && t.tagName === 'A') { closeNav(); }
      });

      // close on Escape
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen()) { closeNav(); toggle.focus(); }
      });

      // close when resizing to desktop
      window.addEventListener('resize', function () {
        if (window.innerWidth >= 880 && isOpen()) { closeNav(); }
      });

      // close on outside click
      document.addEventListener('click', function (e) {
        if (!isOpen()) { return; }
        if (!nav.contains(e.target) && !toggle.contains(e.target)) { closeNav(); }
      });
    }

    /* ---------- Sticky header: solidify after hero ---------- */
    var hero = document.querySelector('.hero');
    if (header) {
      if ('IntersectionObserver' in window && hero) {
        // a 1px sentinel just below the header switches the style
        var io = new IntersectionObserver(function (entries) {
          header.classList.toggle('is-scrolled', !entries[0].isIntersecting);
        }, { rootMargin: '-' + (header.offsetHeight + 4) + 'px 0px 0px 0px' });
        io.observe(hero);
      } else {
        var onScroll = function () {
          header.classList.toggle('is-scrolled', window.scrollY > 8);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      }
    }

    /* ---------- Active nav link (current section) ---------- */
    var sections = Array.prototype.slice.call(
      document.querySelectorAll('main section[id]')
    );
    var linkMap = {};
    document.querySelectorAll('.primary-nav__list a[href^="#"]').forEach(function (a) {
      linkMap[a.getAttribute('href').slice(1)] = a;
    });

    if ('IntersectionObserver' in window && sections.length) {
      var current = null;
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            if (current && linkMap[current]) { linkMap[current].removeAttribute('aria-current'); }
            if (linkMap[id]) { linkMap[id].setAttribute('aria-current', 'true'); current = id; }
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------- Scroll reveal ---------- */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      // gentle stagger within shared parents
      revealEls.forEach(function (el, i) {
        var delay = Math.min((i % 6) * 60, 320);
        el.style.transitionDelay = delay + 'ms';
        revObserver.observe(el);
      });
    }

    /* ---------- Contact form (demo only — no submission) ---------- */
    var form = document.getElementById('contactForm');
    var status = document.getElementById('formStatus');
    if (form && status) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = (document.getElementById('cf-name') || {}).value || '';
        var who = name.trim() ? name.trim() + ' 様、' : '';
        status.textContent =
          who + 'ご入力ありがとうございます。※ これはワイヤーフレームのデモのため、実際の送信は行われません。';
      });
    }
  });
})();
