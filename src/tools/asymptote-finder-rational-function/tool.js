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

  function parseCoeffs(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter the coefficients, separated by commas, highest degree first.');
    }
    var parts = text.split(',');
    var coeffs = [];
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i].trim();
      if (piece === '') { continue; }
      var num = Number(piece);
      if (isNaN(num) || !isFinite(num)) {
        throw new Error('Coefficients must be numbers, separated by commas.');
      }
      coeffs.push(num);
    }
    if (coeffs.length === 0) {
      throw new Error('Enter at least one coefficient.');
    }
    while (coeffs.length > 1 && coeffs[0] === 0) { coeffs.shift(); }
    return coeffs;
  }

  function isZeroPoly(coeffs) {
    for (var i = 0; i < coeffs.length; i++) {
      if (coeffs[i] !== 0) { return false; }
    }
    return true;
  }

  // Real roots of a polynomial up to degree 2, coefficients highest first.
  function polyRoots(coeffs) {
    var degree = coeffs.length - 1;
    if (degree <= 0) { return []; }
    if (degree === 1) {
      return [-coeffs[1] / coeffs[0]];
    }
    if (degree === 2) {
      var a = coeffs[0];
      var b = coeffs[1];
      var c = coeffs[2];
      var disc = b * b - 4 * a * c;
      if (disc < 0) { return []; }
      if (disc === 0) { return [-b / (2 * a)]; }
      var root = Math.sqrt(disc);
      var r1 = (-b - root) / (2 * a);
      var r2 = (-b + root) / (2 * a);
      return r1 < r2 ? [r1, r2] : [r2, r1];
    }
    throw new Error('This tool handles polynomials up to degree 2 only.');
  }

  // Polynomial long division, coefficients highest first. Returns the
  // quotient coefficients, which for a slant asymptote has degree 1.
  function polyDivide(top, bottom) {
    var work = top.slice();
    var quotient = [];
    var degTop = top.length - 1;
    var degBottom = bottom.length - 1;
    var steps = degTop - degBottom;
    for (var i = 0; i <= steps; i++) {
      var factor = work[0] / bottom[0];
      quotient.push(factor);
      for (var j = 0; j < bottom.length; j++) {
        work[j] = work[j] - factor * bottom[j];
      }
      work.shift();
    }
    return quotient;
  }

  function formatLine(slope, intercept) {
    var line = 'y = ';
    if (slope === 1) { line = line + 'x'; }
    else if (slope === -1) { line = line + '-x'; }
    else { line = line + formatNum(slope) + 'x'; }
    if (intercept > 0) { line = line + ' + ' + formatNum(intercept); }
    else if (intercept < 0) { line = line + ' - ' + formatNum(-intercept); }
    return line;
  }

  function sameRoot(r1, r2) {
    return Math.abs(r1 - r2) < 1e-9;
  }

  function findAsymptotes(numCoeffs, denCoeffs) {
    if (isZeroPoly(numCoeffs)) {
      throw new Error('The numerator must not be zero.');
    }
    if (isZeroPoly(denCoeffs)) {
      throw new Error('The denominator must not be zero.');
    }
    var degNum = numCoeffs.length - 1;
    var degDen = denCoeffs.length - 1;
    if (degNum > 2 || degDen > 2) {
      throw new Error('This tool handles polynomials up to degree 2 only.');
    }
    var numRoots = polyRoots(numCoeffs);
    var denRoots = polyRoots(denCoeffs);
    var holes = [];
    var vertical = [];
    for (var i = 0; i < denRoots.length; i++) {
      var shared = false;
      for (var j = 0; j < numRoots.length; j++) {
        if (sameRoot(denRoots[i], numRoots[j])) { shared = true; }
      }
      if (shared) { holes.push(denRoots[i]); }
      else { vertical.push(denRoots[i]); }
    }
    var horizontal = null;
    var slant = null;
    var noEndBehaviour = false;
    if (degNum < degDen) {
      horizontal = 0;
    } else if (degNum === degDen) {
      horizontal = numCoeffs[0] / denCoeffs[0];
    } else if (degNum === degDen + 1) {
      var quotient = polyDivide(numCoeffs, denCoeffs);
      slant = { slope: quotient[0], intercept: quotient.length > 1 ? quotient[1] : 0 };
    } else {
      noEndBehaviour = true;
    }
    return {
      vertical: vertical,
      holes: holes,
      horizontal: horizontal,
      slant: slant,
      noEndBehaviour: noEndBehaviour
    };
  }

  function resultText(numCoeffs, denCoeffs) {
    var out = findAsymptotes(numCoeffs, denCoeffs);
    var parts = [];
    if (out.vertical.length === 0) {
      parts.push('No vertical asymptote.');
    } else {
      var vText = [];
      for (var i = 0; i < out.vertical.length; i++) {
        vText.push('x = ' + formatNum(out.vertical[i]));
      }
      parts.push('Vertical asymptote at ' + vText.join(' and ') + '.');
    }
    if (out.holes.length > 0) {
      var hText = [];
      for (var h = 0; h < out.holes.length; h++) {
        hText.push('x = ' + formatNum(out.holes[h]));
      }
      parts.push('Hole at ' + hText.join(' and ') + '.');
    }
    if (out.horizontal !== null) {
      parts.push('Horizontal asymptote at y = ' + formatNum(out.horizontal) + '.');
    } else if (out.slant !== null) {
      parts.push('Slant asymptote ' + formatLine(out.slant.slope, out.slant.intercept) + '.');
    } else if (out.noEndBehaviour) {
      parts.push('No horizontal or slant asymptote, the function grows without bound.');
    }
    return parts.join(' ');
  }

  function asymptoteVisual(numCoeffs, denCoeffs) {
    var out;
    try { out = findAsymptotes(numCoeffs, denCoeffs); } catch (e) { return null; }
    var rows = [];
    for (var i = 0; i < out.vertical.length; i++) {
      rows.push({ type: 'Vertical asymptote', equation: 'x = ' + formatNum(out.vertical[i]) });
    }
    for (var h = 0; h < out.holes.length; h++) {
      rows.push({ type: 'Hole', equation: 'x = ' + formatNum(out.holes[h]) });
    }
    if (out.horizontal !== null) {
      rows.push({ type: 'Horizontal asymptote', equation: 'y = ' + formatNum(out.horizontal) });
    } else if (out.slant !== null) {
      rows.push({ type: 'Slant asymptote', equation: formatLine(out.slant.slope, out.slant.intercept) });
    } else if (out.noEndBehaviour) {
      rows.push({ type: 'End behaviour', equation: 'No horizontal or slant asymptote' });
    }
    if (rows.length === 0) {
      rows.push({ type: 'Asymptotes', equation: 'None found' });
    }
    return { rows: rows, text: resultText(numCoeffs, denCoeffs) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCoeffs: parseCoeffs, polyRoots: polyRoots, polyDivide: polyDivide, findAsymptotes: findAsymptotes, resultText: resultText, asymptoteVisual: asymptoteVisual };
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
    var root = document.querySelector('[data-tool-shell="asymptote-finder-rational-function"]');
    if (!root) { return; }
    var numInput = root.querySelector('#af-numerator');
    var denInput = root.querySelector('#af-denominator');
    var result = root.querySelector('#af-result');
    var error = root.querySelector('#af-error');
    var status = root.querySelector('#af-status');
    var visualEmpty = root.querySelector('#af-visual-empty');
    var visualContent = root.querySelector('#af-visual-content');
    var visualText = root.querySelector('#af-visual-text');
    var visualTable = root.querySelector('#af-visual-table');
    if (!numInput || !denInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualTable) { return; }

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
      var headType = document.createElement('th');
      headType.textContent = 'Type';
      headRow.appendChild(headType);
      var headEq = document.createElement('th');
      headEq.textContent = 'Equation';
      headRow.appendChild(headEq);
      table.appendChild(headRow);
      data.rows.forEach(function (row) {
        var tr = document.createElement('tr');
        var tdType = document.createElement('td');
        tdType.textContent = row.type;
        tr.appendChild(tdType);
        var tdEq = document.createElement('td');
        tdEq.textContent = row.equation;
        tr.appendChild(tdEq);
        table.appendChild(tr);
      });
      visualTable.appendChild(table);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (numInput.value.trim() === '' || denInput.value.trim() === '') {
        error.textContent = 'Enter the numerator and the denominator coefficients first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var numCoeffs;
      var denCoeffs;
      try {
        numCoeffs = parseCoeffs(numInput.value);
        denCoeffs = parseCoeffs(denInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(numCoeffs, denCoeffs); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(asymptoteVisual(numCoeffs, denCoeffs));
    }

    function clearAll() {
      numInput.value = '';
      denInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      numInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(numInput);
    bindKeys(denInput);

    root.querySelector('#af-calculate').addEventListener('click', calculateNow);
    root.querySelector('#af-clear').addEventListener('click', clearAll);
    root.querySelector('#af-example').addEventListener('click', function () {
      numInput.value = '1';
      denInput.value = '1, -2';
      calculateNow();
    });
    root.querySelector('#af-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#af-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'asymptote-finder-rational-function-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
