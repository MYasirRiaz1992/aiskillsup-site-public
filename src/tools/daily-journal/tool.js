(function () {
  'use strict';

  function wordCount(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function buildEntry(dateText, entryText) {
    var date = String(dateText || '').trim();
    if (date === '') {
      throw new Error('Date is empty. Pick a date.');
    }
    var text = String(entryText || '').trim();
    if (text === '') {
      throw new Error('Entry is empty. Write your journal entry.');
    }
    return { date: date, text: text, wordTotal: wordCount(text) };
  }

  function journalText(outcome) {
    var lines = [];
    lines.push('Daily journal');
    lines.push('Date: ' + outcome.date);
    lines.push('Words: ' + outcome.wordTotal);
    lines.push('Entry:');
    lines.push(outcome.text);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Words', num: outcome.wordTotal },
      { label: 'Characters', num: outcome.text.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildEntry: buildEntry, wordCount: wordCount, journalText: journalText, chartRows: chartRows };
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
      row.setAttribute('class', 'dj-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dj-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dj-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="daily-journal"]');
    if (!root) { return; }
    var date = root.querySelector('#dj-date');
    var entry = root.querySelector('#dj-entry');
    var result = root.querySelector('#dj-result');
    var error = root.querySelector('#dj-error');
    var status = root.querySelector('#dj-status');
    var chart = root.querySelector('#dj-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildEntry(date.value, entry.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = journalText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Journal entry saved in the result.';
    }

    function clearAll() {
      date.value = '';
      entry.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      date.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dj-calc').addEventListener('click', calcNow);
    root.querySelector('#dj-clear').addEventListener('click', clearAll);
    root.querySelector('#dj-example').addEventListener('click', function () {
      date.value = '2026-12-06';
      entry.value = 'Today I finished the report';
      calcNow();
    });
    root.querySelector('#dj-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dj-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'daily-journal-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
