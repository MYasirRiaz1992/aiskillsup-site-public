(function () {
  'use strict';

  function pxToRem(px, base) {
    if (base === 0 || isNaN(base) || isNaN(px)) { return null; }
    return Math.round(px / base * 10000) / 10000;
  }

  function remToPx(rem, base) {
    if (isNaN(base) || isNaN(rem)) { return null; }
    return Math.round(rem * base * 10000) / 10000;
  }

  function formatNum(n) {
    return String(n);
  }

  function pxRemVisual(px, rem) {
    if (typeof px !== 'number' || typeof rem !== 'number' || isNaN(px) || isNaN(rem) || !isFinite(px) || !isFinite(rem)) { return null; }
    var biggest = Math.max(Math.abs(px), Math.abs(rem));
    var pxWidth = biggest === 0 ? 0 : Math.abs(px) / biggest * 100;
    var remWidth = biggest === 0 ? 0 : Math.abs(rem) / biggest * 100;
    return {
      px: { label: formatNum(px) + ' px', width: pxWidth },
      rem: { label: formatNum(rem) + ' rem', width: remWidth }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pxToRem: pxToRem, remToPx: remToPx, formatNum: formatNum, pxRemVisual: pxRemVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="px-to-rem-converter"]');
    if (!root) { return; }
    var base = root.querySelector('#ptr-base');
    var px = root.querySelector('#ptr-px');
    var rem = root.querySelector('#ptr-rem');
    var status = root.querySelector('#ptr-status');
    var visualEmpty = root.querySelector('#ptr-visual-empty');
    var visualBars = root.querySelector('#ptr-visual-bars');
    var visualPxLabel = root.querySelector('#ptr-visual-px-label');
    var visualPxFill = root.querySelector('#ptr-visual-px-fill');
    var visualRemLabel = root.querySelector('#ptr-visual-rem-label');
    var visualRemFill = root.querySelector('#ptr-visual-rem-fill');
    if (!base || !px || !rem || !visualEmpty || !visualBars || !visualPxLabel || !visualPxFill || !visualRemLabel || !visualRemFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualPxLabel.textContent = data.px.label;
      visualPxFill.style.width = data.px.width + '%';
      visualRemLabel.textContent = data.rem.label;
      visualRemFill.style.width = data.rem.width + '%';
    }

    root.querySelector('#ptr-to-rem').addEventListener('click', function () {
      var b = parseFloat(base.value);
      var p = parseFloat(px.value);
      if (isNaN(p)) { status.textContent = 'Type a pixel value first.'; renderVisual(null); return; }
      if (isNaN(b) || b <= 0) { status.textContent = 'The base font size must be a number above zero.'; renderVisual(null); return; }
      var r = pxToRem(p, b);
      rem.value = formatNum(r);
      status.textContent = p + 'px equals ' + r + 'rem with a base of ' + b + 'px.';
      renderVisual(pxRemVisual(p, r));
    });

    root.querySelector('#ptr-to-px').addEventListener('click', function () {
      var b = parseFloat(base.value);
      var r = parseFloat(rem.value);
      if (isNaN(r)) { status.textContent = 'Type a rem value first.'; renderVisual(null); return; }
      if (isNaN(b) || b <= 0) { status.textContent = 'The base font size must be a number above zero.'; renderVisual(null); return; }
      var p = remToPx(r, b);
      px.value = formatNum(p);
      status.textContent = r + 'rem equals ' + p + 'px with a base of ' + b + 'px.';
      renderVisual(pxRemVisual(p, r));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();