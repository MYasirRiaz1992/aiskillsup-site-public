(function () {
  'use strict';

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type some text.');
    }
    return raw;
  }

  function buildBrief(projectText, goalText, audienceText, scopeText, deadlineText) {
    var projectName = readText(projectText, 'Project');
    var goalDetail = readText(goalText, 'Goal');
    var audienceDetail = readText(audienceText, 'Audience');
    var scopeDetail = readText(scopeText, 'Scope');
    var deadlineDetail = readText(deadlineText, 'Deadline');
    return { projectName: projectName, goalDetail: goalDetail, audienceDetail: audienceDetail, scopeDetail: scopeDetail, deadlineDetail: deadlineDetail };
  }

  function briefText(outcome) {
    var lines = [];
    lines.push('Project brief');
    lines.push('Project: ' + outcome.projectName);
    lines.push('Goal: ' + outcome.goalDetail);
    lines.push('Audience: ' + outcome.audienceDetail);
    lines.push('Scope: ' + outcome.scopeDetail);
    lines.push('Deadline: ' + outcome.deadlineDetail);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Sections in brief', num: 5 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBrief: buildBrief, briefText: briefText, chartRows: chartRows };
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
      row.setAttribute('class', 'pb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + String(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="project-brief-generator"]');
    if (!root) { return; }
    var project = root.querySelector('#pb-project');
    var goal = root.querySelector('#pb-goal');
    var audience = root.querySelector('#pb-audience');
    var scope = root.querySelector('#pb-scope');
    var deadline = root.querySelector('#pb-deadline');
    var result = root.querySelector('#pb-result');
    var error = root.querySelector('#pb-error');
    var status = root.querySelector('#pb-status');
    var chart = root.querySelector('#pb-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildBrief(project.value, goal.value, audience.value, scope.value, deadline.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = briefText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Project brief built.';
    }

    function clearAll() {
      project.value = '';
      goal.value = '';
      audience.value = '';
      scope.value = '';
      deadline.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      project.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pb-calc').addEventListener('click', calcNow);
    root.querySelector('#pb-clear').addEventListener('click', clearAll);
    root.querySelector('#pb-example').addEventListener('click', function () {
      project.value = 'New company website';
      goal.value = 'Win new customers with a fast modern website';
      audience.value = 'Small business owners';
      scope.value = 'Design and build a five page website with a contact form';
      deadline.value = '31 January 2027';
      calcNow();
    });
    root.querySelector('#pb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'project-brief-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
