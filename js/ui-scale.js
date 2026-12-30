/**
 * Global text size control. Stores the chosen scale in localStorage ("ngs_ui_scale") and applies it as the
 * CSS variable --ui-scale (see css/style.css). The A- / A+ buttons live in the top bar of index.html.
 */
(function () {
  'use strict';
  var STEPS = [0.95, 1.0, 1.1, 1.2, 1.3, 1.4];
  var DEFAULT = 1.2;
  var KEY = 'ngs_ui_scale_v2';

  function read() {
    var v = NaN;
    try { v = parseFloat(localStorage.getItem(KEY)); } catch (e) {}
    return STEPS.indexOf(v) >= 0 ? v : DEFAULT;
  }

  function apply(scale) {
    document.documentElement.style.setProperty('--ui-scale', String(scale));
    var label = document.getElementById('uiScaleLabel');
    if (label) label.textContent = Math.round(scale * 100) + '%';
    var down = document.getElementById('btnTextSmaller');
    var up = document.getElementById('btnTextLarger');
    if (down) down.disabled = scale <= STEPS[0];
    if (up) up.disabled = scale >= STEPS[STEPS.length - 1];
  }

  function step(dir) {
    var i = STEPS.indexOf(read());
    var next = STEPS[Math.max(0, Math.min(STEPS.length - 1, i + dir))];
    try { localStorage.setItem(KEY, String(next)); } catch (e) {}
    apply(next);
  }

  window.ngsUiScale = { step: step, apply: apply, read: read };

  apply(read());                                   // before first paint
  document.addEventListener('DOMContentLoaded', function () { apply(read()); });
})();
