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
    var total = 0;
    if (labels.length !== amounts.length) {
      throw new Error('Type the same count of labels and values, one label for each slice.');
    }
    if (labels.length === 0) {
      throw new Error('Type at least one label and one number first.');
    }
    for (i = 0; i < amounts.length; i++) {
      if (!isFinite(amounts[i]) || amounts[i] <= 0) {
        throw new Error('Type values above 0 for the pie chart, because a slice needs a share of the whole.');
      }
      total = total + amounts[i];
    }
    if (total <= 0) {
      throw new Error('Type values above 0 for the pie chart.');
    }
    return { labels: labels, amounts: amounts, total: total };
  }

  function pieSlices(labels, amounts) {
    var data = validateChartData(labels, amounts);
    var total = data.total;
    var slices = [];
    var angle = -Math.PI / 2;
    var i;
    for (i = 0; i < amounts.length; i++) {
      var share = amounts[i] / total;
      var degrees = share * 360;
      var startAngle = angle;
      var endAngle = angle + share * Math.PI * 2;
      slices.push({
        label: labels[i],
        amount: amounts[i],
        percent: share * 100,
        degrees: degrees,
        startAngle: startAngle,
        endAngle: endAngle,
        color: PALETTE[i % PALETTE.length]
      });
      angle = endAngle;
    }
    return { slices: slices, total: total };
  }

  function chartText(labels, amounts) {
    var made = pieSlices(labels, amounts);
    var lines = [];
    var i;
    var slice;
    for (i = 0; i < made.slices.length; i++) {
      slice = made.slices[i];
      lines.push(slice.label + ': ' + slice.amount + ' (' + slice.percent.toFixed(1) + '%, ' + slice.degrees.toFixed(1) + ' degrees).');
    }
    lines.push('Total: ' + made.total + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseLabels: parseLabels, parseNumbers: parseNumbers, validateChartData: validateChartData, pieSlices: pieSlices, chartText: chartText, PALETTE: PALETTE };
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

  function drawPieChart(canvas, labels, amounts) {
    var ctx = canvas.getContext('2d');
    if (!ctx) { return; }
    var made = pieSlices(labels, amounts);
    var cx = 180;
    var cy = 180;
    var radius = 130;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var i;
    var slice;
    for (i = 0; i < made.slices.length; i++) {
      slice = made.slices[i];
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, slice.startAngle, slice.endAngle);
      ctx.closePath();
      ctx.fillStyle = slice.color;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (slice.degrees >= 20) {
        var mid = (slice.startAngle + slice.endAngle) / 2;
        var tx = cx + Math.cos(mid) * radius * 0.65;
        var ty = cy + Math.sin(mid) * radius * 0.65;
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(slice.percent.toFixed(1) + '%', tx, ty);
      }
    }
    ctx.fillStyle = '#0f172a';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    for (i = 0; i < made.slices.length; i++) {
      slice = made.slices[i];
      var ly = 40 + i * 26;
      ctx.fillStyle = slice.color;
      ctx.fillRect(360, ly - 12, 16, 16);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(slice.label + ' (' + slice.percent.toFixed(1) + '%)', 384, ly);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="pie-chart-maker"]');
    if (!root) { return; }
    var labelsInput = root.querySelector('#pi-labels');
    var valuesInput = root.querySelector('#pi-values');
    var canvas = root.querySelector('#pi-chart');
    var result = root.querySelector('#pi-result');
    var error = root.querySelector('#pi-error');
    var status = root.querySelector('#pi-status');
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
      drawPieChart(canvas, data.labels, data.amounts);
      status.textContent = 'Pie chart drawn.';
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

    root.querySelector('#pi-make').addEventListener('click', makeNow);
    root.querySelector('#pi-clear').addEventListener('click', clearAll);
    root.querySelector('#pi-example').addEventListener('click', function () {
      labelsInput.value = 'Rent, Food, Savings';
      valuesInput.value = '25, 25, 50';
      makeNow();
    });
    root.querySelector('#pi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pie-chart-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
