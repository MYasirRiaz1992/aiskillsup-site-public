(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (typeof text !== 'string') { return null; }
    if (text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function validRadius(r) {
    if (typeof r !== 'number') { return false; }
    if (!isFinite(r)) { return false; }
    if (r <= 0) { return false; }
    return true;
  }

  function circleArea(r) {
    if (!validRadius(r)) { return null; }
    return Math.PI * r * r;
  }

  function circleCircumference(r) {
    if (!validRadius(r)) { return null; }
    return 2 * Math.PI * r;
  }

  function circleDiameter(r) {
    if (!validRadius(r)) { return null; }
    return 2 * r;
  }

  function circleSummary(r) {
    var area = circleArea(r);
    var circumference = circleCircumference(r);
    var diameter = circleDiameter(r);
    if (area === null || circumference === null || diameter === null) { return ''; }
    return 'With radius ' + formatNum(r) + ', the area is ' + formatNum(area) + ', the circumference is ' + formatNum(circumference) + ' and the diameter is ' + formatNum(diameter) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, circleArea: circleArea, circleCircumference: circleCircumference, circleDiameter: circleDiameter, circleSummary: circleSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="circle-calculator"]');
    if (!root) { return; }
    var radiusField = root.querySelector('#circle-calculator-radius');
    var result = root.querySelector('#circle-calculator-result');
    var status = root.querySelector('#circle-calculator-status');
    var visual = root.querySelector('#circle-calculator-visual');
    if (!radiusField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a radius to see the bars.';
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
        row.className = 'circle-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'circle-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'circle-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var r = parseNum(radiusField.value);
      if (r === null || r <= 0) {
        result.textContent = 'Type a radius that is above 0, for example 5. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = circleSummary(r);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Radius', value: r },
        { label: 'Diameter', value: circleDiameter(r) },
        { label: 'Circumference', value: circleCircumference(r) },
        { label: 'Area', value: circleArea(r) }
      ]);
    }

    function loadExample() {
      radiusField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. With radius 5, the area is 78.5398, the circumference is 31.4159 and the diameter is 10.'; }
    }

    function clearAll() {
      radiusField.value = '';
      lastSummary = '';
      result.textContent = 'Type the radius of a circle to find its area, circumference and diameter.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    radiusField.addEventListener('input', compute);

    root.querySelector('#circle-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#circle-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#circle-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'circle-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#circle-calculator-clear').addEventListener('click', clearAll);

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
