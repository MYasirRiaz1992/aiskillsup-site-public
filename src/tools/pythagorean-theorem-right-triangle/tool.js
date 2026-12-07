(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function readSide(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num) || num <= 0) {
      throw new Error(label + ' must be a number above zero.');
    }
    return num;
  }

  function solveHypotenuse(a, b) {
    return round4(Math.sqrt(a * a + b * b));
  }

  function solveLeg(hyp, leg) {
    if (hyp <= leg) {
      throw new Error('The hypotenuse must be longer than the known leg.');
    }
    return round4(Math.sqrt(hyp * hyp - leg * leg));
  }

  function pythagorasResultText(solveFor, aValue, bValue, cValue) {
    var a;
    var b;
    var c;
    if (solveFor === 'c') {
      a = readSide(aValue, 'leg a');
      b = readSide(bValue, 'leg b');
      c = solveHypotenuse(a, b);
      return 'With legs a = ' + round4(a) + ' and b = ' + round4(b) + ', the hypotenuse is c = ' + c + '. Check: ' + round4(a) + '^2 + ' + round4(b) + '^2 = ' + round4(c) + '^2.';
    }
    if (solveFor === 'a') {
      b = readSide(bValue, 'leg b');
      c = readSide(cValue, 'hypotenuse c');
      a = solveLeg(c, b);
      return 'With leg b = ' + round4(b) + ' and hypotenuse c = ' + round4(c) + ', the missing leg is a = ' + a + '.';
    }
    if (solveFor === 'b') {
      a = readSide(aValue, 'leg a');
      c = readSide(cValue, 'hypotenuse c');
      b = solveLeg(c, a);
      return 'With leg a = ' + round4(a) + ' and hypotenuse c = ' + round4(c) + ', the missing leg is b = ' + b + '.';
    }
    throw new Error('Choose a side to find first.');
  }

  function pythagorasSides(solveFor, aValue, bValue, cValue) {
    var a;
    var b;
    var c;
    try {
      if (solveFor === 'c') {
        a = readSide(aValue, 'leg a');
        b = readSide(bValue, 'leg b');
        c = solveHypotenuse(a, b);
      } else if (solveFor === 'a') {
        b = readSide(bValue, 'leg b');
        c = readSide(cValue, 'hypotenuse c');
        a = solveLeg(c, b);
      } else if (solveFor === 'b') {
        a = readSide(aValue, 'leg a');
        c = readSide(cValue, 'hypotenuse c');
        b = solveLeg(c, a);
      } else {
        return null;
      }
    } catch (e) {
      return null;
    }
    return { a: a, b: b, c: c };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveHypotenuse: solveHypotenuse, solveLeg: solveLeg, pythagorasResultText: pythagorasResultText, pythagorasSides: pythagorasSides };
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
    var root = document.querySelector('[data-tool-shell="pythagorean-theorem-right-triangle"]');
    if (!root) { return; }
    var solveInput = root.querySelector('#py-solve');
    var aInput = root.querySelector('#py-a');
    var bInput = root.querySelector('#py-b');
    var cInput = root.querySelector('#py-c');
    var result = root.querySelector('#py-result');
    var error = root.querySelector('#py-error');
    var status = root.querySelector('#py-status');
    var visualEmpty = root.querySelector('#py-visual-empty');
    var visualContent = root.querySelector('#py-visual-content');
    var visualText = root.querySelector('#py-visual-text');
    var canvas = root.querySelector('#py-canvas');
    if (!solveInput || !aInput || !bInput || !cInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !canvas) { return; }

    function drawTriangle(sides) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var scale = 170 / Math.max(sides.a, sides.b);
      var ax = 40;
      var ay = 180;
      var bx = 40 + sides.a * scale;
      var by = 180;
      var cx = 40;
      var cy = 180 - sides.b * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.fillStyle = '#dbeafe';
      ctx.fill();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax + 14, ay);
      ctx.lineTo(ax + 14, ay - 14);
      ctx.lineTo(ax, ay - 14);
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('a = ' + sides.a, (ax + bx) / 2, ay + 20);
      ctx.fillText('b = ' + sides.b, ax - 12, (ay + cy) / 2);
      ctx.fillText('c = ' + sides.c, (bx + cx) / 2 + 18, (by + cy) / 2 - 6);
    }

    function renderVisual(sides) {
      if (!sides) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = 'Right triangle with legs a = ' + sides.a + ' and b = ' + sides.b + ', and hypotenuse c = ' + sides.c + '.';
      drawTriangle(sides);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var sides;
      try {
        text = pythagorasResultText(solveInput.value, aInput.value, bInput.value, cInput.value);
        sides = pythagorasSides(solveInput.value, aInput.value, bInput.value, cInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(sides);
    }

    function clearAll() {
      solveInput.value = 'c';
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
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
    [solveInput, aInput, bInput, cInput].forEach(bindKeys);

    root.querySelector('#py-calculate').addEventListener('click', calculateNow);
    root.querySelector('#py-clear').addEventListener('click', clearAll);
    root.querySelector('#py-example').addEventListener('click', function () {
      solveInput.value = 'c';
      aInput.value = '3';
      bInput.value = '4';
      cInput.value = '';
      calculateNow();
    });
    root.querySelector('#py-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#py-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pythagorean-theorem-right-triangle-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
