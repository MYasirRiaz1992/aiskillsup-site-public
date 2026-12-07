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

  function calcA1C(a1cText) {
    var a1c = parseNum(a1cText, 'A1C in percent');
    var eagMgdl = 28.7 * a1c - 46.7;
    var eagMmol = eagMgdl / 18;
    return { a1c: a1c, eagMgdl: eagMgdl, eagMmol: eagMmol };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('A1C to estimated average glucose');
    lines.push('A1C: ' + outcome.a1c + ' percent');
    lines.push('Estimated average glucose: ' + outcome.eagMgdl.toFixed(1) + ' mg per dL');
    lines.push('Estimated average glucose: ' + outcome.eagMmol.toFixed(1) + ' mmol per L');
    lines.push('The formula is eAG equals 28.7 times A1C minus 46.7.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'eAG in mg per dL', num: Math.round(outcome.eagMgdl * 10) / 10 },
      { label: 'eAG in mmol per L', num: Math.round(outcome.eagMmol * 10) / 10 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcA1C: calcA1C, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'a1-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'a1-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'a1-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="a1c-to-average-glucose-converter"]');
    if (!root) { return; }
    var a1cInput = root.querySelector('#a1-a1c');
    var result = root.querySelector('#a1-result');
    var error = root.querySelector('#a1-error');
    var status = root.querySelector('#a1-status');
    var chart = root.querySelector('#a1-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcA1C(a1cInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Average glucose calculated.';
    }

    function clearAll() {
      a1cInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      a1cInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#a1-calc').addEventListener('click', calcNow);
    root.querySelector('#a1-clear').addEventListener('click', clearAll);
    root.querySelector('#a1-example').addEventListener('click', function () {
      a1cInput.value = '7.0';
      calcNow();
    });
    root.querySelector('#a1-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#a1-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'a1c-to-average-glucose-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
