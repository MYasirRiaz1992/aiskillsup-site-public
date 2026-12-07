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

  function parseNumZero(raw, label) {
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

  function parseAnyNum(raw, label) {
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
    return num;
  }

  function requireText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type something.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type something.');
    }
    return text;
  }

  function splitList(raw, label) {
    var text = requireText(raw, label);
    var parts = text.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item !== '') { out.push(item); }
    }
    if (out.length === 0) { throw new Error(label + ' is empty. Type at least one item.'); }
    return out;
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

  function parseDate(raw, label) {
    if (raw === undefined || raw === null) { throw new Error(label + ' is empty. Type a date such as 2026-12-07.'); }
    var text = String(raw).trim();
    if (text === '') { throw new Error(label + ' is empty. Type a date such as 2026-12-07.'); }
    var parts = text.split('-');
    if (parts.length !== 3) { throw new Error(label + ' must be a date such as 2026-12-07.'); }
    var y = Number(parts[0]);
    var mo = Number(parts[1]);
    var d = Number(parts[2]);
    if (isNaN(y) || isNaN(mo) || isNaN(d)) { throw new Error(label + ' must be a date such as 2026-12-07.'); }
    var ms = Date.UTC(y, mo - 1, d);
    var check = new Date(ms);
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) { throw new Error(label + ' is not a real date.'); }
    return { ms: ms, year: y };
  }

  function calcWordOfDay(dateText) {
    var parsed = parseDate(dateText, 'Date');
    var words = [
      { word: 'serene', meaning: 'calm and peaceful' },
      { word: 'brave', meaning: 'ready to face danger' },
      { word: 'curious', meaning: 'eager to learn' },
      { word: 'gentle', meaning: 'kind and soft' },
      { word: 'honest', meaning: 'truthful' },
      { word: 'jolly', meaning: 'happy and cheerful' },
      { word: 'kind', meaning: 'caring' },
      { word: 'lively', meaning: 'full of energy' },
      { word: 'merry', meaning: 'cheerful' },
      { word: 'noble', meaning: 'honest and good' },
      { word: 'patient', meaning: 'able to wait calmly' },
      { word: 'quiet', meaning: 'making little noise' },
      { word: 'rapid', meaning: 'very fast' },
      { word: 'sincere', meaning: 'true and honest' },
      { word: 'tidy', meaning: 'neat and clean' },
      { word: 'unique', meaning: 'one of a kind' },
      { word: 'vivid', meaning: 'bright and clear' },
      { word: 'wise', meaning: 'having good judgement' },
      { word: 'young', meaning: 'not old' },
      { word: 'zealous', meaning: 'full of energy for a cause' }
    ];
    var jan1 = Date.UTC(parsed.year, 0, 1);
    var dayOfYear = Math.floor((parsed.ms - jan1) / 86400000) + 1;
    var picked = words[dayOfYear % words.length];
    return { date: dateText, dayOfYear: dayOfYear, word: picked.word, meaning: picked.meaning };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Word of the day results (the date picks the word, so the same date always gives the same word)');
    lines.push('Date: ' + outcome.date);
    lines.push('Day of the year: ' + outcome.dayOfYear);
    lines.push('Word of the day: ' + outcome.word);
    lines.push('Meaning: ' + outcome.meaning);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Day of the year', num: outcome.dayOfYear },
      { label: 'Days in a year', num: 365 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcWordOfDay: calcWordOfDay, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'wd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="word-of-the-day"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#wd-date');
    var result = root.querySelector('#wd-result');
    var error = root.querySelector('#wd-error');
    var status = root.querySelector('#wd-status');
    var chart = root.querySelector('#wd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWordOfDay(dateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Word of the day picked.';
    }

    function clearAll() {
      dateInput.value = '';
      dateInput.focus();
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

    root.querySelector('#wd-calc').addEventListener('click', calcNow);
    root.querySelector('#wd-clear').addEventListener('click', clearAll);
    root.querySelector('#wd-example').addEventListener('click', function () {
      dateInput.value = '2026-12-07';
      calcNow();
    });
    root.querySelector('#wd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'word-of-the-day-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
