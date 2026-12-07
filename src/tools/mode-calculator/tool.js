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

  function findModes(values) {
    if (!values || values.length === 0) { return null; }
    var counts = {};
    var order = [];
    for (var i = 0; i < values.length; i++) {
      var key = String(values[i]);
      if (counts[key] === undefined) {
        counts[key] = 0;
        order.push(values[i]);
      }
      counts[key] += 1;
    }
    var maxCount = 0;
    for (var j = 0; j < order.length; j++) {
      var c = counts[String(order[j])];
      if (c > maxCount) { maxCount = c; }
    }
    if (maxCount <= 1) { return { modes: [], hasMode: false }; }
    var modes = [];
    for (var k = 0; k < order.length; k++) {
      if (counts[String(order[k])] === maxCount) { modes.push(order[k]); }
    }
    modes.sort(function (a, b) { return a - b; });
    return { modes: modes, hasMode: true };
  }

  function modeSummary(values) {
    var found = findModes(values);
    if (!found) { return ''; }
    if (!found.hasMode) { return 'There is no mode. Every number in the list appears only once.'; }
    if (found.modes.length === 1) { return 'The mode is ' + formatNum(found.modes[0]) + '. It appears most often in the list.'; }
    var parts = [];
    for (var i = 0; i < found.modes.length; i++) { parts.push(formatNum(found.modes[i])); }
    return 'There are ' + found.modes.length + ' modes: ' + parts.join(', ') + '. Each appears most often in the list.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumberList: parseNumberList, findModes: findModes, modeSummary: modeSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="mode-calculator"]');
    if (!root) { return; }
    var numbersField = root.querySelector('#mode-calculator-numbers');
    var result = root.querySelector('#mode-calculator-result');
    var status = root.querySelector('#mode-calculator-status');
    var visual = root.querySelector('#mode-calculator-visual');
    if (!numbersField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a list of numbers to see the bars.';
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
        row.className = 'mode-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'mode-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'mode-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var values = parseNumberList(numbersField.value);
      if (!values) {
        result.textContent = 'Type a list of numbers split by commas or spaces, for example 1, 2, 2, 3. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var sorted = values.slice().sort(function (a, b) { return a - b; });
      lastSummary = modeSummary(values);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < sorted.length; i++) {
        items.push({ label: 'Value ' + (i + 1), value: sorted[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      numbersField.value = '1, 2, 2, 3';
      compute();
      if (status) { status.textContent = 'Example loaded. The mode of 1, 2, 2, 3 is 2.'; }
    }

    function clearAll() {
      numbersField.value = '';
      lastSummary = '';
      result.textContent = 'Type a list of numbers to find the mode.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numbersField.addEventListener('input', compute);

    root.querySelector('#mode-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#mode-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#mode-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'mode-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#mode-calculator-clear').addEventListener('click', clearAll);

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
