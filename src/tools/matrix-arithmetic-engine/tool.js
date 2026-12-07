(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  // Read a comma list of numbers into a size by size matrix, row by row.
  function parseMatrix(text, size, name) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter the numbers for matrix ' + name + ', separated by commas.');
    }
    var parts = text.split(',');
    var numbers = [];
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i].trim();
      if (piece === '') { continue; }
      var num = Number(piece);
      if (isNaN(num) || !isFinite(num)) {
        throw new Error('Matrix ' + name + ' must contain only numbers, separated by commas.');
      }
      numbers.push(num);
    }
    if (numbers.length !== size * size) {
      throw new Error('Matrix ' + name + ' needs exactly ' + (size * size) + ' numbers for a ' + size + ' by ' + size + ' matrix.');
    }
    var matrix = [];
    for (var r = 0; r < size; r++) {
      var row = [];
      for (var c = 0; c < size; c++) {
        row.push(numbers[r * size + c]);
      }
      matrix.push(row);
    }
    return matrix;
  }

  function addMatrices(a, b) {
    var out = [];
    for (var r = 0; r < a.length; r++) {
      var row = [];
      for (var c = 0; c < a[r].length; c++) {
        row.push(round4(a[r][c] + b[r][c]));
      }
      out.push(row);
    }
    return out;
  }

  function subtractMatrices(a, b) {
    var out = [];
    for (var r = 0; r < a.length; r++) {
      var row = [];
      for (var c = 0; c < a[r].length; c++) {
        row.push(round4(a[r][c] - b[r][c]));
      }
      out.push(row);
    }
    return out;
  }

  function multiplyMatrices(a, b) {
    var size = a.length;
    var out = [];
    for (var r = 0; r < size; r++) {
      var row = [];
      for (var c = 0; c < size; c++) {
        var sum = 0;
        for (var k = 0; k < size; k++) {
          sum = sum + a[r][k] * b[k][c];
        }
        row.push(round4(sum));
      }
      out.push(row);
    }
    return out;
  }

  function scalarMultiply(a, k) {
    var out = [];
    for (var r = 0; r < a.length; r++) {
      var row = [];
      for (var c = 0; c < a[r].length; c++) {
        row.push(round4(a[r][c] * k));
      }
      out.push(row);
    }
    return out;
  }

  function transposeMatrix(a) {
    var size = a.length;
    var out = [];
    for (var r = 0; r < size; r++) {
      var row = [];
      for (var c = 0; c < size; c++) {
        row.push(a[c][r]);
      }
      out.push(row);
    }
    return out;
  }

  function formatMatrix(m) {
    var rows = [];
    for (var r = 0; r < m.length; r++) {
      rows.push('[' + m[r].join(', ') + ']');
    }
    return '[' + rows.join(', ') + ']';
  }

  function matrixResultText(size, op, aText, bText, scalar) {
    var a = parseMatrix(aText, size, 'A');
    var out;
    var label = '';
    if (op === 'add') {
      var bAdd = parseMatrix(bText, size, 'B');
      out = addMatrices(a, bAdd);
      label = 'A + B';
    } else if (op === 'subtract') {
      var bSub = parseMatrix(bText, size, 'B');
      out = subtractMatrices(a, bSub);
      label = 'A - B';
    } else if (op === 'multiply') {
      var bMul = parseMatrix(bText, size, 'B');
      out = multiplyMatrices(a, bMul);
      label = 'A x B';
    } else if (op === 'scalar') {
      if (scalar === null || scalar === undefined || String(scalar).trim() === '') {
        throw new Error('Enter a number for the scalar k.');
      }
      var k = Number(scalar);
      if (isNaN(k) || !isFinite(k)) {
        throw new Error('The scalar k must be a number.');
      }
      out = scalarMultiply(a, k);
      label = round4(k) + ' x A';
    } else if (op === 'transpose') {
      out = transposeMatrix(a);
      label = 'Transpose of A';
    } else {
      throw new Error('Choose an operation first.');
    }
    return label + ' = ' + formatMatrix(out) + '.';
  }

  function matrixVisual(size, op, aText, bText, scalar) {
    var a;
    try { a = parseMatrix(aText, size, 'A'); } catch (e) { return null; }
    var out;
    try {
      if (op === 'add') { out = addMatrices(a, parseMatrix(bText, size, 'B')); }
      else if (op === 'subtract') { out = subtractMatrices(a, parseMatrix(bText, size, 'B')); }
      else if (op === 'multiply') { out = multiplyMatrices(a, parseMatrix(bText, size, 'B')); }
      else if (op === 'scalar') {
        var k = Number(scalar);
        if (isNaN(k)) { return null; }
        out = scalarMultiply(a, k);
      }
      else if (op === 'transpose') { out = transposeMatrix(a); }
      else { return null; }
    } catch (e) { return null; }
    var bars = [];
    var maxAbs = 0;
    for (var r = 0; r < out.length; r++) {
      for (var c = 0; c < out[r].length; c++) {
        if (Math.abs(out[r][c]) > maxAbs) { maxAbs = Math.abs(out[r][c]); }
      }
    }
    for (var i = 0; i < out.length; i++) {
      bars.push({
        label: 'Row ' + (i + 1) + ': [' + out[i].join(', ') + ']',
        value: out[i][0],
        width: maxAbs === 0 ? 0 : Math.abs(out[i][0]) / maxAbs * 100
      });
    }
    return { bars: bars, text: 'Result: ' + formatMatrix(out) + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseMatrix: parseMatrix, addMatrices: addMatrices, subtractMatrices: subtractMatrices, multiplyMatrices: multiplyMatrices, scalarMultiply: scalarMultiply, transposeMatrix: transposeMatrix, formatMatrix: formatMatrix, matrixResultText: matrixResultText, matrixVisual: matrixVisual };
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
    var root = document.querySelector('[data-tool-shell="matrix-arithmetic-engine"]');
    if (!root) { return; }
    var sizeInput = root.querySelector('#ma-size');
    var opInput = root.querySelector('#ma-op');
    var aInput = root.querySelector('#ma-a');
    var bInput = root.querySelector('#ma-b');
    var scalarInput = root.querySelector('#ma-scalar');
    var result = root.querySelector('#ma-result');
    var error = root.querySelector('#ma-error');
    var status = root.querySelector('#ma-status');
    var visualEmpty = root.querySelector('#ma-visual-empty');
    var visualContent = root.querySelector('#ma-visual-content');
    var visualText = root.querySelector('#ma-visual-text');
    var visualBars = root.querySelector('#ma-visual-bars');
    if (!sizeInput || !opInput || !aInput || !bInput || !scalarInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ma-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ma-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var size = Number(sizeInput.value);
      var text;
      try {
        text = matrixResultText(size, opInput.value, aInput.value, bInput.value, scalarInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(matrixVisual(size, opInput.value, aInput.value, bInput.value, scalarInput.value));
    }

    function clearAll() {
      sizeInput.value = '2';
      opInput.value = 'add';
      aInput.value = '';
      bInput.value = '';
      scalarInput.value = '';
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
    [sizeInput, opInput, aInput, bInput, scalarInput].forEach(bindKeys);

    root.querySelector('#ma-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ma-clear').addEventListener('click', clearAll);
    root.querySelector('#ma-example').addEventListener('click', function () {
      sizeInput.value = '2';
      opInput.value = 'add';
      aInput.value = '1, 2, 3, 4';
      bInput.value = '5, 6, 7, 8';
      scalarInput.value = '';
      calculateNow();
    });
    root.querySelector('#ma-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ma-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'matrix-arithmetic-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
