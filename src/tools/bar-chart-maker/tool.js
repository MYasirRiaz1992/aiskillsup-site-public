(function () {
  'use strict';

  var PALETTE = ['#2563eb', '#059669', '#ea580c', '#0d9488', '#ca8a04', '#dc2626', '#7c3aed', '#0891b2', '#65a30d', '#64748b'];

  function parseLabels(text) {
    var parts = String(text).split(',');
    var labels = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (parts[i].trim() === '') { continue; }
      labels.push(parts[i].trim());
    }
    if (labels.length === 0) {
      throw new Error('Type at least one label first.');
    }
    return labels;
  }

  function parseNumbers(text) {
    var parts = String(text).split(/[\s,;]+/);
    var nums = [];
    var i;
    var n;
    for (i = 0; i < parts.length; i++) {
      if (parts[i] === '') { continue; }
      n = Number(parts[i]);
      if (!isFinite(n)) {
        throw new Error('Type only numbers for the values, separated by commas.');
      }
      nums.push(n);
    }
    if (nums.length === 0) {
      throw new Error('Type at least one number first.');
    }
    return nums;
  }

  function validateChartData(labels, amounts) {
    var i;
    if (labels.length !== amounts.length) {
      throw new Error('Type the same count of labels and values, one label for each bar.');
    }
    if (labels.length === 0) {
      throw new Error('Type at least one label and one number first.');
    }
    for (i = 0; i < amounts.length; i++) {
      if (!isFinite(amounts[i]) || amounts[i] < 0) {
        throw new Error('Type values of 0 or more for the bar chart.');
      }
    }
    return { labels: labels, amounts: amounts };
  }

  function computeBarGeometry(labels, amounts, width, height) {
    var w = width || 600;
    var h = height || 360;
    var top = 30;
    var bottom = 70;
    var left = 50;
    var right = 20;
    var plotH = h - top - bottom;
    var plotW = w - left - right;
    var max = 0;
    var i;
    for (i = 0; i < amounts.length; i++) {
      if (amounts[i] > max) { max = amounts[i]; }
    }
    if (max === 0) { max = 1; }
    var slot = plotW / amounts.length;
    var barW = slot * 0.6;
    var bars = [];
    for (i = 0; i < amounts.length; i++) {
      var barH = (amounts[i] / max) * plotH;
      bars.push({
        label: labels[i],
        amount: amounts[i],
        x: left + slot * i + (slot - barW) / 2,
        y: top + plotH - barH,
        width: barW,
        height: barH,
        color: PALETTE[i % PALETTE.length]
      });
    }
    return { bars: bars, max: max, top: top, bottom: bottom, left: left, width: w, height: h };
  }

  function chartText(labels, amounts) {
    var lines = [];
    var total = 0;
    var max = amounts[0];
    var maxLabel = labels[0];
    var i;
    for (i = 0; i < amounts.length; i++) {
      total = total + amounts[i];
      if (amounts[i] > max) { max = amounts[i]; maxLabel = labels[i]; }
      lines.push(labels[i] + ': ' + amounts[i]);
    }
    lines.push('Total: ' + total + '. Largest bar: ' + maxLabel + ' with ' + max + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseLabels: parseLabels, parseNumbers: parseNumbers, validateChartData: validateChartData, computeBarGeometry: computeBarGeometry, chartText: chartText, PALETTE: PALETTE };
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

  function drawBarChart(canvas, labels, amounts) {
    var ctx = canvas.getContext('2d');
    if (!ctx) { return; }
    var geo = computeBarGeometry(labels, amounts, canvas.width, canvas.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f172a';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Largest: ' + geo.max, geo.left, 18);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(geo.left, geo.top);
    ctx.lineTo(geo.left, canvas.height - geo.bottom);
    ctx.lineTo(canvas.width - 20, canvas.height - geo.bottom);
    ctx.stroke();
    var i;
    var bar;
    for (i = 0; i < geo.bars.length; i++) {
      bar = geo.bars[i];
      ctx.fillStyle = bar.color;
      ctx.fillRect(bar.x, bar.y, bar.width, bar.height);
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(String(bar.amount), bar.x + bar.width / 2, bar.y - 6);
      ctx.fillText(bar.label, bar.x + bar.width / 2, canvas.height - geo.bottom + 22);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="bar-chart-maker"]');
    if (!root) { return; }
    var labelsInput = root.querySelector('#bc-labels');
    var valuesInput = root.querySelector('#bc-values');
    var canvas = root.querySelector('#bc-chart');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    if (!labelsInput || !valuesInput || !canvas || !result || !error || !status) { return; }

    function makeNow() {
      error.textContent = '';
      status.textContent = '';
      var data;
      try {
        data = validateChartData(parseLabels(labelsInput.value), parseNumbers(valuesInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = chartText(data.labels, data.amounts);
      drawBarChart(canvas, data.labels, data.amounts);
      status.textContent = 'Bar chart drawn.';
    }

    function clearAll() {
      labelsInput.value = '';
      valuesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      var ctx = canvas.getContext('2d');
      if (ctx) { ctx.clearRect(0, 0, canvas.width, canvas.height); }
      labelsInput.focus();
    }

    labelsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bc-make').addEventListener('click', makeNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      labelsInput.value = 'Apples, Bananas, Oranges';
      valuesInput.value = '30, 45, 25';
      makeNow();
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bar-chart-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
