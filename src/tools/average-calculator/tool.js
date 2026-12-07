(function () {
  'use strict';

  function parseNumberList(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var parts = text.split(/[\s,;]+/);
    var numbers = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (parts[i] === '') { continue; }
      var value = Number(parts[i]);
      if (isNaN(value)) { return null; }
      numbers.push(value);
    }
    if (numbers.length === 0) { return null; }
    return numbers;
  }

  function formatNumber(value) {
    var rounded = Math.round(value * 1000000) / 1000000;
    return String(rounded);
  }

  function calculateAverage(numbers) {
    if (!numbers || numbers.length === 0) { throw new Error('Enter at least one number.'); }
    var sorted = numbers.slice().sort(function (a, b) { return a - b; });
    var sum = 0;
    var i;
    for (i = 0; i < numbers.length; i++) { sum += numbers[i]; }
    var mean = sum / numbers.length;
    var middle = Math.floor(sorted.length / 2);
    var median;
    if (sorted.length % 2 === 1) {
      median = sorted[middle];
    } else {
      median = (sorted[middle - 1] + sorted[middle]) / 2;
    }
    return { mean: mean, median: median, count: numbers.length, numbers: numbers.slice() };
  }

  function averageVisual(numbers) {
    if (!numbers || numbers.length === 0) { return null; }
    var stats;
    try {
      stats = calculateAverage(numbers);
    } catch (e) {
      return null;
    }
    var largest = numbers[0];
    var i;
    for (i = 1; i < numbers.length; i++) {
      if (numbers[i] > largest) { largest = numbers[i]; }
    }
    var bars = [];
    for (i = 0; i < numbers.length; i++) {
      var percent = 0;
      if (largest > 0) { percent = Math.max(0, (numbers[i] / largest) * 100); }
      bars.push({ value: numbers[i], percent: Math.round(percent * 10) / 10 });
    }
    return {
      mean: stats.mean,
      median: stats.median,
      count: stats.count,
      bars: bars,
      text: 'Average: ' + formatNumber(stats.mean)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumberList: parseNumberList, calculateAverage: calculateAverage, averageVisual: averageVisual };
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
    var root = document.querySelector('[data-tool-shell="average-calculator"]');
    if (!root) { return; }
    var input = root.querySelector('#av-input');
    var result = root.querySelector('#av-result');
    var error = root.querySelector('#av-error');
    var status = root.querySelector('#av-status');
    var visualEmpty = root.querySelector('#av-visual-empty');
    var visualContent = root.querySelector('#av-visual-content');
    var visualText = root.querySelector('#av-visual-text');
    var visualBars = root.querySelector('#av-visual-bars');
    var visualScore = root.querySelector('#av-visual-score');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars || !visualScore) { return; }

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
        row.className = 'av-bar-row';
        var label = document.createElement('span');
        label.className = 'av-bar-label';
        label.textContent = formatNumber(bar.value);
        var track = document.createElement('div');
        track.className = 'av-bar-track';
        var fill = document.createElement('div');
        fill.className = 'av-bar-fill';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(label);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
      visualScore.textContent = 'Median: ' + formatNumber(data.median) + ', Count: ' + data.count;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var numbers = parseNumberList(input.value);
      if (!numbers) {
        error.textContent = 'Enter numbers separated by commas, spaces, or new lines. Every entry must be a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var stats;
      try {
        stats = calculateAverage(numbers);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Average: ' + formatNumber(stats.mean) + ', Median: ' + formatNumber(stats.median) + ', Count: ' + stats.count;
      renderVisual(averageVisual(numbers));
    }
    root.querySelector('#av-calculate').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#av-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#av-example').addEventListener('click', function () {
      input.value = '2, 4, 6';
      calculate();
    });
    root.querySelector('#av-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#av-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'average-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
