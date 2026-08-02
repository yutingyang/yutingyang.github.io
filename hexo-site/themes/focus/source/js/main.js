(function () {
  'use strict';

  // ---- Colour theme toggle (Bootstrap 5.3 data-bs-theme) ----
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('focus-theme'); } catch (e) {}
  if (stored) {
    root.setAttribute('data-bs-theme', stored);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-bs-theme', 'dark');
  }
  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-bs-theme', next);
      try { localStorage.setItem('focus-theme', next); } catch (e) {}
    });
  }

  // ---- Reading progress bar + auto-hiding header ----
  var header = document.getElementById('siteHeader');
  var bar = document.getElementById('readingBar');
  var autohide = header && header.classList.contains('site-header--autohide');
  var lastScroll = 0;
  var ticking = false;
  var DELTA = 6; // ignore tiny jitters

  function update() {
    ticking = false;
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var headerH = header ? header.offsetHeight : 0;

    // Reading progress (0–100% of scrollable height)
    if (bar) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    }

    if (header) {
      // Shadow / condensed state once we leave the very top
      if (scrollTop > 4) header.classList.add('site-header--scrolled');
      else header.classList.remove('site-header--scrolled');

      // Hide on scroll down, reveal on scroll up
      if (autohide && Math.abs(lastScroll - scrollTop) > DELTA) {
        if (scrollTop > lastScroll && scrollTop > headerH) {
          header.classList.add('site-header--hidden');
        } else {
          header.classList.remove('site-header--hidden');
        }
        lastScroll = scrollTop;
      }
    }

    updateTocSpy(scrollTop);
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();

  // ---- "On this page" TOC scrollspy ----
  // Scroll-position based: the current section is the last heading whose top
  // has passed a threshold line just below the header. This keeps the last
  // section highlighted at the bottom of the page (unlike a band observer).
  var tocEntries = [];
  Array.prototype.forEach.call(
    document.querySelectorAll('.docs-toc a.toc-link'),
    function (a) {
      var id = decodeURIComponent((a.getAttribute('href') || '').replace(/^#/, ''));
      var el = id && document.getElementById(id);
      if (el) tocEntries.push({ link: a, heading: el });
    }
  );

  function updateTocSpy(scrollTop) {
    if (!tocEntries || !tocEntries.length) return;
    var threshold = (header ? header.offsetHeight : 0) + 24;
    var activeIndex = 0;
    for (var i = 0; i < tocEntries.length; i++) {
      if (tocEntries[i].heading.getBoundingClientRect().top <= threshold) {
        activeIndex = i;
      } else {
        break;
      }
    }
    // At (or near) the very bottom, force the last item active.
    if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      activeIndex = tocEntries.length - 1;
    }
    for (var j = 0; j < tocEntries.length; j++) {
      tocEntries[j].link.classList.toggle('active', j === activeIndex);
    }
  }

  updateTocSpy(window.pageYOffset || document.documentElement.scrollTop);
})();
