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

  function parseZeroOk(raw, label) {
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

  function parseCode(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a 3 digit code.');
    }
    var text = String(raw).trim();
    if (!/^\d{3}$/.test(text)) {
      throw new Error(label + ' must be exactly 3 digits. Type a 3 digit code.');
    }
    return text;
  }

  function calcSmdResistorCode(codeText) {
    var code = parseCode(codeText, 'Resistor code');
    var firstTwo = Number(code.charAt(0) + code.charAt(1));
    var zeros = Number(code.charAt(2));
    var ohmsNum = firstTwo * Math.pow(10, zeros);
    var kohmsNum = ohmsNum / 1000;
    var mohmsNum = ohmsNum / 1000000;
    return { code: code, ohms: ohmsNum, kohms: kohmsNum, mohms: mohmsNum };
  }

  function fmtNum(num) {
    if (num >= 1 && num === Math.floor(num)) { return String(num); }
    var text = num.toFixed(4);
    while (text.charAt(text.length - 1) === '0') { text = text.slice(0, -1); }
    if (text.charAt(text.length - 1) === '.') { text = text.slice(0, -1); }
    return text;
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('SMD resistor code results (first two digits are the digits, third digit is the count of zeros, result in ohms)');
    lines.push('Code: ' + outcome.code);
    lines.push('Resistance: ' + fmtNum(outcome.ohms) + ' ohms');
    lines.push('Resistance: ' + fmtNum(outcome.kohms) + ' k ohms');
    lines.push('Resistance: ' + fmtNum(outcome.mohms) + ' M ohms');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Resistance in ohms', num: outcome.ohms },
      { label: 'Resistance in kilohms', num: outcome.kohms }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcSmdResistorCode: calcSmdResistorCode, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseZeroOk: parseZeroOk };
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
      row.setAttribute('class', 'sr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="smd-resistor-code-calculator"]');
    if (!root) { return; }
    var codeInput = root.querySelector('#sr-code');
    var result = root.querySelector('#sr-result');
    var error = root.querySelector('#sr-error');
    var status = root.querySelector('#sr-status');
    var chart = root.querySelector('#sr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcSmdResistorCode(codeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Resistor value worked out.';
    }

    function clearAll() {
      codeInput.value = '';
      codeInput.focus();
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

    root.querySelector('#sr-calc').addEventListener('click', calcNow);
    root.querySelector('#sr-clear').addEventListener('click', clearAll);
    root.querySelector('#sr-example').addEventListener('click', function () {
      codeInput.value = '103';
      calcNow();
    });
    root.querySelector('#sr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'smd-resistor-code-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
