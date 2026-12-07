(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function readNumber(value, name) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + name + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(name + ' must be a number.');
    }
    return num;
  }

  function checkBase(b) {
    if (b <= 0 || b === 1) {
      throw new Error('The base must be a positive number other than 1.');
    }
  }

  // Work out log base b of x.
  function logBase(b, x) {
    checkBase(b);
    if (x <= 0) {
      throw new Error('x must be a positive number, because a logarithm is only defined for positive numbers.');
    }
    return round4(Math.log(x) / Math.log(b));
  }

  // Solve log base b of x = c, so x = b to the power c.
  function solveLogEquation(b, c) {
    checkBase(b);
    return round4(Math.pow(b, c));
  }

  // Solve b to the power x = c, so x = log base b of c.
  function solveExpEquation(b, c) {
    checkBase(b);
    if (c <= 0) {
      throw new Error('c must be a positive number, because a power of a positive base is always positive.');
    }
    return round4(Math.log(c) / Math.log(b));
  }

  function logResultText(mode, b, x, c) {
    if (mode === 'solve-log') {
      var solved = solveLogEquation(b, c);
      return 'log base ' + round4(b) + ' of x = ' + round4(c) + ', so x = ' + round4(b) + ' to the power ' + round4(c) + ' = ' + solved + '.';
    }
    if (mode === 'solve-exp') {
      var expAnswer = solveExpEquation(b, c);
      return round4(b) + ' to the power x = ' + round4(c) + ', so x = log base ' + round4(b) + ' of ' + round4(c) + ' = ' + expAnswer + '.';
    }
    var value = logBase(b, x);
    return 'log base ' + round4(b) + ' of ' + round4(x) + ' = ' + value + ', because ' + round4(b) + ' to the power ' + value + ' = ' + round4(x) + '.';
  }

  function logVisual(mode, b, x, c) {
    var bars = [];
    var text = '';
    if (mode === 'solve-log') {
      var solved;
      try { solved = solveLogEquation(b, c); } catch (e) { return null; }
      bars.push({ label: 'x = ' + solved, value: solved, width: 100 });
      text = 'The answer is x = ' + solved + '.';
    } else if (mode === 'solve-exp') {
      var expAnswer;
      try { expAnswer = solveExpEquation(b, c); } catch (e) { return null; }
      bars.push({ label: 'x = ' + expAnswer, value: expAnswer, width: 100 });
      text = 'The answer is x = ' + expAnswer + '.';
    } else {
      var value;
      try { value = logBase(b, x); } catch (e) { return null; }
      bars.push({ label: 'log base ' + round4(b) + ' of ' + round4(x) + ' = ' + value, value: value, width: 100 });
      text = 'log base ' + round4(b) + ' of ' + round4(x) + ' = ' + value + '.';
    }
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { logBase: logBase, solveLogEquation: solveLogEquation, solveExpEquation: solveExpEquation, logResultText: logResultText, logVisual: logVisual };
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
    var root = document.querySelector('[data-tool-shell="logarithmic-equation-solver-evaluate"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#lg-mode');
    var baseInput = root.querySelector('#lg-base');
    var xInput = root.querySelector('#lg-x');
    var cInput = root.querySelector('#lg-c');
    var result = root.querySelector('#lg-result');
    var error = root.querySelector('#lg-error');
    var status = root.querySelector('#lg-status');
    var visualEmpty = root.querySelector('#lg-visual-empty');
    var visualContent = root.querySelector('#lg-visual-content');
    var visualText = root.querySelector('#lg-visual-text');
    var visualBars = root.querySelector('#lg-visual-bars');
    if (!modeInput || !baseInput || !xInput || !cInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'lg-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lg-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      var mode = modeInput.value;
      var b = readNumber(baseInput.value, 'the base');
      if (mode === 'solve-log') {
        return { mode: mode, b: b, x: null, c: readNumber(cInput.value, 'c') };
      }
      if (mode === 'solve-exp') {
        return { mode: mode, b: b, x: null, c: readNumber(cInput.value, 'c') };
      }
      return { mode: mode, b: b, x: readNumber(xInput.value, 'x'), c: null };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values;
      try { values = readValues(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = logResultText(values.mode, values.b, values.x, values.c); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(logVisual(values.mode, values.b, values.x, values.c));
    }

    function clearAll() {
      modeInput.value = 'evaluate';
      baseInput.value = '';
      xInput.value = '';
      cInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      baseInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, baseInput, xInput, cInput].forEach(bindKeys);

    root.querySelector('#lg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lg-clear').addEventListener('click', clearAll);
    root.querySelector('#lg-example').addEventListener('click', function () {
      modeInput.value = 'evaluate';
      baseInput.value = '2';
      xInput.value = '8';
      cInput.value = '';
      calculateNow();
    });
    root.querySelector('#lg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'logarithmic-equation-solver-evaluate-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
