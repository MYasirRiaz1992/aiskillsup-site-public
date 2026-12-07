(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function formatVec(vec, dim) {
    var parts = [];
    var n = dim === 2 ? 2 : 3;
    for (var i = 0; i < n; i++) { parts.push(String(round4(vec[i]))); }
    return '(' + parts.join(', ') + ')';
  }

  function vectorAdd(a, b) {
    return [round4(a[0] + b[0]), round4(a[1] + b[1]), round4(a[2] + b[2])];
  }

  function vectorSubtract(a, b) {
    return [round4(a[0] - b[0]), round4(a[1] - b[1]), round4(a[2] - b[2])];
  }

  function vectorDot(a, b) {
    return round4(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  }

  function vectorCross(a, b) {
    return [
      round4(a[1] * b[2] - a[2] * b[1]),
      round4(a[2] * b[0] - a[0] * b[2]),
      round4(a[0] * b[1] - a[1] * b[0])
    ];
  }

  function vectorMagnitude(a) {
    return round4(Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]));
  }

  function vectorAngle(a, b) {
    var magA = vectorMagnitude(a);
    var magB = vectorMagnitude(b);
    if (magA === 0 || magB === 0) { return null; }
    var cosVal = vectorDot(a, b) / (magA * magB);
    if (cosVal > 1) { cosVal = 1; }
    if (cosVal < -1) { cosVal = -1; }
    return round4(Math.acos(cosVal) * 180 / Math.PI);
  }

  function vectorResult(a, b, operation) {
    var dim = (a[2] === 0 && b[2] === 0) ? 2 : 3;
    var out = { a: a, b: b, operation: operation, dim: dim, magnitudeA: vectorMagnitude(a), magnitudeB: vectorMagnitude(b), angle: vectorAngle(a, b) };
    if (operation === 'add') { out.result = vectorAdd(a, b); out.resultText = formatVec(out.result, dim); }
    else if (operation === 'subtract') { out.result = vectorSubtract(a, b); out.resultText = formatVec(out.result, dim); }
    else if (operation === 'dot') { out.result = vectorDot(a, b); out.resultText = String(out.result); }
    else if (operation === 'cross') { out.result = vectorCross(a, b); out.resultText = formatVec(out.result, 3); }
    else { throw new Error('Choose an operation.'); }
    return out;
  }

  function vectorResultText(aVals, bVals, operation) {
    var a = [readNumber(aVals[0], 'A x'), readNumber(aVals[1], 'A y'), readNumber(aVals[2], 'A z')];
    var b = [readNumber(bVals[0], 'B x'), readNumber(bVals[1], 'B y'), readNumber(bVals[2], 'B z')];
    var s = vectorResult(a, b, operation);
    var label = operation === 'add' ? 'The sum is ' : operation === 'subtract' ? 'A minus B is ' : operation === 'dot' ? 'The dot product is ' : 'The cross product is ';
    var text = label + s.resultText + '. ';
    text = text + 'Magnitude of A is ' + s.magnitudeA + ' and magnitude of B is ' + s.magnitudeB + '. ';
    if (s.angle !== null) { text = text + 'The angle between the vectors is ' + s.angle + ' degrees.'; }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { vectorAdd: vectorAdd, vectorSubtract: vectorSubtract, vectorDot: vectorDot, vectorCross: vectorCross, vectorMagnitude: vectorMagnitude, vectorAngle: vectorAngle, vectorResult: vectorResult, vectorResultText: vectorResultText, formatVec: formatVec };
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
    var root = document.querySelector('[data-tool-shell="vector-addition-dotcross-product-engine"]');
    if (!root) { return; }
    var ax = root.querySelector('#va-ax');
    var ay = root.querySelector('#va-ay');
    var az = root.querySelector('#va-az');
    var bx = root.querySelector('#va-bx');
    var by = root.querySelector('#va-by');
    var bz = root.querySelector('#va-bz');
    var op = root.querySelector('#va-operation');
    var result = root.querySelector('#va-result');
    var error = root.querySelector('#va-error');
    var status = root.querySelector('#va-status');
    var visualEmpty = root.querySelector('#va-visual-empty');
    var visualContent = root.querySelector('#va-visual-content');
    var visualText = root.querySelector('#va-visual-text');
    if (!ax || !ay || !az || !bx || !by || !bz || !op || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) { visualEmpty.hidden = false; visualContent.hidden = true; return; }
      visualEmpty.hidden = true; visualContent.hidden = false; visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var solved;
      try {
        text = vectorResultText([ax.value, ay.value, az.value], [bx.value, by.value, bz.value], op.value);
        solved = vectorResult([Number(ax.value), Number(ay.value), Number(az.value)], [Number(bx.value), Number(by.value), Number(bz.value)], op.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      if (op.value === 'dot') {
        renderVisual('The dot product is a single number. A positive value means the vectors point in a similar direction, zero means they are at right angles, and a negative value means they point in opposite directions.');
      } else if (op.value === 'cross') {
        renderVisual('The cross product is a new vector at right angles to both input vectors. Its length grows when the input vectors are long and far apart in direction.');
      } else {
        renderVisual('Vector A is ' + formatVec(solved.a, solved.dim) + ' and vector B is ' + formatVec(solved.b, solved.dim) + '. The answer is ' + solved.resultText + '.');
      }
    }

    function clearAll() {
      ax.value = ''; ay.value = ''; az.value = ''; bx.value = ''; by.value = ''; bz.value = '';
      result.textContent = ''; error.textContent = ''; status.textContent = '';
      renderVisual(null);
      ax.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [ax, ay, az, bx, by, bz, op].forEach(bindKeys);

    root.querySelector('#va-calculate').addEventListener('click', calculateNow);
    root.querySelector('#va-clear').addEventListener('click', clearAll);
    root.querySelector('#va-example').addEventListener('click', function () {
      ax.value = '1'; ay.value = '2'; az.value = '0'; bx.value = '3'; by.value = '4'; bz.value = '0'; op.value = 'add';
      calculateNow();
    });
    root.querySelector('#va-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#va-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'vector-addition-dotcross-product-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
