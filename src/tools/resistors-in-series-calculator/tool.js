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

  function calcResistorsSeries(r1, r2, r3) {
    var first = parseNum(r1, 'First resistor in ohms');
    var second = parseNum(r2, 'Second resistor in ohms');
    var third = parseNum(r3, 'Third resistor in ohms');
    return { resistors: [first, second, third], total: first + second + third };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Resistors in series result');
    lines.push('Resistor 1: ' + outcome.resistors[0] + ' ohms');
    lines.push('Resistor 2: ' + outcome.resistors[1] + ' ohms');
    lines.push('Resistor 3: ' + outcome.resistors[2] + ' ohms');
    lines.push('Total series resistance: ' + outcome.total + ' ohms');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Resistor 1 in ohms', num: outcome.resistors[0] },
      { label: 'Resistor 2 in ohms', num: outcome.resistors[1] },
      { label: 'Resistor 3 in ohms', num: outcome.resistors[2] },
      { label: 'Total in ohms', num: outcome.total }
    ];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcResistorsSeries: calcResistorsSeries, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'rs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rs-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="resistors-in-series-calculator"]');
    if (!root) { return; }
    var r1Input = root.querySelector('#rs-r1');
    var r2Input = root.querySelector('#rs-r2');
    var r3Input = root.querySelector('#rs-r3');
    var result = root.querySelector('#rs-result');
    var error = root.querySelector('#rs-error');
    var status = root.querySelector('#rs-status');
    var chart = root.querySelector('#rs-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcResistorsSeries(r1Input.value, r2Input.value, r3Input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Total series resistance worked out.';
    }

    function clearAll() {
      r1Input.value = '';
      r2Input.value = '';
      r3Input.value = '';
      r1Input.focus();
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

    root.querySelector('#rs-calc').addEventListener('click', calcNow);
    root.querySelector('#rs-clear').addEventListener('click', clearAll);
    root.querySelector('#rs-example').addEventListener('click', function () {
      r1Input.value = '100';
      r2Input.value = '200';
      r3Input.value = '300';
      calcNow();
    });
    root.querySelector('#rs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'resistors-in-series-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
