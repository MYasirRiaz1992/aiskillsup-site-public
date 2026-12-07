(function () {
  'use strict';

  function roundNum(num) {
    return Math.round(num * 100) / 100;
  }

  function toTablespoons(amount, fromUnit) {
    var num = Number(amount);
    if (amount === '' || amount === null || isNaN(num) || num <= 0) {
      throw new Error('Amount must be a number above zero.');
    }
    if (fromUnit === 'tablespoons') { return num; }
    if (fromUnit === 'teaspoons') { return num / 3; }
    if (fromUnit === 'grams') { return num / 15; }
    throw new Error('Pick a unit from the list.');
  }

  function convertAll(amount, fromUnit) {
    var tbsp = toTablespoons(amount, fromUnit);
    return { tablespoons: roundNum(tbsp), teaspoons: roundNum(tbsp * 3), grams: roundNum(tbsp * 15) };
  }

  function convertSpice(amount, fromUnit, toUnit) {
    var all = convertAll(amount, fromUnit);
    if (toUnit === 'tablespoons') { return all.tablespoons; }
    if (toUnit === 'teaspoons') { return all.teaspoons; }
    if (toUnit === 'grams') { return all.grams; }
    throw new Error('Pick a unit from the list.');
  }

  function convertText(amount, fromUnit) {
    var outcome = convertAll(amount, fromUnit);
    var lines = [];
    lines.push('Tablespoons: ' + outcome.tablespoons + '.');
    lines.push('Teaspoons: ' + outcome.teaspoons + '.');
    lines.push('Grams: ' + outcome.grams + '.');
    lines.push('Rule used: 1 tablespoon equals 3 teaspoons, and 1 tablespoon equals 15 grams for ground spices.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundNum: roundNum, toTablespoons: toTablespoons, convertAll: convertAll, convertSpice: convertSpice, convertText: convertText };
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
    var top = Math.max(outcome.tablespoons, outcome.teaspoons, outcome.grams, 1);
    var rows = [
      { label: 'Tablespoons', num: outcome.tablespoons, max: top },
      { label: 'Teaspoons', num: outcome.teaspoons, max: top },
      { label: 'Grams', num: outcome.grams, max: top }
    ];
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'spice-converter-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'spice-converter-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'spice-converter-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="spice-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#spice-converter-amount');
    var fromInput = root.querySelector('#spice-converter-from');
    var result = root.querySelector('#spice-converter-result');
    var error = root.querySelector('#spice-converter-error');
    var status = root.querySelector('#spice-converter-status');
    var chart = root.querySelector('#spice-converter-chart');
    if (!amountInput || !fromInput || !result || !error || !status || !chart) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = convertAll(amountInput.value, fromInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = convertText(amountInput.value, fromInput.value);
      renderChart(chart, outcome);
      status.textContent = 'Spice converted.';
    }

    function clearAll() {
      amountInput.value = '';
      fromInput.value = 'tablespoons';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amountInput.focus();
    }

    amountInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#spice-converter-convert').addEventListener('click', convertNow);
    root.querySelector('#spice-converter-clear').addEventListener('click', clearAll);
    root.querySelector('#spice-converter-example').addEventListener('click', function () {
      amountInput.value = '1';
      fromInput.value = 'tablespoons';
      convertNow();
    });
    root.querySelector('#spice-converter-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#spice-converter-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'spice-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
