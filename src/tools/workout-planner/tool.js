(function () {
  'use strict';

  var POOLS = {
    'build muscle': ['Push-ups', 'Goblet squat', 'Dumbbell row', 'Overhead press', 'Lunges', 'Glute bridge', 'Bicep curl', 'Plank'],
    'lose weight': ['Jumping jacks', 'Burpees', 'Mountain climbers', 'Squat jumps', 'High knees', 'Push-ups', 'Lunges', 'Plank'],
    'get fit': ['Push-ups', 'Bodyweight squat', 'Walking lunge', 'Plank', 'Jumping jacks', 'Glute bridge', 'Dumbbell row', 'Mountain climbers']
  };

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function planFor(goal, days, level) {
    var pool = POOLS[goal];
    var sets = 3;
    var reps = 10;
    if (level === 'intermediate') { sets = 4; reps = 12; }
    if (level === 'advanced') { sets = 5; reps = 12; }
    var plan = [];
    var d;
    var k;
    var dayPlan;
    for (d = 0; d < days; d++) {
      dayPlan = { day: d + 1, exercises: [] };
      for (k = 0; k < 4; k++) {
        dayPlan.exercises.push(pool[(d * 4 + k) % pool.length]);
      }
      plan.push(dayPlan);
    }
    return { goal: goal, days: days, level: level, sets: sets, reps: reps, plan: plan };
  }

  function calcWorkoutPlan(goalText, daysText, levelText) {
    if (goalText === undefined || goalText === null || String(goalText).trim() === '') {
      throw new Error('Goal is empty. Pick a goal.');
    }
    var goal = String(goalText).trim().toLowerCase();
    if (!POOLS[goal]) {
      throw new Error('Unknown goal. Pick build muscle, lose weight or get fit.');
    }
    var days = parseNum(daysText, 'Days per week');
    if (days < 2 || days > 6 || days % 1 !== 0) {
      throw new Error('Days per week must be a whole number from 2 to 6.');
    }
    if (levelText === undefined || levelText === null || String(levelText).trim() === '') {
      throw new Error('Level is empty. Pick beginner, intermediate or advanced.');
    }
    var level = String(levelText).trim().toLowerCase();
    if (level !== 'beginner' && level !== 'intermediate' && level !== 'advanced') {
      throw new Error('Unknown level. Pick beginner, intermediate or advanced.');
    }
    return planFor(goal, days, level);
  }

  function resultText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('Weekly workout plan');
    lines.push('Goal: ' + outcome.goal);
    lines.push('Days per week: ' + outcome.days);
    lines.push('Level: ' + outcome.level);
    lines.push('Each exercise: ' + outcome.sets + ' sets of ' + outcome.reps + ' reps. Rest one to two minutes between sets.');
    for (i = 0; i < outcome.plan.length; i++) {
      lines.push('Day ' + outcome.plan[i].day + ':');
      for (j = 0; j < outcome.plan[i].exercises.length; j++) {
        lines.push('- ' + outcome.plan[i].exercises[j]);
      }
    }
    lines.push('Warm up for five minutes before each session and stretch at the end. Add one rest day between hard sessions when you can.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var total = 0;
    var i;
    for (i = 0; i < outcome.plan.length; i++) { total += outcome.plan[i].exercises.length; }
    return [
      { label: 'Days per week', num: outcome.days },
      { label: 'Exercises per day', num: outcome.plan[0].exercises.length },
      { label: 'Total exercise slots per week', num: total }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcWorkoutPlan: calcWorkoutPlan, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
    var root = document.querySelector('[data-tool-shell="workout-planner"]');
    if (!root) { return; }
    var goalInput = root.querySelector('#wp-goal');
    var daysInput = root.querySelector('#wp-days');
    var levelInput = root.querySelector('#wp-level');
    var result = root.querySelector('#wp-result');
    var error = root.querySelector('#wp-error');
    var status = root.querySelector('#wp-status');
    var chart = root.querySelector('#wp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWorkoutPlan(goalInput.value, daysInput.value, levelInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Plan built.';
    }

    function clearAll() {
      goalInput.value = 'build muscle';
      daysInput.value = '';
      levelInput.value = 'beginner';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      daysInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wp-calc').addEventListener('click', calcNow);
    root.querySelector('#wp-clear').addEventListener('click', clearAll);
    root.querySelector('#wp-example').addEventListener('click', function () {
      goalInput.value = 'build muscle';
      daysInput.value = '3';
      levelInput.value = 'beginner';
      calcNow();
    });
    root.querySelector('#wp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'workout-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
