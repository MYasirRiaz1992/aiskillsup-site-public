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

  function calcWireSize(current, length, allowedDrop) {
    var currNum = parseNum(current, 'Current in amps');
    var lenNum = parseNum(length, 'Cable length in metres');
    var dropNum = parseNum(allowedDrop, 'Allowed voltage drop in volts');
    var minArea = 2 * currNum * 0.0172 * lenNum / dropNum;
    var sizes = [1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50];
    var nextSize = null;
    var i;
    var coverIdx = -1;
    for (i = 0; i < sizes.length; i++) {
      if (Math.abs(sizes[i] - minArea) <= 0.000000001) { nextSize = sizes[i]; break; }
      if (sizes[i] > minArea) { coverIdx = i; break; }
    }
    if (nextSize === null && coverIdx >= 0) {
      if (coverIdx + 1 < sizes.length) { nextSize = sizes[coverIdx + 1]; }
      else { nextSize = sizes[coverIdx]; }
    }
    if (nextSize === null) {
      throw new Error('The size needed is above 50 square mm, the largest size in this tool. Ask a qualified electrician.');
    }
    return { current: currNum, length: lenNum, allowedDrop: dropNum, minArea: minArea, nextSize: nextSize };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Wire size results');
    lines.push('Current: ' + outcome.current.toFixed(2) + ' A');
    lines.push('Cable length: ' + outcome.length.toFixed(2) + ' m');
    lines.push('Allowed voltage drop: ' + outcome.allowedDrop.toFixed(2) + ' V');
    lines.push('Smallest area needed: ' + outcome.minArea.toFixed(2) + ' square mm');
    lines.push('Next standard size: ' + outcome.nextSize.toFixed(2) + ' square mm');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Smallest area needed in square mm', num: outcome.minArea },
      { label: 'Next standard size in square mm', num: outcome.nextSize }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcWireSize: calcWireSize, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'ws-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ws-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ws-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="wire-size-calculator"]');
    if (!root) { return; }
    var currentInput = root.querySelector('#ws-current');
    var lengthInput = root.querySelector('#ws-length');
    var dropInput = root.querySelector('#ws-drop');
    var result = root.querySelector('#ws-result');
    var error = root.querySelector('#ws-error');
    var status = root.querySelector('#ws-status');
    var chart = root.querySelector('#ws-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWireSize(currentInput.value, lengthInput.value, dropInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Wire size worked out.';
    }

    function clearAll() {
      currentInput.value = '';
      lengthInput.value = '';
      dropInput.value = '';
      currentInput.focus();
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

    root.querySelector('#ws-calc').addEventListener('click', calcNow);
    root.querySelector('#ws-clear').addEventListener('click', clearAll);
    root.querySelector('#ws-example').addEventListener('click', function () {
      currentInput.value = '10';
      lengthInput.value = '50';
      dropInput.value = '11.5';
      calcNow();
    });
    root.querySelector('#ws-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ws-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'wire-size-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
