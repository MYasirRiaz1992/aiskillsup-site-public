(function () {
  'use strict';

  function columnWidth(container, cols, gap) {
    var containerNum = Number(container);
    var colsNum = Number(cols);
    var gapNum = Number(gap);
    if (!isFinite(containerNum) || !isFinite(colsNum) || !isFinite(gapNum)) { return null; }
    if (containerNum <= 0 || colsNum < 1 || gapNum < 0) { return null; }
    colsNum = Math.floor(colsNum);
    if (colsNum < 1) { return null; }
    var width = (containerNum - gapNum * (colsNum - 1)) / colsNum;
    if (width <= 0) { return null; }
    return Math.round(width * 100) / 100;
  }

  function gridLayout(container, cols, gap) {
    var width = columnWidth(container, cols, gap);
    if (width === null) { return null; }
    var colsNum = Math.floor(Number(cols));
    var gapNum = Number(gap);
    return {
      columnWidth: width,
      columns: colsNum,
      gap: gapNum,
      totalGap: Math.round(gapNum * (colsNum - 1) * 100) / 100,
      container: Number(container)
    };
  }

  function resultSummary(container, cols, gap) {
    var layout = gridLayout(container, cols, gap);
    if (!layout) { return 'Enter a container width above 0, at least 1 column, and a gap of 0 or more. The total gap must be less than the container width.'; }
    return 'Column width for a ' + container + 'px container with ' + cols + ' columns and a ' + gap + 'px gap is ' + layout.columnWidth + 'px. Total gap: ' + layout.totalGap + 'px.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { columnWidth: columnWidth, gridLayout: gridLayout, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="grid-layout-calculator"]');
    if (!root) { return; }
    var containerField = root.querySelector('#grid-layout-calculator-container');
    var colsField = root.querySelector('#grid-layout-calculator-columns');
    var gapField = root.querySelector('#grid-layout-calculator-gap');
    var result = root.querySelector('#grid-layout-calculator-result');
    var status = root.querySelector('#grid-layout-calculator-status');
    var visual = root.querySelector('#grid-layout-calculator-visual');
    if (!containerField || !result) { return; }

    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var layout = gridLayout(containerField.value, colsField.value, gapField.value);
      if (!layout) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Enter a container width, column count and gap to see the grid.';
        visual.appendChild(emptyLine);
        return;
      }
      var info = document.createElement('p');
      info.textContent = layout.columns + ' columns of ' + layout.columnWidth + 'px, with a ' + layout.gap + 'px gap.';
      visual.appendChild(info);
      var row = document.createElement('div');
      row.className = 'grid-layout-calculator-row';
      for (var i = 0; i < layout.columns; i++) {
        var cell = document.createElement('div');
        cell.className = 'grid-layout-calculator-visual-bar';
        cell.style.width = (layout.columnWidth / layout.container * 100) + '%';
        cell.textContent = layout.columnWidth + 'px';
        row.appendChild(cell);
      }
      visual.appendChild(row);
      var track = document.createElement('div');
      track.className = 'grid-layout-calculator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'grid-layout-calculator-visual-bar';
      fill.style.width = (layout.columnWidth / layout.container * 100 * layout.columns) + '%';
      track.appendChild(fill);
      visual.appendChild(track);
    }

    function runTool() {
      var layout = gridLayout(containerField.value, colsField.value, gapField.value);
      if (!layout) {
        result.textContent = 'Enter a container width above 0, at least 1 column, and a gap of 0 or more. The total gap must be less than the container width.';
        lastSummary = '';
        renderVisual();
        return;
      }
      lastSummary = resultSummary(containerField.value, colsField.value, gapField.value);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadExample() {
      containerField.value = '1200';
      colsField.value = '12';
      gapField.value = '24';
      runTool();
      if (status) { status.textContent = 'Example loaded: 1200px, 12 columns, 24px gap.'; }
    }

    function clearAll() {
      containerField.value = '';
      colsField.value = '';
      gapField.value = '';
      lastSummary = '';
      result.textContent = 'Enter a container width, column count and gap to find the column width.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    containerField.addEventListener('input', runTool);
    colsField.addEventListener('input', runTool);
    gapField.addEventListener('input', runTool);

    root.querySelector('#grid-layout-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#grid-layout-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#grid-layout-calculator-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Enter the values first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'grid-layout-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#grid-layout-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
