(function () {
  var storageKey = 'portfolio-theme';
  var root = document.documentElement;
  var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  var theme = prefersLight ? 'light' : 'dark';

  try {
    var stored = localStorage.getItem(storageKey);
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch (_) {}

  root.setAttribute('data-theme', theme);
})();
