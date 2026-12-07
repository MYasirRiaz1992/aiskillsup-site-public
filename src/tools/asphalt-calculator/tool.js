(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseOptional(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function calcAsphalt(lengthText, widthText, depthText) {
    var length = parseNum(lengthText, 'Length in metres');
    var width = parseNum(widthText, 'Width in metres');
    var depth = parseNum(depthText, 'Depth in metres');
    var volume = length * width * depth;
    var tonnes = volume * 2.4;
    return { length: length, width: width, depth: depth, volume: volume, tonnes: tonnes };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Asphalt calculator results (volume equals length times width times depth)');
    lines.push('Length: ' + outcome.length.toFixed(2) + ' metres');
    lines.push('Width: ' + outcome.width.toFixed(2) + ' metres');
    lines.push('Depth: ' + outcome.depth.toFixed(2) + ' metres');
    lines.push('Volume: ' + outcome.volume.toFixed(2) + ' cubic metres');
    lines.push('Weight: ' + outcome.tonnes.toFixed(2) + ' tonnes');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Weight in tonnes', num: Math.round(outcome.tonnes * 100) / 100 },
      { label: 'Volume in cubic metres', num: Math.round(outcome.volume * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAsphalt: calcAsphalt, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ap-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ap-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ap-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="asphalt-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#ap-length');
    var widthInput = root.querySelector('#ap-width');
    var depthInput = root.querySelector('#ap-depth');
    var result = root.querySelector('#ap-result');
    var error = root.querySelector('#ap-error');
    var status = root.querySelector('#ap-status');
    var chart = root.querySelector('#ap-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcAsphalt(lengthInput.value, widthInput.value, depthInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Asphalt worked out.';
    }

    function clearAll() {
      lengthInput.value = '';
      widthInput.value = '';
      depthInput.value = '';
      lengthInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#ap-calc').addEventListener('click', calcNow);
    root.querySelector('#ap-clear').addEventListener('click', clearAll);
    root.querySelector('#ap-example').addEventListener('click', function () {
      lengthInput.value = '10';
      widthInput.value = '5';
      depthInput.value = '0.05';
      calcNow();
    });
    root.querySelector('#ap-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ap-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'asphalt-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
