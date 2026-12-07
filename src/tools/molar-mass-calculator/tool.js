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

  var ELEMENT_MASS = { H: 1.008, He: 4.003, Li: 6.94, Be: 9.012, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Ne: 20.18, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.948, K: 39.098, Ca: 40.078, Sc: 44.956, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Br: 79.904, Ag: 107.868, I: 126.904, Ba: 137.327, Pt: 195.084, Au: 196.967, Hg: 200.59, Pb: 207.2 };

  function parseFormula(formula) {
    var clean = '';
    for (var s = 0; s < formula.length; s++) {
      if (formula.charAt(s) !== ' ') { clean += formula.charAt(s); }
    }
    if (clean === '') { throw new Error('Type a chemical formula.'); }
    var stack = [{}];
    var i = 0;
    while (i < clean.length) {
      var ch = clean.charAt(i);
      if (ch === '(') {
        stack.push({});
        i++;
      } else if (ch === ')') {
        i++;
        var num = '';
        while (i < clean.length && clean.charAt(i) >= '0' && clean.charAt(i) <= '9') { num += clean.charAt(i); i++; }
        var mult = num === '' ? 1 : parseInt(num, 10);
        var group = stack.pop();
        if (stack.length === 0) { throw new Error('The brackets do not match. Check the formula.'); }
        var top = stack[stack.length - 1];
        for (var sym in group) { top[sym] = (top[sym] || 0) + group[sym] * mult; }
      } else if (ch >= 'A' && ch <= 'Z') {
        var sym2 = ch;
        i++;
        if (i < clean.length && clean.charAt(i) >= 'a' && clean.charAt(i) <= 'z') { sym2 += clean.charAt(i); i++; }
        var num2 = '';
        while (i < clean.length && clean.charAt(i) >= '0' && clean.charAt(i) <= '9') { num2 += clean.charAt(i); i++; }
        var c = num2 === '' ? 1 : parseInt(num2, 10);
        var top2 = stack[stack.length - 1];
        top2[sym2] = (top2[sym2] || 0) + c;
      } else if (ch >= '0' && ch <= '9') {
        throw new Error('A number must follow an element or a bracket. Check the formula.');
      } else {
        throw new Error('The formula has a character the tool does not understand: ' + ch);
      }
    }
    if (stack.length !== 1) { throw new Error('The brackets do not match. Check the formula.'); }
    return stack[0];
  }

  function calcMolarMass(formulaText) {
    if (formulaText === undefined || formulaText === null) { throw new Error('Type a chemical formula.'); }
    var formula = String(formulaText).trim();
    if (formula === '') { throw new Error('Type a chemical formula.'); }
    var counts = parseFormula(formula);
    var mass = 0;
    var atoms = 0;
    for (var sym in counts) {
      if (!(sym in ELEMENT_MASS)) { throw new Error('The element ' + sym + ' is not in this table. Try common elements such as H, C, N, O, Na, Cl, Ca or Fe.'); }
      mass += ELEMENT_MASS[sym] * counts[sym];
      atoms += counts[sym];
    }
    return { formula: formula, mass: mass, atoms: atoms };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Molar mass calculator results (molar mass equals the sum of the atomic masses in the formula)');
    lines.push('Formula: ' + outcome.formula);
    lines.push('Molar mass: ' + outcome.mass.toFixed(3) + ' grams per mole');
    lines.push('Atoms in one molecule: ' + outcome.atoms);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Molar mass in grams per mole', num: Math.round(outcome.mass * 100) / 100 },
      { label: 'Number of atoms', num: Math.round(outcome.atoms * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMolarMass: calcMolarMass, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'mm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="molar-mass-calculator"]');
    if (!root) { return; }
    var formulaInput = root.querySelector('#mm-formula');
    var result = root.querySelector('#mm-result');
    var error = root.querySelector('#mm-error');
    var status = root.querySelector('#mm-status');
    var chart = root.querySelector('#mm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMolarMass(formulaInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Molar mass worked out.';
    }

    function clearAll() {
      formulaInput.value = '';
      formulaInput.focus();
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

    root.querySelector('#mm-calc').addEventListener('click', calcNow);
    root.querySelector('#mm-clear').addEventListener('click', clearAll);
    root.querySelector('#mm-example').addEventListener('click', function () {
      formulaInput.value = 'H2O';
      calcNow();
    });
    root.querySelector('#mm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'molar-mass-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
