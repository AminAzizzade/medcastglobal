/* ==========================================================================
   MEDCAST GLOBAL — 3'LÜ TEMA ÖNİZLEME KONTROLÜ
   (Orijinal / Editorial Prestige / Obsidian Executive)
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-set-vip]');
  var storage = typeof localStorage !== 'undefined' ? localStorage : null;

  function applyTheme(mode) {
    if (mode === 'original') {
      root.removeAttribute('data-vip-theme');
    } else {
      root.setAttribute('data-vip-theme', mode);
    }
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-vip') === mode));
    });
  }

  var saved = storage ? storage.getItem('medcast-vip-theme') : null;
  var initial = (saved === 'original' || saved === 'editorial' || saved === 'obsidian') ? saved : 'editorial';
  applyTheme(initial);

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.getAttribute('data-set-vip');
      if (storage) storage.setItem('medcast-vip-theme', next);
      applyTheme(next);
    });
  });
})();
