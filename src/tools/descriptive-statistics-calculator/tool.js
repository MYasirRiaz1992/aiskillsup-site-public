(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function parseList(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter at least two numbers, separated by commas.');
    }
    var parts = text.split(',');
    var numbers = [];
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i].trim();
      if (piece === '') { continue; }
      var num = Number(piece);
      if (isNaN(num) || !isFinite(num)) {
        throw new Error('Enter only numbers, separated by commas.');
      }
      numbers.push(num);
    }
    if (numbers.length < 2) {
      throw new Error('Enter at least two numbers.');
    }
    return numbers;
  }

  function meanOf(numbers) {
    var total = 0;
    for (var i = 0; i < numbers.length; i++) { total = total + numbers[i]; }
    return total / numbers.length;
  }

  function medianOf(sorted) {
    var n = sorted.length;
    var mid = Math.floor(n / 2);
    if (n % 2 === 1) { return sorted[mid]; }
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function modeOf(numbers) {
    var counts = {};
    var bestCount = 0;
    for (var i = 0; i < numbers.length; i++) {
      var key = String(numbers[i]);
      counts[key] = (counts[key] || 0) + 1;
      if (counts[key] > bestCount) { bestCount = counts[key]; }
    }
    if (bestCount === 1) { return []; }
    var modes = [];
    var keys = Object.keys(counts);
    for (var j = 0; j < keys.length; j++) {
      if (counts[keys[j]] === bestCount) { modes.push(Number(keys[j])); }
    }
    modes.sort(function (a, b) { return a - b; });
    return modes;
  }

  // Descriptive statistics for a list of numbers. The variance and the
  // standard deviation use the sample formulas, which divide by n minus 1.
  // Quartiles use the median of each half of the sorted list.
  function describe(numbers) {
    if (!numbers || numbers.length < 2) {
      throw new Error('Enter at least two numbers.');
    }
    var sorted = numbers.slice().sort(function (a, b) { return a - b; });
    var n = sorted.length;
    var mean = meanOf(sorted);
    var median = medianOf(sorted);
    var mode = modeOf(sorted);
    var min = sorted[0];
    var max = sorted[n - 1];
    var range = max - min;
    var sumSq = 0;
    for (var i = 0; i < n; i++) {
      var diff = sorted[i] - mean;
      sumSq = sumSq + diff * diff;
    }
    var sampleVariance = sumSq / (n - 1);
    var sampleStd = Math.sqrt(sampleVariance);
    var lowerHalf = sorted.slice(0, Math.floor(n / 2));
    var upperHalf = sorted.slice(Math.ceil(n / 2));
    var q1 = medianOf(lowerHalf);
    var q3 = medianOf(upperHalf);
    return {
      count: n,
      mean: mean,
      median: median,
      mode: mode,
      min: min,
      max: max,
      range: range,
      sampleVariance: sampleVariance,
      sampleStd: sampleStd,
      q1: q1,
      q3: q3,
      sorted: sorted
    };
  }

  function resultText(numbers) {
    var out = describe(numbers);
    var text = 'Count ' + out.count + '. Mean ' + round4(out.mean) + '. Median ' + round4(out.median) + '. ';
    if (out.mode.length === 0) {
      text = text + 'No mode, because no number repeats. ';
    } else {
      text = text + 'Mode ' + out.mode.join(', ') + '. ';
    }
    text = text + 'Minimum ' + round4(out.min) + '. Maximum ' + round4(out.max) + '. Range ' + round4(out.range) + '. ';
    text = text + 'First quartile ' + round4(out.q1) + '. Third quartile ' + round4(out.q3) + '. ';
    text = text + 'Sample variance ' + round4(out.sampleVariance) + ' and sample standard deviation ' + round4(out.sampleStd) + '. The variance uses n minus 1.';
    return text;
  }

  function describeVisual(numbers) {
    var out;
    try { out = describe(numbers); } catch (e) { return null; }
    var maxAbs = 0;
    for (var i = 0; i < out.sorted.length; i++) {
      if (Math.abs(out.sorted[i]) > maxAbs) { maxAbs = Math.abs(out.sorted[i]); }
    }
    var bars = [];
    for (var j = 0; j < out.sorted.length; j++) {
      bars.push({
        label: 'Value: ' + round4(out.sorted[j]),
        value: out.sorted[j],
        width: maxAbs === 0 ? 0 : Math.abs(out.sorted[j]) / maxAbs * 100
      });
    }
    var text = 'Sorted values, from the smallest to the largest. Mean ' + round4(out.mean) + ', median ' + round4(out.median) + ', sample standard deviation ' + round4(out.sampleStd) + '.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseList: parseList, meanOf: meanOf, medianOf: medianOf, modeOf: modeOf, describe: describe, resultText: resultText, describeVisual: describeVisual };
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
    var root = document.querySelector('[data-tool-shell="descriptive-statistics-calculator"]');
    if (!root) { return; }
    var input = root.querySelector('#ds-input');
    var result = root.querySelector('#ds-result');
    var error = root.querySelector('#ds-error');
    var status = root.querySelector('#ds-status');
    var visualEmpty = root.querySelector('#ds-visual-empty');
    var visualContent = root.querySelector('#ds-visual-content');
    var visualText = root.querySelector('#ds-visual-text');
    var visualBars = root.querySelector('#ds-visual-bars');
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
        track.setAttribute('class', 'ds-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ds-visual-fill');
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
        error.textContent = 'Enter your numbers first, separated by commas.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var numbers;
      try { numbers = parseList(input.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(numbers); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(describeVisual(numbers));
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

    root.querySelector('#ds-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ds-clear').addEventListener('click', clearAll);
    root.querySelector('#ds-example').addEventListener('click', function () {
      input.value = '1, 2, 3, 4, 5';
      calculateNow();
    });
    root.querySelector('#ds-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ds-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'descriptive-statistics-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
