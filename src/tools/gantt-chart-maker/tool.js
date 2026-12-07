(function () {
  'use strict';

  function parseDateText(text, label) {
    var raw = String(text || '').trim();
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
    if (!match) {
      throw new Error(label + ' must be a date in the form YYYY-MM-DD, for example 2026-12-01.');
    }
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    var made = new Date(Date.UTC(year, month - 1, day));
    if (made.getUTCFullYear() !== year || made.getUTCMonth() !== month - 1 || made.getUTCDate() !== day) {
      throw new Error(label + ' is not a real calendar date.');
    }
    return made;
  }

  function parseTasks(text) {
    var lines = String(text || '').split('\n');
    var out = [];
    var i;
    var line;
    var pos;
    var name;
    var rest;
    var dateParts;
    var startDate;
    var endDate;
    var days;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each task line needs the form name=YYYY-MM-DD to YYYY-MM-DD, for example Design=2026-12-01 to 2026-12-05.');
      }
      name = line.slice(0, pos).trim();
      rest = line.slice(pos + 1).trim();
      dateParts = rest.split(' to ');
      if (dateParts.length !== 2) {
        throw new Error('Each task line needs a start date and an end date joined by the word to, for example Design=2026-12-01 to 2026-12-05.');
      }
      if (name === '') {
        throw new Error('Each task line needs a name before the equals sign.');
      }
      startDate = parseDateText(dateParts[0], 'Start date');
      endDate = parseDateText(dateParts[1], 'End date');
      if (endDate.getTime() < startDate.getTime()) {
        throw new Error('The end date must be on or after the start date for task ' + name + '.');
      }
      days = Math.round((endDate.getTime() - startDate.getTime()) / 86400000) + 1;
      out.push({ name: name, start: dateParts[0].trim(), end: dateParts[1].trim(), startTime: startDate.getTime(), endTime: endDate.getTime(), days: days });
    }
    return out;
  }

  function buildGantt(taskText) {
    var tasks = parseTasks(taskText);
    if (tasks.length === 0) {
      throw new Error('Type at least one task, one per line.');
    }
    var earliest = tasks[0].startTime;
    var latest = tasks[0].endTime;
    var i;
    for (i = 0; i < tasks.length; i++) {
      if (tasks[i].startTime < earliest) { earliest = tasks[i].startTime; }
      if (tasks[i].endTime > latest) { latest = tasks[i].endTime; }
    }
    for (i = 0; i < tasks.length; i++) {
      tasks[i].startOffset = Math.round((tasks[i].startTime - earliest) / 86400000);
    }
    var totalSpan = Math.round((latest - earliest) / 86400000) + 1;
    return { tasks: tasks, totalSpan: totalSpan };
  }

  function ganttText(outcome) {
    var lines = [];
    var i;
    var item;
    lines.push('Gantt Chart');
    lines.push('Total span: ' + outcome.totalSpan + ' days');
    for (i = 0; i < outcome.tasks.length; i++) {
      item = outcome.tasks[i];
      lines.push(item.name + ': ' + item.start + ' to ' + item.end + ', ' + item.days + ' days');
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.tasks.length; i++) {
      rows.push({ label: outcome.tasks[i].name, num: outcome.tasks[i].days, startOffset: outcome.tasks[i].startOffset, totalSpan: outcome.totalSpan });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildGantt: buildGantt, ganttText: ganttText, chartRows: chartRows, parseTasks: parseTasks, parseDateText: parseDateText };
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
    var totalSpan = outcome.totalSpan;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var leftPct;
    var widthPct;
    if (totalSpan <= 0) { totalSpan = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'gantt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' days';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gantt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gantt-chart-bar');
      leftPct = Math.round(rows[i].startOffset / totalSpan * 100);
      widthPct = Math.round(rows[i].num / totalSpan * 100);
      if (leftPct < 0) { leftPct = 0; }
      if (widthPct < 4) { widthPct = 4; }
      if (leftPct + widthPct > 100) { widthPct = 100 - leftPct; }
      bar.style.marginLeft = leftPct + '%';
      bar.style.width = widthPct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num) + ' days';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="gantt-chart-maker"]');
    if (!root) { return; }
    var tasks = root.querySelector('#gantt-tasks');
    var result = root.querySelector('#gantt-result');
    var error = root.querySelector('#gantt-error');
    var status = root.querySelector('#gantt-status');
    var chart = root.querySelector('#gantt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildGantt(tasks.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = ganttText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Gantt chart built.';
    }

    function clearAll() {
      tasks.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      tasks.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gantt-calc').addEventListener('click', calcNow);
    root.querySelector('#gantt-clear').addEventListener('click', clearAll);
    root.querySelector('#gantt-example').addEventListener('click', function () {
      tasks.value = 'Design=2026-12-01 to 2026-12-05\nBuild=2026-12-06 to 2026-12-10';
      calcNow();
    });
    root.querySelector('#gantt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gantt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gantt-chart-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
