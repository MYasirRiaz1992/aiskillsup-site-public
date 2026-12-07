(function () {
  'use strict';

  function readInt(text, name) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter a whole number for ' + name + '.');
    }
    var num = Number(text);
    if (isNaN(num) || !isFinite(num) || Math.floor(num) !== num) {
      throw new Error(name + ' must be a whole number.');
    }
    return num;
  }

  function readModulus(text) {
    var m = readInt(text, 'm');
    if (m <= 0) {
      throw new Error('The modulus m must be a whole number above zero.');
    }
    return m;
  }

  function modValue(a, m) {
    var r = a % m;
    if (r < 0) { r = r + m; }
    return r;
  }

  function gcd(a, b) {
    var x = Math.abs(a);
    var y = Math.abs(b);
    while (y !== 0) {
      var t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function extendedGcd(a, b) {
    if (b === 0) {
      return { g: a, x: 1, y: 0 };
    }
    var next = extendedGcd(b, a % b);
    return { g: next.g, x: next.y, y: next.x - Math.floor(a / b) * next.y };
  }

  function modInverse(a, m) {
    var eg = extendedGcd(modValue(a, m), m);
    if (eg.g !== 1) {
      throw new Error('There is no inverse for ' + a + ' mod ' + m + ' because they share a factor above 1.');
    }
    return modValue(eg.x, m);
  }

  function solveCongruence(a, b, m) {
    var g = gcd(a, m);
    if (modValue(b, g) !== 0) {
      throw new Error('There is no solution because ' + g + ' divides ' + a + ' and ' + m + ' but does not divide ' + b + '.');
    }
    var a1 = a / g;
    var b1 = b / g;
    var m1 = m / g;
    var inv = modInverse(a1, m1);
    var x0 = modValue(inv * b1, m1);
    var solutions = [];
    for (var k = 0; k < g; k++) {
      solutions.push(x0 + k * m1);
    }
    return { first: x0, step: m1, count: g, solutions: solutions };
  }

  function moduloResultText(mode, aText, bText, mText) {
    var m = readModulus(mText);
    var a = readInt(aText, 'a');
    if (mode === 'mod') {
      return a + ' mod ' + m + ' = ' + modValue(a, m) + '.';
    }
    if (mode === 'solve') {
      var b = readInt(bText, 'b');
      var solved = solveCongruence(a, b, m);
      if (solved.count === 1) {
        return a + 'x = ' + b + ' mod ' + m + ' has the solution x = ' + solved.first + '.';
      }
      return a + 'x = ' + b + ' mod ' + m + ' has ' + solved.count + ' solutions: x = ' + solved.solutions.join(', ') + '.';
    }
    throw new Error('Choose what to do first.');
  }

  function moduloVisual(mode, aText, bText, mText) {
    var m;
    var a;
    try {
      m = readModulus(mText);
      a = readInt(aText, 'a');
    } catch (e) { return null; }
    if (mode === 'mod') {
      var r = modValue(a, m);
      return {
        bars: [{ label: a + ' mod ' + m + ' = ' + r, value: r, width: m === 0 ? 0 : r / m * 100 }],
        text: a + ' mod ' + m + ' = ' + r + '.'
      };
    }
    var b;
    try { b = readInt(bText, 'b'); } catch (e) { return null; }
    var solved;
    try { solved = solveCongruence(a, b, m); } catch (e) { return null; }
    var bars = [];
    for (var i = 0; i < solved.solutions.length; i++) {
      bars.push({
        label: 'x = ' + solved.solutions[i],
        value: solved.solutions[i],
        width: m === 0 ? 0 : solved.solutions[i] / m * 100
      });
    }
    return { bars: bars, text: 'Solutions: x = ' + solved.solutions.join(', ') + ' mod ' + m + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { modValue: modValue, gcd: gcd, modInverse: modInverse, solveCongruence: solveCongruence, moduloResultText: moduloResultText, moduloVisual: moduloVisual };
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
    var root = document.querySelector('[data-tool-shell="modulo-arithmetic-linear-congruence"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#mc-mode');
    var aInput = root.querySelector('#mc-a');
    var bInput = root.querySelector('#mc-b');
    var mInput = root.querySelector('#mc-m');
    var result = root.querySelector('#mc-result');
    var error = root.querySelector('#mc-error');
    var status = root.querySelector('#mc-status');
    var visualEmpty = root.querySelector('#mc-visual-empty');
    var visualContent = root.querySelector('#mc-visual-content');
    var visualText = root.querySelector('#mc-visual-text');
    var visualBars = root.querySelector('#mc-visual-bars');
    if (!modeInput || !aInput || !bInput || !mInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'mc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'mc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = moduloResultText(modeInput.value, aInput.value, bInput.value, mInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(moduloVisual(modeInput.value, aInput.value, bInput.value, mInput.value));
    }

    function clearAll() {
      modeInput.value = 'mod';
      aInput.value = '';
      bInput.value = '';
      mInput.value = '';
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
    [modeInput, aInput, bInput, mInput].forEach(bindKeys);

    root.querySelector('#mc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#mc-clear').addEventListener('click', clearAll);
    root.querySelector('#mc-example').addEventListener('click', function () {
      modeInput.value = 'mod';
      aInput.value = '17';
      bInput.value = '';
      mInput.value = '5';
      calculateNow();
    });
    root.querySelector('#mc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'modulo-arithmetic-linear-congruence-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
