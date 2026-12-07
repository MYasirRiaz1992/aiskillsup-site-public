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

  var ELEMENTS = [
    [1, 'H', 'Hydrogen', 1.008], [2, 'He', 'Helium', 4.003], [3, 'Li', 'Lithium', 6.94],
    [4, 'Be', 'Beryllium', 9.012], [5, 'B', 'Boron', 10.81], [6, 'C', 'Carbon', 12.011],
    [7, 'N', 'Nitrogen', 14.007], [8, 'O', 'Oxygen', 15.999], [9, 'F', 'Fluorine', 18.998],
    [10, 'Ne', 'Neon', 20.18], [11, 'Na', 'Sodium', 22.99], [12, 'Mg', 'Magnesium', 24.305],
    [13, 'Al', 'Aluminium', 26.982], [14, 'Si', 'Silicon', 28.085], [15, 'P', 'Phosphorus', 30.974],
    [16, 'S', 'Sulfur', 32.06], [17, 'Cl', 'Chlorine', 35.45], [18, 'Ar', 'Argon', 39.948],
    [19, 'K', 'Potassium', 39.098], [20, 'Ca', 'Calcium', 40.078], [21, 'Sc', 'Scandium', 44.956],
    [22, 'Ti', 'Titanium', 47.867], [23, 'V', 'Vanadium', 50.942], [24, 'Cr', 'Chromium', 51.996],
    [25, 'Mn', 'Manganese', 54.938], [26, 'Fe', 'Iron', 55.845], [27, 'Co', 'Cobalt', 58.933],
    [28, 'Ni', 'Nickel', 58.693], [29, 'Cu', 'Copper', 63.546], [30, 'Zn', 'Zinc', 65.38],
    [35, 'Br', 'Bromine', 79.904], [47, 'Ag', 'Silver', 107.868], [53, 'I', 'Iodine', 126.904],
    [56, 'Ba', 'Barium', 137.327], [78, 'Pt', 'Platinum', 195.084], [79, 'Au', 'Gold', 196.967],
    [80, 'Hg', 'Mercury', 200.59], [82, 'Pb', 'Lead', 207.2]
  ];

  function calcPeriodic(queryText) {
    if (queryText === undefined || queryText === null) { throw new Error('Type an element symbol or atomic number.'); }
    var q = String(queryText).trim();
    if (q === '') { throw new Error('Type an element symbol or atomic number.'); }
    var found = null;
    var i;
    var asNum = Number(q);
    if (!isNaN(asNum) && asNum > 0 && Math.floor(asNum) === asNum) {
      for (i = 0; i < ELEMENTS.length; i++) {
        if (ELEMENTS[i][0] === asNum) { found = ELEMENTS[i]; break; }
      }
    } else {
      var sym = q.charAt(0).toUpperCase() + q.slice(1).toLowerCase();
      for (i = 0; i < ELEMENTS.length; i++) {
        if (ELEMENTS[i][1] === sym) { found = ELEMENTS[i]; break; }
      }
    }
    if (!found) { throw new Error('That element is not in this table. Try one of the first 38 elements, such as H, C, O, Fe or Au.'); }
    return { number: found[0], symbol: found[1], name: found[2], mass: found[3] };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Periodic table lookup results');
    lines.push('Name: ' + outcome.name);
    lines.push('Symbol: ' + outcome.symbol);
    lines.push('Atomic number: ' + outcome.number);
    lines.push('Atomic mass: ' + outcome.mass.toFixed(3));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Atomic number', num: Math.round(outcome.number * 100) / 100 },
      { label: 'Atomic mass', num: Math.round(outcome.mass * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcPeriodic: calcPeriodic, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'pt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="periodic-table"]');
    if (!root) { return; }
    var queryInput = root.querySelector('#pt-query');
    var result = root.querySelector('#pt-result');
    var error = root.querySelector('#pt-error');
    var status = root.querySelector('#pt-status');
    var chart = root.querySelector('#pt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcPeriodic(queryInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Element found.';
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

    root.querySelector('#pt-calc').addEventListener('click', calcNow);
    root.querySelector('#pt-clear').addEventListener('click', clearAll);
    root.querySelector('#pt-example').addEventListener('click', function () {
      queryInput.value = 'H';
      calcNow();
    });
    root.querySelector('#pt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'periodic-table-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
