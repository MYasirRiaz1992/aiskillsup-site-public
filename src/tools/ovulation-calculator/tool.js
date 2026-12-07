(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function parseDateText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Pick a date.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Pick a date.');
    }
    var parts = text.split('-');
    if (parts.length !== 3) {
      throw new Error(label + ' is not a valid date. Use the date picker.');
    }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (isNaN(year) || isNaN(month) || isNaN(day)) {
      throw new Error(label + ' is not a valid date. Use the date picker.');
    }
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      throw new Error(label + ' is not a real calendar date. Pick a real date.');
    }
    var dateObj = new Date(Date.UTC(year, month - 1, day));
    if (dateObj.getUTCFullYear() !== year || dateObj.getUTCMonth() !== month - 1 || dateObj.getUTCDate() !== day) {
      throw new Error(label + ' is not a real calendar date. Pick a real date.');
    }
    return dateObj;
  }

  function parseCycle(raw, label) {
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
    if (num % 1 !== 0) {
      throw new Error(label + ' must be a whole number of days.');
    }
    if (num < 21 || num > 45) {
      throw new Error(label + ' is usually between 21 and 45 days. Type a number in that range.');
    }
    return num;
  }

  function addDays(dateObj, days) {
    return new Date(dateObj.getTime() + days * 86400000);
  }

  function padNum(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function formatISO(dateObj) {
    return dateObj.getUTCFullYear() + '-' + padNum(dateObj.getUTCMonth() + 1) + '-' + padNum(dateObj.getUTCDate());
  }

  function formatDate(dateObj) {
    return dateObj.getUTCDate() + ' ' + MONTH_NAMES[dateObj.getUTCMonth()] + ' ' + dateObj.getUTCFullYear();
  }

  function calcOvulation(lastPeriodText, cycleText) {
    var start = parseDateText(lastPeriodText, 'First day of last period');
    var cycle = parseCycle(cycleText, 'Cycle length');
    var ovulation = addDays(start, 14);
    var fertileStart = addDays(ovulation, -5);
    return { lastPeriod: formatISO(start), cycle: cycle, ovulation: formatISO(ovulation), ovulationLong: formatDate(ovulation), fertileStart: formatISO(fertileStart), fertileStartLong: formatDate(fertileStart), fertileEnd: formatISO(ovulation), fertileEndLong: formatDate(ovulation) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Likely ovulation date');
    lines.push('First day of last period: ' + outcome.lastPeriod);
    lines.push('Cycle length: ' + outcome.cycle + ' days');
    lines.push('Ovulation date: ' + outcome.ovulation + ' (' + outcome.ovulationLong + ')');
    lines.push('Fertile window: ' + outcome.fertileStart + ' to ' + outcome.fertileEnd + ' (' + outcome.fertileStartLong + ' to ' + outcome.fertileEndLong + ')');
    lines.push('This date is an estimate and ovulation can vary.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Days from period start to ovulation', num: 14 },
      { label: 'Cycle length in days', num: outcome.cycle }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcOvulation: calcOvulation, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'ov-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ov-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ov-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="ovulation-calculator"]');
    if (!root) { return; }
    var lastInput = root.querySelector('#ov-last');
    var cycleInput = root.querySelector('#ov-cycle');
    var result = root.querySelector('#ov-result');
    var error = root.querySelector('#ov-error');
    var status = root.querySelector('#ov-status');
    var chart = root.querySelector('#ov-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcOvulation(lastInput.value, cycleInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Ovulation date calculated.';
    }

    function clearAll() {
      lastInput.value = '';
      cycleInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      lastInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter' && event.target && event.target.tagName !== 'BUTTON') { calcNow(); }
    });

    root.querySelector('#ov-calc').addEventListener('click', calcNow);
    root.querySelector('#ov-clear').addEventListener('click', clearAll);
    root.querySelector('#ov-example').addEventListener('click', function () {
      lastInput.value = '2026-12-01';
      cycleInput.value = '28';
      calcNow();
    });
    root.querySelector('#ov-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ov-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ovulation-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
