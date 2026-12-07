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

  var CONSTANTS = [
    ['speed of light', 'c', 299792458, 'metres per second', 1079252848.8, 'kilometres per hour'],
    ['Planck constant', 'h', 6.62607015e-34, 'joule seconds', 4.135667696e-15, 'electronvolt seconds'],
    ['gravitational constant', 'G', 6.6743e-11, 'cubic metres per kilogram per second squared', 6.6743e-8, 'cubic centimetres per gram per second squared'],
    ['Avogadro constant', 'NA', 6.02214076e23, 'per mole', 6.02214076e20, 'per millimole'],
    ['Boltzmann constant', 'k', 1.380649e-23, 'joules per kelvin', 8.617333262e-5, 'electronvolts per kelvin'],
    ['elementary charge', 'e', 1.602176634e-19, 'coulombs', 1, 'elementary charges'],
    ['electron mass', 'me', 9.1093837e-31, 'kilograms', 0.51099895, 'MeV per c squared'],
    ['proton mass', 'mp', 1.6726219e-27, 'kilograms', 938.27208816, 'MeV per c squared'],
    ['gas constant', 'R', 8.314462618, 'joules per mole kelvin', 0.082057366, 'litre atmospheres per mole kelvin'],
    ['standard gravity', 'g', 9.80665, 'metres per second squared', 32.1740486, 'feet per second squared'],
    ['vacuum permittivity', 'epsilon0', 8.8541878128e-12, 'farads per metre', 8.8541878128e-12, 'coulombs squared per newton square metre'],
    ['Stefan-Boltzmann constant', 'sigma', 5.670374419e-8, 'watts per square metre kelvin to the power 4', 5.670374419e-8, 'joules per second per square metre kelvin to the power 4']
  ];

  function calcConstants(queryText) {
    if (queryText === undefined || queryText === null) { throw new Error('Type a constant name or symbol.'); }
    var q = String(queryText).trim();
    if (q === '') { throw new Error('Type a constant name or symbol.'); }
    var found = null;
    var i;
    for (i = 0; i < CONSTANTS.length; i++) {
      if (CONSTANTS[i][1] === q) { found = CONSTANTS[i]; break; }
    }
    if (!found) {
      var low = q.toLowerCase();
      for (i = 0; i < CONSTANTS.length; i++) {
        if (CONSTANTS[i][0].toLowerCase() === low) { found = CONSTANTS[i]; break; }
      }
    }
    if (!found) {
      var low2 = q.toLowerCase();
      for (i = 0; i < CONSTANTS.length; i++) {
        if (CONSTANTS[i][1].toLowerCase() === low2) { found = CONSTANTS[i]; break; }
      }
    }
    if (!found) { throw new Error('That constant is not in this list. Try speed of light, Planck constant, gas constant or standard gravity.'); }
    return { name: found[0], symbol: found[1], amount: found[2], unit: found[3], altAmount: found[4], altUnit: found[5] };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Scientific constants reference results');
    lines.push('Constant: ' + outcome.name + ' (' + outcome.symbol + ')');
    lines.push('Value: ' + outcome.amount + ' ' + outcome.unit);
    lines.push('Also: ' + outcome.altAmount + ' ' + outcome.altUnit);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Value in main unit', num: Math.round(outcome.amount * 100) / 100 },
      { label: 'Value in other unit', num: Math.round(outcome.altAmount * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcConstants: calcConstants, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
    var root = document.querySelector('[data-tool-shell="scientific-constants-reference"]');
    if (!root) { return; }
    var queryInput = root.querySelector('#sr-query');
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
        outcome = calcConstants(queryInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Constant found.';
    }

    function clearAll() {
      queryInput.value = '';
      queryInput.focus();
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
      queryInput.value = 'speed of light';
      calcNow();
    });
    root.querySelector('#sr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'scientific-constants-reference-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
