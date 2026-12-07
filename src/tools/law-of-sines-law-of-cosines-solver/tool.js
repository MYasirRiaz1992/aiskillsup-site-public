(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function toRadians(degrees) {
    return degrees * Math.PI / 180;
  }

  function toDegrees(radians) {
    return radians * 180 / Math.PI;
  }

  function clampCos(value) {
    if (value > 1) { return 1; }
    if (value < -1) { return -1; }
    return value;
  }

  function checkSide(value, name) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0) {
      throw new Error(name + ' must be a number greater than 0.');
    }
  }

  function checkAngle(value, name) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0 || value >= 180) {
      throw new Error(name + ' must be between 0 and 180 degrees.');
    }
  }

  // Solve a triangle from SAS, SSS or ASA. Side a is opposite angle A,
  // side b is opposite angle B, and side c is opposite angle C.
  function solveTriangle(mode, v1, v2, v3) {
    var a = 0;
    var b = 0;
    var c = 0;
    var A = 0;
    var B = 0;
    var C = 0;
    if (mode === 'sas') {
      a = v1; b = v2; C = v3;
      checkSide(a, 'Side a');
      checkSide(b, 'Side b');
      checkAngle(C, 'Angle C');
      c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(toRadians(C)));
      A = toDegrees(Math.acos(clampCos((b * b + c * c - a * a) / (2 * b * c))));
      B = 180 - A - C;
    } else if (mode === 'sss') {
      a = v1; b = v2; c = v3;
      checkSide(a, 'Side a');
      checkSide(b, 'Side b');
      checkSide(c, 'Side c');
      if (a + b <= c || a + c <= b || b + c <= a) {
        throw new Error('These three sides cannot make a triangle. Each side must be shorter than the other two added together.');
      }
      A = toDegrees(Math.acos(clampCos((b * b + c * c - a * a) / (2 * b * c))));
      B = toDegrees(Math.acos(clampCos((a * a + c * c - b * b) / (2 * a * c))));
      C = 180 - A - B;
    } else if (mode === 'asa') {
      A = v1; B = v2; c = v3;
      checkAngle(A, 'Angle A');
      checkAngle(B, 'Angle B');
      checkSide(c, 'Side c');
      C = 180 - A - B;
      if (C <= 0) {
        throw new Error('The two angles must add to less than 180 degrees.');
      }
      a = c * Math.sin(toRadians(A)) / Math.sin(toRadians(C));
      b = c * Math.sin(toRadians(B)) / Math.sin(toRadians(C));
    } else {
      throw new Error('Pick SAS, SSS or ASA first.');
    }
    return { a: a, b: b, c: c, A: A, B: B, C: C, mode: mode };
  }

  function resultText(mode, v1, v2, v3) {
    var out = solveTriangle(mode, v1, v2, v3);
    var text = 'Sides: a = ' + round2(out.a) + ', b = ' + round2(out.b) + ', c = ' + round2(out.c) + '. ';
    text = text + 'Angles: A = ' + round2(out.A) + ' degrees, B = ' + round2(out.B) + ' degrees, C = ' + round2(out.C) + ' degrees.';
    return text;
  }

  function triangleVisual(mode, v1, v2, v3) {
    var out;
    try { out = solveTriangle(mode, v1, v2, v3); } catch (e) { return null; }
    var maxSide = Math.max(out.a, out.b, out.c);
    var bars = [
      { label: 'Side a: ' + round2(out.a), value: out.a, width: out.a / maxSide * 100 },
      { label: 'Side b: ' + round2(out.b), value: out.b, width: out.b / maxSide * 100 },
      { label: 'Side c: ' + round2(out.c), value: out.c, width: out.c / maxSide * 100 }
    ];
    var text = 'Sides a ' + round2(out.a) + ', b ' + round2(out.b) + ', c ' + round2(out.c) + '. Angles A ' + round2(out.A) + ', B ' + round2(out.B) + ', C ' + round2(out.C) + ' degrees.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveTriangle: solveTriangle, resultText: resultText, triangleVisual: triangleVisual };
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
    var root = document.querySelector('[data-tool-shell="law-of-sines-law-of-cosines-solver"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#ls-mode');
    var label1 = root.querySelector('#ls-label1');
    var label2 = root.querySelector('#ls-label2');
    var label3 = root.querySelector('#ls-label3');
    var v1Input = root.querySelector('#ls-v1');
    var v2Input = root.querySelector('#ls-v2');
    var v3Input = root.querySelector('#ls-v3');
    var result = root.querySelector('#ls-result');
    var error = root.querySelector('#ls-error');
    var status = root.querySelector('#ls-status');
    var visualEmpty = root.querySelector('#ls-visual-empty');
    var visualContent = root.querySelector('#ls-visual-content');
    var visualText = root.querySelector('#ls-visual-text');
    var visualBars = root.querySelector('#ls-visual-bars');
    if (!modeInput || !label1 || !label2 || !label3 || !v1Input || !v2Input || !v3Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function updateLabels() {
      if (modeInput.value === 'sas') {
        label1.textContent = 'Side a';
        label2.textContent = 'Side b';
        label3.textContent = 'Included angle C, in degrees';
        v1Input.placeholder = 'Enter side a, for example 5';
        v2Input.placeholder = 'Enter side b, for example 7';
        v3Input.placeholder = 'Enter angle C, for example 60';
      } else if (modeInput.value === 'sss') {
        label1.textContent = 'Side a';
        label2.textContent = 'Side b';
        label3.textContent = 'Side c';
        v1Input.placeholder = 'Enter side a, for example 3';
        v2Input.placeholder = 'Enter side b, for example 4';
        v3Input.placeholder = 'Enter side c, for example 5';
      } else {
        label1.textContent = 'Angle A, in degrees';
        label2.textContent = 'Angle B, in degrees';
        label3.textContent = 'Side c';
        v1Input.placeholder = 'Enter angle A, for example 30';
        v2Input.placeholder = 'Enter angle B, for example 60';
        v3Input.placeholder = 'Enter side c, for example 10';
      }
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
        track.setAttribute('class', 'ls-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ls-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (v1Input.value.trim() === '' || v2Input.value.trim() === '' || v3Input.value.trim() === '') {
        error.textContent = 'Enter all three values first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(modeInput.value, Number(v1Input.value), Number(v2Input.value), Number(v3Input.value)); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(triangleVisual(modeInput.value, Number(v1Input.value), Number(v2Input.value), Number(v3Input.value)));
    }

    function clearAll() {
      v1Input.value = '';
      v2Input.value = '';
      v3Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      v1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(v1Input);
    bindKeys(v2Input);
    bindKeys(v3Input);

    modeInput.addEventListener('change', updateLabels);
    updateLabels();
    root.querySelector('#ls-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ls-clear').addEventListener('click', clearAll);
    root.querySelector('#ls-example').addEventListener('click', function () {
      modeInput.value = 'sas';
      updateLabels();
      v1Input.value = '5';
      v2Input.value = '7';
      v3Input.value = '60';
      calculateNow();
    });
    root.querySelector('#ls-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ls-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'law-of-sines-law-of-cosines-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
