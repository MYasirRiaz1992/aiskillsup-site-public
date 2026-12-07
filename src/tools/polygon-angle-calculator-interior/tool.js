(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function polygonAngles(n) {
    if (typeof n !== 'number' || isNaN(n) || !isFinite(n) || Math.floor(n) !== n) {
      throw new Error('Enter a whole number of sides.');
    }
    if (n < 3 || n > 12) {
      throw new Error('The number of sides must be between 3 and 12.');
    }
    var sum = (n - 2) * 180;
    var interior = round4(sum / n);
    var exterior = round4(360 / n);
    return { sides: n, sum: sum, interior: interior, exterior: exterior };
  }

  function polygonName(n) {
    var names = {
      3: 'triangle',
      4: 'quadrilateral',
      5: 'pentagon',
      6: 'hexagon',
      7: 'heptagon',
      8: 'octagon',
      9: 'nonagon',
      10: 'decagon',
      11: 'hendecagon',
      12: 'dodecagon'
    };
    return names[n] || 'polygon';
  }

  function polygonResultText(n) {
    var a = polygonAngles(n);
    return 'A regular ' + polygonName(n) + ' (' + a.sides + ' sides) has an interior angle sum of ' + a.sum + ' degrees, each interior angle is ' + a.interior + ' degrees, and each exterior angle is ' + a.exterior + ' degrees.';
  }

  function polygonPoints(n, cx, cy, radius) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pts.push({ x: round4(cx + radius * Math.cos(angle)), y: round4(cy + radius * Math.sin(angle)) });
    }
    return pts;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { polygonAngles: polygonAngles, polygonName: polygonName, polygonResultText: polygonResultText, polygonPoints: polygonPoints };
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
    var root = document.querySelector('[data-tool-shell="polygon-angle-calculator-interior"]');
    if (!root) { return; }
    var sidesInput = root.querySelector('#pa-sides');
    var result = root.querySelector('#pa-result');
    var error = root.querySelector('#pa-error');
    var status = root.querySelector('#pa-status');
    var visualEmpty = root.querySelector('#pa-visual-empty');
    var visualContent = root.querySelector('#pa-visual-content');
    var visualText = root.querySelector('#pa-visual-text');
    var canvas = root.querySelector('#pa-canvas');
    if (!sidesInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !canvas) { return; }

    function drawPolygon(n) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var cx = 150;
      var cy = 110;
      var radius = 90;
      var pts = polygonPoints(n, cx, cy, radius);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = '#dbeafe';
      ctx.fill();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      for (var j = 0; j < pts.length; j++) {
        ctx.beginPath();
        ctx.arc(pts[j].x, pts[j].y, 3, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.fillText(polygonName(n) + ', ' + n + ' sides', cx, 205);
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = 'Each interior angle is ' + data.interior + ' degrees and each exterior angle is ' + data.exterior + ' degrees.';
      drawPolygon(data.sides);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var n = Number(sidesInput.value);
      var text;
      var data;
      try {
        text = polygonResultText(n);
        data = polygonAngles(n);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(data);
    }

    function clearAll() {
      sidesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      sidesInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(sidesInput);

    root.querySelector('#pa-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pa-clear').addEventListener('click', clearAll);
    root.querySelector('#pa-example').addEventListener('click', function () {
      sidesInput.value = '6';
      calculateNow();
    });
    root.querySelector('#pa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'polygon-angle-calculator-interior-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
