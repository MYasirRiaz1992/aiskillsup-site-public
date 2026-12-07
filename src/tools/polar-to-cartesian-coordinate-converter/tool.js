(function () {
  'use strict';

  function fmt(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function polarToCartesian(r, thetaDeg) {
    var rad = thetaDeg * Math.PI / 180;
    return { x: fmt(r * Math.cos(rad)), y: fmt(r * Math.sin(rad)) };
  }

  function polarToCartesianRad(r, thetaRad) {
    return { x: fmt(r * Math.cos(thetaRad)), y: fmt(r * Math.sin(thetaRad)) };
  }

  function cartesianToPolar(x, y) {
    var r = Math.sqrt(x * x + y * y);
    var thetaDeg = Math.atan2(y, x) * 180 / Math.PI;
    if (thetaDeg < 0) { thetaDeg = thetaDeg + 360; }
    return { r: fmt(r), thetaDeg: fmt(thetaDeg), thetaRad: fmt(Math.atan2(y, x)) };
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

  function convertText(mode, unit, rText, thetaText, xText, yText) {
    if (mode === 'polar') {
      var r = readNumber(rText, 'Enter a number for r.');
      if (r < 0) { throw new Error('r must be zero or more for the polar form used here.'); }
      var theta = readNumber(thetaText, 'Enter a number for the angle theta.');
      var point;
      var thetaDeg;
      if (unit === 'rad') {
        point = polarToCartesianRad(r, theta);
        thetaDeg = fmt(theta * 180 / Math.PI);
      } else {
        point = polarToCartesian(r, theta);
        thetaDeg = fmt(theta);
      }
      return 'Polar (' + fmt(r) + ', ' + fmt(theta) + ' ' + (unit === 'rad' ? 'radians' : 'degrees') + ') converts to Cartesian (' + point.x + ', ' + point.y + '). The angle is ' + thetaDeg + ' degrees.';
    }
    var x = readNumber(xText, 'Enter a number for x.');
    var y = readNumber(yText, 'Enter a number for y.');
    var polar = cartesianToPolar(x, y);
    if (unit === 'rad') {
      return 'Cartesian (' + fmt(x) + ', ' + fmt(y) + ') converts to polar (' + polar.r + ', ' + polar.thetaRad + ' radians). The angle is ' + polar.thetaDeg + ' degrees.';
    }
    return 'Cartesian (' + fmt(x) + ', ' + fmt(y) + ') converts to polar (' + polar.r + ', ' + polar.thetaDeg + ' degrees).';
  }

  function convertVisual(mode, unit, rText, thetaText, xText, yText) {
    try {
      var point;
      var r;
      var thetaDeg;
      if (mode === 'polar') {
        r = readNumber(rText, 'Enter numbers first.');
        var theta = readNumber(thetaText, 'Enter numbers first.');
        if (unit === 'rad') {
          point = polarToCartesianRad(r, theta);
          thetaDeg = theta * 180 / Math.PI;
        } else {
          point = polarToCartesian(r, theta);
          thetaDeg = theta;
        }
      } else {
        var x = readNumber(xText, 'Enter numbers first.');
        var y = readNumber(yText, 'Enter numbers first.');
        point = { x: fmt(x), y: fmt(y) };
        var polar = cartesianToPolar(x, y);
        r = polar.r;
        thetaDeg = polar.thetaDeg;
      }
      var maxAbs = Math.max(Math.abs(point.x), Math.abs(point.y), r, 1);
      return {
        point: point, r: r, thetaDeg: fmt(thetaDeg),
        bars: [
          { label: 'x: ' + point.x, value: point.x, width: Math.abs(point.x) / maxAbs * 100 },
          { label: 'y: ' + point.y, value: point.y, width: Math.abs(point.y) / maxAbs * 100 },
          { label: 'r: ' + fmt(r), value: r, width: Math.abs(r) / maxAbs * 100 }
        ],
        text: 'Point (' + point.x + ', ' + point.y + ') is at distance r = ' + fmt(r) + ' from the origin, at an angle of ' + fmt(thetaDeg) + ' degrees.'
      };
    } catch (e) { return null; }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { polarToCartesian: polarToCartesian, polarToCartesianRad: polarToCartesianRad, cartesianToPolar: cartesianToPolar, convertText: convertText, convertVisual: convertVisual };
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
    var root = document.querySelector('[data-tool-shell="polar-to-cartesian-coordinate-converter"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#pc-mode');
    var unitInput = root.querySelector('#pc-unit');
    var rInput = root.querySelector('#pc-r');
    var thetaInput = root.querySelector('#pc-theta');
    var xInput = root.querySelector('#pc-x');
    var yInput = root.querySelector('#pc-y');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var visualEmpty = root.querySelector('#pc-visual-empty');
    var visualContent = root.querySelector('#pc-visual-content');
    var visualText = root.querySelector('#pc-visual-text');
    var visualBars = root.querySelector('#pc-visual-bars');
    var canvas = root.querySelector('#pc-canvas');
    if (!modeInput || !unitInput || !rInput || !thetaInput || !xInput || !yInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars || !canvas) { return; }

    function drawDiagram(data) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      var cx = w / 2;
      var cy = h / 2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();
      var maxAbs = Math.max(Math.abs(data.point.x), Math.abs(data.point.y), data.r, 1);
      var scale = (Math.min(w, h) / 2 - 20) / maxAbs;
      var px = cx + data.point.x * scale;
      var py = cy - data.point.y * scale;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, Math.abs(data.r) * scale, 0, 6.2832);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, 6.2832);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px, cy);
      ctx.lineTo(px, py);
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
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'pc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'pc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
      drawDiagram(data);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = convertText(modeInput.value, unitInput.value, rInput.value, thetaInput.value, xInput.value, yInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(convertVisual(modeInput.value, unitInput.value, rInput.value, thetaInput.value, xInput.value, yInput.value));
    }

    function clearAll() {
      modeInput.value = 'polar';
      unitInput.value = 'deg';
      rInput.value = '';
      thetaInput.value = '';
      xInput.value = '';
      yInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      modeInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, unitInput, rInput, thetaInput, xInput, yInput].forEach(bindKeys);

    root.querySelector('#pc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      modeInput.value = 'polar';
      unitInput.value = 'deg';
      rInput.value = '5';
      thetaInput.value = '53.13';
      xInput.value = '';
      yInput.value = '';
      calculateNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'polar-to-cartesian-coordinate-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
