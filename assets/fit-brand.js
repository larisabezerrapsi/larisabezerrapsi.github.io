/* Keeps the business name in the top bar inside its fixed space: when the name doesn't fit, the whole brand
   (name, mark and subtitle) shrinks together, down to 55%, instead of growing the bar or pushing its buttons.
   A name too long even then wraps onto lines, and grows back as far as its lines still fit the space.
   Mark the brand with data-fit (its value: the tallest it may get, in px; default 48, a 64 px bar less its padding), or use .topnav-title.
   Load it with <script src="/_assets/fit-brand.js" defer></script>. */
(function () {
  function fit(el) {
    var max = parseFloat(el.dataset.fit) || 48;
    var zoom = 1;
    el.style.zoom = '';
    wrap(el, '');
    while (zoom > 0.55 && (el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().height > max)) {
      zoom = Math.round((zoom - 0.05) * 100) / 100;
      el.style.zoom = zoom;
    }
    if (el.scrollWidth <= el.clientWidth + 1) return;
    wrap(el, 'normal');
    while (zoom < 1) {
      el.style.zoom = Math.round((zoom + 0.05) * 100) / 100;
      if (el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().height > max) break;
      zoom = parseFloat(el.style.zoom);
    }
    el.style.zoom = zoom;
  }
  // The last resort: the brand and every part of it (a flex row, a nowrap name) break onto lines.
  function wrap(el, value) {
    [el].concat([].slice.call(el.querySelectorAll('*'))).forEach(function (part) { part.style.whiteSpace = value; });
    el.style.flexWrap = value && 'wrap';
    el.style.overflow = value && 'visible';
  }
  function all() {
    document.querySelectorAll('[data-fit], .topnav-title').forEach(fit);
  }
  var timer;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(all, 100); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
})();
