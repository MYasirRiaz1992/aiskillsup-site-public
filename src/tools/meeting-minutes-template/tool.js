(function () {
  'use strict';

  function parseLines(text) {
    var lines = String(text || '').split('\n');
    var out = [];
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something for it.');
    }
    return raw;
  }

  function buildMinutes(titleText, dateText, attendeesText, decisionsText, actionsText) {
    var title = readText(titleText, 'Meeting title');
    var date = readText(dateText, 'Meeting date');
    var attendees = parseLines(attendeesText);
    var decisions = parseLines(decisionsText);
    var actions = parseLines(actionsText);
    if (attendees.length === 0) {
      throw new Error('Type at least one attendee, one per line.');
    }
    if (decisions.length === 0) {
      throw new Error('Type at least one decision, one per line.');
    }
    if (actions.length === 0) {
      throw new Error('Type at least one action item, one per line.');
    }
    return { title: title, date: date, attendees: attendees, decisions: decisions, actions: actions };
  }

  function minutesText(outcome) {
    var lines = [];
    var i;
    lines.push('Meeting Minutes');
    lines.push('Meeting: ' + outcome.title);
    lines.push('Date: ' + outcome.date);
    lines.push('Attendees:');
    for (i = 0; i < outcome.attendees.length; i++) {
      lines.push('  ' + outcome.attendees[i]);
    }
    lines.push('Decisions:');
    for (i = 0; i < outcome.decisions.length; i++) {
      lines.push('  ' + outcome.decisions[i]);
    }
    lines.push('Action items:');
    for (i = 0; i < outcome.actions.length; i++) {
      lines.push('  ' + outcome.actions[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Attendees', num: outcome.attendees.length },
      { label: 'Decisions', num: outcome.decisions.length },
      { label: 'Action items', num: outcome.actions.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildMinutes: buildMinutes, minutesText: minutesText, chartRows: chartRows, parseLines: parseLines };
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
      row.setAttribute('class', 'mm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="meeting-minutes-template"]');
    if (!root) { return; }
    var title = root.querySelector('#mm-title');
    var date = root.querySelector('#mm-date');
    var attendees = root.querySelector('#mm-attendees');
    var decisions = root.querySelector('#mm-decisions');
    var actions = root.querySelector('#mm-actions');
    var result = root.querySelector('#mm-result');
    var error = root.querySelector('#mm-error');
    var status = root.querySelector('#mm-status');
    var chart = root.querySelector('#mm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildMinutes(title.value, date.value, attendees.value, decisions.value, actions.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = minutesText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Meeting minutes built.';
    }

    function clearAll() {
      title.value = '';
      date.value = '';
      attendees.value = '';
      decisions.value = '';
      actions.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      title.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mm-calc').addEventListener('click', calcNow);
    root.querySelector('#mm-clear').addEventListener('click', clearAll);
    root.querySelector('#mm-example').addEventListener('click', function () {
      title.value = 'Weekly Team Meeting';
      date.value = '2026-12-06';
      attendees.value = 'Sara\nAli\nBilal';
      decisions.value = 'Launch the new page on Monday\nUse the new logo';
      actions.value = 'Sara sends the report by Friday\nAli updates the homepage';
      calcNow();
    });
    root.querySelector('#mm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'meeting-minutes-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
