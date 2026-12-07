(function () {
  'use strict';

  var quadrantLabels = [
    'Urgent and important',
    'Important but not urgent',
    'Urgent but not important',
    'Neither urgent nor important'
  ];

  function parseTasks(text) {
    var tasks = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      tasks.push(line);
    }
    return tasks;
  }

  function buildEisenhower(q1Text, q2Text, q3Text, q4Text) {
    var quadrants = [
      { label: quadrantLabels[0], tasks: parseTasks(q1Text) },
      { label: quadrantLabels[1], tasks: parseTasks(q2Text) },
      { label: quadrantLabels[2], tasks: parseTasks(q3Text) },
      { label: quadrantLabels[3], tasks: parseTasks(q4Text) }
    ];
    var total = 0;
    var i;
    for (i = 0; i < quadrants.length; i++) {
      total += quadrants[i].tasks.length;
    }
    if (total === 0) {
      throw new Error('Type at least one task in any box.');
    }
    return { quadrants: quadrants, total: total };
  }

  function eisenhowerText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('Eisenhower Matrix');
    for (i = 0; i < outcome.quadrants.length; i++) {
      lines.push(outcome.quadrants[i].label + ' (' + outcome.quadrants[i].tasks.length + '):');
      for (j = 0; j < outcome.quadrants[i].tasks.length; j++) {
        lines.push('  - ' + outcome.quadrants[i].tasks[j]);
      }
    }
    lines.push('Total tasks: ' + outcome.total);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.quadrants.length; i++) {
      rows.push({ label: outcome.quadrants[i].label, num: outcome.quadrants[i].tasks.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildEisenhower: buildEisenhower, eisenhowerText: eisenhowerText, chartRows: chartRows, parseTasks: parseTasks, quadrantLabels: quadrantLabels };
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
      row.setAttribute('class', 'em-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'em-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'em-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="eisenhower-matrix-maker"]');
    if (!root) { return; }
    var q1 = root.querySelector('#em-q1');
    var q2 = root.querySelector('#em-q2');
    var q3 = root.querySelector('#em-q3');
    var q4 = root.querySelector('#em-q4');
    var result = root.querySelector('#em-result');
    var error = root.querySelector('#em-error');
    var status = root.querySelector('#em-status');
    var chart = root.querySelector('#em-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildEisenhower(q1.value, q2.value, q3.value, q4.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = eisenhowerText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Eisenhower matrix built.';
    }

    function clearAll() {
      q1.value = '';
      q2.value = '';
      q3.value = '';
      q4.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      q1.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#em-calc').addEventListener('click', calcNow);
    root.querySelector('#em-clear').addEventListener('click', clearAll);
    root.querySelector('#em-example').addEventListener('click', function () {
      q1.value = 'Finish client report\nReply to urgent email';
      q2.value = 'Plan next quarter\nLearn new skill';
      q3.value = 'Answer routine calls';
      q4.value = 'Browse social media\nWatch random videos';
      calcNow();
    });
    root.querySelector('#em-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#em-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'eisenhower-matrix-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
