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

  // Solve a two-variable linear program by listing every corner point of
  // the feasible region and picking the best one. The feasible region is
  // bounded by the two limits plus x >= 0 and y >= 0.
  function solveLP(c1, c2, maximize, a1, b1, d1, a2, b2, d2) {
    var limits = [
      { a: a1, b: b1, d: d1, label: 'limit 1' },
      { a: a2, b: b2, d: d2, label: 'limit 2' }
    ];
    for (var i = 0; i < limits.length; i++) {
      var lim = limits[i];
      if (lim.a === 0 && lim.b === 0) {
        if (lim.d < 0) {
          throw new Error('No point meets all the limits, because ' + lim.label + ' is impossible on its own.');
        }
      }
    }
    // Unbounded check: if the goal can grow forever in one direction,
    // there is no best answer.
    if (maximize) {
      if (c1 > 0 && a1 <= 0 && a2 <= 0) {
        throw new Error('The goal can grow without limit in the x direction, so there is no best answer. Add a limit that bounds x.');
      }
      if (c2 > 0 && b1 <= 0 && b2 <= 0) {
        throw new Error('The goal can grow without limit in the y direction, so there is no best answer. Add a limit that bounds y.');
      }
    } else {
      if (c1 < 0 && a1 <= 0 && a2 <= 0) {
        throw new Error('The goal can fall without limit in the x direction, so there is no best answer. Add a limit that bounds x.');
      }
      if (c2 < 0 && b1 <= 0 && b2 <= 0) {
        throw new Error('The goal can fall without limit in the y direction, so there is no best answer. Add a limit that bounds y.');
      }
    }

    // Lines whose crossings give the corner points: x = 0, y = 0 and the
    // two limit lines.
    var lines = [
      { a: 1, b: 0, d: 0, label: 'x = 0' },
      { a: 0, b: 1, d: 0, label: 'y = 0' }
    ];
    for (var l = 0; l < limits.length; l++) {
      if (limits[l].a === 0 && limits[l].b === 0) { continue; }
      lines.push({ a: limits[l].a, b: limits[l].b, d: limits[l].d, label: limits[l].label });
    }

    function feasible(x, y) {
      var eps = 0.000000001;
      if (x < -eps || y < -eps) { return false; }
      if (a1 * x + b1 * y > d1 + eps) { return false; }
      if (a2 * x + b2 * y > d2 + eps) { return false; }
      return true;
    }

    var corners = [];
    var seen = {};
    for (var p = 0; p < lines.length; p++) {
      for (var q = p + 1; q < lines.length; q++) {
        var det = lines[p].a * lines[q].b - lines[q].a * lines[p].b;
        if (Math.abs(det) < 0.000000000001) { continue; }
        var x = (lines[p].d * lines[q].b - lines[q].d * lines[p].b) / det;
        var y = (lines[p].a * lines[q].d - lines[q].a * lines[p].d) / det;
        x = round4(x);
        y = round4(y);
        if (!feasible(x, y)) { continue; }
        var key = x + ',' + y;
        if (seen[key]) { continue; }
        seen[key] = true;
        corners.push({ x: x, y: y, value: round4(c1 * x + c2 * y), at: lines[p].label + ' and ' + lines[q].label });
      }
    }
    if (corners.length === 0) {
      throw new Error('No point meets all the limits, so the allowed region is empty. Loosen a limit and try again.');
    }
    var best = corners[0];
    for (var k = 1; k < corners.length; k++) {
      if (maximize) {
        if (corners[k].value > best.value) { best = corners[k]; }
      } else {
        if (corners[k].value < best.value) { best = corners[k]; }
      }
    }
    return { corners: corners, best: best, maximize: maximize };
  }

  function lpResultText(c1, c2, maximize, a1, b1, d1, a2, b2, d2) {
    var out = solveLP(c1, c2, maximize, a1, b1, d1, a2, b2, d2);
    var parts = [];
    for (var i = 0; i < out.corners.length; i++) {
      var corner = out.corners[i];
      parts.push('(' + corner.x + ', ' + corner.y + ') gives ' + corner.value);
    }
    var goal = maximize ? 'Maximum' : 'Minimum';
    return goal + ' value ' + out.best.value + ' at x = ' + out.best.x + ', y = ' + out.best.y + '. Corner points: ' + parts.join('; ') + '.';
  }

  function lpVisual(c1, c2, maximize, a1, b1, d1, a2, b2, d2) {
    var out;
    try { out = solveLP(c1, c2, maximize, a1, b1, d1, a2, b2, d2); } catch (e) { return null; }
    var bars = [];
    var maxAbs = 0;
    for (var i = 0; i < out.corners.length; i++) {
      if (Math.abs(out.corners[i].value) > maxAbs) { maxAbs = Math.abs(out.corners[i].value); }
    }
    for (var j = 0; j < out.corners.length; j++) {
      var corner = out.corners[j];
      bars.push({
        label: '(' + corner.x + ', ' + corner.y + '): ' + corner.value,
        value: corner.value,
        width: maxAbs === 0 ? 0 : Math.abs(corner.value) / maxAbs * 100
      });
    }
    var text = (maximize ? 'Maximum ' : 'Minimum ') + out.best.value + ' at (' + out.best.x + ', ' + out.best.y + ').';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveLP: solveLP, lpResultText: lpResultText, lpVisual: lpVisual };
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
    var root = document.querySelector('[data-tool-shell="linear-programming-solver"]');
    if (!root) { return; }
    var directionInput = root.querySelector('#lp-direction');
    var c1Input = root.querySelector('#lp-c1');
    var c2Input = root.querySelector('#lp-c2');
    var a1Input = root.querySelector('#lp-a1');
    var b1Input = root.querySelector('#lp-b1');
    var d1Input = root.querySelector('#lp-d1');
    var a2Input = root.querySelector('#lp-a2');
    var b2Input = root.querySelector('#lp-b2');
    var d2Input = root.querySelector('#lp-d2');
    var result = root.querySelector('#lp-result');
    var error = root.querySelector('#lp-error');
    var status = root.querySelector('#lp-status');
    var visualEmpty = root.querySelector('#lp-visual-empty');
    var visualContent = root.querySelector('#lp-visual-content');
    var visualText = root.querySelector('#lp-visual-text');
    var visualBars = root.querySelector('#lp-visual-bars');
    if (!directionInput || !c1Input || !c2Input || !a1Input || !b1Input || !d1Input || !a2Input || !b2Input || !d2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'lp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      return {
        c1: readNumber(c1Input.value, 'c1'),
        c2: readNumber(c2Input.value, 'c2'),
        maximize: directionInput.value === 'max',
        a1: readNumber(a1Input.value, 'a1'),
        b1: readNumber(b1Input.value, 'b1'),
        d1: readNumber(d1Input.value, 'd1'),
        a2: readNumber(a2Input.value, 'a2'),
        b2: readNumber(b2Input.value, 'b2'),
        d2: readNumber(d2Input.value, 'd2')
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
      try {
        text = lpResultText(values.c1, values.c2, values.maximize, values.a1, values.b1, values.d1, values.a2, values.b2, values.d2);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(lpVisual(values.c1, values.c2, values.maximize, values.a1, values.b1, values.d1, values.a2, values.b2, values.d2));
    }

    function clearAll() {
      directionInput.value = 'max';
      c1Input.value = '';
      c2Input.value = '';
      a1Input.value = '';
      b1Input.value = '';
      d1Input.value = '';
      a2Input.value = '';
      b2Input.value = '';
      d2Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      c1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [directionInput, c1Input, c2Input, a1Input, b1Input, d1Input, a2Input, b2Input, d2Input].forEach(bindKeys);

    root.querySelector('#lp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lp-clear').addEventListener('click', clearAll);
    root.querySelector('#lp-example').addEventListener('click', function () {
      directionInput.value = 'max';
      c1Input.value = '3';
      c2Input.value = '2';
      a1Input.value = '1';
      b1Input.value = '1';
      d1Input.value = '4';
      a2Input.value = '1';
      b2Input.value = '2';
      d2Input.value = '6';
      calculateNow();
    });
    root.querySelector('#lp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'linear-programming-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
