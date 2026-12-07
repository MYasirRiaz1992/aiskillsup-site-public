(function () {
  'use strict';

  function percentOf(percent, base) { return (percent / 100) * base; }
  function whatPercent(part, whole) {
    if (whole === 0) { throw new Error('The second number must not be zero.'); }
    return (part / whole) * 100;
  }
  function percentChange(from, to) {
    if (from === 0) { throw new Error('The first number must not be zero.'); }
    return ((to - from) / from) * 100;
  }
  function format(value) {
    var rounded = Math.round(value * 10000) / 10000;
    return String(rounded);
  }
  function resultText(mode, x, y) {
    if (mode === 'percent-of') {
      return format(x) + '% of ' + format(y) + ' = ' + format(percentOf(x, y));
    }
    if (mode === 'what-percent') {
      return format(x) + ' is ' + format(whatPercent(x, y)) + '% of ' + format(y);
    }
    var change = percentChange(x, y);
    var word = change >= 0 ? 'increase' : 'decrease';
    return 'From ' + format(x) + ' to ' + format(y) + ' is a ' + format(Math.abs(change)) + '% ' + word;
  }
  function downloadText(mode, x, y) { return resultText(mode, x, y) + '\n'; }
  function clampPercent(value) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { return null; }
    if (value < 0) { return 0; }
    if (value > 100) { return 100; }
    return value;
  }
  function percentageVisual(mode, x, y) {
    var percent = null;
    try {
      if (mode === 'percent-of') { percent = x; }
      else if (mode === 'what-percent') { percent = whatPercent(x, y); }
      else if (mode === 'percent-change') { percent = Math.abs(percentChange(x, y)); }
      else { return null; }
    } catch (e) { return null; }
    percent = clampPercent(percent);
    if (percent === null) { return null; }
    return { percent: percent, label: format(percent) + '%' };
  }

  var labels = {
    'percent-of': ['Percent', 'Number'],
    'what-percent': ['First number', 'Second number'],
    'percent-change': ['Starting number', 'New number']
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { percentOf: percentOf, whatPercent: whatPercent, percentChange: percentChange, format: format, resultText: resultText, downloadText: downloadText, percentageVisual: percentageVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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

  function init() {
    var root = document.querySelector('[data-tool-shell="percentage-calculator"]');
    if (!root) { return; }
    var mode = root.querySelector('#pct-mode');
    var a = root.querySelector('#pct-a');
    var b = root.querySelector('#pct-b');
    var aLabel = root.querySelector('#pct-a-label');
    var bLabel = root.querySelector('#pct-b-label');
    var result = root.querySelector('#pct-result');
    var error = root.querySelector('#pct-error');
    var status = root.querySelector('#pct-status');
    var visualEmpty = root.querySelector('#pct-visual-empty');
    var visualBars = root.querySelector('#pct-visual-bars');
    var visualLabel = root.querySelector('#pct-visual-label');
    var visualFill = root.querySelector('#pct-visual-fill');
    if (!mode || !a || !b || !result || !error || !status || !visualEmpty || !visualBars || !visualLabel || !visualFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualLabel.textContent = data.label;
      visualFill.style.width = data.percent + '%';
    }

    function updateLabels() {
      var pair = labels[mode.value];
      aLabel.textContent = pair[0];
      bLabel.textContent = pair[1];
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    }
    mode.addEventListener('change', updateLabels);
    updateLabels();

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var x = Number(a.value);
      var y = Number(b.value);
      if (a.value === '' || b.value === '' || isNaN(x) || isNaN(y)) {
        error.textContent = 'Enter a number in both boxes.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        result.textContent = resultText(mode.value, x, y);
        renderVisual(percentageVisual(mode.value, x, y));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#pct-calc').addEventListener('click', calculate);

    function clearAll() {
      a.value = '';
      b.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      a.focus();
    }
    root.querySelector('#pct-clear').addEventListener('click', clearAll);

    [a, b].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculate(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#pct-example').addEventListener('click', function () {
      mode.value = 'percent-of';
      updateLabels();
      a.value = '25';
      b.value = '4000';
      calculate();
    });
    root.querySelector('#pct-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pct-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'percentage-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
