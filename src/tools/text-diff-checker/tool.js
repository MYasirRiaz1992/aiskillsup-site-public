(function () {
  'use strict';

  function diffLines(a, b) {
    var aLines = a === '' ? [] : a.split(/\r?\n/);
    var bLines = b === '' ? [] : b.split(/\r?\n/);
    var n = aLines.length;
    var m = bLines.length;
    if (n * m > 40000) {
      var bSet = {};
      var out = [];
      for (var i = 0; i < m; i++) { bSet[bLines[i]] = true; }
      for (var j = 0; j < n; j++) {
        out.push({ type: bSet[aLines[j]] ? 'same' : 'remove', text: aLines[j] });
      }
      var aSet = {};
      for (var k = 0; k < n; k++) { aSet[aLines[k]] = true; }
      for (var l = 0; l < m; l++) {
        if (!aSet[bLines[l]]) { out.push({ type: 'add', text: bLines[l] }); }
      }
      return out;
    }
    var dp = [];
    for (var x = 0; x <= n; x++) { dp.push(new Array(m + 1).fill(0)); }
    for (var p = n - 1; p >= 0; p--) {
      for (var q = m - 1; q >= 0; q--) {
        dp[p][q] = aLines[p] === bLines[q] ? dp[p + 1][q + 1] + 1 : Math.max(dp[p + 1][q], dp[p][q + 1]);
      }
    }
    var result = [];
    var i2 = 0;
    var j2 = 0;
    while (i2 < n && j2 < m) {
      if (aLines[i2] === bLines[j2]) {
        result.push({ type: 'same', text: aLines[i2] });
        i2++; j2++;
      } else if (dp[i2 + 1][j2] >= dp[i2][j2 + 1]) {
        result.push({ type: 'remove', text: aLines[i2] });
        i2++;
      } else {
        result.push({ type: 'add', text: bLines[j2] });
        j2++;
      }
    }
    while (i2 < n) { result.push({ type: 'remove', text: aLines[i2] }); i2++; }
    while (j2 < m) { result.push({ type: 'add', text: bLines[j2] }); j2++; }
    return result;
  }

  function renderDiff(rows) {
    var lines = [];
    for (var i = 0; i < rows.length; i++) {
      var mark = rows[i].type === 'add' ? '+ ' : rows[i].type === 'remove' ? '- ' : '  ';
      lines.push(mark + rows[i].text);
    }
    return lines.join('\n');
  }

  function visualData(rows) {
    var added = 0;
    var removed = 0;
    var same = 0;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].type === 'add') { added++; } else if (rows[i].type === 'remove') { removed++; } else { same++; }
    }
    var bars = [
      { label: 'Added lines', value: added },
      { label: 'Removed lines', value: removed },
      { label: 'Unchanged lines', value: same }
    ];
    var max = 0;
    for (var j = 0; j < bars.length; j++) { if (bars[j].value > max) { max = bars[j].value; } }
    for (var k = 0; k < bars.length; k++) {
      bars[k].percent = max === 0 ? 0 : bars[k].value / max * 100;
    }
    return { empty: rows.length === 0, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { diffLines: diffLines, renderDiff: renderDiff, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'tdc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tdc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-diff-checker"]');
    if (!root) { return; }
    var a = root.querySelector('#tdc-a');
    var b = root.querySelector('#tdc-b');
    var output = root.querySelector('#tdc-output');
    var summary = root.querySelector('#tdc-summary');
    if (!a || !b) { return; }
    var visual = root.querySelector('#tdc-visual');
    if (visual) { renderVisual(visual, visualData([])); }

    root.querySelector('#tdc-compare').addEventListener('click', function () {
      if (a.value === '' && b.value === '') { summary.textContent = 'Paste both texts first.'; output.textContent = ''; if (visual) { renderVisual(visual, visualData([])); } return; }
      var rows = diffLines(a.value, b.value);
      if (visual) { renderVisual(visual, visualData(rows)); }
      var added = 0;
      var removed = 0;
      var same = 0;
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].type === 'add') { added++; } else if (rows[i].type === 'remove') { removed++; } else { same++; }
      }
      output.textContent = renderDiff(rows);
      summary.textContent = same + ' unchanged, ' + added + ' added, ' + removed + ' removed.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();