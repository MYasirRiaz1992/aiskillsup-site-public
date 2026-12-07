(function () {
  'use strict';

  function readDays(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a whole number of zero or more.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0 || Math.floor(num) !== num) {
      throw new Error(label + ' must be a whole number of zero or more.');
    }
    return num;
  }

  function completionPercent(doneDays, totalDays) {
    if (totalDays <= 0) {
      throw new Error('Total days must be more than zero.');
    }
    if (doneDays < 0 || doneDays > totalDays) {
      throw new Error('Days done must be between zero and the total days.');
    }
    return Math.round(doneDays / totalDays * 1000) / 10;
  }

  function calcHabit(doneText, totalText) {
    var doneAmount = readDays(doneText, 'Days done');
    var totalAmount = readDays(totalText, 'Total days');
    if (totalAmount <= 0) {
      throw new Error('Total days must be more than zero.');
    }
    var percentAmount = completionPercent(doneAmount, totalAmount);
    return { doneAmount: doneAmount, totalAmount: totalAmount, percentAmount: percentAmount };
  }

  function habitText(outcome) {
    var lines = [];
    lines.push('Habit tracker');
    lines.push('Days done: ' + outcome.doneAmount + ' out of ' + outcome.totalAmount);
    lines.push('Completion: ' + outcome.percentAmount + ' percent');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Days done', num: outcome.doneAmount },
      { label: 'Days missed', num: outcome.totalAmount - outcome.doneAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { completionPercent: completionPercent, calcHabit: calcHabit, habitText: habitText, chartRows: chartRows };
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
      row.setAttribute('class', 'hb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'hb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'hb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="habit-tracker"]');
    if (!root) { return; }
    var done = root.querySelector('#hb-done');
    var total = root.querySelector('#hb-total');
    var result = root.querySelector('#hb-result');
    var error = root.querySelector('#hb-error');
    var status = root.querySelector('#hb-status');
    var chart = root.querySelector('#hb-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcHabit(done.value, total.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = habitText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Habit progress calculated.';
    }

    function clearAll() {
      done.value = '';
      total.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      done.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hb-calc').addEventListener('click', calcNow);
    root.querySelector('#hb-clear').addEventListener('click', clearAll);
    root.querySelector('#hb-example').addEventListener('click', function () {
      done.value = '5';
      total.value = '7';
      calcNow();
    });
    root.querySelector('#hb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'habit-tracker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
