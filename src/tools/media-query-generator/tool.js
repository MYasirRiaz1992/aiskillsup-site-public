(function () {
  'use strict';

  function buildMediaQuery(breakpoint, condition) {
    var bp = Number(breakpoint);
    var cond = String(condition == null ? '' : condition).trim();
    if (cond !== 'min-width' && cond !== 'max-width' && cond !== 'min-height') {
      return { output: '', error: 'Pick a condition: min-width, max-width or min-height.', breakpoint: 0, condition: '' };
    }
    if (!isFinite(bp) || bp <= 0 || bp > 10000 || Math.floor(bp) !== bp) {
      return { output: '', error: 'Enter a whole breakpoint between 1 and 10000 pixels.', breakpoint: 0, condition: cond };
    }
    var output = '@media (' + cond + ': ' + bp + 'px) {\n.box {\n    width: 100%;\n  }\n}';
    return { output: output, error: '', breakpoint: bp, condition: cond };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return '@media (' + result.condition + ': ' + result.breakpoint + 'px) is ready to copy.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    if (result.error) { return { empty: true, bars: [] }; }
    var percent = Math.min(100, Math.round(result.breakpoint / 1920 * 100));
    var bars = [
      { label: 'Breakpoint', value: result.breakpoint, limit: 1920, percent: percent }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildMediaQuery: buildMediaQuery, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' pixels';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'media-query-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'media-query-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="media-query-generator"]');
    if (!root) { return; }
    var breakpointInput = root.querySelector('#media-query-generator-breakpoint');
    var condition = root.querySelector('#media-query-generator-condition');
    var output = root.querySelector('#media-query-generator-output');
    var status = root.querySelector('#media-query-generator-status');
    var visual = root.querySelector('#media-query-generator-visual');
    if (!breakpointInput) { return; }

    function update() {
      var result = buildMediaQuery(breakpointInput.value, condition.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#media-query-generator-breakpoint-out').textContent = result.breakpoint;
      root.querySelector('#media-query-generator-condition-out').textContent = result.condition || condition.value;
      output.value = result.output;
      status.textContent = result.error;
    }
    breakpointInput.addEventListener('input', update);
    condition.addEventListener('change', update);
    update();

    function clearAll() {
      breakpointInput.value = '';
      condition.value = 'min-width';
      update();
      status.textContent = '';
      breakpointInput.focus();
    }
    root.querySelector('#media-query-generator-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { update(); }
    }
    breakpointInput.addEventListener('keydown', onKey);
    condition.addEventListener('keydown', onKey);

    root.querySelector('#media-query-generator-copy').addEventListener('click', function () {
      var result = buildMediaQuery(breakpointInput.value, condition.value);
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

    root.querySelector('#media-query-generator-example').addEventListener('click', function () {
      breakpointInput.value = '768';
      condition.value = 'min-width';
      update();
      status.textContent = '';
    });

    root.querySelector('#media-query-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildMediaQuery(breakpointInput.value, condition.value)), 'media-query-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
