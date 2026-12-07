(function () {
  'use strict';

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

  function calcImpedance(resistanceText, xlText, xcText) {
    var resistance = parseZeroOk(resistanceText, 'Resistance in ohms');
    var xl = parseZeroOk(xlText, 'Inductive reactance in ohms');
    var xc = parseZeroOk(xcText, 'Capacitive reactance in ohms');
    var diff = xl - xc;
    var impedance = Math.sqrt(resistance * resistance + diff * diff);
    return { resistance: resistance, xl: xl, xc: xc, impedance: impedance };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Impedance results (Z equals the square root of R squared plus XL minus XC squared)');
    lines.push('Resistance: ' + outcome.resistance.toFixed(2) + ' ohms');
    lines.push('Inductive reactance: ' + outcome.xl.toFixed(2) + ' ohms');
    lines.push('Capacitive reactance: ' + outcome.xc.toFixed(2) + ' ohms');
    lines.push('Impedance: ' + outcome.impedance.toFixed(2) + ' ohms');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Impedance in ohms', num: outcome.impedance },
      { label: 'Resistance in ohms', num: outcome.resistance }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcImpedance: calcImpedance, resultText: resultText, chartRows: chartRows, parseZeroOk: parseZeroOk };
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
      row.setAttribute('class', 'im-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'im-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'im-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="impedance-calculator"]');
    if (!root) { return; }
    var resInput = root.querySelector('#im-res');
    var xlInput = root.querySelector('#im-xl');
    var xcInput = root.querySelector('#im-xc');
    var result = root.querySelector('#im-result');
    var error = root.querySelector('#im-error');
    var status = root.querySelector('#im-status');
    var chart = root.querySelector('#im-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcImpedance(resInput.value, xlInput.value, xcInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Impedance worked out.';
    }

    function clearAll() {
      resInput.value = '';
      xlInput.value = '';
      xcInput.value = '';
      resInput.focus();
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

    root.querySelector('#im-calc').addEventListener('click', calcNow);
    root.querySelector('#im-clear').addEventListener('click', clearAll);
    root.querySelector('#im-example').addEventListener('click', function () {
      resInput.value = '100';
      xlInput.value = '50';
      xcInput.value = '20';
      calcNow();
    });
    root.querySelector('#im-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#im-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'impedance-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
