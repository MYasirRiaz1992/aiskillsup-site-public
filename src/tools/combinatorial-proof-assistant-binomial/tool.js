(function () {
  'use strict';

  function binom(n, k) {
    if (k < 0 || k > n) { return 0; }
    if (k === 0 || k === n) { return 1; }
    var small = Math.min(k, n - k);
    var result = 1;
    var i;
    for (i = 1; i <= small; i++) {
      result = result * (n - small + i) / i;
    }
    return Math.round(result);
  }

  function validateInputs(n, k) {
    if (typeof n !== 'number' || isNaN(n) || !isFinite(n) || Math.floor(n) !== n || n < 0 || n > 50) {
      throw new Error('n must be a whole number between 0 and 50.');
    }
    if (typeof k !== 'number' || isNaN(k) || !isFinite(k) || Math.floor(k) !== k || k < 0 || k > n) {
      throw new Error('k must be a whole number between 0 and n.');
    }
  }

  function identityNames(identity) {
    if (identity === 'symmetry') { return 'Symmetry'; }
    if (identity === 'pascal') { return 'Pascal'; }
    if (identity === 'sum-of-row') { return 'Sum of row'; }
    if (identity === 'hockey-stick') { return 'Hockey stick'; }
    return 'Identity';
  }

  function checkIdentity(n, k, identity) {
    validateInputs(n, k);
    var coefficient = binom(n, k);
    var left;
    var right;
    var detail;
    if (identity === 'symmetry') {
      left = coefficient;
      right = binom(n, n - k);
      detail = 'C(' + n + ', ' + k + ') = ' + left + ' and C(' + n + ', ' + (n - k) + ') = ' + right + '.';
    } else if (identity === 'pascal') {
      left = coefficient;
      right = binom(n - 1, k - 1) + binom(n - 1, k);
      detail = 'C(' + n + ', ' + k + ') = ' + left + ' and C(' + (n - 1) + ', ' + (k - 1) + ') + C(' + (n - 1) + ', ' + k + ') = ' + right + '.';
    } else if (identity === 'sum-of-row') {
      var sum = 0;
      var i;
      for (i = 0; i <= n; i++) { sum = sum + binom(n, i); }
      left = sum;
      right = Math.pow(2, n);
      detail = 'The sum of C(' + n + ', 0) through C(' + n + ', ' + n + ') is ' + left + ' and 2^' + n + ' is ' + right + '.';
    } else if (identity === 'hockey-stick') {
      var total = 0;
      var j;
      for (j = k; j <= n; j++) { total = total + binom(j, k); }
      left = total;
      right = binom(n + 1, k + 1);
      detail = 'The sum of C(' + k + ', ' + k + ') through C(' + n + ', ' + k + ') is ' + left + ' and C(' + (n + 1) + ', ' + (k + 1) + ') is ' + right + '.';
    } else {
      throw new Error('Pick an identity from the list.');
    }
    return {
      n: n,
      k: k,
      identity: identity,
      coefficient: coefficient,
      left: left,
      right: right,
      holds: left === right,
      detail: detail
    };
  }

  function resultText(n, k, identity) {
    var check = checkIdentity(n, k, identity);
    var name = identityNames(identity);
    var verdict = check.holds ? 'holds' : 'does not hold';
    return 'C(' + n + ', ' + k + ') = ' + check.coefficient + '. The ' + name + ' identity ' + verdict + ' for n = ' + n + ' and k = ' + k + ': ' + check.detail + ' This tool checks the identity with numbers. It does not write a proof.';
  }

  function binomialVisual(n, k, identity) {
    var check;
    try { check = checkIdentity(n, k, identity); } catch (e) { return null; }
    var top = Math.max(check.left, check.right, check.coefficient, 1);
    var bars = [];
    bars.push({ label: 'C(' + n + ', ' + k + '): ' + check.coefficient, value: check.coefficient, width: check.coefficient / top * 100 });
    bars.push({ label: 'Left side: ' + check.left, value: check.left, width: check.left / top * 100 });
    bars.push({ label: 'Right side: ' + check.right, value: check.right, width: check.right / top * 100 });
    return {
      bars: bars,
      text: 'C(' + n + ', ' + k + ') = ' + check.coefficient + '. The two sides of the identity are ' + check.left + ' and ' + check.right + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { binom: binom, checkIdentity: checkIdentity, resultText: resultText, binomialVisual: binomialVisual };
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
    var root = document.querySelector('[data-tool-shell="combinatorial-proof-assistant-binomial"]');
    if (!root) { return; }
    var nInput = root.querySelector('#cb-n');
    var kInput = root.querySelector('#cb-k');
    var identityInput = root.querySelector('#cb-identity');
    var result = root.querySelector('#cb-result');
    var error = root.querySelector('#cb-error');
    var status = root.querySelector('#cb-status');
    var visualEmpty = root.querySelector('#cb-visual-empty');
    var visualContent = root.querySelector('#cb-visual-content');
    var visualText = root.querySelector('#cb-visual-text');
    var visualBars = root.querySelector('#cb-visual-bars');
    if (!nInput || !kInput || !identityInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'cb-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cb-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (nInput.value.trim() === '' || kInput.value.trim() === '') {
        error.textContent = 'Enter n and k first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var n = Number(nInput.value);
      var k = Number(kInput.value);
      var text;
      try { text = resultText(n, k, identityInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(binomialVisual(n, k, identityInput.value));
    }

    function clearAll() {
      nInput.value = '';
      kInput.value = '';
      identityInput.value = 'symmetry';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      nInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(nInput);
    bindKeys(kInput);
    identityInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cb-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cb-clear').addEventListener('click', clearAll);
    root.querySelector('#cb-example').addEventListener('click', function () {
      nInput.value = '5';
      kInput.value = '2';
      identityInput.value = 'symmetry';
      calculateNow();
    });
    root.querySelector('#cb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'combinatorial-proof-assistant-binomial-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
