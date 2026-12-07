(function () {
  'use strict';

  var CHECKLIST_ITEMS = [
    { step: 'Send the welcome pack', group: 'Preparation' },
    { step: 'Sign the contract', group: 'Preparation' },
    { step: 'Collect payment details', group: 'Preparation' },
    { step: 'Set up access to tools and accounts', group: 'Kickoff' },
    { step: 'Hold the kickoff call', group: 'Kickoff' },
    { step: 'Agree the first milestone', group: 'Kickoff' }
  ];

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something in.');
    }
    return raw;
  }

  function buildChecklist(clientText, projectText, startText) {
    var clientName = readText(clientText, 'Client name');
    var projectName = readText(projectText, 'Project');
    var startDate = String(startText || '').trim();
    if (startDate === '') { startDate = 'Not set yet'; }
    var items = [];
    var i;
    for (i = 0; i < CHECKLIST_ITEMS.length; i++) {
      items.push({ step: CHECKLIST_ITEMS[i].step, group: CHECKLIST_ITEMS[i].group, done: false });
    }
    return { clientName: clientName, projectName: projectName, startDate: startDate, items: items };
  }

  function checklistText(outcome) {
    var lines = [];
    var i;
    lines.push('Client onboarding checklist');
    lines.push('Client: ' + outcome.clientName);
    lines.push('Project: ' + outcome.projectName);
    lines.push('Start date: ' + outcome.startDate);
    lines.push('');
    for (i = 0; i < outcome.items.length; i++) {
      lines.push((i + 1) + '. [ ] ' + outcome.items[i].step);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var prepCount = 0;
    var kickCount = 0;
    var i;
    for (i = 0; i < outcome.items.length; i++) {
      if (outcome.items[i].group === 'Preparation') { prepCount++; } else { kickCount++; }
    }
    return [
      { label: 'Preparation steps', num: prepCount },
      { label: 'Kickoff steps', num: kickCount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildChecklist: buildChecklist, checklistText: checklistText, chartRows: chartRows };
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
      row.setAttribute('class', 'oc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + formatNum(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'oc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'oc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="client-onboarding-checklist"]');
    if (!root) { return; }
    var client = root.querySelector('#oc-client');
    var project = root.querySelector('#oc-project');
    var start = root.querySelector('#oc-start');
    var result = root.querySelector('#oc-result');
    var error = root.querySelector('#oc-error');
    var status = root.querySelector('#oc-status');
    var chart = root.querySelector('#oc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildChecklist(client.value, project.value, start.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = checklistText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Checklist built.';
    }

    function clearAll() {
      client.value = '';
      project.value = '';
      start.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      client.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#oc-calc').addEventListener('click', calcNow);
    root.querySelector('#oc-clear').addEventListener('click', clearAll);
    root.querySelector('#oc-example').addEventListener('click', function () {
      client.value = 'Acme Studio';
      project.value = 'Website redesign';
      start.value = '2026-12-15';
      calcNow();
    });
    root.querySelector('#oc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#oc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'client-onboarding-checklist-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
