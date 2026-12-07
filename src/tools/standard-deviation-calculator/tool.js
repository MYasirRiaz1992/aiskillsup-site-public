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

  function calculateStdDev(numbers) {
    if (!numbers || numbers.length === 0) { throw new Error('Enter at least one number.'); }
    var sum = 0;
    var i;
    for (i = 0; i < numbers.length; i++) { sum += numbers[i]; }
    var mean = sum / numbers.length;
    var squaredSum = 0;
    for (i = 0; i < numbers.length; i++) {
      var diff = numbers[i] - mean;
      squaredSum += diff * diff;
    }
    var populationVariance = squaredSum / numbers.length;
    var population = Math.sqrt(populationVariance);
    var sampleVariance = null;
    var sample = null;
    if (numbers.length >= 2) {
      sampleVariance = squaredSum / (numbers.length - 1);
      sample = Math.sqrt(sampleVariance);
    }
    return {
      mean: mean,
      count: numbers.length,
      populationVariance: populationVariance,
      population: population,
      sampleVariance: sampleVariance,
      sample: sample,
      numbers: numbers.slice()
    };
  }

  function stdDevVisual(numbers) {
    if (!numbers || numbers.length === 0) { return null; }
    var stats;
    try {
      stats = calculateStdDev(numbers);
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
      population: stats.population,
      sample: stats.sample,
      count: stats.count,
      bars: bars,
      text: 'Mean ' + formatNumber(stats.mean) + ', standard deviation ' + formatNumber(stats.population) + ' (population)'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumberList: parseNumberList, calculateStdDev: calculateStdDev, stdDevVisual: stdDevVisual };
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
    var root = document.querySelector('[data-tool-shell="standard-deviation-calculator"]');
    if (!root) { return; }
    var input = root.querySelector('#sd-input');
    var result = root.querySelector('#sd-result');
    var error = root.querySelector('#sd-error');
    var status = root.querySelector('#sd-status');
    var visualEmpty = root.querySelector('#sd-visual-empty');
    var visualContent = root.querySelector('#sd-visual-content');
    var visualText = root.querySelector('#sd-visual-text');
    var visualBars = root.querySelector('#sd-visual-bars');
    var visualScore = root.querySelector('#sd-visual-score');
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
        row.className = 'sd-bar-row';
        var label = document.createElement('span');
        label.className = 'sd-bar-label';
        label.textContent = formatNumber(bar.value);
        var track = document.createElement('div');
        track.className = 'sd-bar-track';
        var fill = document.createElement('div');
        fill.className = 'sd-bar-fill';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(label);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
      var sampleText = data.sample === null ? 'needs at least 2 numbers' : formatNumber(data.sample);
      visualScore.textContent = 'Sample standard deviation: ' + sampleText + ', Count: ' + data.count;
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
        stats = calculateStdDev(numbers);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var sampleText = stats.sample === null ? 'needs at least 2 numbers' : formatNumber(stats.sample);
      result.textContent = 'Mean: ' + formatNumber(stats.mean) + ', Population standard deviation: ' + formatNumber(stats.population) + ', Sample standard deviation: ' + sampleText;
      renderVisual(stdDevVisual(numbers));
    }
    root.querySelector('#sd-calculate').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#sd-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sd-example').addEventListener('click', function () {
      input.value = '2, 4, 4, 4, 5, 5, 7, 9';
      calculate();
    });
    root.querySelector('#sd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'standard-deviation-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
