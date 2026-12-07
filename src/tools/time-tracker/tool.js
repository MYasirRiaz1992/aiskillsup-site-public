(function () {
  'use strict';

  function parseTime(text, label) {
    var raw = String(text || '').trim();
    var parts = raw.split(':');
    if (parts.length !== 2) {
      throw new Error(label + ' must look like 09:00, with hours and minutes.');
    }
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);
    if (isNaN(hours) || isNaN(minutes) || parts[0].trim() === '' || parts[1].trim() === '' || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      throw new Error(label + ' must be a valid time from 00:00 to 23:59.');
    }
    return hours * 60 + minutes;
  }

  function sessionMinutes(startText, endText) {
    var start = parseTime(startText, 'Start time');
    var end = parseTime(endText, 'End time');
    if (end <= start) {
      throw new Error('End time must be later than the start time.');
    }
    return end - start;
  }

  function totalMinutes(sessions) {
    var total = 0;
    var i;
    for (i = 0; i < sessions.length; i++) {
      total += sessionMinutes(sessions[i].start, sessions[i].end);
    }
    return total;
  }

  function formatMinutes(n) {
    var hours = Math.floor(n / 60);
    var minutes = n % 60;
    if (hours === 0) { return minutes + ' minutes'; }
    if (minutes === 0) { return hours + ' hour' + (hours === 1 ? '' : 's'); }
    return hours + ' hour' + (hours === 1 ? '' : 's') + ' ' + minutes + ' minutes';
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something in.');
    }
    return raw;
  }

  function parseExtraSessions(extraText) {
    var lines = String(extraText || '').split('\n');
    var sessions = [];
    var i;
    var line;
    var cleaned;
    var parts;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      cleaned = line.replace(/\s+to\s+/i, '-');
      parts = cleaned.split('-');
      if (parts.length !== 2) {
        throw new Error('Each extra session must look like 11:00 to 11:45, with a start and an end time.');
      }
      sessions.push({ start: parts[0].trim(), end: parts[1].trim() });
    }
    return sessions;
  }

  function calcTime(taskText, startText, endText, extraText) {
    var taskName = readText(taskText, 'Task name');
    var firstMinutes = sessionMinutes(startText, endText);
    var sessions = [{ label: 'Session 1', start: String(startText).trim(), end: String(endText).trim(), minutes: firstMinutes }];
    var extra = parseExtraSessions(extraText);
    var i;
    for (i = 0; i < extra.length; i++) {
      sessions.push({ label: 'Session ' + (i + 2), start: extra[i].start, end: extra[i].end, minutes: sessionMinutes(extra[i].start, extra[i].end) });
    }
    var total = totalMinutes(sessions);
    return { taskName: taskName, sessions: sessions, totalMinutesAmount: total };
  }

  function timeText(outcome) {
    var lines = [];
    var i;
    lines.push('Time tracker');
    lines.push('Task: ' + outcome.taskName);
    for (i = 0; i < outcome.sessions.length; i++) {
      lines.push(outcome.sessions[i].label + ': ' + outcome.sessions[i].start + ' to ' + outcome.sessions[i].end + ' = ' + formatMinutes(outcome.sessions[i].minutes));
    }
    lines.push('Total time: ' + formatMinutes(outcome.totalMinutesAmount) + ' (' + outcome.totalMinutesAmount + ' minutes)');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.sessions.length; i++) {
      rows.push({ label: outcome.sessions[i].label, num: outcome.sessions[i].minutes });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sessionMinutes: sessionMinutes, totalMinutes: totalMinutes, calcTime: calcTime, timeText: timeText, chartRows: chartRows, formatMinutes: formatMinutes, parseTime: parseTime };
  }

  if (typeof document === 'undefined') { return; }

  function formatNum(n) {
    return String(n);
  }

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
      row.setAttribute('class', 'tt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + formatNum(rows[i].num) + ' minutes';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tt-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = formatNum(rows[i].num) + ' minutes';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="time-tracker"]');
    if (!root) { return; }
    var task = root.querySelector('#tt-task');
    var start = root.querySelector('#tt-start');
    var end = root.querySelector('#tt-end');
    var extra = root.querySelector('#tt-extra');
    var result = root.querySelector('#tt-result');
    var error = root.querySelector('#tt-error');
    var status = root.querySelector('#tt-status');
    var chart = root.querySelector('#tt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcTime(task.value, start.value, end.value, extra.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = timeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Time tracked.';
    }

    function clearAll() {
      task.value = '';
      start.value = '';
      end.value = '';
      extra.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      task.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tt-calc').addEventListener('click', calcNow);
    root.querySelector('#tt-clear').addEventListener('click', clearAll);
    root.querySelector('#tt-example').addEventListener('click', function () {
      task.value = 'Blog writing';
      start.value = '09:00';
      end.value = '10:30';
      extra.value = '';
      calcNow();
    });
    root.querySelector('#tt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'time-tracker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
