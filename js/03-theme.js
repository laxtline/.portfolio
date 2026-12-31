/* =====================================================================
   LAXTLINE — theme.js  (Light / Dark mode)
   ---------------------------------------------------------------------
   Loaded in <head> so the saved theme is applied BEFORE the page paints
   (no dark flash when a visitor prefers light).

   • Default            : dark  (the original brand look — untouched)
   • Saved preference   : localStorage key "laxtline_theme" ("light" | "dark")
   • Toggle             : any element with [data-theme-toggle]
   • Public API         : window.LAXTTheme.get() / .set('light') / .toggle()
   • Uses the View Transitions API (when available) for a soft cross-fade
     and falls back to an instant switch everywhere else.
   ===================================================================== */
(function () {
  var KEY  = 'laxtline_theme';
  var root = document.documentElement;
  var META_COLOR = { dark: '#080808', light: '#f4f0e8' };

  function normalize(theme) { return theme === 'light' ? 'light' : 'dark'; }
  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(theme) {
    try { localStorage.setItem(KEY, theme); } catch (e) {}
  }

  function syncMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META_COLOR[theme]);
  }

  function syncButtons(theme) {
    var isLight = theme === 'light';
    var label = isLight ? 'Switch to dark mode' : 'Switch to light mode';
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', label);
      buttons[i].setAttribute('title', label);
      buttons[i].setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }
    var labels = document.querySelectorAll('[data-theme-label]');
    for (var j = 0; j < labels.length; j++) {
      labels[j].textContent = isLight ? 'Dark Mode' : 'Light Mode';
    }
  }

  var current = normalize(read());
  root.setAttribute('data-theme', current);   // applied before first paint

  function apply(theme, animate) {
    var t = normalize(theme);
    var run = function () {
      root.setAttribute('data-theme', t);
      syncMeta(t);
      syncButtons(t);
    };
    var canAnimate = animate &&
      typeof document.startViewTransition === 'function' &&
      !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (canAnimate) {
      document.startViewTransition(run);
    } else {
      run();
    }
  }

  window.LAXTTheme = {
    get: function () { return normalize(current); },
    set: function (theme) {
      current = normalize(theme);
      save(current);
      apply(current, true);
    },
    toggle: function () {
      window.LAXTTheme.set(current === 'light' ? 'dark' : 'light');
    }
  };

  function wire() {
    syncMeta(current);
    syncButtons(current);
    // One delegated listener covers the navbar button, the mobile-menu button
    // and any future [data-theme-toggle] element.
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-theme-toggle]') : null;
      if (!btn) return;
      e.preventDefault();
      window.LAXTTheme.toggle();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
