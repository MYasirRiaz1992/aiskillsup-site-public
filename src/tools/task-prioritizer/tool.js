(function () {
  'use strict';

  var PRIORITY_SCORES = { high: 3, medium: 2, low: 1 };

  function parseTasks(text) {
    var lines = String(text || '').split('\n');
    var tasks = [];
    var i;
    var line;
    var parts;
    var name;
    var level;
    var score;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      parts = line.split(',');
      if (parts.length < 2) {
        throw new Error('Each line needs a task name and a priority, like "Write report, high".');
      }
      name = parts[0].trim();
      level = parts.slice(1).join(',').trim().toLowerCase();
      if (name === '') {
        throw new Error('A task name is empty. Type a name before the comma.');
      }
      if (PRIORITY_SCORES[level] !== undefined) {
        score = PRIORITY_SCORES[level];
      } else {
        score = Number(level);
        if (isNaN(score) || score <= 0) {
          throw new Error('Priority must be high, medium, low, or a number above zero.');
        }
      }
      tasks.push({ name: name, level: level, score: score, order: tasks.length });
    }
    if (tasks.length === 0) {
      throw new Error('Task list is empty. Type at least one task.');
    }
    return tasks;
  }

  function prioritizeTasks(text) {
    var tasks = parseTasks(text);
    var sorted = tasks.slice();
    sorted.sort(function (a, b) {
      if (b.score !== a.score) { return b.score - a.score; }
      return a.order - b.order;
    });
    return { tasks: sorted };
  }

  function prioritizerText(outcome) {
    var lines = [];
    var i;
    lines.push('Tasks in priority order');
    for (i = 0; i < outcome.tasks.length; i++) {
      lines.push((i + 1) + '. ' + outcome.tasks[i].name + ' (' + outcome.tasks[i].level + ')');
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.tasks.length; i++) {
      rows.push({ label: outcome.tasks[i].name, num: outcome.tasks[i].score });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { prioritizeTasks: prioritizeTasks, prioritizerText: prioritizerText, chartRows: chartRows, parseTasks: parseTasks };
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
      row.setAttribute('class', 'tp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + formatNum(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tp-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = formatNum(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="task-prioritizer"]');
    if (!root) { return; }
    var tasks = root.querySelector('#tp-tasks');
    var result = root.querySelector('#tp-result');
    var error = root.querySelector('#tp-error');
    var status = root.querySelector('#tp-status');
    var chart = root.querySelector('#tp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = prioritizeTasks(tasks.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = prioritizerText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Tasks sorted.';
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

    root.querySelector('#tp-calc').addEventListener('click', calcNow);
    root.querySelector('#tp-clear').addEventListener('click', clearAll);
    root.querySelector('#tp-example').addEventListener('click', function () {
      tasks.value = 'Fix website bug, high\nWrite monthly report, medium\nTidy desk, low';
      calcNow();
    });
    root.querySelector('#tp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'task-prioritizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
