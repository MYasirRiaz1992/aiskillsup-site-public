(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function formatNum(num) {
    var rounded = round4(num);
    if (rounded === 0) { rounded = 0; }
    return String(rounded);
  }

  // Binomial coefficient n choose k, worked out with a product so the
  // numbers stay small and exact for n up to 10.
  function binom(n, k) {
    if (k < 0 || k > n) { return 0; }
    if (k > n - k) { k = n - k; }
    var out = 1;
    for (var i = 1; i <= k; i++) {
      out = out * (n - k + i) / i;
    }
    return Math.round(out);
  }

  function validateInputs(a, b, n) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a)) {
      throw new Error('a must be a number.');
    }
    if (typeof b !== 'number' || isNaN(b) || !isFinite(b)) {
      throw new Error('b must be a number.');
    }
    if (typeof n !== 'number' || isNaN(n) || !isFinite(n) || n % 1 !== 0) {
      throw new Error('n must be a whole number.');
    }
    if (n < 0 || n > 10) {
      throw new Error('n must be from 0 to 10.');
    }
  }

  // Expands (a x + b) to the power n. Each term comes from the binomial
  // theorem: the kth term is C(n, k) times a to the power n minus k, times
  // b to the power k, times x to the power n minus k.
  function expand(a, b, n) {
    validateInputs(a, b, n);
    var terms = [];
    for (var k = 0; k <= n; k++) {
      var coeff = binom(n, k) * Math.pow(a, n - k) * Math.pow(b, k);
      var power = n - k;
      var xPart = '';
      if (power === 1) { xPart = 'x'; }
      else if (power > 1) { xPart = 'x^' + power; }
      terms.push({ k: k, coefficient: coeff, power: power, xPart: xPart });
    }
    var kept = [];
    for (var t = 0; t < terms.length; t++) {
      if (Math.abs(terms[t].coefficient) > 1e-12) { kept.push(terms[t]); }
    }
    if (kept.length === 0) {
      return { terms: terms, kept: kept, text: '0' };
    }
    var text = '';
    for (var s = 0; s < kept.length; s++) {
      var term = kept[s];
      var absCoeff = Math.abs(term.coefficient);
      var body = '';
      if (term.xPart === '') { body = formatNum(absCoeff); }
      else if (absCoeff === 1) { body = term.xPart; }
      else { body = formatNum(absCoeff) + term.xPart; }
      if (s === 0) {
        text = term.coefficient < 0 ? '-' + body : body;
      } else {
        text = text + (term.coefficient < 0 ? ' - ' : ' + ') + body;
      }
    }
    return { terms: terms, kept: kept, text: text };
  }

  function resultText(a, b, n) {
    var out = expand(a, b, n);
    var aText = a === 1 ? '' : (a === -1 ? '-' : formatNum(a));
    var bText = b < 0 ? ' - ' + formatNum(-b) : ' + ' + formatNum(b);
    return '(' + aText + 'x' + bText + ')^' + n + ' = ' + out.text + '.';
  }

  function expansionVisual(a, b, n) {
    var out;
    try { out = expand(a, b, n); } catch (e) { return null; }
    var rows = [];
    for (var i = 0; i < out.terms.length; i++) {
      var term = out.terms[i];
      var termText;
      if (Math.abs(term.coefficient) <= 1e-12) {
        termText = '0';
      } else {
        var absCoeff = Math.abs(term.coefficient);
        var body = '';
        if (term.xPart === '') { body = formatNum(absCoeff); }
        else if (absCoeff === 1) { body = term.xPart; }
        else { body = formatNum(absCoeff) + term.xPart; }
        termText = (term.coefficient < 0 ? '-' : '') + body;
      }
      rows.push({
        k: term.k,
        coefficient: formatNum(term.coefficient),
        term: termText
      });
    }
    return { rows: rows, text: resultText(a, b, n) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { binom: binom, expand: expand, resultText: resultText, expansionVisual: expansionVisual };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="binomial-expansion-calculator"]');
    if (!root) { return; }
    var aInput = root.querySelector('#be-a');
    var bInput = root.querySelector('#be-b');
    var nInput = root.querySelector('#be-n');
    var result = root.querySelector('#be-result');
    var error = root.querySelector('#be-error');
    var status = root.querySelector('#be-status');
    var visualEmpty = root.querySelector('#be-visual-empty');
    var visualContent = root.querySelector('#be-visual-content');
    var visualText = root.querySelector('#be-visual-text');
    var visualTable = root.querySelector('#be-visual-table');
    if (!aInput || !bInput || !nInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualTable) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualTable.firstChild) { visualTable.removeChild(visualTable.firstChild); }
      var table = document.createElement('table');
      var headRow = document.createElement('tr');
      var headK = document.createElement('th');
      headK.textContent = 'Term';
      headRow.appendChild(headK);
      var headCoeff = document.createElement('th');
      headCoeff.textContent = 'Coefficient';
      headRow.appendChild(headCoeff);
      var headTerm = document.createElement('th');
      headTerm.textContent = 'Term in the expansion';
      headRow.appendChild(headTerm);
      table.appendChild(headRow);
      data.rows.forEach(function (row) {
        var tr = document.createElement('tr');
        var tdK = document.createElement('td');
        tdK.textContent = 'k = ' + row.k;
        tr.appendChild(tdK);
        var tdCoeff = document.createElement('td');
        tdCoeff.textContent = row.coefficient;
        tr.appendChild(tdCoeff);
        var tdTerm = document.createElement('td');
        tdTerm.textContent = row.term;
        tr.appendChild(tdTerm);
        table.appendChild(tr);
      });
      visualTable.appendChild(table);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '' || nInput.value.trim() === '') {
        error.textContent = 'Enter a, b and n first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = Number(aInput.value);
      var b = Number(bInput.value);
      var n = Number(nInput.value);
      var text;
      try { text = resultText(a, b, n); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(expansionVisual(a, b, n));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      nInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(aInput);
    bindKeys(bInput);
    bindKeys(nInput);

    root.querySelector('#be-calculate').addEventListener('click', calculateNow);
    root.querySelector('#be-clear').addEventListener('click', clearAll);
    root.querySelector('#be-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '2';
      nInput.value = '3';
      calculateNow();
    });
    root.querySelector('#be-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#be-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'binomial-expansion-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
