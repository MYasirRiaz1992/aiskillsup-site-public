(function () {
  'use strict';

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
      throw new Error('Type the same count of labels and values, one label for each point.');
    }
    if (labels.length < 2) {
      throw new Error('Type at least two points to draw a line chart.');
    }
    for (i = 0; i < amounts.length; i++) {
      if (!isFinite(amounts[i])) {
        throw new Error('Type only numbers for the values.');
      }
    }
    return { labels: labels, amounts: amounts };
  }

  function computeLinePoints(labels, amounts, width, height) {
    var w = width || 600;
    var h = height || 360;
    var top = 30;
    var bottom = 70;
    var left = 50;
    var right = 30;
    var plotH = h - top - bottom;
    var plotW = w - left - right;
    var min = amounts[0];
    var max = amounts[0];
    var i;
    for (i = 1; i < amounts.length; i++) {
      if (amounts[i] < min) { min = amounts[i]; }
      if (amounts[i] > max) { max = amounts[i]; }
    }
    var span = max - min;
    if (span === 0) { span = 1; }
    var points = [];
    for (i = 0; i < amounts.length; i++) {
      var x = amounts.length === 1 ? left + plotW / 2 : left + (plotW * i) / (amounts.length - 1);
      var y = top + plotH - ((amounts[i] - min) / span) * plotH;
      points.push({ label: labels[i], amount: amounts[i], x: x, y: y });
    }
    return { points: points, min: min, max: max, top: top, bottom: bottom, left: left, width: w, height: h };
  }

  function chartText(labels, amounts) {
    var made = computeLinePoints(labels, amounts, 600, 360);
    var lines = [];
    var i;
    var first = amounts[0];
    var last = amounts[amounts.length - 1];
    var change = last - first;
    var trend = change > 0 ? 'up' : (change < 0 ? 'down' : 'flat');
    for (i = 0; i < amounts.length; i++) {
      lines.push(labels[i] + ': ' + amounts[i]);
    }
    lines.push('Lowest: ' + made.min + '. Highest: ' + made.max + '. Change from first to last: ' + change + ' (' + trend + ').');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseLabels: parseLabels, parseNumbers: parseNumbers, validateChartData: validateChartData, computeLinePoints: computeLinePoints, chartText: chartText };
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

  function drawLineChart(canvas, labels, amounts) {
    var ctx = canvas.getContext('2d');
    if (!ctx) { return; }
    var made = computeLinePoints(labels, amounts, canvas.width, canvas.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f172a';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Lowest: ' + made.min + '  Highest: ' + made.max, made.left, 18);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(made.left, made.top);
    ctx.lineTo(made.left, canvas.height - made.bottom);
    ctx.lineTo(canvas.width - 30, canvas.height - made.bottom);
    ctx.stroke();
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    var i;
    var point;
    for (i = 0; i < made.points.length; i++) {
      point = made.points[i];
      if (i === 0) { ctx.moveTo(point.x, point.y); } else { ctx.lineTo(point.x, point.y); }
    }
    ctx.stroke();
    for (i = 0; i < made.points.length; i++) {
      point = made.points[i];
      ctx.beginPath();
      ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ea580c';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(String(point.amount), point.x, point.y - 12);
      ctx.fillText(point.label, point.x, canvas.height - made.bottom + 22);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="line-chart-maker"]');
    if (!root) { return; }
    var labelsInput = root.querySelector('#lc-labels');
    var valuesInput = root.querySelector('#lc-values');
    var canvas = root.querySelector('#lc-chart');
    var result = root.querySelector('#lc-result');
    var error = root.querySelector('#lc-error');
    var status = root.querySelector('#lc-status');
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
      drawLineChart(canvas, data.labels, data.amounts);
      status.textContent = 'Line chart drawn.';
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

    root.querySelector('#lc-make').addEventListener('click', makeNow);
    root.querySelector('#lc-clear').addEventListener('click', clearAll);
    root.querySelector('#lc-example').addEventListener('click', function () {
      labelsInput.value = 'Mon, Tue, Wed, Thu, Fri';
      valuesInput.value = '12, 19, 15, 22, 18';
      makeNow();
    });
    root.querySelector('#lc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'line-chart-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
