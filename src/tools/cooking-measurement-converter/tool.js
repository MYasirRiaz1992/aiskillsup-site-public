(function () {
  'use strict';

  var UNIT_TO_ML = {
    cup: 236.59,
    tablespoon: 14.7868,
    teaspoon: 4.92892,
    millilitre: 1,
    litre: 1000
  };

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

  function calcCookingConversion(amountText, fromText, toText) {
    var amount = parseNum(amountText, 'Amount');
    if (fromText === undefined || fromText === null || String(fromText).trim() === '') {
      throw new Error('From unit is empty. Pick a unit.');
    }
    if (toText === undefined || toText === null || String(toText).trim() === '') {
      throw new Error('To unit is empty. Pick a unit.');
    }
    var fromUnit = String(fromText).trim().toLowerCase();
    var toUnit = String(toText).trim().toLowerCase();
    if (UNIT_TO_ML[fromUnit] === undefined) {
      throw new Error('Unknown from unit. Pick cup, tablespoon, teaspoon, millilitre or litre.');
    }
    if (UNIT_TO_ML[toUnit] === undefined) {
      throw new Error('Unknown to unit. Pick cup, tablespoon, teaspoon, millilitre or litre.');
    }
    var mlAmount = amount * UNIT_TO_ML[fromUnit];
    var converted = mlAmount / UNIT_TO_ML[toUnit];
    return { amount: amount, fromUnit: fromUnit, toUnit: toUnit, mlAmount: mlAmount, converted: converted };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Cooking measurement conversion');
    lines.push('Amount: ' + outcome.amount + ' ' + outcome.fromUnit + 's');
    lines.push('Converted amount: ' + outcome.converted.toFixed(2) + ' ' + outcome.toUnit + 's');
    lines.push('Amount in millilitres: ' + outcome.mlAmount.toFixed(2) + ' ml');
    lines.push('1 US cup equals 236.59 ml.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Converted amount', num: outcome.converted },
      { label: 'Amount in millilitres', num: outcome.mlAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCookingConversion: calcCookingConversion, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cooking-measurement-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#cm-amount');
    var fromInput = root.querySelector('#cm-from');
    var toInput = root.querySelector('#cm-to');
    var result = root.querySelector('#cm-result');
    var error = root.querySelector('#cm-error');
    var status = root.querySelector('#cm-status');
    var chart = root.querySelector('#cm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCookingConversion(amountInput.value, fromInput.value, toInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Conversion calculated.';
    }

    function clearAll() {
      amountInput.value = '';
      fromInput.value = 'cup';
      toInput.value = 'millilitre';
      amountInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#cm-calc').addEventListener('click', calcNow);
    root.querySelector('#cm-clear').addEventListener('click', clearAll);
    root.querySelector('#cm-example').addEventListener('click', function () {
      amountInput.value = '2';
      fromInput.value = 'cup';
      toInput.value = 'millilitre';
      calcNow();
    });
    root.querySelector('#cm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cooking-measurement-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
