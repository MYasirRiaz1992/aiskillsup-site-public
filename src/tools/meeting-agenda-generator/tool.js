(function () {
  'use strict';

  function parseLines(text) {
    var items = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { items.push(line); }
    }
    return items;
  }

  function parseTopics(text) {
    var topics = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var minutes;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each topic line needs the form topic=minutes, for example Budget review=15.');
      }
      name = line.slice(0, pos).trim();
      minutes = Number(line.slice(pos + 1).trim());
      if (name === '') {
        throw new Error('Each topic line needs a topic name before the equals sign.');
      }
      if (isNaN(minutes) || minutes <= 0) {
        throw new Error('Each topic time must be a number of minutes more than zero.');
      }
      topics.push({ name: name, minutes: minutes });
    }
    return topics;
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something first.');
    }
    return raw;
  }

  function buildAgenda(titleText, dateText, attendeesText, topicsText) {
    var title = readText(titleText, 'Meeting title');
    var date = String(dateText || '').trim();
    var attendees = parseLines(attendeesText);
    var topics = parseTopics(topicsText);
    if (topics.length === 0) {
      throw new Error('Type at least one topic with its time in minutes.');
    }
    var totalMinutes = 0;
    var i;
    for (i = 0; i < topics.length; i++) {
      totalMinutes = totalMinutes + topics[i].minutes;
    }
    return { title: title, date: date, attendees: attendees, topics: topics, totalMinutes: totalMinutes };
  }

  function agendaText(outcome) {
    var lines = [];
    var i;
    lines.push('Meeting Agenda: ' + outcome.title);
    if (outcome.date !== '') {
      lines.push('Date: ' + outcome.date);
    }
    if (outcome.attendees.length === 0) {
      lines.push('Attendees: Not listed.');
    } else {
      lines.push('Attendees: ' + outcome.attendees.join(', '));
    }
    for (i = 0; i < outcome.topics.length; i++) {
      lines.push('  - ' + outcome.topics[i].name + ': ' + outcome.topics[i].minutes + ' minutes');
    }
    lines.push('Total meeting time: ' + outcome.totalMinutes + ' minutes');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.topics.length; i++) {
      rows.push({ label: outcome.topics[i].name, num: outcome.topics[i].minutes });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseLines: parseLines, parseTopics: parseTopics, buildAgenda: buildAgenda, agendaText: agendaText, chartRows: chartRows };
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
      row.setAttribute('class', 'ma-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' minutes';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ma-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ma-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="meeting-agenda-generator"]');
    if (!root) { return; }
    var title = root.querySelector('#ma-title');
    var date = root.querySelector('#ma-date');
    var attendees = root.querySelector('#ma-attendees');
    var topics = root.querySelector('#ma-topics');
    var result = root.querySelector('#ma-result');
    var error = root.querySelector('#ma-error');
    var status = root.querySelector('#ma-status');
    var chart = root.querySelector('#ma-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildAgenda(title.value, date.value, attendees.value, topics.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = agendaText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Meeting agenda built.';
    }

    function clearAll() {
      title.value = '';
      date.value = '';
      attendees.value = '';
      topics.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      title.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ma-calc').addEventListener('click', calcNow);
    root.querySelector('#ma-clear').addEventListener('click', clearAll);
    root.querySelector('#ma-example').addEventListener('click', function () {
      title.value = 'Weekly team meeting';
      date.value = '2026-12-07';
      attendees.value = 'Sara\nAli\nHassan';
      topics.value = 'Budget review=15\nNew product launch=20\nAny other business=10';
      calcNow();
    });
    root.querySelector('#ma-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ma-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'meeting-agenda-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
