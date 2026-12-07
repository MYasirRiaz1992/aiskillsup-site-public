(function () {
  'use strict';

  function checkTime(raw) {
    var m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(raw);
    if (!m) {
      throw new Error('Time "' + raw + '" is not valid. Use a time like 09:00.');
    }
    return raw;
  }

  function parseDailyPlan(dateText, linesText) {
    var dateRaw = String(dateText || '').trim();
    if (dateRaw === '') {
      throw new Error('Date is empty. Pick a date for the plan.');
    }
    var day = new Date(dateRaw + 'T00:00:00');
    if (isNaN(day.getTime())) {
      throw new Error('Date is not valid. Pick a date for the plan.');
    }
    var lines = String(linesText || '').split('\n');
    var tasks = [];
    var i;
    var line;
    var m;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      m = /^(\d{2}:\d{2})\s+(.+)$/.exec(line);
      if (!m) {
        throw new Error('Line "' + line + '" needs a time and a task, like 09:00 Team meeting.');
      }
      checkTime(m[1]);
      tasks.push({ time: m[1], text: m[2].trim() });
    }
    if (tasks.length === 0) {
      throw new Error('No tasks found. Type at least one task with a time.');
    }
    tasks.sort(function (a, b) {
      if (a.time < b.time) { return -1; }
      if (a.time > b.time) { return 1; }
      return 0;
    });
    return { dateText: dateRaw, tasks: tasks };
  }

  function planText(plan) {
    var lines = [];
    var i;
    lines.push('Daily plan for ' + plan.dateText);
    for (i = 0; i < plan.tasks.length; i++) {
      lines.push(plan.tasks[i].time + ' ' + plan.tasks[i].text);
    }
    return lines.join('\n');
  }

  function chartRows(plan) {
    var morning = 0;
    var afternoon = 0;
    var evening = 0;
    var i;
    var hour;
    for (i = 0; i < plan.tasks.length; i++) {
      hour = Number(plan.tasks[i].time.slice(0, 2));
      if (hour < 12) { morning++; }
      else if (hour < 18) { afternoon++; }
      else { evening++; }
    }
    return [
      { label: 'Morning', num: morning },
      { label: 'Afternoon', num: afternoon },
      { label: 'Evening', num: evening }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDailyPlan: parseDailyPlan, planText: planText, chartRows: chartRows };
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
      row.setAttribute('class', 'dp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="daily-planner"]');
    if (!root) { return; }
    var date = root.querySelector('#dp-date');
    var tasks = root.querySelector('#dp-tasks');
    var result = root.querySelector('#dp-result');
    var error = root.querySelector('#dp-error');
    var status = root.querySelector('#dp-status');
    var chart = root.querySelector('#dp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var plan;
      try {
        plan = parseDailyPlan(date.value, tasks.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = planText(plan);
      renderChart(chart, plan);
      status.textContent = 'Daily plan built.';
    }

    function clearAll() {
      date.value = '';
      tasks.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      date.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dp-calc').addEventListener('click', calcNow);
    root.querySelector('#dp-clear').addEventListener('click', clearAll);
    root.querySelector('#dp-example').addEventListener('click', function () {
      date.value = '2026-12-07';
      tasks.value = '09:00 Team meeting\n10:30 Call Sara\n14:00 Write report';
      calcNow();
    });
    root.querySelector('#dp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'daily-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
