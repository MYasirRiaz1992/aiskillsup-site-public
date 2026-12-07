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

  function gcdInt(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a === 0 ? 1 : a;
  }

  function fNorm(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = gcdInt(n, d);
    return [n / g, d / g];
  }

  function fAdd(a, b) { return fNorm(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
  function fSub(a, b) { return fNorm(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function fMul(a, b) { return fNorm(a[0] * b[0], a[1] * b[1]); }
  function fDiv(a, b) { return fNorm(a[0] * b[1], a[1] * b[0]); }

  function parseFormula3(formula) {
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

  function calcBalance(reactantsText, productsText) {
    function splitCompounds(text, label) {
      if (text === undefined || text === null) { throw new Error(label + ' are empty. Type the compounds.'); }
      var parts = String(text).split('+');
      var out = [];
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i].trim();
        if (p === '') { continue; }
        var k = 0;
        while (k < p.length && p.charAt(k) >= '0' && p.charAt(k) <= '9') { k++; }
        p = p.slice(k).trim();
        if (p === '') { throw new Error('Type a compound for ' + label + '.'); }
        out.push(p);
      }
      if (out.length === 0) { throw new Error(label + ' are empty. Type the compounds.'); }
      return out;
    }
    var reactants = splitCompounds(reactantsText, 'Reactants');
    var products = splitCompounds(productsText, 'Products');
    var compounds = reactants.concat(products);
    var counts = [];
    var ci;
    for (ci = 0; ci < compounds.length; ci++) { counts.push(parseFormula3(compounds[ci])); }
    var elements = [];
    var ei;
    for (ei = 0; ei < counts.length; ei++) {
      for (var sym in counts[ei]) {
        if (elements.indexOf(sym) === -1) { elements.push(sym); }
      }
    }
    var rows = elements.length;
    var cols = compounds.length;
    var mat = [];
    var r;
    var c;
    for (r = 0; r < rows; r++) {
      mat.push([]);
      for (c = 0; c < cols; c++) {
        var v = counts[c][elements[r]] || 0;
        if (c >= reactants.length) { v = -v; }
        mat[r].push([v, 1]);
      }
    }
    var pivots = [];
    var pr = 0;
    for (c = 0; c < cols && pr < rows; c++) {
      var piv = -1;
      for (var i2 = pr; i2 < rows; i2++) {
        if (mat[i2][c][0] !== 0) { piv = i2; break; }
      }
      if (piv === -1) { continue; }
      var tmp = mat[pr];
      mat[pr] = mat[piv];
      mat[piv] = tmp;
      var div = mat[pr][c];
      for (var j = c; j < cols; j++) { mat[pr][j] = fDiv(mat[pr][j], div); }
      for (var k2 = 0; k2 < rows; k2++) {
        if (k2 !== pr && mat[k2][c][0] !== 0) {
          var factor = mat[k2][c];
          for (var j2 = c; j2 < cols; j2++) {
            mat[k2][j2] = fSub(mat[k2][j2], fMul(factor, mat[pr][j2]));
          }
        }
      }
      pivots.push(c);
      pr++;
    }
    var freeCols = [];
    for (c = 0; c < cols; c++) {
      if (pivots.indexOf(c) === -1) { freeCols.push(c); }
    }
    if (freeCols.length === 0) { throw new Error('This equation cannot be balanced. Check the reactants and products.'); }
    var x = [];
    for (c = 0; c < cols; c++) { x.push([0, 1]); }
    var f;
    for (f = 0; f < freeCols.length; f++) { x[freeCols[f]] = [1, 1]; }
    for (var p = 0; p < pivots.length; p++) {
      var rowIdx = p;
      var pc = pivots[p];
      var sum = [0, 1];
      for (f = 0; f < freeCols.length; f++) {
        sum = fAdd(sum, fMul(mat[rowIdx][freeCols[f]], x[freeCols[f]]));
      }
      x[pc] = fNorm(-sum[0], sum[1]);
    }
    var lcm = 1;
    for (c = 0; c < cols; c++) { lcm = lcm * x[c][1] / gcdInt(lcm, x[c][1]); }
    var coeffs = [];
    for (c = 0; c < cols; c++) { coeffs.push(x[c][0] * lcm / x[c][1]); }
    for (c = 0; c < cols; c++) {
      if (coeffs[c] <= 0) { throw new Error('This equation cannot be balanced. Check the reactants and products.'); }
    }
    var g = 0;
    for (c = 0; c < cols; c++) { g = gcdInt(g, coeffs[c]); }
    for (c = 0; c < cols; c++) { coeffs[c] = coeffs[c] / g; }
    var leftParts = [];
    var rightParts = [];
    for (c = 0; c < cols; c++) {
      var part = (coeffs[c] === 1 ? '' : String(coeffs[c])) + compounds[c];
      if (c < reactants.length) { leftParts.push(part); } else { rightParts.push(part); }
    }
    var balanced = leftParts.join(' + ') + ' -> ' + rightParts.join(' + ');
    var sum2 = 0;
    for (c = 0; c < cols; c++) { sum2 += coeffs[c]; }
    return { reactants: reactantsText, products: productsText, balanced: balanced, coefficients: coeffs, firstCoefficient: coeffs[0], coefficientSum: sum2, reactantCount: reactants.length, productCount: products.length };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Chemical equation balancer results (the same number of each atom sits on both sides)');
    lines.push('Reactants: ' + outcome.reactants);
    lines.push('Products: ' + outcome.products);
    lines.push('Balanced equation: ' + outcome.balanced);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Reactant compounds', num: Math.round(outcome.reactantCount * 100) / 100 },
      { label: 'Product compounds', num: Math.round(outcome.productCount * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBalance: calcBalance, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'cb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="chemical-equation-balancer"]');
    if (!root) { return; }
    var reactantsInput = root.querySelector('#cb-reactants');
    var productsInput = root.querySelector('#cb-products');
    var result = root.querySelector('#cb-result');
    var error = root.querySelector('#cb-error');
    var status = root.querySelector('#cb-status');
    var chart = root.querySelector('#cb-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBalance(reactantsInput.value, productsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Equation balanced.';
    }

    function clearAll() {
      reactantsInput.value = '';
      productsInput.value = '';
      reactantsInput.focus();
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

    root.querySelector('#cb-calc').addEventListener('click', calcNow);
    root.querySelector('#cb-clear').addEventListener('click', clearAll);
    root.querySelector('#cb-example').addEventListener('click', function () {
      reactantsInput.value = 'H2 + O2';
      productsInput.value = 'H2O';
      calcNow();
    });
    root.querySelector('#cb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'chemical-equation-balancer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
