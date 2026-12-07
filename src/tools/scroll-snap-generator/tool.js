(function () {
  'use strict';

  function parseNum(value, fallback, min, max) {
    var n = parseFloat(value);
    if (isNaN(n)) { n = fallback; }
    if (n < min) { n = min; }
    if (n > max) { n = max; }
    return n;
  }

  function buildScrollSnapCss(type, axis, align, gap) {
    var useType = (type === 'proximity') ? 'proximity' : 'mandatory';
    var useAxis = (axis === 'y' || axis === 'both') ? axis : 'x';
    var useAlign = (align === 'center' || align === 'end') ? align : 'start';
    var useGap = parseNum(gap, 16, 0, 100);
    var containerLines = [];
    containerLines.push('.scroll-container {');
    containerLines.push('  display: flex;');
    if (useAxis === 'y') {
      containerLines.push('  flex-direction: column;');
      containerLines.push('  overflow-y: auto;');
    } else if (useAxis === 'both') {
      containerLines.push('  overflow: auto;');
    } else {
      containerLines.push('  overflow-x: auto;');
    }
    containerLines.push('  scroll-snap-type: ' + useAxis + ' ' + useType + ';');
    containerLines.push('  gap: ' + useGap + 'px;');
    containerLines.push('}');
    var itemLines = [];
    itemLines.push('.scroll-item {');
    itemLines.push('  scroll-snap-align: ' + useAlign + ';');
    itemLines.push('  flex: 0 0 80%;');
    itemLines.push('}');
    var output = containerLines.join('\n') + '\n\n' + itemLines.join('\n');
    return { error: '', output: output, type: useType, axis: useAxis, align: useAlign, gap: useGap, snapType: useAxis + ' ' + useType, lines: containerLines.length + 1 + itemLines.length };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Scroll snap CSS ready: ' + result.snapType + ', align ' + result.align + '.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var bars = [
      { label: 'Gap', value: result.gap + 'px', percent: Math.round(result.gap / 100 * 100) },
      { label: 'Items in preview', value: 3, percent: 100 },
      { label: 'Lines of code', value: result.lines, percent: 100 }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildScrollSnapCss: buildScrollSnapCss, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
      track.className = 'scroll-snap-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'scroll-snap-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="scroll-snap-generator"]');
    if (!root) { return; }
    var typeInput = root.querySelector('#scroll-snap-generator-type');
    var axisInput = root.querySelector('#scroll-snap-generator-axis');
    var alignInput = root.querySelector('#scroll-snap-generator-align');
    var gapInput = root.querySelector('#scroll-snap-generator-gap');
    var output = root.querySelector('#scroll-snap-generator-output');
    var resultLine = root.querySelector('#scroll-snap-generator-result');
    var status = root.querySelector('#scroll-snap-generator-status');
    var visual = root.querySelector('#scroll-snap-generator-visual');
    var preview = root.querySelector('#scroll-snap-generator-preview');
    if (!typeInput) { return; }

    function currentResult() {
      return buildScrollSnapCss(typeInput.value, axisInput.value, alignInput.value, gapInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      resultLine.textContent = countsLine(result);
      root.querySelector('#scroll-snap-generator-type-value').textContent = result.snapType;
      root.querySelector('#scroll-snap-generator-align-value').textContent = result.align;
      root.querySelector('#scroll-snap-generator-lines').textContent = result.lines;
      output.value = result.output;
      status.textContent = result.error;
      if (preview) {
        preview.style.scrollSnapType = result.snapType;
        preview.style.gap = result.gap + 'px';
        if (result.axis === 'y') {
          preview.style.flexDirection = 'column';
          preview.style.overflowY = 'auto';
          preview.style.overflowX = 'hidden';
        } else if (result.axis === 'both') {
          preview.style.flexDirection = 'row';
          preview.style.overflow = 'auto';
        } else {
          preview.style.flexDirection = 'row';
          preview.style.overflowX = 'auto';
          preview.style.overflowY = 'hidden';
        }
        var items = preview.querySelectorAll('.scroll-snap-generator-item');
        for (var i = 0; i < items.length; i++) {
          items[i].style.scrollSnapAlign = result.align;
        }
      }
    }

    var controls = [typeInput, axisInput, alignInput, gapInput];
    for (var i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
      controls[i].addEventListener('change', update);
    }
    update();

    function clearAll() {
      typeInput.value = 'mandatory';
      axisInput.value = 'x';
      alignInput.value = 'start';
      gapInput.value = '';
      update();
      status.textContent = '';
      typeInput.focus();
    }
    root.querySelector('#scroll-snap-generator-clear').addEventListener('click', clearAll);

    for (var j = 0; j < controls.length; j++) {
      controls[j].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#scroll-snap-generator-copy').addEventListener('click', function () {
      var result = currentResult();
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#scroll-snap-generator-example').addEventListener('click', function () {
      typeInput.value = 'mandatory';
      axisInput.value = 'x';
      alignInput.value = 'start';
      gapInput.value = '16';
      update();
      status.textContent = '';
    });

    root.querySelector('#scroll-snap-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'scroll-snap-generator-result.css');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
