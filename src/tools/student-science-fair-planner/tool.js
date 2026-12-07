(function () {
  'use strict';

  var PLAN_STEPS = [
    { name: 'Pick your question and write it down', daysBefore: 42 },
    { name: 'Read about your topic and write a guess', daysBefore: 35 },
    { name: 'List your materials and get them ready', daysBefore: 28 },
    { name: 'Run the experiment and record results', daysBefore: 21 },
    { name: 'Repeat the test to check your results', daysBefore: 14 },
    { name: 'Make your display board and charts', daysBefore: 7 },
    { name: 'Practise your talk and check your board', daysBefore: 1 }
  ];

  function parseFairDate(raw) {
    if (typeof raw !== 'string' || raw.trim() === '') {
      throw new Error('Pick a science fair date first.');
    }
    var parts = raw.trim().split('-');
    if (parts.length !== 3) {
      throw new Error('Pick a valid science fair date.');
    }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isFinite(year) || !isFinite(month) || !isFinite(day)) {
      throw new Error('Pick a valid science fair date.');
    }
    var date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
      throw new Error('Pick a valid science fair date.');
    }
    return date;
  }

  function formatDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function addDays(date, days) {
    var next = new Date(date.getTime());
    next.setUTCDate(next.getUTCDate() + days);
    return next;
  }

  function buildPlan(topic, fairDateRaw) {
    if (typeof topic !== 'string' || topic.trim() === '') {
      throw new Error('Type your project topic first.');
    }
    var fairDate = parseFairDate(fairDateRaw);
    var cleanTopic = topic.trim();
    var steps = [];
    var i;
    for (i = 0; i < PLAN_STEPS.length; i++) {
      var step = PLAN_STEPS[i];
      steps.push({
        step: i + 1,
        name: step.name,
        due: formatDate(addDays(fairDate, -step.daysBefore))
      });
    }
    return {
      topic: cleanTopic,
      fairDate: formatDate(fairDate),
      stepCount: steps.length,
      steps: steps
    };
  }

  function planText(plan) {
    var lines = [];
    lines.push('Science fair project: ' + plan.topic + '.');
    lines.push('Fair date: ' + plan.fairDate + '.');
    var i;
    for (i = 0; i < plan.steps.length; i++) {
      var step = plan.steps[i];
      lines.push(step.step + '. ' + step.name + ' by ' + step.due + '.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildPlan: buildPlan, planText: planText, parseFairDate: parseFairDate, formatDate: formatDate };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="student-science-fair-planner"]');
    if (!root) { return; }
    var topic = root.querySelector('#sf-topic');
    var dateInput = root.querySelector('#sf-date');
    var result = root.querySelector('#sf-result');
    var error = root.querySelector('#sf-error');
    var status = root.querySelector('#sf-status');
    if (!topic || !dateInput || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var plan;
      try {
        plan = buildPlan(topic.value, dateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = planText(plan);
      status.textContent = 'Plan built with ' + plan.stepCount + ' steps.';
    }

    function clearAll() {
      topic.value = '';
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      topic.focus();
    }

    topic.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sf-build').addEventListener('click', buildNow);
    root.querySelector('#sf-clear').addEventListener('click', clearAll);
    root.querySelector('#sf-example').addEventListener('click', function () {
      topic.value = 'Which soil grows beans fastest';
      dateInput.value = '2026-12-20';
      buildNow();
    });
    root.querySelector('#sf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-science-fair-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
