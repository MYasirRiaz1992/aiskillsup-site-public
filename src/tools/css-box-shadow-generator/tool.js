(function () {
  'use strict';

  function boxShadowCss(opts) {
    var value = opts.x + 'px ' + opts.y + 'px ' + opts.blur + 'px ' + opts.spread + 'px ' + opts.color;
    if (opts.inset) { value = 'inset ' + value; }
    return 'box-shadow: ' + value + ';';
  }

  function boxShadowValue(opts) {
    var value = opts.x + 'px ' + opts.y + 'px ' + opts.blur + 'px ' + opts.spread + 'px ' + opts.color;
    if (opts.inset) { value = 'inset ' + value; }
    return value;
  }

  function boxShadowVisualText(opts) {
    var o = opts || {};
    var x = parseInt(o.x, 10);
    if (isNaN(x)) { x = 0; }
    var y = parseInt(o.y, 10);
    if (isNaN(y)) { y = 0; }
    var blur = parseInt(o.blur, 10);
    if (isNaN(blur) || blur < 0) { blur = 0; }
    var spread = parseInt(o.spread, 10);
    if (isNaN(spread)) { spread = 0; }
    var color = o.color || '#000000';
    var text = 'Offset ' + x + 'px across, ' + y + 'px down. Blur ' + blur + 'px, spread ' + spread + 'px, colour ' + color + '.';
    if (o.inset) { text += ' Inset shadow.'; }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { boxShadowCss: boxShadowCss, boxShadowValue: boxShadowValue, boxShadowVisualText: boxShadowVisualText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-box-shadow-generator"]');
    if (!root) { return; }
    var preview = root.querySelector('#cbs-preview');
    var visual = root.querySelector('#cbs-visual');
    var output = root.querySelector('#cbs-output');
    var status = root.querySelector('#cbs-status');
    if (!preview || !visual || !output) { return; }

    function readOpts() {
      return {
        x: parseInt(root.querySelector('#cbs-x').value, 10) || 0,
        y: parseInt(root.querySelector('#cbs-y').value, 10) || 0,
        blur: parseInt(root.querySelector('#cbs-blur').value, 10) || 0,
        spread: parseInt(root.querySelector('#cbs-spread').value, 10) || 0,
        color: root.querySelector('#cbs-color').value,
        inset: root.querySelector('#cbs-inset').checked
      };
    }

    function update() {
      var opts = readOpts();
      output.value = boxShadowCss(opts);
      preview.style.boxShadow = boxShadowValue(opts);
      visual.textContent = boxShadowVisualText(opts);
    }

    root.querySelector('#cbs-generate').addEventListener('click', function () {
      update();
      status.textContent = 'Shadow generated. Copy the CSS and use it on any element.';
    });
    var inputs = root.querySelectorAll('input');
    for (var i = 0; i < inputs.length; i++) { inputs[i].addEventListener('input', update); }
    update();

    root.querySelector('#cbs-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the shadow first.'; return; }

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