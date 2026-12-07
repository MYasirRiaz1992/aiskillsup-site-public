(function () {
  'use strict';

  function splitLines(text) {
    var raw = String(text || '');
    var parts = raw.split('\n');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var line = parts[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function buildPersona(name, age, job, goalsText, painsText) {
    var personName = String(name || '').trim();
    if (personName === '') {
      throw new Error('Name is empty. Type a name.');
    }
    var ageNum = Number(age);
    if (age === '' || age === null || age === undefined || isNaN(ageNum) || ageNum <= 0) {
      throw new Error('Age must be a number above zero. Type a valid age.');
    }
    var jobName = String(job || '').trim();
    if (jobName === '') {
      throw new Error('Job is empty. Type a job.');
    }
    var goals = splitLines(goalsText);
    if (goals.length === 0) {
      throw new Error('Goals are empty. Type at least one goal, one per line.');
    }
    var pains = splitLines(painsText);
    if (pains.length === 0) {
      throw new Error('Pains are empty. Type at least one pain, one per line.');
    }
    return { name: personName, age: ageNum, job: jobName, goals: goals, pains: pains, goalTotal: goals.length, painTotal: pains.length };
  }

  function personaText(outcome) {
    var lines = [];
    lines.push('Customer persona');
    lines.push('Name: ' + outcome.name);
    lines.push('Age: ' + outcome.age);
    lines.push('Job: ' + outcome.job);
    lines.push('');
    lines.push('Goals:');
    var i;
    for (i = 0; i < outcome.goals.length; i++) {
      lines.push((i + 1) + '. ' + outcome.goals[i]);
    }
    lines.push('');
    lines.push('Pains:');
    for (i = 0; i < outcome.pains.length; i++) {
      lines.push((i + 1) + '. ' + outcome.pains[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Goals', num: outcome.goalTotal },
      { label: 'Pains', num: outcome.painTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildPersona: buildPersona, personaText: personaText, chartRows: chartRows };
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
      row.setAttribute('class', 'cp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="customer-persona-template"]');
    if (!root) { return; }
    var personName = root.querySelector('#cp-name');
    var age = root.querySelector('#cp-age');
    var job = root.querySelector('#cp-job');
    var goals = root.querySelector('#cp-goals');
    var pains = root.querySelector('#cp-pains');
    var result = root.querySelector('#cp-result');
    var error = root.querySelector('#cp-error');
    var status = root.querySelector('#cp-status');
    var chart = root.querySelector('#cp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildPersona(personName.value, age.value, job.value, goals.value, pains.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = personaText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Customer persona built.';
    }

    function clearAll() {
      personName.value = '';
      age.value = '';
      job.value = '';
      goals.value = '';
      pains.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      personName.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cp-calc').addEventListener('click', calcNow);
    root.querySelector('#cp-clear').addEventListener('click', clearAll);
    root.querySelector('#cp-example').addEventListener('click', function () {
      personName.value = 'Sara';
      age.value = '24';
      job.value = 'Student';
      goals.value = 'Learn Python\nGet a job';
      pains.value = 'No time\nConfusing tutorials';
      calcNow();
    });
    root.querySelector('#cp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'customer-persona-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
