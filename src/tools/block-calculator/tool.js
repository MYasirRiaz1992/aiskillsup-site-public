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

  function calcBlock(lengthText, heightText, areaText) {
    var area = parseOptional(areaText, 'Wall area in square metres');
    var length = null;
    var height = null;
    if (area === null) {
      length = parseNum(lengthText, 'Wall length in metres');
      height = parseNum(heightText, 'Wall height in metres');
      area = length * height;
    }
    var blocks = Math.ceil(area / 0.08);
    return { length: length, height: height, area: area, blocks: blocks };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Block calculator results (one standard block covers 0.08 square metres)');
    if (outcome.length !== null) {
      lines.push('Wall length: ' + outcome.length.toFixed(2) + ' metres');
      lines.push('Wall height: ' + outcome.height.toFixed(2) + ' metres');
    }
    lines.push('Wall area: ' + outcome.area.toFixed(2) + ' square metres');
    lines.push('Blocks needed: ' + outcome.blocks);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Blocks needed', num: outcome.blocks },
      { label: 'Wall area in square metres', num: Math.round(outcome.area * 100) / 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBlock: calcBlock, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'bc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="block-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#bc-length');
    var heightInput = root.querySelector('#bc-height');
    var areaInput = root.querySelector('#bc-area');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    var chart = root.querySelector('#bc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBlock(lengthInput.value, heightInput.value, areaInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Blocks worked out.';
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

    root.querySelector('#bc-calc').addEventListener('click', calcNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      lengthInput.value = '5';
      heightInput.value = '2';
      areaInput.value = '';
      calcNow();
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'block-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
