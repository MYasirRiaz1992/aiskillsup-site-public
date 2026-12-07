(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNumberList(text) {
    if (typeof text !== 'string') { return null; }
    var parts = text.split(/[\s,]+/);
    var values = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === '') { continue; }
      var n = Number(parts[i]);
      if (!isFinite(n)) { return null; }
      values.push(n);
    }
    if (values.length === 0) { return null; }
    return values;
  }

  function parseSingle(text) {
    if (typeof text !== 'string') { return null; }
    var t = text.replace(/^\s+|\s+$/g, '');
    if (t === '') { return null; }
    var n = Number(t);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function correlationStats(xs, ys) {
    if (!xs || !ys || xs.length !== ys.length || xs.length < 2) { return null; }
    var n = xs.length;
    var sumX = 0;
    var sumY = 0;
    for (var i = 0; i < n; i++) { sumX += xs[i]; sumY += ys[i]; }
    var meanX = sumX / n;
    var meanY = sumY / n;
    var top = 0;
    var sqX = 0;
    var sqY = 0;
    for (var j = 0; j < n; j++) {
      var dx = xs[j] - meanX;
      var dy = ys[j] - meanY;
      top += dx * dy;
      sqX += dx * dx;
      sqY += dy * dy;
    }
    if (sqX === 0 || sqY === 0) { return null; }
    var r = top / Math.sqrt(sqX * sqY);
    return { r: r, count: n, meanX: meanX, meanY: meanY };
  }

  function correlationSummary(xs, ys) {
    var s = correlationStats(xs, ys);
    if (!s) { return ''; }
    var words;
    var a = Math.abs(s.r);
    if (s.r === 0) {
      words = 'There is no straight line link between the two lists.';
    } else if (s.r > 0) {
      words = a >= 0.7 ? 'That is a strong positive link: as x grows, y grows too.' : a >= 0.3 ? 'That is a moderate positive link: as x grows, y tends to grow too.' : 'That is a weak positive link.';
    } else {
      words = a >= 0.7 ? 'That is a strong negative link: as x grows, y falls.' : a >= 0.3 ? 'That is a moderate negative link: as x grows, y tends to fall.' : 'That is a weak negative link.';
    }
    return 'The correlation coefficient r is ' + formatNum(s.r) + ', from ' + s.count + ' pairs. ' + words;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumberList: parseNumberList, correlationStats: correlationStats, correlationSummary: correlationSummary };
  }

  if (typeof document === 'undefined') { return; }

  function renderBars(visual, slug, items, emptyText) {
    while (visual.firstChild) { visual.removeChild(visual.firstChild); }
    if (!items || items.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = emptyText;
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
      row.className = slug + '-bar-row';
      var label = document.createElement('p');
      label.className = slug + '-bar-label';
      label.textContent = items[j].label + ': ' + formatNum(items[j].value);
      row.appendChild(label);
      var bar = document.createElement('div');
      bar.className = slug + '-bar';
      bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
      bar.setAttribute('role', 'img');
      bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
      row.appendChild(bar);
      visual.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="correlation-coefficient-calculator"]');
    if (!root) { return; }
    var xField = root.querySelector('#correlation-coefficient-calculator-x');
    var yField = root.querySelector('#correlation-coefficient-calculator-y');
    var result = root.querySelector('#correlation-coefficient-calculator-result');
    var status = root.querySelector('#correlation-coefficient-calculator-status');
    var visual = root.querySelector('#correlation-coefficient-calculator-visual');
    if (!xField || !yField || !result) { return; }

    var lastSummary = '';

    function compute() {
      var xs = parseNumberList(xField.value);
      var ys = parseNumberList(yField.value);
      if (!xs || !ys) {
        result.textContent = 'Type two lists of numbers split by commas or spaces, for example 1, 2, 3 and 2, 4, 6. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars(visual, 'correlation-coefficient-calculator', [], 'Type two lists of numbers to see the bars.');
        return;
      }
      if (xs.length !== ys.length || xs.length < 2) {
        result.textContent = 'Both lists must hold the same number of values, and at least 2 pairs. Right now the x list has ' + xs.length + ' and the y list has ' + ys.length + '.';
        lastSummary = '';
        renderBars(visual, 'correlation-coefficient-calculator', [], 'Type two lists of numbers to see the bars.');
        return;
      }
      var s = correlationStats(xs, ys);
      if (!s) {
        result.textContent = 'The correlation cannot be worked out when every value in a list is the same, because there is no spread to compare.';
        lastSummary = '';
        renderBars(visual, 'correlation-coefficient-calculator', [], 'Type two lists of numbers to see the bars.');
        return;
      }
      lastSummary = correlationSummary(xs, ys);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < ys.length; i++) {
        items.push({ label: 'Pair ' + (i + 1) + ' y', value: ys[i] });
      }
      renderBars(visual, 'correlation-coefficient-calculator', items, 'Type two lists of numbers to see the bars.');
    }

    function loadExample() {
      xField.value = '1, 2, 3';
      yField.value = '2, 4, 6';
      compute();
      if (status) { status.textContent = 'Example loaded. The correlation between (1, 2), (2, 4) and (3, 6) is 1.'; }
    }

    function clearAll() {
      xField.value = '';
      yField.value = '';
      lastSummary = '';
      result.textContent = 'Type two lists of numbers of the same length to find the correlation.';
      if (status) { status.textContent = ''; }
      renderBars(visual, 'correlation-coefficient-calculator', [], 'Type two lists of numbers to see the bars.');
    }

    xField.addEventListener('input', compute);
    yField.addEventListener('input', compute);

    root.querySelector('#correlation-coefficient-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#correlation-coefficient-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#correlation-coefficient-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'correlation-coefficient-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#correlation-coefficient-calculator-clear').addEventListener('click', clearAll);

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
