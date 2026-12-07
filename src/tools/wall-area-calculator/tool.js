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

  function calcWallArea(lengthText, heightText, openingsText) {
    var length = parseNum(lengthText, 'Length in metres');
    var height = parseNum(heightText, 'Height in metres');
    var openings = parseOptional(openingsText, 'Openings area in square metres');
    if (openings === null) { openings = 0; }
    var gross = length * height;
    var net = gross - openings;
    if (net < 0) { throw new Error('Openings area is larger than the wall area. Type a smaller openings area.'); }
    return { length: length, height: height, openings: openings, gross: gross, net: net };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Wall area calculator results (net area equals length times height minus openings)');
    lines.push('Length: ' + outcome.length.toFixed(2) + ' metres');
    lines.push('Height: ' + outcome.height.toFixed(2) + ' metres');
    lines.push('Openings area: ' + outcome.openings.toFixed(2) + ' square metres');
    lines.push('Gross area: ' + outcome.gross.toFixed(2) + ' square metres');
    lines.push('Net area: ' + outcome.net.toFixed(2) + ' square metres');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Net area in square metres', num: Math.round(outcome.net * 100) / 100 },
      { label: 'Gross area in square metres', num: Math.round(outcome.gross * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcWallArea: calcWallArea, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'wa-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wa-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wa-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="wall-area-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#wa-length');
    var heightInput = root.querySelector('#wa-height');
    var openingsInput = root.querySelector('#wa-openings');
    var result = root.querySelector('#wa-result');
    var error = root.querySelector('#wa-error');
    var status = root.querySelector('#wa-status');
    var chart = root.querySelector('#wa-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWallArea(lengthInput.value, heightInput.value, openingsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Wall area worked out.';
    }

    function clearAll() {
      lengthInput.value = '';
      heightInput.value = '';
      openingsInput.value = '';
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

    root.querySelector('#wa-calc').addEventListener('click', calcNow);
    root.querySelector('#wa-clear').addEventListener('click', clearAll);
    root.querySelector('#wa-example').addEventListener('click', function () {
      lengthInput.value = '5';
      heightInput.value = '3';
      openingsInput.value = '2';
      calcNow();
    });
    root.querySelector('#wa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'wall-area-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
