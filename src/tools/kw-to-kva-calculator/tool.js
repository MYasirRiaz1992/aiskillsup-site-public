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

  function parseKnown(raw, label) {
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

  function parsePf(raw, label) {
    var num = parseNum(raw, label);
    if (num > 1) {
      throw new Error(label + ' must be 1 or less. Type a number from 0 to 1.');
    }
    return num;
  }

  function calcKwToKva(kwText, pfText) {
    var kw = parseNum(kwText, 'Real power in kilowatts');
    var pf = parsePf(pfText, 'Power factor');
    var kva = kw / pf;
    return { kw: kw, pf: pf, kva: kva };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('kW to kVA result');
    lines.push('Real power: ' + outcome.kw.toFixed(2) + ' kW');
    lines.push('Power factor: ' + outcome.pf.toFixed(2));
    lines.push('Apparent power: ' + outcome.kva.toFixed(2) + ' kVA');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Real power in kW', num: outcome.kw },
      { label: 'Apparent power in kVA', num: outcome.kva }
    ];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcKwToKva: calcKwToKva, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseKnown: parseKnown };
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
      row.setAttribute('class', 'kw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'kw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'kw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="kw-to-kva-calculator"]');
    if (!root) { return; }
    var kwInput = root.querySelector('#kw-kw');
    var pfInput = root.querySelector('#kw-pf');
    var result = root.querySelector('#kw-result');
    var error = root.querySelector('#kw-error');
    var status = root.querySelector('#kw-status');
    var chart = root.querySelector('#kw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcKwToKva(kwInput.value, pfInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'kVA worked out.';
    }

    function clearAll() {
      kwInput.value = '';
      pfInput.value = '';
      kwInput.focus();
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

    root.querySelector('#kw-calc').addEventListener('click', calcNow);
    root.querySelector('#kw-clear').addEventListener('click', clearAll);
    root.querySelector('#kw-example').addEventListener('click', function () {
      kwInput.value = '5';
      pfInput.value = '0.8';
      calcNow();
    });
    root.querySelector('#kw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#kw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'kw-to-kva-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
