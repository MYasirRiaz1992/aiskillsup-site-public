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

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcBricks(mode, lengthText, heightText, areaText) {
    var area;
    var length = null;
    var height = null;
    if (mode === 'area') {
      area = parseNum(areaText, 'Wall area in square metres');
    } else {
      length = parseNum(lengthText, 'Wall length in metres');
      height = parseNum(heightText, 'Wall height in metres');
      area = length * height;
    }
    var bricks = Math.ceil(area / 0.02);
    return { length: length, height: height, area: area, bricks: bricks };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Brick results (bricks equal wall area divided by 0.02)');
    if (outcome.length !== null) {
      lines.push('Wall length: ' + outcome.length.toFixed(2) + ' m');
      lines.push('Wall height: ' + outcome.height.toFixed(2) + ' m');
    }
    lines.push('Wall area: ' + outcome.area.toFixed(2) + ' square metres');
    lines.push('Bricks needed: ' + outcome.bricks + ' bricks');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Bricks needed', num: outcome.bricks },
      { label: 'Wall area in square metres', num: roundTwo(outcome.area) }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBricks: calcBricks, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseZeroOk: parseZeroOk };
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
      row.setAttribute('class', 'br-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'br-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'br-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="brick-calculator"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#br-mode');
    var lengthInput = root.querySelector('#br-length');
    var heightInput = root.querySelector('#br-height');
    var areaInput = root.querySelector('#br-area');
    var result = root.querySelector('#br-result');
    var error = root.querySelector('#br-error');
    var status = root.querySelector('#br-status');
    var chart = root.querySelector('#br-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBricks(modeInput.value, lengthInput.value, heightInput.value, areaInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Bricks worked out.';
    }

    function clearAll() {
      lengthInput.value = '';
      heightInput.value = '';
      areaInput.value = '';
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

    root.querySelector('#br-calc').addEventListener('click', calcNow);
    root.querySelector('#br-clear').addEventListener('click', clearAll);
    root.querySelector('#br-example').addEventListener('click', function () {
      modeInput.value = 'length-and-height';
      lengthInput.value = '5';
      heightInput.value = '2';
      areaInput.value = '';
      calcNow();
    });
    root.querySelector('#br-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#br-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'brick-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
