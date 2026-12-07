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

  function determinant(m) {
    if (m.length === 2) {
      return round4(m[0][0] * m[1][1] - m[0][1] * m[1][0]);
    }
    var a = m[0][0];
    var b = m[0][1];
    var c = m[0][2];
    var d = m[1][0];
    var e = m[1][1];
    var f = m[1][2];
    var g = m[2][0];
    var h = m[2][1];
    var k = m[2][2];
    return round4(a * (e * k - f * h) - b * (d * k - f * g) + c * (d * h - e * g));
  }

  function inverseMatrix(m) {
    var det = determinant(m);
    if (det === 0) {
      throw new Error('The determinant is 0, so this matrix is singular and has no inverse.');
    }
    var out = [];
    if (m.length === 2) {
      out.push([round4(m[1][1] / det), round4(-m[0][1] / det)]);
      out.push([round4(-m[1][0] / det), round4(m[0][0] / det)]);
      return out;
    }
    var a = m[0][0];
    var b = m[0][1];
    var c = m[0][2];
    var d = m[1][0];
    var e = m[1][1];
    var f = m[1][2];
    var g = m[2][0];
    var h = m[2][1];
    var k = m[2][2];
    var cof = [];
    cof.push([round4(e * k - f * h), round4(-(d * k - f * g)), round4(d * h - e * g)]);
    cof.push([round4(-(b * k - c * h)), round4(a * k - c * g), round4(-(a * h - b * g))]);
    cof.push([round4(b * f - c * e), round4(-(a * f - c * d)), round4(a * e - b * d)]);
    for (var r = 0; r < 3; r++) {
      var row = [];
      for (var col = 0; col < 3; col++) {
        row.push(round4(cof[col][r] / det));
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

  function matrixDetInvText(size, aText) {
    var a = parseMatrix(aText, size, 'A');
    var det = determinant(a);
    if (det === 0) {
      throw new Error('The determinant is 0, so this matrix is singular and has no inverse.');
    }
    var inv = inverseMatrix(a);
    return 'Determinant = ' + det + '. Inverse = ' + formatMatrix(inv) + '.';
  }

  function matrixDetInvVisual(size, aText) {
    var a;
    try { a = parseMatrix(aText, size, 'A'); } catch (e) { return null; }
    var det = determinant(a);
    var inv;
    try { inv = inverseMatrix(a); } catch (e) { return null; }
    var bars = [];
    var maxAbs = 0;
    for (var r = 0; r < inv.length; r++) {
      for (var c = 0; c < inv[r].length; c++) {
        if (Math.abs(inv[r][c]) > maxAbs) { maxAbs = Math.abs(inv[r][c]); }
      }
    }
    for (var i = 0; i < inv.length; i++) {
      bars.push({
        label: 'Inverse row ' + (i + 1) + ': [' + inv[i].join(', ') + ']',
        value: inv[i][0],
        width: maxAbs === 0 ? 0 : Math.abs(inv[i][0]) / maxAbs * 100
      });
    }
    return { bars: bars, text: 'Determinant = ' + det + '. Inverse: ' + formatMatrix(inv) + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseMatrix: parseMatrix, determinant: determinant, inverseMatrix: inverseMatrix, formatMatrix: formatMatrix, matrixDetInvText: matrixDetInvText, matrixDetInvVisual: matrixDetInvVisual };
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
    var root = document.querySelector('[data-tool-shell="matrix-determinant-inverse-solver"]');
    if (!root) { return; }
    var sizeInput = root.querySelector('#mdi-size');
    var aInput = root.querySelector('#mdi-a');
    var result = root.querySelector('#mdi-result');
    var error = root.querySelector('#mdi-error');
    var status = root.querySelector('#mdi-status');
    var visualEmpty = root.querySelector('#mdi-visual-empty');
    var visualContent = root.querySelector('#mdi-visual-content');
    var visualText = root.querySelector('#mdi-visual-text');
    var visualBars = root.querySelector('#mdi-visual-bars');
    if (!sizeInput || !aInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'mdi-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'mdi-visual-fill');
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
        text = matrixDetInvText(size, aInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(matrixDetInvVisual(size, aInput.value));
    }

    function clearAll() {
      sizeInput.value = '2';
      aInput.value = '';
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
    [sizeInput, aInput].forEach(bindKeys);

    root.querySelector('#mdi-calculate').addEventListener('click', calculateNow);
    root.querySelector('#mdi-clear').addEventListener('click', clearAll);
    root.querySelector('#mdi-example').addEventListener('click', function () {
      sizeInput.value = '2';
      aInput.value = '1, 2, 3, 4';
      calculateNow();
    });
    root.querySelector('#mdi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mdi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'matrix-determinant-inverse-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
