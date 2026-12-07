(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function parseNumber(value, label) {
    if (value === '' || value === null || typeof value === 'undefined') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function unitVector(x, y) {
    var len = Math.sqrt(x * x + y * y);
    if (len === 0) { return [0, 0]; }
    var ux = x / len;
    var uy = y / len;
    if (ux < 0 || (ux === 0 && uy < 0)) { ux = -ux; uy = -uy; }
    return [ux, uy];
  }

  // Eigenvalues and unit eigenvectors for a 2 by 2 matrix [[a, b], [c, d]].
  // Uses the trace, the determinant and the characteristic equation.
  // When the discriminant is below zero the eigenvalues are complex, and
  // this tool covers real eigenvalues only, so it reports that plainly.
  function eigen2x2(a, b, c, d) {
    var trace = a + d;
    var determinant = a * d - b * c;
    var discriminant = trace * trace - 4 * determinant;
    if (discriminant < 0) {
      return { complex: true, trace: trace, determinant: determinant, discriminant: discriminant, eigenvalues: [], eigenvectors: [] };
    }
    var root = Math.sqrt(discriminant);
    var lambda1 = (trace + root) / 2;
    var lambda2 = (trace - root) / 2;
    var eigenvalues = [lambda1, lambda2];
    var eigenvectors = [];
    for (var i = 0; i < eigenvalues.length; i++) {
      var lambda = eigenvalues[i];
      var vec;
      if (b !== 0) {
        vec = unitVector(b, lambda - a);
      } else if (c !== 0) {
        vec = unitVector(lambda - d, c);
      } else if (eigenvalues[0] === eigenvalues[1]) {
        vec = i === 0 ? [1, 0] : [0, 1];
      } else if (lambda === a) {
        vec = [1, 0];
      } else {
        vec = [0, 1];
      }
      eigenvectors.push(vec);
    }
    return { complex: false, trace: trace, determinant: determinant, discriminant: discriminant, eigenvalues: eigenvalues, eigenvectors: eigenvectors };
  }

  function vectorText(vec) {
    return '(' + round4(vec[0]) + ', ' + round4(vec[1]) + ')';
  }

  function resultText(a, b, c, d) {
    var out = eigen2x2(a, b, c, d);
    if (out.complex) {
      return 'The eigenvalues of this matrix are complex numbers. This tool covers real eigenvalues only, so enter a matrix whose discriminant is zero or above zero.';
    }
    var text = 'Trace ' + round4(out.trace) + '. Determinant ' + round4(out.determinant) + '. ';
    text = text + 'Eigenvalue 1 is ' + round4(out.eigenvalues[0]) + ' with unit eigenvector ' + vectorText(out.eigenvectors[0]) + '. ';
    text = text + 'Eigenvalue 2 is ' + round4(out.eigenvalues[1]) + ' with unit eigenvector ' + vectorText(out.eigenvectors[1]) + '.';
    return text;
  }

  function eigenVisual(a, b, c, d) {
    var out;
    try { out = eigen2x2(a, b, c, d); } catch (e) { return null; }
    if (out.complex) {
      return { bars: [], text: 'Complex eigenvalues. This tool covers real eigenvalues only.' };
    }
    var bars = [];
    var maxAbs = 0;
    for (var i = 0; i < out.eigenvalues.length; i++) {
      if (Math.abs(out.eigenvalues[i]) > maxAbs) { maxAbs = Math.abs(out.eigenvalues[i]); }
    }
    for (var g = 0; g < out.eigenvalues.length; g++) {
      bars.push({
        label: 'Eigenvalue ' + (g + 1) + ': ' + round4(out.eigenvalues[g]),
        value: out.eigenvalues[g],
        width: maxAbs === 0 ? 0 : Math.abs(out.eigenvalues[g]) / maxAbs * 100
      });
    }
    return { bars: bars, text: 'Eigenvalues compared by size. Eigenvalue 1 is ' + round4(out.eigenvalues[0]) + ' and eigenvalue 2 is ' + round4(out.eigenvalues[1]) + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumber: parseNumber, eigen2x2: eigen2x2, resultText: resultText, eigenVisual: eigenVisual };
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
    var root = document.querySelector('[data-tool-shell="eigenvalue-eigenvector-calculator"]');
    if (!root) { return; }
    var aInput = root.querySelector('#ev-a');
    var bInput = root.querySelector('#ev-b');
    var cInput = root.querySelector('#ev-c');
    var dInput = root.querySelector('#ev-d');
    var result = root.querySelector('#ev-result');
    var error = root.querySelector('#ev-error');
    var status = root.querySelector('#ev-status');
    var visualEmpty = root.querySelector('#ev-visual-empty');
    var visualContent = root.querySelector('#ev-visual-content');
    var visualText = root.querySelector('#ev-visual-text');
    var visualBars = root.querySelector('#ev-visual-bars');
    if (!aInput || !bInput || !cInput || !dInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ev-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ev-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      return {
        a: parseNumber(aInput.value, 'a'),
        b: parseNumber(bInput.value, 'b'),
        c: parseNumber(cInput.value, 'c'),
        d: parseNumber(dInput.value, 'd')
      };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '' || cInput.value.trim() === '' || dInput.value.trim() === '') {
        error.textContent = 'Enter all four matrix entries first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var values;
      try { values = readValues(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = resultText(values.a, values.b, values.c, values.d);
      renderVisual(eigenVisual(values.a, values.b, values.c, values.d));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      dInput.value = '';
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
    bindKeys(cInput);
    bindKeys(dInput);

    root.querySelector('#ev-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ev-clear').addEventListener('click', clearAll);
    root.querySelector('#ev-example').addEventListener('click', function () {
      aInput.value = '2';
      bInput.value = '0';
      cInput.value = '0';
      dInput.value = '3';
      calculateNow();
    });
    root.querySelector('#ev-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ev-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'eigenvalue-eigenvector-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
