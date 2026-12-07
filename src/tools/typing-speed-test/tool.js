(function () {
  'use strict';

  function countCorrect(sample, typed) {
    if (typeof sample !== 'string' || typeof typed !== 'string') { return 0; }
    var limit = Math.min(sample.length, typed.length);
    var correct = 0;
    var i;
    for (i = 0; i < limit; i++) {
      if (sample.charAt(i) === typed.charAt(i)) { correct++; }
    }
    return correct;
  }

  function calculateTypingStats(sample, typed, elapsedSeconds) {
    if (typeof sample !== 'string' || typeof typed !== 'string') { return null; }
    if (typeof elapsedSeconds !== 'number' || !isFinite(elapsedSeconds)) { return null; }
    if (elapsedSeconds <= 0) { return null; }
    if (typed.length === 0) { return null; }
    var correct = countCorrect(sample, typed);
    var minutes = elapsedSeconds / 60;
    var wpm = (correct / 5) / minutes;
    var accuracy = (correct / typed.length) * 100;
    if (!isFinite(wpm) || !isFinite(accuracy)) { return null; }
    return { wpm: wpm, accuracy: accuracy, correctChars: correct, totalChars: typed.length };
  }

  function clampPercent(value) {
    if (value < 0) { return 0; }
    if (value > 100) { return 100; }
    return value;
  }

  function typingVisual(data) {
    if (!data) { return null; }
    if (typeof data.wpm !== 'number' || typeof data.accuracy !== 'number') { return null; }
    if (!isFinite(data.wpm) || !isFinite(data.accuracy)) { return null; }
    return {
      wpmPercent: clampPercent(data.wpm),
      accuracyPercent: clampPercent(data.accuracy),
      text: 'WPM ' + data.wpm.toFixed(1) + ', accuracy ' + data.accuracy.toFixed(1) + ' percent'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateTypingStats: calculateTypingStats, countCorrect: countCorrect, typingVisual: typingVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="typing-speed-test"]');
    if (!root) { return; }
    var sampleEl = root.querySelector('#tst-sample');
    var input = root.querySelector('#tst-input');
    var timerEl = root.querySelector('#tst-timer');
    var result = root.querySelector('#tst-result');
    var error = root.querySelector('#tst-error');
    var status = root.querySelector('#tst-status');
    var visualEmpty = root.querySelector('#tst-visual-empty');
    var visualContent = root.querySelector('#tst-visual-content');
    var visualText = root.querySelector('#tst-visual-text');
    var wpmFill = root.querySelector('#tst-visual-wpm-fill');
    var accuracyFill = root.querySelector('#tst-visual-accuracy-fill');
    if (!sampleEl || !input || !timerEl || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !wpmFill || !accuracyFill) { return; }

    var started = false;
    var startTime = 0;
    var timerId = null;

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function elapsedSeconds() {
      return (Date.now() - startTime) / 1000;
    }

    function updateTimer() {
      timerEl.textContent = 'Time: ' + Math.floor(elapsedSeconds()) + ' seconds';
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      wpmFill.style.width = data.wpmPercent + '%';
      accuracyFill.style.width = data.accuracyPercent + '%';
    }

    function showResult(sample, typed, seconds) {
      var data = calculateTypingStats(sample, typed, seconds);
      if (!data) {
        error.textContent = 'Type the sample sentence first, then press Finish test.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Your typing speed is ' + data.wpm.toFixed(1) + ' words per minute with an accuracy of ' + data.accuracy.toFixed(1) + ' percent. You typed ' + data.correctChars + ' correct characters out of ' + data.totalChars + '.';
      renderVisual(typingVisual(data));
    }

    function finish() {
      error.textContent = '';
      status.textContent = '';
      stopTimer();
      if (!started) {
        error.textContent = 'Type the sample sentence first, then press Finish test.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      showResult(sampleEl.textContent, input.value, elapsedSeconds());
    }
    root.querySelector('#tst-finish').addEventListener('click', finish);

    input.addEventListener('input', function () {
      if (!started && input.value.length > 0) {
        started = true;
        startTime = Date.now();
        timerEl.textContent = 'Time: 0 seconds';
        timerId = setInterval(updateTimer, 1000);
      }
    });

    function clearAll() {
      stopTimer();
      started = false;
      startTime = 0;
      input.value = '';
      timerEl.textContent = 'Time: 0 seconds';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#tst-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tst-example').addEventListener('click', function () {
      stopTimer();
      started = false;
      startTime = 0;
      timerEl.textContent = 'Time: 30 seconds';
      input.value = sampleEl.textContent;
      error.textContent = '';
      status.textContent = '';
      showResult(sampleEl.textContent, input.value, 30);
    });
    root.querySelector('#tst-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#tst-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'typing-speed-test-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
