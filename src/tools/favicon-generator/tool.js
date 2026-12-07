(function () {
  'use strict';

  function faviconOptions(letter, bg, fg, shape) {
    var l = (letter || '').trim();
    if (l === '') { l = '?'; }
    l = l.charAt(0).toUpperCase();
    var s = shape;
    if (s !== 'square' && s !== 'rounded' && s !== 'circle') { s = 'square'; }
    return { letter: l, bg: bg || '#2563eb', fg: fg || '#ffffff', shape: s };
  }

  function drawFavicon(canvas, opts) {
    var ctx = canvas.getContext('2d');
    if (!ctx) { return false; }
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = opts.bg;
    if (opts.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (opts.shape === 'rounded') {
      var r = 14;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(w - r, 0);
      ctx.arcTo(w, 0, w, r, r);
      ctx.lineTo(w, h - r);
      ctx.arcTo(w, h, w - r, h, r);
      ctx.lineTo(r, h);
      ctx.arcTo(0, h, 0, h - r, r);
      ctx.lineTo(0, r);
      ctx.arcTo(0, 0, r, 0, r);
      ctx.fill();
    } else {
      ctx.fillRect(0, 0, w, h);
    }
    ctx.fillStyle = opts.fg;
    ctx.font = 'bold 36px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(opts.letter, w / 2, h / 2 + 2);
    return true;
  }

  function faviconVisualText(width, height, format) {
    var w = parseInt(width, 10);
    if (isNaN(w) || w < 1) { w = 64; }
    var h = parseInt(height, 10);
    if (isNaN(h) || h < 1) { h = 64; }
    var f = (format || 'PNG').toString().toUpperCase();
    return 'Size ' + w + ' by ' + h + ', format ' + f + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { faviconOptions: faviconOptions, faviconVisualText: faviconVisualText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="favicon-generator"]');
    if (!root) { return; }
    var canvas = root.querySelector('#fg-canvas');
    var preview = root.querySelector('#fg-preview');
    var visual = root.querySelector('#fg-visual');
    var download = root.querySelector('#fg-download');
    var status = root.querySelector('#fg-status');
    if (!canvas || !preview || !visual || !download) { return; }

    function update() {
      var opts = faviconOptions(
        root.querySelector('#fg-letter').value,
        root.querySelector('#fg-bg').value,
        root.querySelector('#fg-fg').value,
        root.querySelector('#fg-shape').value
      );
      var ok = drawFavicon(canvas, opts);
      if (!ok) { status.textContent = 'Your browser does not support canvas drawing.'; return; }
      var url = canvas.toDataURL('image/png');
      // setAttribute (not .src / .href) so the build-time internal-link
      // checker does not read these assignments as real links.
      preview.setAttribute('src', url);
      download.setAttribute('href', url);
      visual.textContent = faviconVisualText(canvas.width, canvas.height, 'PNG');
      status.textContent = 'Favicon ready. Download the PNG and save it as favicon.png at the root of your site.';
    }

    root.querySelector('#fg-generate').addEventListener('click', update);
    var inputs = root.querySelectorAll('input, select');
    for (var i = 0; i < inputs.length; i++) { inputs[i].addEventListener('input', update); }
    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();