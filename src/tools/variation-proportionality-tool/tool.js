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

  // Solve a variation problem. Returns the constant k and the new y value.
  function variationSolve(type, x1, y1, x2, z1, z2) {
    var k;
    var y2;
    if (type === 'direct') {
      if (x1 === 0) { throw new Error('x1 must not be zero for direct variation.'); }
      k = y1 / x1;
      y2 = k * x2;
    } else if (type === 'inverse') {
      if (x2 === 0) { throw new Error('x2 must not be zero for inverse variation.'); }
      k = x1 * y1;
      y2 = k / x2;
    } else if (type === 'joint') {
      if (x1 === 0 || z1 === 0) { throw new Error('x1 and z1 must not be zero for joint variation.'); }
      k = y1 / (x1 * z1);
      y2 = k * x2 * z2;
    } else {
      throw new Error('Choose a type of variation.');
    }
    return { k: round4(k), y2: round4(y2) };
  }

  function typeName(type) {
    if (type === 'direct') { return 'Direct variation'; }
    if (type === 'inverse') { return 'Inverse variation'; }
    return 'Joint variation';
  }

  function variationResultText(type, x1Value, y1Value, x2Value, z1Value, z2Value) {
    var x1 = readNumber(x1Value, 'x1');
    var y1 = readNumber(y1Value, 'y1');
    var x2 = readNumber(x2Value, 'x2');
    var z1 = 1;
    var z2 = 1;
    if (type === 'joint') {
      z1 = readNumber(z1Value, 'z1');
      z2 = readNumber(z2Value, 'z2');
    }
    var s = variationSolve(type, x1, y1, x2, z1, z2);
    var text = typeName(type) + '. The constant of variation is k = ' + s.k + '. When x is ' + x2;
    if (type === 'joint') {
      text = text + ' and z is ' + z2;
    }
    text = text + ', y is ' + s.y2 + '.';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { variationSolve: variationSolve, variationResultText: variationResultText };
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
    var root = document.querySelector('[data-tool-shell="variation-proportionality-tool"]');
    if (!root) { return; }
    var typeInput = root.querySelector('#vp-type');
    var x1Input = root.querySelector('#vp-x1');
    var y1Input = root.querySelector('#vp-y1');
    var x2Input = root.querySelector('#vp-x2');
    var z1Input = root.querySelector('#vp-z1');
    var z2Input = root.querySelector('#vp-z2');
    var result = root.querySelector('#vp-result');
    var error = root.querySelector('#vp-error');
    var status = root.querySelector('#vp-status');
    var visualEmpty = root.querySelector('#vp-visual-empty');
    var visualContent = root.querySelector('#vp-visual-content');
    var visualText = root.querySelector('#vp-visual-text');
    if (!typeInput || !x1Input || !y1Input || !x2Input || !z1Input || !z2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var s;
      try {
        text = variationResultText(typeInput.value, x1Input.value, y1Input.value, x2Input.value, z1Input.value, z2Input.value);
        var z1 = typeInput.value === 'joint' ? Number(z1Input.value) : 1;
        var z2 = typeInput.value === 'joint' ? Number(z2Input.value) : 1;
        s = variationSolve(typeInput.value, Number(x1Input.value), Number(y1Input.value), Number(x2Input.value), z1, z2);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      if (typeInput.value === 'direct') {
        renderVisual('Direct variation: y grows in step with x. Doubling x doubles y, because the ratio y divided by x stays at k = ' + s.k + '.');
      } else if (typeInput.value === 'inverse') {
        renderVisual('Inverse variation: y falls as x grows. Doubling x halves y, because the product x times y stays at k = ' + s.k + '.');
      } else {
        renderVisual('Joint variation: y grows with x and with z together. The value y divided by x times z stays at k = ' + s.k + '.');
      }
    }

    function clearAll() {
      x1Input.value = '';
      y1Input.value = '';
      x2Input.value = '';
      z1Input.value = '';
      z2Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      x1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    [x1Input, y1Input, x2Input, z1Input, z2Input].forEach(bindKeys);

    root.querySelector('#vp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#vp-clear').addEventListener('click', clearAll);
    root.querySelector('#vp-example').addEventListener('click', function () {
      typeInput.value = 'direct';
      x1Input.value = '2';
      y1Input.value = '10';
      x2Input.value = '5';
      z1Input.value = '';
      z2Input.value = '';
      calculateNow();
    });
    root.querySelector('#vp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'variation-proportionality-tool-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
