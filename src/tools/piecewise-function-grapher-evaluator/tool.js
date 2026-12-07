(function () {
  'use strict';

  function fmt(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function pieceExpr(name) {
    if (name === 'x') { return 'x'; }
    if (name === 'x2') { return 'x^2'; }
    if (name === 'xplus1') { return 'x + 1'; }
    if (name === '2x') { return '2*x'; }
    if (name === 'const') { return 'constant'; }
    throw new Error('Choose a piece expression first.');
  }

  function pieceLabel(name, constVal) {
    if (name === 'const') { return String(fmt(constVal)); }
    return pieceExpr(name);
  }

  function computePiece(name, x, constVal) {
    if (name === 'x') { return x; }
    if (name === 'x2') { return x * x; }
    if (name === 'xplus1') { return x + 1; }
    if (name === '2x') { return 2 * x; }
    if (name === 'const') { return constVal; }
    throw new Error('Choose a piece expression first.');
  }

  function readNumber(value, message) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error(message);
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(message);
    }
    return num;
  }

  function piecewiseValue(piece1, piece2, a, x, c1, c2) {
    if (x < a) { return computePiece(piece1, x, c1); }
    return computePiece(piece2, x, c2);
  }

  function piecewiseResultText(piece1, piece2, aText, xText, c1Text, c2Text) {
    var a = readNumber(aText, 'Enter a number for the breakpoint a.');
    var x = readNumber(xText, 'Enter a number for the x value to check.');
    var c1 = 0;
    var c2 = 0;
    if (piece1 === 'const') { c1 = readNumber(c1Text, 'Enter a number for the first constant piece.'); }
    if (piece2 === 'const') { c2 = readNumber(c2Text, 'Enter a number for the second constant piece.'); }
    var value = piecewiseValue(piece1, piece2, a, x, c1, c2);
    var used = x < a ? 'first piece' : 'second piece';
    return 'f(x) = ' + pieceLabel(piece1, c1) + ' for x < ' + fmt(a) + ' and ' + pieceLabel(piece2, c2) + ' for x >= ' + fmt(a) + '. f(' + fmt(x) + ') = ' + fmt(value) + ' (from the ' + used + ').';
  }

  function piecewiseVisual(piece1, piece2, aText, xText, c1Text, c2Text) {
    try {
      var a = readNumber(aText, 'Enter numbers first.');
      var x = readNumber(xText, 'Enter numbers first.');
      var c1 = 0;
      var c2 = 0;
      if (piece1 === 'const') { c1 = readNumber(c1Text, 'Enter numbers first.'); }
      if (piece2 === 'const') { c2 = readNumber(c2Text, 'Enter numbers first.'); }
      var points = [];
      var xs = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
      for (var i = 0; i < xs.length; i++) {
        points.push({ x: xs[i], y: fmt(piecewiseValue(piece1, piece2, a, xs[i], c1, c2)) });
      }
      var value = piecewiseValue(piece1, piece2, a, x, c1, c2);
      return { points: points, a: a, x: x, value: fmt(value), text: 'Points: ' + points.map(function (pt) { return 'f(' + pt.x + ') = ' + pt.y; }).join('; ') + '. f(' + fmt(x) + ') = ' + fmt(value) + '.' };
    } catch (e) { return null; }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pieceExpr: pieceExpr, computePiece: computePiece, piecewiseValue: piecewiseValue, piecewiseResultText: piecewiseResultText, piecewiseVisual: piecewiseVisual };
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
    var root = document.querySelector('[data-tool-shell="piecewise-function-grapher-evaluator"]');
    if (!root) { return; }
    var piece1Input = root.querySelector('#pw-piece1');
    var piece2Input = root.querySelector('#pw-piece2');
    var aInput = root.querySelector('#pw-a');
    var xInput = root.querySelector('#pw-x');
    var c1Input = root.querySelector('#pw-c1');
    var c2Input = root.querySelector('#pw-c2');
    var result = root.querySelector('#pw-result');
    var error = root.querySelector('#pw-error');
    var status = root.querySelector('#pw-status');
    var visualEmpty = root.querySelector('#pw-visual-empty');
    var visualContent = root.querySelector('#pw-visual-content');
    var visualText = root.querySelector('#pw-visual-text');
    var visualTable = root.querySelector('#pw-visual-table');
    var canvas = root.querySelector('#pw-canvas');
    if (!piece1Input || !piece2Input || !aInput || !xInput || !c1Input || !c2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualTable || !canvas) { return; }

    function drawGraph(data) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      var maxAbs = 1;
      data.points.forEach(function (pt) {
        if (Math.abs(pt.y) > maxAbs) { maxAbs = Math.abs(pt.y); }
      });
      var xScale = (w - 32) / 8;
      var yScale = (h / 2 - 16) / maxAbs;
      var cx = w / 2;
      var cy = h / 2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();
      var left = [];
      var right = [];
      data.points.forEach(function (pt) {
        if (pt.x < data.a) { left.push(pt); } else { right.push(pt); }
      });
      [left, right].forEach(function (group) {
        ctx.beginPath();
        group.forEach(function (pt, i) {
          var px = cx + pt.x * xScale;
          var py = cy - pt.y * yScale;
          if (i === 0) { ctx.moveTo(px, py); } else { ctx.lineTo(px, py); }
        });
        ctx.stroke();
      });
      data.points.forEach(function (pt) {
        ctx.beginPath();
        ctx.arc(cx + pt.x * xScale, cy - pt.y * yScale, 3, 0, 6.2832);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.arc(cx + data.x * xScale, cy - data.value * yScale, 5, 0, 6.2832);
      ctx.stroke();
    }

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
      data.points.forEach(function (pt) {
        var row = document.createElement('p');
        row.textContent = 'f(' + pt.x + ') = ' + pt.y;
        visualTable.appendChild(row);
      });
      drawGraph(data);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = piecewiseResultText(piece1Input.value, piece2Input.value, aInput.value, xInput.value, c1Input.value, c2Input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(piecewiseVisual(piece1Input.value, piece2Input.value, aInput.value, xInput.value, c1Input.value, c2Input.value));
    }

    function clearAll() {
      piece1Input.value = 'x';
      piece2Input.value = 'x2';
      aInput.value = '';
      xInput.value = '';
      c1Input.value = '';
      c2Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      piece1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [piece1Input, piece2Input, aInput, xInput, c1Input, c2Input].forEach(bindKeys);

    root.querySelector('#pw-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pw-clear').addEventListener('click', clearAll);
    root.querySelector('#pw-example').addEventListener('click', function () {
      piece1Input.value = 'x';
      piece2Input.value = 'x2';
      aInput.value = '0';
      xInput.value = '3';
      c1Input.value = '';
      c2Input.value = '';
      calculateNow();
    });
    root.querySelector('#pw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'piecewise-function-grapher-evaluator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
