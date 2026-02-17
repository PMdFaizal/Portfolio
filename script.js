(function () {
  'use strict';

  // --- Mobile nav ---
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
    });
  }
  if (nav) {
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
      });
    });
  }

  // --- Scroll progress bar ---
  var progressBar = document.querySelector('.scroll-progress-bar');
  if (progressBar) {
    function updateProgress() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // --- Scroll reveal (Intersection Observer) ---
  var reveals = document.querySelectorAll('.section.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0 }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  // --- Back to top visibility ---
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    function toggleBackToTop() {
      if (window.scrollY > 500) {
        backToTop.classList.add('is-visible');
      } else {
        backToTop.classList.remove('is-visible');
      }
    }
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
  }

  // --- Active nav link on scroll ---
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && navLinks.length) {
    function setActiveNav() {
      var scrollY = window.scrollY;
      var headerOffset = 120;
      var current = '';
      sections.forEach(function (section) {
        var top = section.offsetTop - headerOffset;
        var height = section.offsetHeight;
        var id = section.getAttribute('id');
        if (id && scrollY >= top && scrollY < top + height) {
          current = id;
        }
      });
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === '#' + current) {
          link.classList.add('is-active');
        } else {
          link.classList.remove('is-active');
        }
      });
    }
    window.addEventListener('scroll', setActiveNav, { passive: true });
    setActiveNav();
  }
})();
