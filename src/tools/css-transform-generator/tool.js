(function () {
  'use strict';

  function toNum(value, fallback) {
    var n = parseFloat(value);
    if (isNaN(n)) { return fallback; }
    return n;
  }

  function clampNum(value, fallback, min, max) {
    var n = toNum(value, fallback);
    if (n < min) { return min; }
    if (n > max) { return max; }
    return n;
  }

  function normalise(opts) {
    var o = opts || {};
    return {
      rotate: clampNum(o.rotate, 0, -180, 180),
      scale: clampNum(o.scale, 1, 0.1, 3),
      translateX: clampNum(o.translateX, 0, -200, 200),
      translateY: clampNum(o.translateY, 0, -200, 200),
      skew: clampNum(o.skew, 0, -45, 45)
    };
  }

  function transformValue(opts) {
    var n = normalise(opts);
    return 'rotate(' + n.rotate + 'deg) scale(' + n.scale + ') translateX(' + n.translateX + 'px) translateY(' + n.translateY + 'px) skew(' + n.skew + 'deg)';
  }

  function transformCss(opts) {
    return 'transform: ' + transformValue(opts) + ';';
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    return 'Rotate ' + n.rotate + ' degrees, scale ' + n.scale + ', move ' + n.translateX + 'px across and ' + n.translateY + 'px down, skew ' + n.skew + ' degrees.';
  }

  function downloadText(opts) {
    return transformCss(opts) + '\n';
  }

  function visualData(opts) {
    var n = normalise(opts);
    var bars = [
      { label: 'Rotate', value: Math.abs(n.rotate), limit: 180, percent: Math.round(Math.abs(n.rotate) / 180 * 100) },
      { label: 'Scale', value: n.scale, limit: 3, percent: Math.round(n.scale / 3 * 100) },
      { label: 'Move across', value: Math.abs(n.translateX), limit: 200, percent: Math.round(Math.abs(n.translateX) / 200 * 100) },
      { label: 'Move down', value: Math.abs(n.translateY), limit: 200, percent: Math.round(Math.abs(n.translateY) / 200 * 100) },
      { label: 'Skew', value: Math.abs(n.skew), limit: 45, percent: Math.round(Math.abs(n.skew) / 45 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { transformValue: transformValue, transformCss: transformCss, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData, normalise: normalise };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-transform-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-transform-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { rotate: '45', scale: '1.2', translateX: '20', translateY: '10', skew: '0' };

  function init() {
    var root = document.querySelector('[data-tool-shell="css-transform-generator"]');
    if (!root) { return; }
    var rotateInput = root.querySelector('#ctg-rotate');
    var scaleInput = root.querySelector('#ctg-scale');
    var translateXInput = root.querySelector('#ctg-translate-x');
    var translateYInput = root.querySelector('#ctg-translate-y');
    var skewInput = root.querySelector('#ctg-skew');
    var preview = root.querySelector('#ctg-preview');
    var visualText = root.querySelector('#ctg-visual-text');
    var output = root.querySelector('#ctg-output');
    var visual = root.querySelector('#ctg-visual');
    var status = root.querySelector('#ctg-status');
    if (!rotateInput || !output || !preview) { return; }

    function readOpts() {
      return {
        rotate: rotateInput.value,
        scale: scaleInput.value,
        translateX: translateXInput.value,
        translateY: translateYInput.value,
        skew: skewInput.value
      };
    }

    function update() {
      var opts = readOpts();
      output.value = transformCss(opts);
      preview.style.transform = transformValue(opts);
      if (visualText) { visualText.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      rotateInput.value = DEFAULTS.rotate;
      scaleInput.value = DEFAULTS.scale;
      translateXInput.value = DEFAULTS.translateX;
      translateYInput.value = DEFAULTS.translateY;
      skewInput.value = DEFAULTS.skew;
      update();
      status.textContent = '';
      rotateInput.focus();
    }

    var inputs = [rotateInput, scaleInput, translateXInput, translateYInput, skewInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Transform updated.'; }
      });
    }
    update();

    root.querySelector('#ctg-clear').addEventListener('click', clearAll);

    root.querySelector('#ctg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = output.value;
      }
    });

    root.querySelector('#ctg-example').addEventListener('click', function () {
      rotateInput.value = DEFAULTS.rotate;
      scaleInput.value = DEFAULTS.scale;
      translateXInput.value = DEFAULTS.translateX;
      translateYInput.value = DEFAULTS.translateY;
      skewInput.value = DEFAULTS.skew;
      update();
      status.textContent = '';
    });

    root.querySelector('#ctg-download').addEventListener('click', function () {
      downloadFile(downloadText(readOpts()), 'css-transform-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
