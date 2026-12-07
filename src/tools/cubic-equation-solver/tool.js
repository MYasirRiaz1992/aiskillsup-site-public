(function () {
  'use strict';

  function plugIn(a, b, c, d, x) {
    return a * x * x * x + b * x * x + c * x + d;
  }

  function solveCubic(a, b, c, d) {
    var an = Number(a);
    var bn = Number(b);
    var cn = Number(c);
    var dn = Number(d);
    if (!isFinite(an) || !isFinite(bn) || !isFinite(cn) || !isFinite(dn)) {
      throw new Error('Enter all four coefficients as numbers.');
    }
    if (an === 0) {
      throw new Error('Coefficient a must not be zero, or the equation is not cubic.');
    }
    var shift = bn / an;
    var p = (cn / an) - (shift * shift) / 3;
    var q = (2 * shift * shift * shift) / 27 - (shift * cn / an) / 3 + (dn / an);
    var roots = [];
    if (Math.abs(p) < 1e-12 && Math.abs(q) < 1e-12) {
      roots.push(-shift / 3);
    } else {
      var disc = (q / 2) * (q / 2) + (p / 3) * (p / 3) * (p / 3);
      if (disc > 0) {
        var sq = Math.sqrt(disc);
        var u = Math.cbrt(-q / 2 + sq);
        var v = Math.cbrt(-q / 2 - sq);
        roots.push(u + v - shift / 3);
      } else {
        var m = 2 * Math.sqrt(-p / 3);
        var arg = (3 * q) / (2 * p) * Math.sqrt(-3 / p);
        if (arg > 1) { arg = 1; }
        if (arg < -1) { arg = -1; }
        var theta = Math.acos(arg);
        for (var k = 0; k < 3; k++) {
          roots.push(m * Math.cos((theta + 2 * k * Math.PI) / 3) - shift / 3);
        }
      }
    }
    roots.sort(function (x, y) { return x - y; });
    var cleaned = [];
    for (var i = 0; i < roots.length; i++) {
      var r = roots[i];
      if (Math.abs(r) < 1e-12) { r = 0; }
      if (cleaned.length === 0 || Math.abs(r - cleaned[cleaned.length - 1]) > 1e-9) {
        cleaned.push(r);
      }
    }
    var checks = [];
    for (var j = 0; j < cleaned.length; j++) {
      checks.push({ root: cleaned[j], residual: Math.abs(plugIn(an, bn, cn, dn, cleaned[j])) });
    }
    return { roots: cleaned, checks: checks };
  }

  function formatRoots(a, b, c, d, solved) {
    var lines = [];
    lines.push('Equation: ' + a + 'x^3 + ' + b + 'x^2 + ' + c + 'x + ' + d + ' = 0');
    lines.push('Real roots found: ' + solved.roots.length + '.');
    for (var i = 0; i < solved.checks.length; i++) {
      var item = solved.checks[i];
      lines.push('Root ' + (i + 1) + ': x = ' + item.root.toFixed(4) + ' (check: ' + item.residual.toExponential(2) + ' when put back in).');
    }
    if (solved.roots.length === 1) {
      lines.push('The other two roots are not real numbers.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveCubic: solveCubic, plugIn: plugIn, formatRoots: formatRoots };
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

  function drawChart(chartEl, roots) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var max = 1;
    for (var i = 0; i < roots.length; i++) {
      if (Math.abs(roots[i]) > max) { max = Math.abs(roots[i]); }
    }
    for (var j = 0; j < roots.length; j++) {
      var row = document.createElement('div');
      row.setAttribute('class', 'tool-bar-row');
      var label = document.createElement('span');
      label.textContent = 'Root ' + (j + 1) + ': x = ' + roots[j].toFixed(4);
      var bar = document.createElement('div');
      bar.setAttribute('class', 'tool-bar');
      bar.style.width = Math.max(2, Math.round(Math.abs(roots[j]) / max * 100)) + '%';
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="cubic-equation-solver"]');
    if (!root) { return; }
    var inputA = root.querySelector('#ce-a');
    var inputB = root.querySelector('#ce-b');
    var inputC = root.querySelector('#ce-c');
    var inputD = root.querySelector('#ce-d');
    var result = root.querySelector('#ce-result');
    var error = root.querySelector('#ce-error');
    var status = root.querySelector('#ce-status');
    var chart = root.querySelector('#ce-chart');
    if (!inputA || !inputB || !inputC || !inputD || !result || !error || !status || !chart) { return; }

    function solveNow() {
      error.textContent = '';
      status.textContent = '';
      var solved;
      try {
        solved = solveCubic(inputA.value, inputB.value, inputC.value, inputD.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (chart.firstChild) { chart.removeChild(chart.firstChild); }
        return;
      }
      result.textContent = formatRoots(inputA.value, inputB.value, inputC.value, inputD.value, solved);
      drawChart(chart, solved.roots);
      status.textContent = solved.roots.length + ' real root' + (solved.roots.length === 1 ? '' : 's') + ' found.';
    }

    function clearAll() {
      inputA.value = '';
      inputB.value = '';
      inputC.value = '';
      inputD.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      inputA.focus();
    }

    inputA.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ce-solve').addEventListener('click', solveNow);
    root.querySelector('#ce-clear').addEventListener('click', clearAll);
    root.querySelector('#ce-example').addEventListener('click', function () {
      inputA.value = '1';
      inputB.value = '-6';
      inputC.value = '11';
      inputD.value = '-6';
      solveNow();
    });
    root.querySelector('#ce-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ce-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cubic-equation-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
