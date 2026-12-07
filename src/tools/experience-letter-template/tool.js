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
    return ms;
  }
  function calcExperienceLetter(nameText, employerText, joinText, leaveText) {
    var name = requireText(nameText, 'Employee name');
    var employer = requireText(employerText, 'Employer name');
    var joinMs = parseDate(joinText, 'Joining date');
    var leaveMs = parseDate(leaveText, 'Leaving date');
    if (leaveMs < joinMs) { throw new Error('The leaving date cannot be before the joining date.'); }
    var join = new Date(joinMs);
    var leave = new Date(leaveMs);
    var months = (leave.getUTCFullYear() - join.getUTCFullYear()) * 12 + (leave.getUTCMonth() - join.getUTCMonth());
    if (leave.getUTCDate() < join.getUTCDate()) { months = months - 1; }
    var years = Math.floor(months / 12);
    var monthsLeft = months % 12;
    var text = 'Experience Letter for ' + name + ' from ' + employer + '. ' + name + ' worked with ' + employer + ' from ' + joinText + ' to ' + leaveText + ', a total of ' + months + ' months, which is ' + years + ' years and ' + monthsLeft + ' months. During this time the work was good and the conduct was good. Note: This is a template, not legal advice. Have a lawyer check it before you use it for your business.';
    var words = text.split(/\s+/).length;
    return { name: name, employer: employer, months: months, years: years, monthsLeft: monthsLeft, letter: text, words: words };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Experience letter template results (length of service from the joining date to the leaving date)');
    lines.push('Employee: ' + outcome.name);
    lines.push('Employer: ' + outcome.employer);
    lines.push('Length of service: ' + outcome.months + ' months');
    lines.push('Years: ' + outcome.years + ', extra months: ' + outcome.monthsLeft);
    lines.push('Letter: \n' + outcome.letter);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Months of service', num: outcome.months },
      { label: 'Years of service', num: outcome.years },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcExperienceLetter: calcExperienceLetter, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'el-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'el-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'el-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="experience-letter-template"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#el-name');
    var employerInput = root.querySelector('#el-employer');
    var joinInput = root.querySelector('#el-join');
    var leaveInput = root.querySelector('#el-leave');
    var result = root.querySelector('#el-result');
    var error = root.querySelector('#el-error');
    var status = root.querySelector('#el-status');
    var chart = root.querySelector('#el-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcExperienceLetter(nameInput.value, employerInput.value, joinInput.value, leaveInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Experience letter template built.';
    }

    function clearAll() {
      nameInput.value = '';
      employerInput.value = '';
      joinInput.value = '';
      leaveInput.value = '';
      nameInput.focus();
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

    root.querySelector('#el-calc').addEventListener('click', calcNow);
    root.querySelector('#el-clear').addEventListener('click', clearAll);
    root.querySelector('#el-example').addEventListener('click', function () {
      nameInput.value = 'Ali Raza';
      employerInput.value = 'ABC Ltd';
      joinInput.value = '2022-01-01';
      leaveInput.value = '2026-12-07';
      calcNow();
    });
    root.querySelector('#el-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#el-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'experience-letter-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
