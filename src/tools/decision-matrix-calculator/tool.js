(function () {
  'use strict';

  function parseCriteria(text) {
    var criteria = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var weight;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each criteria line needs the form name=weight, for example Cost=0.5.');
      }
      name = line.slice(0, pos).trim();
      weight = Number(line.slice(pos + 1).trim());
      if (name === '') {
        throw new Error('Each criteria line needs a name before the equals sign.');
      }
      if (isNaN(weight) || weight <= 0) {
        throw new Error('Each criteria weight must be a number above zero.');
      }
      criteria.push({ name: name, weight: weight });
    }
    return criteria;
  }

  function parseOptions(text, criteriaCount) {
    var options = [];
    var lines = String(text || '').split('\n');
    var i;
    var j;
    var line;
    var pos;
    var name;
    var parts;
    var scores;
    var score;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each option line needs the form name=score,score,score, for example Option A=4,3,5.');
      }
      name = line.slice(0, pos).trim();
      parts = line.slice(pos + 1).split(',');
      if (name === '') {
        throw new Error('Each option line needs a name before the equals sign.');
      }
      if (parts.length !== criteriaCount) {
        throw new Error('Each option needs one score per criteria. You have ' + criteriaCount + ' criteria, so each option needs ' + criteriaCount + ' scores.');
      }
      scores = [];
      for (j = 0; j < parts.length; j++) {
        score = Number(parts[j].trim());
        if (isNaN(score) || score < 0) {
          throw new Error('Each option score must be a number of zero or more.');
        }
        scores.push(score);
      }
      options.push({ name: name, scores: scores });
    }
    return options;
  }

  function calcDecisionMatrix(criteriaText, optionsText) {
    var criteria = parseCriteria(criteriaText);
    if (criteria.length === 0) {
      throw new Error('Type at least one criteria, for example Cost=0.5.');
    }
    var options = parseOptions(optionsText, criteria.length);
    if (options.length === 0) {
      throw new Error('Type at least one option, for example Option A=4,3,5.');
    }
    var i;
    var j;
    var total;
    var bestName = '';
    var bestScore = -1;
    for (i = 0; i < options.length; i++) {
      total = 0;
      for (j = 0; j < criteria.length; j++) {
        total += options[i].scores[j] * criteria[j].weight;
      }
      options[i].weighted = Math.round(total * 100) / 100;
      if (options[i].weighted > bestScore) {
        bestScore = options[i].weighted;
        bestName = options[i].name;
      }
    }
    return { criteria: criteria, options: options, bestName: bestName, bestScore: bestScore };
  }

  function decisionMatrixText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('Decision Matrix');
    lines.push('Criteria:');
    for (i = 0; i < outcome.criteria.length; i++) {
      lines.push('  ' + outcome.criteria[i].name + ' (weight ' + outcome.criteria[i].weight + ')');
    }
    lines.push('Options:');
    for (i = 0; i < outcome.options.length; i++) {
      lines.push('  ' + outcome.options[i].name + ': scores ' + outcome.options[i].scores.join(', ') + ' = weighted score ' + outcome.options[i].weighted.toFixed(2));
    }
    lines.push('Best option: ' + outcome.bestName + ' with a weighted score of ' + outcome.bestScore.toFixed(2));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.options.length; i++) {
      rows.push({ label: outcome.options[i].name, num: outcome.options[i].weighted });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDecisionMatrix: calcDecisionMatrix, decisionMatrixText: decisionMatrixText, chartRows: chartRows, parseCriteria: parseCriteria, parseOptions: parseOptions };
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
      row.setAttribute('class', 'dm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dm-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].num.toFixed(2);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="decision-matrix-calculator"]');
    if (!root) { return; }
    var criteria = root.querySelector('#dm-criteria');
    var options = root.querySelector('#dm-options');
    var result = root.querySelector('#dm-result');
    var error = root.querySelector('#dm-error');
    var status = root.querySelector('#dm-status');
    var chart = root.querySelector('#dm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcDecisionMatrix(criteria.value, options.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = decisionMatrixText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Decision matrix calculated.';
    }

    function clearAll() {
      criteria.value = '';
      options.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      criteria.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dm-calc').addEventListener('click', calcNow);
    root.querySelector('#dm-clear').addEventListener('click', clearAll);
    root.querySelector('#dm-example').addEventListener('click', function () {
      criteria.value = 'Cost=0.5\nQuality=0.3\nSpeed=0.2';
      options.value = 'Option A=4,3,5\nOption B=3,5,4\nOption C=5,2,3';
      calcNow();
    });
    root.querySelector('#dm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'decision-matrix-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
