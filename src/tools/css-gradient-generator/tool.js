(function () {
  'use strict';

  function gradientCss(type, angle, c1, c2) {
    if (type === 'radial') {
      return 'background: radial-gradient(circle, ' + c1 + ', ' + c2 + ');';
    }
    return 'background: linear-gradient(' + angle + 'deg, ' + c1 + ', ' + c2 + ');';
  }

  function gradientValue(type, angle, c1, c2) {
    if (type === 'radial') {
      return 'radial-gradient(circle, ' + c1 + ', ' + c2 + ')';
    }
    return 'linear-gradient(' + angle + 'deg, ' + c1 + ', ' + c2 + ')';
  }

  function gradientVisualText(type, angle, c1, c2) {
    var a = parseInt(angle, 10);
    if (isNaN(a)) { a = 90; }
    var first = c1 || '#2563eb';
    var second = c2 || '#7c3aed';
    var css = gradientCss(type, a, first, second);
    return 'Gradient code is ' + css.length + ' characters long, with 2 colour stops.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gradientCss: gradientCss, gradientValue: gradientValue, gradientVisualText: gradientVisualText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-gradient-generator"]');
    if (!root) { return; }
    var type = root.querySelector('#cgg-type');
    var angle = root.querySelector('#cgg-angle');
    var c1 = root.querySelector('#cgg-c1');
    var c2 = root.querySelector('#cgg-c2');
    var preview = root.querySelector('#cgg-preview');
    var visual = root.querySelector('#cgg-visual');
    var output = root.querySelector('#cgg-output');
    var status = root.querySelector('#cgg-status');
    if (!type || !c1 || !c2 || !preview || !visual || !output) { return; }

    function update() {
      var a = parseInt(angle.value, 10);
      if (isNaN(a)) { a = 90; }
      output.value = gradientCss(type.value, a, c1.value, c2.value);
      preview.style.background = gradientValue(type.value, a, c1.value, c2.value);
      visual.textContent = gradientVisualText(type.value, a, c1.value, c2.value);
    }

    root.querySelector('#cgg-generate').addEventListener('click', function () {
      update();
      status.textContent = 'Gradient generated. Copy the CSS and use it on any element.';
    });
    type.addEventListener('change', update);
    angle.addEventListener('input', update);
    c1.addEventListener('input', update);
    c2.addEventListener('input', update);
    update();

    root.querySelector('#cgg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the gradient first.'; return; }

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