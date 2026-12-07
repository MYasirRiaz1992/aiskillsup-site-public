(function () {
  'use strict';

  function parseNumbers(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter at least two numbers separated by commas.');
    }
    var parts = text.split(',');
    var nums = [];
    var i;
    for (i = 0; i < parts.length; i = i + 1) {
      var raw = parts[i].trim();
      if (raw === '') { throw new Error('Each entry must be a number. Remove the empty entry.'); }
      var num = Number(raw);
      if (isNaN(num) || !isFinite(num)) { throw new Error('"' + raw + '" is not a number. Use numbers separated by commas.'); }
      nums.push(num);
    }
    if (nums.length < 2) { throw new Error('Enter at least two numbers separated by commas.'); }
    return nums;
  }

  function percentile(sorted, p) {
    var idx = p * (sorted.length - 1);
    var lo = Math.floor(idx);
    var hi = Math.ceil(idx);
    if (lo === hi) { return sorted[lo]; }
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
  }

  function fiveNumberSummary(data) {
    var nums = parseNumbers(typeof data === 'string' ? data : data.join(', '));
    var sorted = nums.slice().sort(function (a, b) { return a - b; });
    return {
      min: sorted[0],
      q1: percentile(sorted, 0.25),
      median: percentile(sorted, 0.5),
      q3: percentile(sorted, 0.75),
      max: sorted[sorted.length - 1],
      count: sorted.length,
      sorted: sorted
    };
  }

  function histogram(data, binCount) {
    var nums = parseNumbers(typeof data === 'string' ? data : data.join(', '));
    var bins = binCount || 5;
    var summary = fiveNumberSummary(nums);
    var min = summary.min;
    var max = summary.max;
    var out = [];
    var i;
    if (min === max) {
      out.push({ low: min, high: max, count: nums.length });
      return out;
    }
    var width = (max - min) / bins;
    for (i = 0; i < bins; i = i + 1) {
      out.push({ low: min + i * width, high: min + (i + 1) * width, count: 0 });
    }
    for (i = 0; i < nums.length; i = i + 1) {
      var pos = Math.floor((nums[i] - min) / width);
      if (pos >= bins) { pos = bins - 1; }
      if (pos < 0) { pos = 0; }
      out[pos].count = out[pos].count + 1;
    }
    return out;
  }

  function round2(x) {
    return Math.round(x * 100) / 100;
  }

  function resultText(data) {
    var s = fiveNumberSummary(data);
    return 'Min ' + round2(s.min) + ', first quartile ' + round2(s.q1) + ', median ' + round2(s.median) + ', third quartile ' + round2(s.q3) + ', max ' + round2(s.max) + ', from ' + s.count + ' numbers.';
  }

  function boxPlotVisual(data) {
    var s;
    var bins;
    try {
      s = fiveNumberSummary(data);
      bins = histogram(data, 5);
    } catch (e) { return null; }
    var range = s.max - s.min;
    var pos = function (x) {
      if (range === 0) { return 50; }
      return (x - s.min) / range * 100;
    };
    var top = 0;
    var i;
    for (i = 0; i < bins.length; i = i + 1) { if (bins[i].count > top) { top = bins[i].count; } }
    var bars = [];
    for (i = 0; i < bins.length; i = i + 1) {
      bars.push({ label: 'Bin ' + round2(bins[i].low) + ' to ' + round2(bins[i].high) + ': ' + bins[i].count, width: top === 0 ? 0 : bins[i].count / top * 100 });
    }
    return {
      bars: bars,
      text: 'Min ' + round2(s.min) + ', first quartile ' + round2(s.q1) + ', median ' + round2(s.median) + ', third quartile ' + round2(s.q3) + ', max ' + round2(s.max) + '.',
      box: { left: pos(s.q1), right: pos(s.q3), median: pos(s.median), minPos: pos(s.min), maxPos: pos(s.max) },
      summary: s
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumbers: parseNumbers, percentile: percentile, fiveNumberSummary: fiveNumberSummary, histogram: histogram, resultText: resultText, boxPlotVisual: boxPlotVisual };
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
    var root = document.querySelector('[data-tool-shell="box-plot-histogram-generator-five"]');
    if (!root) { return; }
    var dataInput = root.querySelector('#bh-data');
    var result = root.querySelector('#bh-result');
    var error = root.querySelector('#bh-error');
    var status = root.querySelector('#bh-status');
    var visualEmpty = root.querySelector('#bh-visual-empty');
    var visualContent = root.querySelector('#bh-visual-content');
    var visualText = root.querySelector('#bh-visual-text');
    var visualBars = root.querySelector('#bh-visual-bars');
    var boxPlotBox = root.querySelector('#bh-box-plot');
    if (!dataInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars || !boxPlotBox) { return; }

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
      while (boxPlotBox.firstChild) { boxPlotBox.removeChild(boxPlotBox.firstChild); }
      var track = document.createElement('div');
      track.setAttribute('class', 'bh-box-track');
      var line = document.createElement('div');
      line.setAttribute('class', 'bh-box-line');
      line.style.left = data.box.minPos + '%';
      line.style.width = (data.box.maxPos - data.box.minPos) + '%';
      track.appendChild(line);
      var box = document.createElement('div');
      box.setAttribute('class', 'bh-box-body');
      box.style.left = data.box.left + '%';
      box.style.width = (data.box.right - data.box.left) + '%';
      track.appendChild(box);
      var median = document.createElement('div');
      median.setAttribute('class', 'bh-box-median');
      median.style.left = data.box.median + '%';
      track.appendChild(median);
      boxPlotBox.appendChild(track);
      var boxLabel = document.createElement('p');
      boxLabel.textContent = 'Box plot: the box runs from the first quartile to the third quartile, the line inside is the median, and the whiskers reach the min and the max.';
      boxPlotBox.appendChild(boxLabel);
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var barTrack = document.createElement('div');
        barTrack.setAttribute('class', 'bh-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bh-visual-fill');
        fill.style.width = bar.width + '%';
        barTrack.appendChild(fill);
        row.appendChild(barTrack);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (dataInput.value.trim() === '') {
        error.textContent = 'Enter at least two numbers separated by commas first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(dataInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(boxPlotVisual(dataInput.value));
    }

    function clearAll() {
      dataInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dataInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(dataInput);

    root.querySelector('#bh-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bh-clear').addEventListener('click', clearAll);
    root.querySelector('#bh-example').addEventListener('click', function () {
      dataInput.value = '1, 2, 3, 4, 5, 6, 7, 8, 9';
      calculateNow();
    });
    root.querySelector('#bh-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bh-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'box-plot-histogram-generator-five-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
