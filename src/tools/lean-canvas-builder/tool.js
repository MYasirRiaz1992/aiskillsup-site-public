(function () {
  'use strict';

  function parseLines(text) {
    var items = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { items.push(line); }
    }
    return items;
  }

  function buildLeanCanvas(problemText, solutionText, metricsText, propositionText, advantageText, channelsText, segmentsText, costsText, revenueText) {
    var sections = [
      { heading: 'Problem', items: parseLines(problemText) },
      { heading: 'Solution', items: parseLines(solutionText) },
      { heading: 'Key metrics', items: parseLines(metricsText) },
      { heading: 'Unique value proposition', items: parseLines(propositionText) },
      { heading: 'Unfair advantage', items: parseLines(advantageText) },
      { heading: 'Channels', items: parseLines(channelsText) },
      { heading: 'Customer segments', items: parseLines(segmentsText) },
      { heading: 'Cost structure', items: parseLines(costsText) },
      { heading: 'Revenue streams', items: parseLines(revenueText) }
    ];
    var totalItems = 0;
    var i;
    for (i = 0; i < sections.length; i++) {
      totalItems = totalItems + sections[i].items.length;
    }
    if (totalItems === 0) {
      throw new Error('Type at least one item under one of the nine blocks.');
    }
    return { sections: sections, totalItems: totalItems };
  }

  function leanCanvasText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('Lean Canvas');
    for (i = 0; i < outcome.sections.length; i++) {
      lines.push(outcome.sections[i].heading);
      if (outcome.sections[i].items.length === 0) {
        lines.push('  No items added yet.');
      }
      for (j = 0; j < outcome.sections[i].items.length; j++) {
        lines.push('  - ' + outcome.sections[i].items[j]);
      }
    }
    lines.push('Total items: ' + outcome.totalItems);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.sections.length; i++) {
      rows.push({ label: outcome.sections[i].heading, num: outcome.sections[i].items.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseLines: parseLines, buildLeanCanvas: buildLeanCanvas, leanCanvasText: leanCanvasText, chartRows: chartRows };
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
      row.setAttribute('class', 'lc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="lean-canvas-builder"]');
    if (!root) { return; }
    var problem = root.querySelector('#lc-problem');
    var solution = root.querySelector('#lc-solution');
    var metrics = root.querySelector('#lc-metrics');
    var proposition = root.querySelector('#lc-proposition');
    var advantage = root.querySelector('#lc-advantage');
    var channels = root.querySelector('#lc-channels');
    var segments = root.querySelector('#lc-segments');
    var costs = root.querySelector('#lc-costs');
    var revenue = root.querySelector('#lc-revenue');
    var result = root.querySelector('#lc-result');
    var error = root.querySelector('#lc-error');
    var status = root.querySelector('#lc-status');
    var chart = root.querySelector('#lc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildLeanCanvas(problem.value, solution.value, metrics.value, proposition.value, advantage.value, channels.value, segments.value, costs.value, revenue.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = leanCanvasText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Lean canvas built.';
    }

    function clearAll() {
      problem.value = '';
      solution.value = '';
      metrics.value = '';
      proposition.value = '';
      advantage.value = '';
      channels.value = '';
      segments.value = '';
      costs.value = '';
      revenue.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      problem.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lc-calc').addEventListener('click', calcNow);
    root.querySelector('#lc-clear').addEventListener('click', clearAll);
    root.querySelector('#lc-example').addEventListener('click', function () {
      problem.value = 'Small shops lose customers after closing time\nNo easy way to order late at night';
      solution.value = 'A late night delivery app\nSimple ordering in two taps';
      metrics.value = 'Orders per week\nRepeat customers';
      proposition.value = 'Hot food at your door in 30 minutes\nOpen when other shops are closed';
      advantage.value = 'Ten years of local delivery contacts\nOur own fleet of riders';
      channels.value = 'Mobile app\nLocal social media groups';
      segments.value = 'Night shift workers\nStudents studying late';
      costs.value = 'Rider pay\nApp hosting';
      revenue.value = 'Delivery fee per order\nMonthly plan for regulars';
      calcNow();
    });
    root.querySelector('#lc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'lean-canvas-builder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
