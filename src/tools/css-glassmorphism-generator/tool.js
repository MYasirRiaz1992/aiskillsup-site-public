(function () {
  'use strict';

  function hexToRgba(hex, alpha) {
    var h = hex.replace('#', '');
    if (h.length === 3) { h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; }
    var r = parseInt(h.slice(0, 2), 16);
    var g = parseInt(h.slice(2, 4), 16);
    var b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function glassCss(opts) {
    var lines = [];
    lines.push('background: ' + hexToRgba(opts.color, opts.opacity) + ';');
    lines.push('backdrop-filter: blur(' + opts.blur + 'px);');
    lines.push('border-radius: ' + opts.radius + 'px;');
    lines.push('border: 1px solid ' + hexToRgba(opts.color, 0.3) + ';');
    return lines.join('\n');
  }

  function glassVisualText(opts) {
    var o = opts || {};
    var opacity = parseFloat(o.opacity);
    if (isNaN(opacity)) { opacity = 0.25; }
    var blur = parseInt(o.blur, 10);
    if (isNaN(blur) || blur < 0) { blur = 0; }
    var color = o.color || '#ffffff';
    return 'Blur ' + blur + 'px, opacity ' + opacity + ', colour ' + color + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToRgba: hexToRgba, glassCss: glassCss, glassVisualText: glassVisualText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-glassmorphism-generator"]');
    if (!root) { return; }
    var preview = root.querySelector('#cgl-preview');
    var visual = root.querySelector('#cgl-visual');
    var output = root.querySelector('#cgl-output');
    var status = root.querySelector('#cgl-status');
    if (!preview || !visual || !output) { return; }

    function update() {
      var opacity = parseFloat(root.querySelector('#cgl-opacity').value);
      var blur = parseInt(root.querySelector('#cgl-blur').value, 10);
      var radius = parseInt(root.querySelector('#cgl-radius').value, 10);
      if (isNaN(opacity) || opacity < 0 || opacity > 1) { status.textContent = 'Opacity must be between 0 and 1.'; return; }
      if (isNaN(blur) || blur < 0) { blur = 0; }
      if (isNaN(radius) || radius < 0) { radius = 0; }
      var opts = {
        color: root.querySelector('#cgl-color').value,
        opacity: opacity,
        blur: blur,
        radius: radius
      };
      output.value = glassCss(opts);
      preview.style.background = hexToRgba(opts.color, opts.opacity);
      preview.style.backdropFilter = 'blur(' + blur + 'px)';
      preview.style.borderRadius = radius + 'px';
      preview.style.border = '1px solid ' + hexToRgba(opts.color, 0.3);
      visual.textContent = glassVisualText(opts);
    }

    root.querySelector('#cgl-generate').addEventListener('click', function () {
      update();
      status.textContent = 'Glass CSS generated. Copy it and use it on your card. The blur works best over a colourful background.';
    });
    var inputs = root.querySelectorAll('input');
    for (var i = 0; i < inputs.length; i++) { inputs[i].addEventListener('input', update); }
    update();

    root.querySelector('#cgl-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the CSS first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'CSS copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();