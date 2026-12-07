(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseValue(text) {
    if (typeof text !== 'string') { return null; }
    var trimmed = text.replace(/^\s+|\s+$/g, '');
    if (trimmed === '') { return null; }
    var n = Number(trimmed);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function degreesToRadians(deg) {
    if (typeof deg !== 'number' || !isFinite(deg)) { return null; }
    return deg * Math.PI / 180;
  }

  function radiansToDegrees(rad) {
    if (typeof rad !== 'number' || !isFinite(rad)) { return null; }
    return rad * 180 / Math.PI;
  }

  function conversionSummary(deg) {
    if (typeof deg !== 'number' || !isFinite(deg)) { return ''; }
    var rad = degreesToRadians(deg);
    return formatNum(deg) + ' degrees is ' + formatNum(rad) + ' radians. ' + formatNum(rad) + ' radians is ' + formatNum(deg) + ' degrees.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseValue: parseValue, degreesToRadians: degreesToRadians, radiansToDegrees: radiansToDegrees, conversionSummary: conversionSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="degrees-to-radians-converter"]');
    if (!root) { return; }
    var degreesField = root.querySelector('#degrees-to-radians-converter-degrees');
    var radiansField = root.querySelector('#degrees-to-radians-converter-radians');
    var result = root.querySelector('#degrees-to-radians-converter-result');
    var status = root.querySelector('#degrees-to-radians-converter-status');
    var visual = root.querySelector('#degrees-to-radians-converter-visual');
    if (!degreesField || !radiansField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a value to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var maxAbs = 0;
      for (var i = 0; i < items.length; i++) {
        var v = Math.abs(items[i].value);
        if (v > maxAbs) { maxAbs = v; }
      }
      if (maxAbs === 0) { maxAbs = 1; }
      for (var j = 0; j < items.length; j++) {
        var row = document.createElement('div');
        row.className = 'degrees-to-radians-converter-bar-row';
        var label = document.createElement('p');
        label.className = 'degrees-to-radians-converter-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'degrees-to-radians-converter-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function showResult(deg) {
      lastSummary = conversionSummary(deg);
      result.textContent = lastSummary;
      var rad = degreesToRadians(deg);
      renderBars([
        { label: 'Degrees', value: deg },
        { label: 'Radians', value: rad }
      ]);
    }

    function fromDegrees() {
      var deg = parseValue(degreesField.value);
      if (deg === null) {
        result.textContent = 'Type a number of degrees, for example 180. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var rad = degreesToRadians(deg);
      radiansField.value = formatNum(rad);
      showResult(deg);
    }

    function fromRadians() {
      var rad = parseValue(radiansField.value);
      if (rad === null) {
        result.textContent = 'Type a number of radians, for example 3.1416. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var deg = radiansToDegrees(rad);
      degreesField.value = formatNum(deg);
      showResult(deg);
    }

    function loadExample() {
      degreesField.value = '180';
      fromDegrees();
      if (status) { status.textContent = 'Example loaded. 180 degrees is 3.1416 radians.'; }
    }

    function clearAll() {
      degreesField.value = '';
      radiansField.value = '';
      lastSummary = '';
      result.textContent = 'Type degrees or radians to convert between them.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    degreesField.addEventListener('input', fromDegrees);
    radiansField.addEventListener('input', fromRadians);

    root.querySelector('#degrees-to-radians-converter-example').addEventListener('click', loadExample);

    root.querySelector('#degrees-to-radians-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#degrees-to-radians-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'degrees-to-radians-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#degrees-to-radians-converter-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    fromDegrees();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
