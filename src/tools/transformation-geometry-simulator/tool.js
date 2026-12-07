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

  function readOptional(value, fallback) {
    if (value === null || value === undefined || String(value).trim() === '') {
      return fallback;
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error('That value must be a number.');
    }
    return num;
  }

  // Apply one transformation to the point (x, y). Returns the new point.
  function transformPoint(op, x, y, dx, dy, k) {
    var nx;
    var ny;
    if (op === 'translate') {
      nx = x + dx;
      ny = y + dy;
    } else if (op === 'reflect-x') {
      nx = x;
      ny = -y;
    } else if (op === 'reflect-y') {
      nx = -x;
      ny = y;
    } else if (op === 'reflect-origin') {
      nx = -x;
      ny = -y;
    } else if (op === 'rotate-90') {
      nx = -y;
      ny = x;
    } else if (op === 'rotate-180') {
      nx = -x;
      ny = -y;
    } else if (op === 'rotate-270') {
      nx = y;
      ny = -x;
    } else if (op === 'scale') {
      nx = k * x;
      ny = k * y;
    } else {
      throw new Error('Choose a transformation.');
    }
    return { x: round4(nx), y: round4(ny) };
  }

  function opName(op) {
    if (op === 'translate') { return 'Translation'; }
    if (op === 'reflect-x') { return 'Reflection over the x axis'; }
    if (op === 'reflect-y') { return 'Reflection over the y axis'; }
    if (op === 'reflect-origin') { return 'Reflection over the origin'; }
    if (op === 'rotate-90') { return 'Rotation 90 degrees anticlockwise'; }
    if (op === 'rotate-180') { return 'Rotation 180 degrees'; }
    if (op === 'rotate-270') { return 'Rotation 270 degrees anticlockwise'; }
    return 'Scaling';
  }

  function transformResultText(xValue, yValue, op, dxValue, dyValue, kValue) {
    var x = readNumber(xValue, 'x');
    var y = readNumber(yValue, 'y');
    var dx = 0;
    var dy = 0;
    var k = 1;
    if (op === 'translate') {
      dx = readNumber(dxValue, 'dx');
      dy = readNumber(dyValue, 'dy');
    }
    if (op === 'scale') {
      k = readNumber(kValue, 'k');
    }
    var p = transformPoint(op, x, y, dx, dy, k);
    var text = opName(op) + ' of the point (' + x + ', ' + y + ') gives (' + p.x + ', ' + p.y + ').';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { transformPoint: transformPoint, transformResultText: transformResultText };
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
    var root = document.querySelector('[data-tool-shell="transformation-geometry-simulator"]');
    if (!root) { return; }
    var xInput = root.querySelector('#tg-x');
    var yInput = root.querySelector('#tg-y');
    var opInput = root.querySelector('#tg-op');
    var dxInput = root.querySelector('#tg-dx');
    var dyInput = root.querySelector('#tg-dy');
    var kInput = root.querySelector('#tg-k');
    var result = root.querySelector('#tg-result');
    var error = root.querySelector('#tg-error');
    var status = root.querySelector('#tg-status');
    var visualEmpty = root.querySelector('#tg-visual-empty');
    var visualContent = root.querySelector('#tg-visual-content');
    var visualText = root.querySelector('#tg-visual-text');
    var origDot = root.querySelector('#tg-orig');
    var newDot = root.querySelector('#tg-new');
    var origLabel = root.querySelector('#tg-orig-label');
    var newLabel = root.querySelector('#tg-new-label');
    if (!xInput || !yInput || !opInput || !dxInput || !dyInput || !kInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !origDot || !newDot) { return; }

    function plotX(v) {
      var px = 110 + v * 12;
      if (px < 6) { px = 6; }
      if (px > 214) { px = 214; }
      return px;
    }

    function plotY(v) {
      var py = 110 - v * 12;
      if (py < 6) { py = 6; }
      if (py > 214) { py = 214; }
      return py;
    }

    function renderVisual(x, y, p) {
      if (!p) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      origDot.setAttribute('cx', String(plotX(x)));
      origDot.setAttribute('cy', String(plotY(y)));
      newDot.setAttribute('cx', String(plotX(p.x)));
      newDot.setAttribute('cy', String(plotY(p.y)));
      origLabel.setAttribute('x', String(plotX(x) + 8));
      origLabel.setAttribute('y', String(plotY(y) - 8));
      newLabel.setAttribute('x', String(plotX(p.x) + 8));
      newLabel.setAttribute('y', String(plotY(p.y) - 8));
      visualText.textContent = 'The blue dot is the start point (' + x + ', ' + y + '). The purple dot is the end point (' + p.x + ', ' + p.y + ').';
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var p;
      var x;
      var y;
      try {
        text = transformResultText(xInput.value, yInput.value, opInput.value, dxInput.value, dyInput.value, kInput.value);
        x = Number(xInput.value);
        y = Number(yInput.value);
        p = transformPoint(opInput.value, x, y, readOptional(dxInput.value, 0), readOptional(dyInput.value, 0), readOptional(kInput.value, 1));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(x, y, p);
    }

    function clearAll() {
      xInput.value = '';
      yInput.value = '';
      dxInput.value = '';
      dyInput.value = '';
      kInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      xInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    [xInput, yInput, dxInput, dyInput, kInput].forEach(bindKeys);

    root.querySelector('#tg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#tg-clear').addEventListener('click', clearAll);
    root.querySelector('#tg-example').addEventListener('click', function () {
      xInput.value = '2';
      yInput.value = '3';
      opInput.value = 'translate';
      dxInput.value = '1';
      dyInput.value = '-1';
      kInput.value = '';
      calculateNow();
    });
    root.querySelector('#tg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'transformation-geometry-simulator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
