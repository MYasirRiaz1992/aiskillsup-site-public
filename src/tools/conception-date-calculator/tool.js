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

  function calcConception(dueDateText) {
    var due = parseDateText(dueDateText, 'Due date');
    var conception = addDays(due, -266);
    return { due: formatISO(due), conception: formatISO(conception), conceptionLong: formatDate(conception) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Likely conception date');
    lines.push('Due date: ' + outcome.due);
    lines.push('Conception date: ' + outcome.conception + ' (' + outcome.conceptionLong + ')');
    lines.push('This date is an estimate and the real conception date can differ.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Days from conception to due date', num: 266 },
      { label: 'Weeks from conception to due date', num: 38 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcConception: calcConception, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'cd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="conception-date-calculator"]');
    if (!root) { return; }
    var dueInput = root.querySelector('#cd-due');
    var result = root.querySelector('#cd-result');
    var error = root.querySelector('#cd-error');
    var status = root.querySelector('#cd-status');
    var chart = root.querySelector('#cd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcConception(dueInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Conception date calculated.';
    }

    function clearAll() {
      dueInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      dueInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter' && event.target && event.target.tagName !== 'BUTTON') { calcNow(); }
    });

    root.querySelector('#cd-calc').addEventListener('click', calcNow);
    root.querySelector('#cd-clear').addEventListener('click', clearAll);
    root.querySelector('#cd-example').addEventListener('click', function () {
      dueInput.value = '2027-09-07';
      calcNow();
    });
    root.querySelector('#cd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'conception-date-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
