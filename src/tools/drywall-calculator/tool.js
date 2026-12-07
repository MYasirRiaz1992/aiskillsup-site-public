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

  function calcDrywall(areaText, slengthText, swidthText) {
    var area = parseNum(areaText, 'Wall area in square metres');
    var slength = parseNum(slengthText, 'Sheet length in metres');
    var swidth = parseNum(swidthText, 'Sheet width in metres');
    var sheetArea = slength * swidth;
    var exact = area / sheetArea;
    var sheets = Math.ceil(exact);
    return { area: area, slength: slength, swidth: swidth, sheetArea: sheetArea, exact: exact, sheets: sheets };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Drywall calculator results (sheets equals wall area divided by sheet area, rounded up)');
    lines.push('Wall area: ' + outcome.area.toFixed(2) + ' square metres');
    lines.push('Sheet size: ' + outcome.slength.toFixed(2) + ' by ' + outcome.swidth.toFixed(2) + ' metres');
    lines.push('Sheet area: ' + outcome.sheetArea.toFixed(2) + ' square metres');
    lines.push('Exact sheets: ' + outcome.exact.toFixed(2));
    lines.push('Sheets needed: ' + outcome.sheets);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Sheets needed', num: outcome.sheets },
      { label: 'Wall area in square metres', num: Math.round(outcome.area * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDrywall: calcDrywall, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'dw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="drywall-calculator"]');
    if (!root) { return; }
    var areaInput = root.querySelector('#dw-area');
    var slengthInput = root.querySelector('#dw-slength');
    var swidthInput = root.querySelector('#dw-swidth');
    var result = root.querySelector('#dw-result');
    var error = root.querySelector('#dw-error');
    var status = root.querySelector('#dw-status');
    var chart = root.querySelector('#dw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcDrywall(areaInput.value, slengthInput.value, swidthInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Drywall worked out.';
    }

    function clearAll() {
      areaInput.value = '';
      slengthInput.value = '';
      swidthInput.value = '';
      areaInput.focus();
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

    root.querySelector('#dw-calc').addEventListener('click', calcNow);
    root.querySelector('#dw-clear').addEventListener('click', clearAll);
    root.querySelector('#dw-example').addEventListener('click', function () {
      areaInput.value = '10';
      slengthInput.value = '1.2';
      swidthInput.value = '2.4';
      calcNow();
    });
    root.querySelector('#dw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'drywall-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
