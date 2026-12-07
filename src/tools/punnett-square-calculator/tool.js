(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseNumZero(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function parseAnyNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    return num;
  }

  function requireText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type something.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type something.');
    }
    return text;
  }

  function splitList(raw, label) {
    var text = requireText(raw, label);
    var parts = text.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item !== '') { out.push(item); }
    }
    if (out.length === 0) { throw new Error(label + ' is empty. Type at least one item.'); }
    return out;
  }

  function parseOptional(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseGenotype(text, label) {
    if (text === undefined || text === null) { throw new Error(label + ' is empty. Type a genotype such as Aa.'); }
    var clean = String(text).trim();
    if (clean.length !== 2) { throw new Error(label + ' must have two letters, such as Aa.'); }
    var a = clean.charAt(0);
    var b = clean.charAt(1);
    if (a.toUpperCase() !== b.toUpperCase()) { throw new Error('Both letters in ' + label + ' must be the same gene, such as Aa.'); }
    if (!((a >= 'A' && a <= 'Z') || (a >= 'a' && a <= 'z'))) { throw new Error(label + ' must be letters, such as Aa.'); }
    if (!((b >= 'A' && b <= 'Z') || (b >= 'a' && b <= 'z'))) { throw new Error(label + ' must be letters, such as Aa.'); }
    return [a, b];
  }

  function calcPunnett(p1Text, p2Text) {
    var g1 = parseGenotype(p1Text, 'First parent genotype');
    var g2 = parseGenotype(p2Text, 'Second parent genotype');
    var counts = { AA: 0, Aa: 0, aa: 0 };
    var i;
    var j;
    for (i = 0; i < 2; i++) {
      for (j = 0; j < 2; j++) {
        var x = g1[i];
        var y = g2[j];
        var key = 'Aa';
        if (x === x.toUpperCase() && y === y.toUpperCase()) { key = 'AA'; }
        else if (x === x.toLowerCase() && y === y.toLowerCase()) { key = 'aa'; }
        counts[key] = counts[key] + 1;
      }
    }
    return { parent1: g1.join(''), parent2: g2.join(''), aaPct: counts.AA * 25, abPct: counts.Aa * 25, bbPct: counts.aa * 25 };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Punnett square calculator results (each offspring gets one allele from each parent)');
    lines.push('First parent: ' + outcome.parent1);
    lines.push('Second parent: ' + outcome.parent2);
    lines.push('AA: ' + outcome.aaPct.toFixed(0) + ' percent');
    lines.push('Aa: ' + outcome.abPct.toFixed(0) + ' percent');
    lines.push('aa: ' + outcome.bbPct.toFixed(0) + ' percent');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'AA percent', num: outcome.aaPct },
      { label: 'Aa percent', num: outcome.abPct },
      { label: 'aa percent', num: outcome.bbPct },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcPunnett: calcPunnett, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ps-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ps-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ps-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="punnett-square-calculator"]');
    if (!root) { return; }
    var parent1Input = root.querySelector('#ps-parent1');
    var parent2Input = root.querySelector('#ps-parent2');
    var result = root.querySelector('#ps-result');
    var error = root.querySelector('#ps-error');
    var status = root.querySelector('#ps-status');
    var chart = root.querySelector('#ps-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcPunnett(parent1Input.value, parent2Input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Punnett square worked out.';
    }

    function clearAll() {
      parent1Input.value = '';
      parent2Input.value = '';
      parent1Input.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#ps-calc').addEventListener('click', calcNow);
    root.querySelector('#ps-clear').addEventListener('click', clearAll);
    root.querySelector('#ps-example').addEventListener('click', function () {
      parent1Input.value = 'Aa';
      parent2Input.value = 'Aa';
      calcNow();
    });
    root.querySelector('#ps-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ps-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'punnett-square-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
