(function () {
  'use strict';

  var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  function cleanDay(raw) {
    var lower = String(raw || '').trim().toLowerCase();
    if (lower === '') { return ''; }
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }

  function parseWeeklyPlan(weekText, linesText) {
    var weekRaw = String(weekText || '').trim();
    if (weekRaw === '') {
      throw new Error('Week start date is empty. Pick a date for the week.');
    }
    var first = new Date(weekRaw + 'T00:00:00');
    if (isNaN(first.getTime())) {
      throw new Error('Week start date is not valid. Pick a date for the week.');
    }
    var byDay = {};
    var i;
    var d;
    for (i = 0; i < DAYS.length; i++) {
      byDay[DAYS[i]] = [];
    }
    var lines = String(linesText || '').split('\n');
    var line;
    var m;
    var dayName;
    var taskCount = 0;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      m = /^([A-Za-z]+)\s+(.+)$/.exec(line);
      if (!m) {
        throw new Error('Line "' + line + '" needs a day and a task, like Monday Team meeting.');
      }
      dayName = cleanDay(m[1]);
      if (DAYS.indexOf(dayName) < 0) {
        throw new Error('Day "' + m[1] + '" is not valid. Use a full day name like Monday.');
      }
      byDay[dayName].push(m[2].trim());
      taskCount++;
    }
    if (taskCount === 0) {
      throw new Error('No tasks found. Type at least one task with a day.');
    }
    var days = [];
    for (i = 0; i < DAYS.length; i++) {
      days.push({ day: DAYS[i], tasks: byDay[DAYS[i]] });
    }
    return { weekText: weekRaw, days: days };
  }

  function planText(plan) {
    var lines = [];
    var i;
    var j;
    lines.push('Weekly plan starting ' + plan.weekText);
    for (i = 0; i < plan.days.length; i++) {
      if (plan.days[i].tasks.length === 0) { continue; }
      lines.push(plan.days[i].day);
      for (j = 0; j < plan.days[i].tasks.length; j++) {
        lines.push('  ' + plan.days[i].tasks[j]);
      }
    }
    return lines.join('\n');
  }

  function chartRows(plan) {
    var rows = [];
    var i;
    for (i = 0; i < plan.days.length; i++) {
      rows.push({ label: plan.days[i].day, num: plan.days[i].tasks.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseWeeklyPlan: parseWeeklyPlan, planText: planText, chartRows: chartRows };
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

  function renderChart(chartEl, plan) {
    var rows = chartRows(plan);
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
      row.setAttribute('class', 'wp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="weekly-planner"]');
    if (!root) { return; }
    var week = root.querySelector('#wp-week');
    var tasks = root.querySelector('#wp-tasks');
    var result = root.querySelector('#wp-result');
    var error = root.querySelector('#wp-error');
    var status = root.querySelector('#wp-status');
    var chart = root.querySelector('#wp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var plan;
      try {
        plan = parseWeeklyPlan(week.value, tasks.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = planText(plan);
      renderChart(chart, plan);
      status.textContent = 'Weekly plan built.';
    }

    function clearAll() {
      week.value = '';
      tasks.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      week.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wp-calc').addEventListener('click', calcNow);
    root.querySelector('#wp-clear').addEventListener('click', clearAll);
    root.querySelector('#wp-example').addEventListener('click', function () {
      week.value = '2026-12-07';
      tasks.value = 'Monday Team meeting\nWednesday Gym\nFriday Call Sara';
      calcNow();
    });
    root.querySelector('#wp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'weekly-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
