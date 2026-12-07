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

  function calcVoltageDrop(current, length, sizeMm2) {
    var currNum = parseNum(current, 'Current in amps');
    var lenNum = parseNum(length, 'Cable length in metres');
    var sizeNum = parseNum(sizeMm2, 'Cable size in square mm');
    var drop = 2 * currNum * 0.0172 * lenNum / sizeNum;
    var pct230 = drop / 230 * 100;
    return { current: currNum, length: lenNum, size: sizeNum, drop: drop, pct230: pct230 };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Voltage drop results');
    lines.push('Current: ' + outcome.current.toFixed(2) + ' A');
    lines.push('Cable length: ' + outcome.length.toFixed(2) + ' m');
    lines.push('Cable size: ' + outcome.size.toFixed(2) + ' square mm');
    lines.push('Voltage drop: ' + outcome.drop.toFixed(2) + ' V');
    lines.push('Share of 230 V: ' + outcome.pct230.toFixed(2) + ' percent');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Voltage drop in volts', num: outcome.drop },
      { label: 'Share of 230 V in percent', num: outcome.pct230 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcVoltageDrop: calcVoltageDrop, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'vd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="voltage-drop-calculator"]');
    if (!root) { return; }
    var currentInput = root.querySelector('#vd-current');
    var lengthInput = root.querySelector('#vd-length');
    var sizeInput = root.querySelector('#vd-size');
    var result = root.querySelector('#vd-result');
    var error = root.querySelector('#vd-error');
    var status = root.querySelector('#vd-status');
    var chart = root.querySelector('#vd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcVoltageDrop(currentInput.value, lengthInput.value, sizeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Voltage drop worked out.';
    }

    function clearAll() {
      currentInput.value = '';
      lengthInput.value = '';
      sizeInput.value = '';
      currentInput.focus();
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

    root.querySelector('#vd-calc').addEventListener('click', calcNow);
    root.querySelector('#vd-clear').addEventListener('click', clearAll);
    root.querySelector('#vd-example').addEventListener('click', function () {
      currentInput.value = '10';
      lengthInput.value = '50';
      sizeInput.value = '2.5';
      calcNow();
    });
    root.querySelector('#vd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'voltage-drop-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
