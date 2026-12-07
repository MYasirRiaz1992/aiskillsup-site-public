(function () {
  'use strict';

  function padTwo(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function formatElapsed(ms) {
    if (typeof ms !== 'number' || isNaN(ms) || !isFinite(ms) || ms < 0) {
      throw new Error('Elapsed time must be zero or more.');
    }
    var totalTenths = Math.floor(ms / 100);
    var hours = Math.floor(totalTenths / 36000);
    var minutes = Math.floor((totalTenths % 36000) / 600);
    var seconds = Math.floor((totalTenths % 600) / 10);
    var tenths = totalTenths % 10;
    return padTwo(hours) + ':' + padTwo(minutes) + ':' + padTwo(seconds) + '.' + tenths;
  }

  function resultText(ms) {
    return 'Elapsed time ' + formatElapsed(ms) + '.';
  }

  function toolVisual(ms) {
    var text;
    try { text = resultText(ms); } catch (e) { return null; }
    return { text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatElapsed: formatElapsed, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="stopwatch"]');
    if (!root) { return; }
    var display = root.querySelector('#sw-display');
    var result = root.querySelector('#sw-result');
    var error = root.querySelector('#sw-error');
    var status = root.querySelector('#sw-status');
    var visualEmpty = root.querySelector('#sw-visual-empty');
    var visualContent = root.querySelector('#sw-visual-content');
    var visualText = root.querySelector('#sw-visual-text');
    var lapsList = root.querySelector('#sw-laps');
    if (!display || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !lapsList) { return; }
    var timerId = null;
    var running = false;
    var startMs = 0;
    var elapsedMs = 0;
    var laps = [];

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
    }

    function currentElapsed() {
      if (running) {
        return Date.now() - startMs;
      }
      return elapsedMs;
    }

    function showTime() {
      var now = currentElapsed();
      display.textContent = formatElapsed(now);
      result.textContent = resultText(now);
      renderVisual(toolVisual(now));
    }

    function startWatch() {
      if (running) { return; }
      running = true;
      startMs = Date.now() - elapsedMs;
      error.textContent = '';
      status.textContent = 'Stopwatch running.';
      timerId = setInterval(showTime, 100);
      showTime();
    }

    function stopWatch() {
      if (!running) { return; }
      running = false;
      elapsedMs = Date.now() - startMs;
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      status.textContent = 'Stopwatch stopped.';
      showTime();
    }

    function resetWatch() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      running = false;
      startMs = 0;
      elapsedMs = 0;
      laps = [];
      while (lapsList.firstChild) { lapsList.removeChild(lapsList.firstChild); }
      display.textContent = formatElapsed(0);
      result.textContent = '';
      error.textContent = '';
      status.textContent = 'Stopwatch reset.';
      renderVisual(null);
    }

    function addLap() {
      if (!running) {
        status.textContent = 'Start the stopwatch before you save a lap.';
        return;
      }
      var now = currentElapsed();
      laps.push(now);
      var item = document.createElement('li');
      item.textContent = 'Lap ' + laps.length + ': ' + formatElapsed(now);
      lapsList.appendChild(item);
      status.textContent = 'Lap ' + laps.length + ' saved.';
    }

    function lapText() {
      var lines = [];
      lines.push(resultText(currentElapsed()));
      var i;
      for (i = 0; i < laps.length; i++) {
        lines.push('Lap ' + (i + 1) + ': ' + formatElapsed(laps[i]));
      }
      return lines.join('\n');
    }

    function toggleStartStop() {
      if (running) { stopWatch(); } else { startWatch(); }
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); toggleStartStop(); }
      if (event.key === 'Escape') { resetWatch(); }
    });

    root.querySelector('#sw-start').addEventListener('click', startWatch);
    root.querySelector('#sw-stop').addEventListener('click', stopWatch);
    root.querySelector('#sw-reset').addEventListener('click', resetWatch);
    root.querySelector('#sw-lap').addEventListener('click', addLap);
    root.querySelector('#sw-example').addEventListener('click', function () {
      resetWatch();
      startWatch();
      status.textContent = 'Demo run started. Press Stop when you are ready, or Lap to save a lap time.';
    });
    root.querySelector('#sw-copy').addEventListener('click', function () {
      copyText(lapText(), status, 'Result copied.');
    });
    root.querySelector('#sw-download').addEventListener('click', function () {
      downloadFile(lapText() + '\n', 'stopwatch-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
