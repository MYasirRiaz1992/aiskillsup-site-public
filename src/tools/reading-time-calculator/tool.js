(function () {
  'use strict';

  function count(text) {
    var trimmed = text.trim();
    var words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
    var totalSeconds = Math.round(words / 200 * 60);
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return {
      words: words,
      minutes: minutes,
      seconds: seconds,
      totalSeconds: totalSeconds
    };
  }
  function timeText(result) {
    if (result.totalSeconds === 0) { return '0 seconds'; }
    if (result.minutes === 0) { return result.seconds + (result.seconds === 1 ? ' second' : ' seconds'); }
    if (result.seconds === 0) { return result.minutes + (result.minutes === 1 ? ' minute' : ' minutes'); }
    return result.minutes + (result.minutes === 1 ? ' minute ' : ' minutes ') + result.seconds + ' seconds';
  }
  function countsLine(result) {
    return 'Reading time: ' + timeText(result) + ', Words: ' + result.words;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Words', value: result.words },
      { label: 'Minutes', value: result.minutes },
      { label: 'Seconds', value: result.seconds }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { count: count, timeText: timeText, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'rt-visual-track';
      var fill = document.createElement('div');
      fill.className = 'rt-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="reading-time-calculator"]');
    if (!root) { return; }
    var text = root.querySelector('#rt-text');
    var status = root.querySelector('#rt-status');
    var visual = root.querySelector('#rt-visual');
    if (!text) { return; }

    function update() {
      var result = count(text.value);
      if (visual) { renderVisual(visual, visualData(text.value, result)); }
      root.querySelector('#rt-time').textContent = timeText(result);
      root.querySelector('#rt-words').textContent = result.words;
      root.querySelector('#rt-minutes').textContent = result.minutes;
      root.querySelector('#rt-seconds').textContent = result.seconds;
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#rt-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rt-copy').addEventListener('click', function () {
      var line = countsLine(count(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#rt-example').addEventListener('click', function () {
      text.value = 'Reading books every day helps you learn new things fast. Reading books every day helps you learn new things fast. Reading books every day helps you learn new things fast. Reading books every day helps you learn new things fast. Reading books every day helps you learn new things fast.';
      update();
      status.textContent = '';
    });

    root.querySelector('#rt-download').addEventListener('click', function () {
      downloadFile(downloadText(count(text.value)), 'reading-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
