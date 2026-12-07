(function () {
  'use strict';

  var sizes = [6, 10, 16, 20, 25, 32, 40, 50, 63];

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

  function parseZeroOk(raw, label) {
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
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function calcBreaker(loadText) {
    var loadNum = parseNum(loadText, 'Load current in amps');
    var requiredNum = loadNum * 1.25;
    var sizeNum = 63;
    var i;
    for (i = 0; i < sizes.length; i++) {
      if (sizes[i] >= requiredNum) { sizeNum = sizes[i]; break; }
    }
    var aboveLargest = requiredNum > 63;
    return { load: loadNum, required: requiredNum, size: sizeNum, aboveLargest: aboveLargest };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Breaker size results (required current equals load times 1.25, then the next standard size up)');
    lines.push('Load current: ' + outcome.load.toFixed(2) + ' A');
    lines.push('Required current: ' + outcome.required.toFixed(2) + ' A');
    lines.push('Breaker size: ' + outcome.size + ' A');
    if (outcome.aboveLargest) {
      lines.push('Note: the required current is above the largest standard size in this list, so ask a qualified electrician.');
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Load current in amps', num: outcome.load },
      { label: 'Required current in amps', num: outcome.required },
      { label: 'Breaker size in amps', num: outcome.size }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBreaker: calcBreaker, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseZeroOk: parseZeroOk };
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
      row.setAttribute('class', 'bs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bs-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="breaker-size-calculator"]');
    if (!root) { return; }
    var loadInput = root.querySelector('#bs-load');
    var result = root.querySelector('#bs-result');
    var error = root.querySelector('#bs-error');
    var status = root.querySelector('#bs-status');
    var chart = root.querySelector('#bs-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBreaker(loadInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Breaker size worked out.';
    }

    function clearAll() {
      loadInput.value = '';
      loadInput.focus();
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

    root.querySelector('#bs-calc').addEventListener('click', calcNow);
    root.querySelector('#bs-clear').addEventListener('click', clearAll);
    root.querySelector('#bs-example').addEventListener('click', function () {
      loadInput.value = '10';
      calcNow();
    });
    root.querySelector('#bs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'breaker-size-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
