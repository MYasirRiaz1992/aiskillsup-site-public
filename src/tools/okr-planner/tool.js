(function () {
  'use strict';

  function parseKeyResults(text) {
    var lines = String(text || '').split('\n');
    var out = [];
    var i;
    var line;
    var pos;
    var name;
    var scoreText;
    var score;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.lastIndexOf('=');
      if (pos <= 0) {
        throw new Error('Each key result line needs the form result=score, for example Grow signups by 20 percent=75.');
      }
      name = line.slice(0, pos).trim();
      scoreText = line.slice(pos + 1).trim();
      score = Number(scoreText);
      if (name === '') {
        throw new Error('Each key result line needs a result before the equals sign.');
      }
      if (scoreText === '' || isNaN(score) || score < 0 || score > 100) {
        throw new Error('Each key result score must be a number from 0 to 100.');
      }
      out.push({ name: name, score: score });
    }
    return out;
  }

  function buildOkr(objectiveText, keyResultsText) {
    var objective = String(objectiveText || '').trim();
    if (objective === '') {
      throw new Error('Objective is empty. Type one objective for the team.');
    }
    var keyResults = parseKeyResults(keyResultsText);
    if (keyResults.length === 0) {
      throw new Error('Type at least one key result, one per line.');
    }
    var total = 0;
    var i;
    for (i = 0; i < keyResults.length; i++) {
      total = total + keyResults[i].score;
    }
    var averageScore = total / keyResults.length;
    return { objective: objective, keyResults: keyResults, averageScore: averageScore };
  }

  function okrText(outcome) {
    var lines = [];
    var i;
    lines.push('OKR');
    lines.push('Objective: ' + outcome.objective);
    lines.push('Key results:');
    for (i = 0; i < outcome.keyResults.length; i++) {
      lines.push('  ' + outcome.keyResults[i].name + ': ' + outcome.keyResults[i].score + ' out of 100');
    }
    lines.push('Average score: ' + outcome.averageScore.toFixed(1) + ' out of 100');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.keyResults.length; i++) {
      rows.push({ label: outcome.keyResults[i].name, num: outcome.keyResults[i].score });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildOkr: buildOkr, okrText: okrText, chartRows: chartRows, parseKeyResults: parseKeyResults };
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
    var maxAmount = 100;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'okr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' out of 100';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'okr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'okr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="okr-planner"]');
    if (!root) { return; }
    var objective = root.querySelector('#okr-objective');
    var results = root.querySelector('#okr-results');
    var result = root.querySelector('#okr-result');
    var error = root.querySelector('#okr-error');
    var status = root.querySelector('#okr-status');
    var chart = root.querySelector('#okr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildOkr(objective.value, results.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = okrText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'OKR built.';
    }

    function clearAll() {
      objective.value = '';
      results.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      objective.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#okr-calc').addEventListener('click', calcNow);
    root.querySelector('#okr-clear').addEventListener('click', clearAll);
    root.querySelector('#okr-example').addEventListener('click', function () {
      objective.value = 'Grow the blog audience';
      results.value = 'Grow signups by 20 percent=75\nPublish 10 guides=50\nCut churn to 3 percent=25';
      calcNow();
    });
    root.querySelector('#okr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#okr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'okr-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
