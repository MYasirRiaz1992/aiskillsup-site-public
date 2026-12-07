(function () {
  'use strict';

  function flexCss(opts) {
    var lines = [];
    lines.push('display: flex;');
    lines.push('flex-direction: ' + opts.direction + ';');
    lines.push('justify-content: ' + opts.justify + ';');
    lines.push('align-items: ' + opts.align + ';');
    lines.push('flex-wrap: ' + opts.wrap + ';');
    lines.push('gap: ' + opts.gap + 'px;');
    return lines.join('\n');
  }

  function flexVisualText(opts, itemCount) {
    var o = opts || {};
    var count = parseInt(itemCount, 10);
    if (isNaN(count) || count < 0) { count = 0; }
    var direction = o.direction || 'row';
    var justify = o.justify || 'flex-start';
    return count + ' items, direction ' + direction + ', justify ' + justify + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { flexCss: flexCss, flexVisualText: flexVisualText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-flexbox-generator"]');
    if (!root) { return; }
    var preview = root.querySelector('#cfg-preview');
    var visual = root.querySelector('#cfg-visual');
    var output = root.querySelector('#cfg-output');
    var status = root.querySelector('#cfg-status');
    if (!preview || !visual || !output) { return; }

    function readOpts() {
      return {
        direction: root.querySelector('#cfg-direction').value,
        justify: root.querySelector('#cfg-justify').value,
        align: root.querySelector('#cfg-align').value,
        wrap: root.querySelector('#cfg-wrap').value,
        gap: parseInt(root.querySelector('#cfg-gap').value, 10) || 0
      };
    }

    function update() {
      var opts = readOpts();
      output.value = flexCss(opts);
      preview.style.display = 'flex';
      preview.style.flexDirection = opts.direction;
      preview.style.justifyContent = opts.justify;
      preview.style.alignItems = opts.align;
      preview.style.flexWrap = opts.wrap;
      preview.style.gap = opts.gap + 'px';
      visual.textContent = flexVisualText(opts, preview.childElementCount);
    }

    root.querySelector('#cfg-generate').addEventListener('click', function () {
      update();
      status.textContent = 'Flexbox CSS generated. Copy it and use it on your container.';
    });
    var selects = root.querySelectorAll('select');
    for (var i = 0; i < selects.length; i++) { selects[i].addEventListener('change', update); }
    root.querySelector('#cfg-gap').addEventListener('input', update);
    update();

    root.querySelector('#cfg-copy').addEventListener('click', function () {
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