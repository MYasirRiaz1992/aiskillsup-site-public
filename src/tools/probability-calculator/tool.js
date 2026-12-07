(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function probabilityStats(favourable, total) {
    if (typeof favourable !== 'number' || typeof total !== 'number') { return null; }
    if (!isFinite(favourable) || !isFinite(total)) { return null; }
    if (Math.floor(favourable) !== favourable || Math.floor(total) !== total) { return null; }
    if (total <= 0) { return null; }
    if (favourable < 0) { return null; }
    if (favourable > total) { return null; }
    var probability = favourable / total;
    var notFavourable = total - favourable;
    var notProbability = notFavourable / total;
    return {
      favourable: favourable,
      total: total,
      probability: probability,
      percent: probability * 100,
      notProbability: notProbability,
      notPercent: notProbability * 100,
      oddsFor: favourable,
      oddsAgainst: notFavourable
    };
  }

  function probabilitySummary(favourable, total) {
    var s = probabilityStats(favourable, total);
    if (!s) { return ''; }
    return 'The probability is ' + formatNum(s.probability) + ', which is ' + formatNum(s.percent) + ' percent. The odds are ' + s.oddsFor + ' to ' + s.oddsAgainst + '. The chance the event does not happen is ' + formatNum(s.notProbability) + ', which is ' + formatNum(s.notPercent) + ' percent.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, probabilityStats: probabilityStats, probabilitySummary: probabilitySummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="probability-calculator"]');
    if (!root) { return; }
    var favourableField = root.querySelector('#probability-calculator-favourable');
    var totalField = root.querySelector('#probability-calculator-total');
    var result = root.querySelector('#probability-calculator-result');
    var status = root.querySelector('#probability-calculator-status');
    var visual = root.querySelector('#probability-calculator-visual');
    if (!favourableField || !totalField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the favourable outcomes and the total outcomes to see the bars.';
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
        row.className = 'probability-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'probability-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value) + ' percent';
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'probability-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value) + ' percent');
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var favText = favourableField.value;
      var totalText = totalField.value;
      if (favText === '' || totalText === '') {
        result.textContent = 'Type the favourable outcomes and the total outcomes. Both boxes need a whole number.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var favourable = Number(favText);
      var total = Number(totalText);
      if (!isFinite(favourable) || !isFinite(total) || Math.floor(favourable) !== favourable || Math.floor(total) !== total) {
        result.textContent = 'Type whole numbers only. Decimals and words cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (total <= 0) {
        result.textContent = 'The total outcomes must be above 0. A total of 0 or below cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (favourable < 0) {
        result.textContent = 'The favourable outcomes cannot be below 0.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (favourable > total) {
        result.textContent = 'The favourable outcomes cannot be more than the total outcomes.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var s = probabilityStats(favourable, total);
      lastSummary = probabilitySummary(favourable, total);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Event happens', value: s.percent },
        { label: 'Event does not happen', value: s.notPercent }
      ]);
    }

    function loadExample() {
      favourableField.value = '1';
      totalField.value = '6';
      compute();
      if (status) { status.textContent = 'Example loaded. The chance of rolling a 6 on one die is 1 in 6, about 16.67 percent.'; }
    }

    function clearAll() {
      favourableField.value = '';
      totalField.value = '';
      lastSummary = '';
      result.textContent = 'Type the favourable outcomes and the total outcomes to find the probability.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    favourableField.addEventListener('input', compute);
    totalField.addEventListener('input', compute);

    root.querySelector('#probability-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#probability-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#probability-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'probability-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#probability-calculator-clear').addEventListener('click', clearAll);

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
