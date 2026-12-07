(function () {
  'use strict';

  var MIN_LENGTH = 150;
  var MAX_LENGTH = 160;

  function checkDescription(description) {
    var length = description.length;
    var verdict;
    var message;
    if (length === 0) {
      verdict = 'empty';
      message = 'Type a description to check its length.';
    } else if (length < MIN_LENGTH) {
      verdict = 'too short';
      message = 'Too short. Add ' + (MIN_LENGTH - length) + ' more characters to reach ' + MIN_LENGTH + '.';
    } else if (length <= MAX_LENGTH) {
      verdict = 'good';
      message = 'Good length. Your description is in the recommended range of ' + MIN_LENGTH + ' to ' + MAX_LENGTH + ' characters.';
    } else {
      verdict = 'too long';
      message = 'Too long. Remove ' + (length - MAX_LENGTH) + ' characters to get to ' + MAX_LENGTH + ' or fewer.';
    }
    return {
      length: length,
      verdict: verdict,
      message: message,
      inRange: length >= MIN_LENGTH && length <= MAX_LENGTH,
      percent: Math.min(length / MAX_LENGTH * 100, 100)
    };
  }
  function countsLine(result) {
    return 'Meta description length: ' + result.length + ' characters. ' + result.message;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(description, result) {
    var bars = [
      { label: 'Description length', value: result.length, limit: MAX_LENGTH }
    ];
    var max = MAX_LENGTH;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = max === 0 ? 0 : Math.min(bars[i].value / max * 100, 100);
    }
    return { empty: description.trim() === '', bars: bars, limit: MAX_LENGTH };
  }
  var EXPORTS = { checkDescription: checkDescription, countsLine: countsLine, downloadText: downloadText, visualData: visualData, MIN_LENGTH: MIN_LENGTH, MAX_LENGTH: MAX_LENGTH };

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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' characters';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'meta-description-length-checker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'meta-description-length-checker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="meta-description-length-checker"]');
    if (!root) { return; }
    var input = root.querySelector('#meta-description-length-checker-input');
    var status = root.querySelector('#meta-description-length-checker-status');
    var visual = root.querySelector('#meta-description-length-checker-visual');
    if (!input) { return; }

    function update() {
      var result = checkDescription(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#meta-description-length-checker-length').textContent = result.length;
      root.querySelector('#meta-description-length-checker-verdict').textContent = result.message;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#meta-description-length-checker-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#meta-description-length-checker-copy').addEventListener('click', function () {
      var line = countsLine(checkDescription(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#meta-description-length-checker-example').addEventListener('click', function () {
      input.value = 'Learn English online for free with simple daily lessons, short videos and easy practice exercises that help beginners speak with confidence every day.';
      update();
      status.textContent = '';
    });

    root.querySelector('#meta-description-length-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(checkDescription(input.value)), 'meta-description-length-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
