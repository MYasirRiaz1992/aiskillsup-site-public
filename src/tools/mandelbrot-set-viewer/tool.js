(function () {
  'use strict';

  function mandelbrotEscape(cx, cy, maxIter) {
    var zx = 0;
    var zy = 0;
    var i = 0;
    var nextX = 0;
    var nextY = 0;
    for (i = 1; i <= maxIter; i++) {
      nextX = zx * zx - zy * zy + cx;
      nextY = 2 * zx * zy + cy;
      zx = nextX;
      zy = nextY;
      if (zx * zx + zy * zy > 4) { return i; }
    }
    return maxIter;
  }

  function colorForCount(count, maxIter) {
    var blue = 0;
    if (count >= maxIter) { return [17, 24, 39]; }
    blue = Math.floor(120 + 135 * (count / maxIter));
    return [37, 99, blue];
  }

  function pointLine(cx, cy, maxIter) {
    var count = mandelbrotEscape(cx, cy, maxIter);
    if (count >= maxIter) {
      return 'Point (' + cx + ', ' + cy + ') stays inside the set for ' + maxIter + ' iterations.';
    }
    return 'Point (' + cx + ', ' + cy + ') escapes after ' + count + ' iterations.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mandelbrotEscape: mandelbrotEscape, colorForCount: colorForCount, pointLine: pointLine };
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
    var root = document.querySelector('[data-tool-shell="mandelbrot-set-viewer"]');
    if (!root) { return; }
    var centerX = root.querySelector('#mb-center-x');
    var centerY = root.querySelector('#mb-center-y');
    var zoomInput = root.querySelector('#mb-zoom');
    var maxIterInput = root.querySelector('#mb-max-iter');
    var canvas = root.querySelector('#mb-canvas');
    var result = root.querySelector('#mb-result');
    var error = root.querySelector('#mb-error');
    var status = root.querySelector('#mb-status');
    if (!centerX || !centerY || !zoomInput || !maxIterInput || !canvas || !result || !error || !status) { return; }

    function drawNow() {
      error.textContent = '';
      status.textContent = '';
      var cx = Number(centerX.value);
      var cy = Number(centerY.value);
      var zoom = Number(zoomInput.value);
      var maxIter = Number(maxIterInput.value);
      if (!isFinite(cx) || !isFinite(cy) || !isFinite(zoom) || !isFinite(maxIter)) {
        error.textContent = 'Enter numbers for the center, zoom, and max iterations.';
        result.textContent = '';
        return;
      }
      if (zoom < 0.5 || zoom > 100) {
        error.textContent = 'Enter a zoom from 0.5 to 100.';
        result.textContent = '';
        return;
      }
      if (maxIter < 10 || maxIter > 500) {
        error.textContent = 'Enter max iterations from 10 to 500.';
        result.textContent = '';
        return;
      }
      var width = canvas.width;
      var height = canvas.height;
      var ctx = canvas.getContext('2d');
      var image = ctx.createImageData(width, height);
      var data = image.data;
      var range = 3 / zoom;
      var inside = 0;
      var px = 0;
      var py = 0;
      var x = 0;
      var y = 0;
      var count = 0;
      var color = [0, 0, 0];
      var pos = 0;
      for (py = 0; py < height; py++) {
        for (px = 0; px < width; px++) {
          x = cx + (px / width - 0.5) * range;
          y = cy + (py / height - 0.5) * range;
          count = mandelbrotEscape(x, y, Math.floor(maxIter));
          if (count >= Math.floor(maxIter)) { inside++; }
          color = colorForCount(count, Math.floor(maxIter));
          pos = (py * width + px) * 4;
          data[pos] = color[0];
          data[pos + 1] = color[1];
          data[pos + 2] = color[2];
          data[pos + 3] = 255;
        }
      }
      ctx.putImageData(image, 0, 0);
      var percent = Math.round(inside / (width * height) * 100);
      var lines = [];
      lines.push('Drew the Mandelbrot set around (' + cx + ', ' + cy + ') at zoom ' + zoom + ' with ' + Math.floor(maxIter) + ' max iterations.');
      lines.push(percent + ' percent of the drawn points stayed inside the set.');
      lines.push(pointLine(0, 0, Math.floor(maxIter)));
      lines.push(pointLine(2, 0, Math.floor(maxIter)));
      result.textContent = lines.join('\n');
      status.textContent = 'Drawing done.';
    }

    function clearAll() {
      centerX.value = '';
      centerY.value = '';
      zoomInput.value = '';
      maxIterInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      var ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      centerX.focus();
    }

    root.querySelector('#mb-draw').addEventListener('click', drawNow);
    root.querySelector('#mb-clear').addEventListener('click', clearAll);
    root.querySelector('#mb-example').addEventListener('click', function () {
      centerX.value = '-0.5';
      centerY.value = '0';
      zoomInput.value = '1';
      maxIterInput.value = '100';
      drawNow();
    });
    root.querySelector('#mb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mandelbrot-set-viewer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
