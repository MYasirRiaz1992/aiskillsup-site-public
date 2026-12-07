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

  // Solve a single equation a*x + b = c. Returns x and the steps.
  function solveLinear(a, b, c) {
    if (a === 0) {
      throw new Error('a cannot be zero, because then there is no x to solve for.');
    }
    var x = (c - b) / a;
    var steps = [];
    steps.push('Start with ' + round4(a) + 'x + ' + round4(b) + ' = ' + round4(c) + '.');
    steps.push('Move ' + round4(b) + ' to the other side: ' + round4(a) + 'x = ' + round4(c) + ' - ' + round4(b) + ' = ' + round4(c - b) + '.');
    steps.push('Divide both sides by ' + round4(a) + ': x = ' + round4(c - b) + ' / ' + round4(a) + ' = ' + round4(x) + '.');
    return { x: round4(x), steps: steps };
  }

  // Solve a 2x2 system by elimination. First x is removed, then y is found,
  // then x is found from the first equation.
  function solveSystem(a1, b1, c1, a2, b2, c2) {
    var denom = b1 * a2 - b2 * a1;
    if (denom === 0) {
      throw new Error('The two equations do not have one single answer. They may be the same line, or parallel lines that never meet.');
    }
    var y = (c1 * a2 - c2 * a1) / denom;
    var x;
    if (a1 !== 0) {
      x = (c1 - b1 * y) / a1;
    } else if (a2 !== 0) {
      x = (c2 - b2 * y) / a2;
    } else {
      throw new Error('Both equations are missing x, so x cannot be found.');
    }
    var steps = [];
    steps.push('Equation 1: ' + round4(a1) + 'x + ' + round4(b1) + 'y = ' + round4(c1) + '. Equation 2: ' + round4(a2) + 'x + ' + round4(b2) + 'y = ' + round4(c2) + '.');
    steps.push('Multiply equation 1 by ' + round4(a2) + ' and equation 2 by ' + round4(a1) + ' so both have the same x term, then subtract to remove x.');
    steps.push('That leaves ' + round4(denom) + 'y = ' + round4(c1 * a2 - c2 * a1) + ', so y = ' + round4(y) + '.');
    if (a1 !== 0) {
      steps.push('Put y = ' + round4(y) + ' into equation 1: ' + round4(a1) + 'x = ' + round4(c1) + ' - ' + round4(b1) + ' x ' + round4(y) + ' = ' + round4(c1 - b1 * y) + ', so x = ' + round4(x) + '.');
    } else {
      steps.push('Put y = ' + round4(y) + ' into equation 2: ' + round4(a2) + 'x = ' + round4(c2) + ' - ' + round4(b2) + ' x ' + round4(y) + ' = ' + round4(c2 - b2 * y) + ', so x = ' + round4(x) + '.');
    }
    return { x: round4(x), y: round4(y), steps: steps };
  }

  function linearResultText(mode, values) {
    if (mode === 'system') {
      var out = solveSystem(values.a1, values.b1, values.c1, values.a2, values.b2, values.c2);
      return 'x = ' + out.x + ', y = ' + out.y + '. Steps: ' + out.steps.join(' ');
    }
    var single = solveLinear(values.a, values.b, values.c);
    return 'x = ' + single.x + '. Steps: ' + single.steps.join(' ');
  }

  function linearVisual(mode, values) {
    var bars = [];
    var text = '';
    if (mode === 'system') {
      var out;
      try { out = solveSystem(values.a1, values.b1, values.c1, values.a2, values.b2, values.c2); } catch (e) { return null; }
      var maxAbs = Math.max(Math.abs(out.x), Math.abs(out.y), 1);
      bars.push({ label: 'x = ' + out.x, value: out.x, width: Math.abs(out.x) / maxAbs * 100 });
      bars.push({ label: 'y = ' + out.y, value: out.y, width: Math.abs(out.y) / maxAbs * 100 });
      text = 'The two answers compared: x = ' + out.x + ', y = ' + out.y + '.';
    } else {
      var single;
      try { single = solveLinear(values.a, values.b, values.c); } catch (e) { return null; }
      bars.push({ label: 'x = ' + single.x, value: single.x, width: 100 });
      text = 'The answer is x = ' + single.x + '.';
    }
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveLinear: solveLinear, solveSystem: solveSystem, linearResultText: linearResultText, linearVisual: linearVisual };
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
    var root = document.querySelector('[data-tool-shell="linear-equation-solver-algebraic-engine"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#le-mode');
    var aInput = root.querySelector('#le-a');
    var bInput = root.querySelector('#le-b');
    var cInput = root.querySelector('#le-c');
    var a1Input = root.querySelector('#le-a1');
    var b1Input = root.querySelector('#le-b1');
    var c1Input = root.querySelector('#le-c1');
    var a2Input = root.querySelector('#le-a2');
    var b2Input = root.querySelector('#le-b2');
    var c2Input = root.querySelector('#le-c2');
    var result = root.querySelector('#le-result');
    var error = root.querySelector('#le-error');
    var status = root.querySelector('#le-status');
    var visualEmpty = root.querySelector('#le-visual-empty');
    var visualContent = root.querySelector('#le-visual-content');
    var visualText = root.querySelector('#le-visual-text');
    var visualBars = root.querySelector('#le-visual-bars');
    if (!modeInput || !aInput || !bInput || !cInput || !a1Input || !b1Input || !c1Input || !a2Input || !b2Input || !c2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'le-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'le-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      var mode = modeInput.value;
      if (mode === 'system') {
        return {
          mode: mode,
          a1: readNumber(a1Input.value, 'a1'),
          b1: readNumber(b1Input.value, 'b1'),
          c1: readNumber(c1Input.value, 'c1'),
          a2: readNumber(a2Input.value, 'a2'),
          b2: readNumber(b2Input.value, 'b2'),
          c2: readNumber(c2Input.value, 'c2')
        };
      }
      return {
        mode: mode,
        a: readNumber(aInput.value, 'a'),
        b: readNumber(bInput.value, 'b'),
        c: readNumber(cInput.value, 'c')
      };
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
      try { text = linearResultText(values.mode, values); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(linearVisual(values.mode, values));
    }

    function clearAll() {
      modeInput.value = 'single';
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      a1Input.value = '';
      b1Input.value = '';
      c1Input.value = '';
      a2Input.value = '';
      b2Input.value = '';
      c2Input.value = '';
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
    [modeInput, aInput, bInput, cInput, a1Input, b1Input, c1Input, a2Input, b2Input, c2Input].forEach(bindKeys);

    root.querySelector('#le-calculate').addEventListener('click', calculateNow);
    root.querySelector('#le-clear').addEventListener('click', clearAll);
    root.querySelector('#le-example').addEventListener('click', function () {
      modeInput.value = 'single';
      aInput.value = '2';
      bInput.value = '3';
      cInput.value = '11';
      calculateNow();
    });
    root.querySelector('#le-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#le-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'linear-equation-solver-algebraic-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
