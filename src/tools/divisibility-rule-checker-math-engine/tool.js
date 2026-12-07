(function () {
  'use strict';

  var DIVISORS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  function parseWholeNumber(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter a whole number first.');
    }
    var num = Number(text);
    if (isNaN(num) || !isFinite(num) || Math.floor(num) !== num) {
      throw new Error('Enter a whole number with no decimal part.');
    }
    return num;
  }

  // Checks divisibility by each number from 2 to 12. A divisor works when
  // the remainder is zero, and the quotient is the number divided by it.
  function checkDivisibility(n) {
    if (typeof n !== 'number' || isNaN(n) || !isFinite(n) || Math.floor(n) !== n) {
      throw new Error('Enter a whole number with no decimal part.');
    }
    var results = [];
    for (var i = 0; i < DIVISORS.length; i++) {
      var d = DIVISORS[i];
      var divides = (n % d === 0);
      results.push({
        divisor: d,
        divides: divides,
        quotient: divides ? n / d : null
      });
    }
    return results;
  }

  function resultText(n) {
    var results = checkDivisibility(n);
    var yes = [];
    var no = [];
    for (var i = 0; i < results.length; i++) {
      if (results[i].divides) {
        yes.push(results[i].divisor + ' (quotient ' + results[i].quotient + ')');
      } else {
        no.push(results[i].divisor);
      }
    }
    var text = 'The number ' + n + ' is divisible by ' + (yes.length === 0 ? 'none of 2 to 12' : yes.join(', ')) + '.';
    if (no.length > 0) {
      text = text + ' It is not divisible by ' + no.join(', ') + '.';
    }
    return text;
  }

  function divisibilityVisual(n) {
    var results;
    try { results = checkDivisibility(n); } catch (e) { return null; }
    var bars = [];
    var yesCount = 0;
    for (var i = 0; i < results.length; i++) {
      if (results[i].divides) { yesCount = yesCount + 1; }
      bars.push({
        label: results[i].divides
          ? 'Divisible by ' + results[i].divisor + ', quotient ' + results[i].quotient
          : 'Not divisible by ' + results[i].divisor,
        value: results[i].divides ? 1 : 0,
        width: results[i].divides ? 100 : 0
      });
    }
    var text = 'The number ' + n + ' is divisible by ' + yesCount + ' of the 11 divisors from 2 to 12. A full bar means it divides evenly.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseWholeNumber: parseWholeNumber, checkDivisibility: checkDivisibility, resultText: resultText, divisibilityVisual: divisibilityVisual, DIVISORS: DIVISORS };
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
    var root = document.querySelector('[data-tool-shell="divisibility-rule-checker-math-engine"]');
    if (!root) { return; }
    var input = root.querySelector('#dv-number');
    var result = root.querySelector('#dv-result');
    var error = root.querySelector('#dv-error');
    var status = root.querySelector('#dv-status');
    var visualEmpty = root.querySelector('#dv-visual-empty');
    var visualContent = root.querySelector('#dv-visual-content');
    var visualText = root.querySelector('#dv-visual-text');
    var visualBars = root.querySelector('#dv-visual-bars');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'dv-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dv-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Enter a whole number first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var n;
      try { n = parseWholeNumber(input.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(n); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(divisibilityVisual(n));
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dv-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dv-clear').addEventListener('click', clearAll);
    root.querySelector('#dv-example').addEventListener('click', function () {
      input.value = '123';
      calculateNow();
    });
    root.querySelector('#dv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'divisibility-rule-checker-math-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
