(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function slopeAt(eq, x, y) {
    var xv = Number(x);
    var yv = Number(y);
    if (isNaN(xv) || !isFinite(xv) || isNaN(yv) || !isFinite(yv)) {
      throw new Error('Enter numbers for the point x and y.');
    }
    if (eq === 'x') { return round4(xv); }
    if (eq === 'y') { return round4(yv); }
    if (eq === 'x+y') { return round4(xv + yv); }
    if (eq === 'negx/y') {
      if (yv === 0) { return null; }
      return round4(-xv / yv);
    }
    throw new Error('Choose a differential equation first.');
  }

  function equationLabel(eq) {
    if (eq === 'x') { return 'dy/dx = x'; }
    if (eq === 'y') { return 'dy/dx = y'; }
    if (eq === 'x+y') { return 'dy/dx = x + y'; }
    if (eq === 'negx/y') { return 'dy/dx = -x / y'; }
    return 'dy/dx';
  }

  function slopeFieldGrid(eq) {
    var points = [];
    for (var x = -5; x <= 5; x++) {
      for (var y = -5; y <= 5; y++) {
        var slope = slopeAt(eq, x, y);
        points.push({ x: x, y: y, slope: slope });
      }
    }
    return points;
  }

  function slopeResultText(eq, x, y) {
    var slope = slopeAt(eq, x, y);
    if (slope === null) {
      return 'For ' + equationLabel(eq) + ', the slope at (' + x + ', ' + y + ') is not defined because y is zero.';
    }
    return 'For ' + equationLabel(eq) + ', the slope at (' + x + ', ' + y + ') is ' + slope + '.';
  }

  function slopeVisual(eq, x, y) {
    var slope;
    try { slope = slopeAt(eq, x, y); } catch (e) { return null; }
    var grid;
    try { grid = slopeFieldGrid(eq); } catch (e) { return null; }
    var text = 'For ' + equationLabel(eq) + ', the slope at (' + x + ', ' + y + ') is ' + (slope === null ? 'not defined' : slope) + '.';
    return { text: text, grid: grid, pointX: Number(x), pointY: Number(y) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { slopeAt: slopeAt, equationLabel: equationLabel, slopeFieldGrid: slopeFieldGrid, slopeResultText: slopeResultText, slopeVisual: slopeVisual };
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
    var root = document.querySelector('[data-tool-shell="slope-field-generator"]');
    if (!root) { return; }
    var eqInput = root.querySelector('#sl-eq');
    var xInput = root.querySelector('#sl-x');
    var yInput = root.querySelector('#sl-y');
    var result = root.querySelector('#sl-result');
    var error = root.querySelector('#sl-error');
    var status = root.querySelector('#sl-status');
    var visualEmpty = root.querySelector('#sl-visual-empty');
    var visualContent = root.querySelector('#sl-visual-content');
    var visualText = root.querySelector('#sl-visual-text');
    var canvas = root.querySelector('#sl-canvas');
    if (!eqInput || !xInput || !yInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !canvas) { return; }

    function drawField(data) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var size = canvas.width;
      var half = 5.5;
      function toPx(v) { return (v + half) / (half * 2) * size; }
      function toPy(v) { return size - (v + half) / (half * 2) * size; }
      ctx.clearRect(0, 0, size, size);
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(toPx(0), 0);
      ctx.lineTo(toPx(0), size);
      ctx.moveTo(0, toPy(0));
      ctx.lineTo(size, toPy(0));
      ctx.stroke();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.5;
      var halfLen = 9;
      data.grid.forEach(function (pt) {
        if (pt.slope === null) { return; }
        var angle = Math.atan(pt.slope);
        var dx = Math.cos(angle) * halfLen;
        var dy = Math.sin(angle) * halfLen;
        var cx = toPx(pt.x);
        var cy = toPy(pt.y);
        ctx.beginPath();
        ctx.moveTo(cx - dx, cy + dy);
        ctx.lineTo(cx + dx, cy - dy);
        ctx.stroke();
      });
      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.arc(toPx(data.pointX), toPy(data.pointY), 5, 0, Math.PI * 2);
      ctx.fill();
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
      drawField(data);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = slopeResultText(eqInput.value, xInput.value, yInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(slopeVisual(eqInput.value, xInput.value, yInput.value));
    }

    function clearAll() {
      eqInput.value = 'x';
      xInput.value = '';
      yInput.value = '';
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
    [eqInput, xInput, yInput].forEach(bindKeys);

    root.querySelector('#sl-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sl-clear').addEventListener('click', clearAll);
    root.querySelector('#sl-example').addEventListener('click', function () {
      eqInput.value = 'x';
      xInput.value = '2';
      yInput.value = '1';
      calculateNow();
    });
    root.querySelector('#sl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'slope-field-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
