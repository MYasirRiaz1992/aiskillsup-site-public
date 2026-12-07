(function () {
  'use strict';

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something in the box.');
    }
    return raw;
  }

  function buildSmartGoal(goalText, measureText, possibleText, reasonText, deadlineText) {
    var specific = readText(goalText, 'Your goal');
    var measurable = readText(measureText, 'How you will measure it');
    var achievable = readText(possibleText, 'What makes it possible');
    var relevant = readText(reasonText, 'Why it matters');
    var timeBound = readText(deadlineText, 'Finish by');
    return { specific: specific, measurable: measurable, achievable: achievable, relevant: relevant, timeBound: timeBound };
  }

  function smartGoalText(outcome) {
    var lines = [];
    lines.push('My SMART goal');
    lines.push('Specific: ' + outcome.specific);
    lines.push('Measurable: ' + outcome.measurable);
    lines.push('Achievable: ' + outcome.achievable);
    lines.push('Relevant: ' + outcome.relevant);
    lines.push('Time-bound: ' + outcome.timeBound);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Specific', num: outcome.specific.length },
      { label: 'Measurable', num: outcome.measurable.length },
      { label: 'Achievable', num: outcome.achievable.length },
      { label: 'Relevant', num: outcome.relevant.length },
      { label: 'Time-bound', num: outcome.timeBound.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildSmartGoal: buildSmartGoal, smartGoalText: smartGoalText, chartRows: chartRows };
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
      row.setAttribute('class', 'sg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' characters';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sg-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num) + ' characters';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="smart-goal-planner"]');
    if (!root) { return; }
    var goal = root.querySelector('#sg-goal');
    var measure = root.querySelector('#sg-measure');
    var possible = root.querySelector('#sg-possible');
    var reason = root.querySelector('#sg-reason');
    var deadline = root.querySelector('#sg-deadline');
    var result = root.querySelector('#sg-result');
    var error = root.querySelector('#sg-error');
    var status = root.querySelector('#sg-status');
    var chart = root.querySelector('#sg-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildSmartGoal(goal.value, measure.value, possible.value, reason.value, deadline.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = smartGoalText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'SMART goal built.';
    }

    function clearAll() {
      goal.value = '';
      measure.value = '';
      possible.value = '';
      reason.value = '';
      deadline.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      goal.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sg-calc').addEventListener('click', calcNow);
    root.querySelector('#sg-clear').addEventListener('click', clearAll);
    root.querySelector('#sg-example').addEventListener('click', function () {
      goal.value = 'Grow the blog';
      measure.value = 'Reach 100 readers a day';
      possible.value = 'I can write two posts a week';
      reason.value = 'It builds my audience';
      deadline.value = '28 March 2027';
      calcNow();
    });
    root.querySelector('#sg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'smart-goal-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
