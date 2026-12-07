(function () {
  'use strict';

  function splitLines(text) {
    var parts = String(text || '').split('\n');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var line = parts[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function buildFlowchart(stepsText) {
    var steps = splitLines(stepsText);
    if (steps.length === 0) {
      throw new Error('Add at least one step, one per line.');
    }
    return { steps: steps };
  }

  function flowchartText(outcome) {
    var lines = [];
    var i;
    lines.push('Flowchart');
    lines.push('Steps: ' + String(outcome.steps.length));
    for (i = 0; i < outcome.steps.length; i++) {
      lines.push('Step ' + String(i + 1) + ': ' + outcome.steps[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.steps.length; i++) {
      rows.push({ label: 'Step ' + String(i + 1), num: outcome.steps[i].length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildFlowchart: buildFlowchart, flowchartText: flowchartText, chartRows: chartRows, splitLines: splitLines };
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
      row.setAttribute('class', 'fc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' characters';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="flowchart-maker"]');
    if (!root) { return; }
    var steps = root.querySelector('#fc-steps');
    var result = root.querySelector('#fc-result');
    var error = root.querySelector('#fc-error');
    var status = root.querySelector('#fc-status');
    var chart = root.querySelector('#fc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildFlowchart(steps.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = flowchartText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Flowchart built with ' + String(outcome.steps.length) + ' steps.';
    }

    function clearAll() {
      steps.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      steps.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fc-calc').addEventListener('click', calcNow);
    root.querySelector('#fc-clear').addEventListener('click', clearAll);
    root.querySelector('#fc-example').addEventListener('click', function () {
      steps.value = 'Plan the post\nWrite the draft\nPublish the post';
      calcNow();
    });
    root.querySelector('#fc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'flowchart-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
