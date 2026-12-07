(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseAngle(text) {
    if (typeof text !== 'string') { return null; }
    var trimmed = text.replace(/^\s+|\s+$/g, '');
    if (trimmed === '') { return null; }
    var n = Number(trimmed);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function trigValues(angleDeg) {
    if (typeof angleDeg !== 'number' || !isFinite(angleDeg)) { return null; }
    var rad = angleDeg * Math.PI / 180;
    var sin = Math.sin(rad);
    var cos = Math.cos(rad);
    var tan = null;
    if (Math.abs(cos) > 0.000000000001) { tan = Math.tan(rad); }
    return { angle: angleDeg, sin: sin, cos: cos, tan: tan };
  }

  function trigSummary(angleDeg, fn) {
    var v = trigValues(angleDeg);
    if (!v) { return ''; }
    var tanText = v.tan === null ? 'not defined' : formatNum(v.tan);
    var line = 'For ' + formatNum(angleDeg) + ' degrees, sin is ' + formatNum(v.sin) + ', cos is ' + formatNum(v.cos) + ' and tan is ' + tanText + '.';
    if (fn === 'sin') {
      line += ' The chosen function is sin, and sin of ' + formatNum(angleDeg) + ' degrees is ' + formatNum(v.sin) + '.';
    } else if (fn === 'cos') {
      line += ' The chosen function is cos, and cos of ' + formatNum(angleDeg) + ' degrees is ' + formatNum(v.cos) + '.';
    } else if (fn === 'tan') {
      if (v.tan === null) {
        line += ' The chosen function is tan, and tan is not defined at ' + formatNum(angleDeg) + ' degrees.';
      } else {
        line += ' The chosen function is tan, and tan of ' + formatNum(angleDeg) + ' degrees is ' + formatNum(v.tan) + '.';
      }
    }
    return line;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseAngle: parseAngle, trigValues: trigValues, trigSummary: trigSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="trigonometry-calculator"]');
    if (!root) { return; }
    var angleField = root.querySelector('#trigonometry-calculator-angle');
    var functionField = root.querySelector('#trigonometry-calculator-function');
    var result = root.querySelector('#trigonometry-calculator-result');
    var status = root.querySelector('#trigonometry-calculator-status');
    var visual = root.querySelector('#trigonometry-calculator-visual');
    if (!angleField || !result || !functionField) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type an angle in degrees to see the bars.';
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
        row.className = 'trigonometry-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'trigonometry-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'trigonometry-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var angle = parseAngle(angleField.value);
      if (angle === null) {
        result.textContent = 'Type an angle in degrees, for example 30. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var fn = functionField.value;
      lastSummary = trigSummary(angle, fn);
      result.textContent = lastSummary;
      var v = trigValues(angle);
      var items = [
        { label: 'sin', value: v.sin },
        { label: 'cos', value: v.cos }
      ];
      if (v.tan !== null) { items.push({ label: 'tan', value: v.tan }); }
      renderBars(items);
    }

    function loadExample() {
      angleField.value = '30';
      functionField.value = 'sin';
      compute();
      if (status) { status.textContent = 'Example loaded. sin of 30 degrees is 0.5.'; }
    }

    function clearAll() {
      angleField.value = '';
      lastSummary = '';
      result.textContent = 'Type an angle in degrees to find sin, cos and tan.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    angleField.addEventListener('input', compute);
    functionField.addEventListener('change', compute);

    root.querySelector('#trigonometry-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#trigonometry-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#trigonometry-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'trigonometry-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#trigonometry-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    compute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
