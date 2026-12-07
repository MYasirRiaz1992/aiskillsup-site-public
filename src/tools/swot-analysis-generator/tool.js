(function () {
  'use strict';

  function parseItems(text, label) {
    var items = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { items.push(line); }
    }
    if (items.length === 0) {
      throw new Error(label + ' is empty. Type at least one item, one per line.');
    }
    return items;
  }

  function buildSwot(strengthsText, weaknessesText, opportunitiesText, threatsText) {
    var strengths = parseItems(strengthsText, 'Strengths');
    var weaknesses = parseItems(weaknessesText, 'Weaknesses');
    var opportunities = parseItems(opportunitiesText, 'Opportunities');
    var threats = parseItems(threatsText, 'Threats');
    return { strengths: strengths, weaknesses: weaknesses, opportunities: opportunities, threats: threats };
  }

  function swotText(outcome) {
    var lines = [];
    var i;
    lines.push('SWOT Analysis');
    lines.push('Strengths');
    for (i = 0; i < outcome.strengths.length; i++) { lines.push('- ' + outcome.strengths[i]); }
    lines.push('Weaknesses');
    for (i = 0; i < outcome.weaknesses.length; i++) { lines.push('- ' + outcome.weaknesses[i]); }
    lines.push('Opportunities');
    for (i = 0; i < outcome.opportunities.length; i++) { lines.push('- ' + outcome.opportunities[i]); }
    lines.push('Threats');
    for (i = 0; i < outcome.threats.length; i++) { lines.push('- ' + outcome.threats[i]); }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Strengths', num: outcome.strengths.length, text: String(outcome.strengths.length) + ' items' },
      { label: 'Weaknesses', num: outcome.weaknesses.length, text: String(outcome.weaknesses.length) + ' items' },
      { label: 'Opportunities', num: outcome.opportunities.length, text: String(outcome.opportunities.length) + ' items' },
      { label: 'Threats', num: outcome.threats.length, text: String(outcome.threats.length) + ' items' }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseItems: parseItems, buildSwot: buildSwot, swotText: swotText, chartRows: chartRows };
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
      row.setAttribute('class', 'swt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'swt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'swt-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].text;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="swot-analysis-generator"]');
    if (!root) { return; }
    var strengths = root.querySelector('#swt-strengths');
    var weaknesses = root.querySelector('#swt-weaknesses');
    var opportunities = root.querySelector('#swt-opportunities');
    var threats = root.querySelector('#swt-threats');
    var result = root.querySelector('#swt-result');
    var error = root.querySelector('#swt-error');
    var status = root.querySelector('#swt-status');
    var chart = root.querySelector('#swt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildSwot(strengths.value, weaknesses.value, opportunities.value, threats.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = swotText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'SWOT analysis built.';
    }

    function clearAll() {
      strengths.value = '';
      weaknesses.value = '';
      opportunities.value = '';
      threats.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      strengths.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#swt-calc').addEventListener('click', calcNow);
    root.querySelector('#swt-clear').addEventListener('click', clearAll);
    root.querySelector('#swt-example').addEventListener('click', function () {
      strengths.value = 'Strong brand\nLoyal customers';
      weaknesses.value = 'Small team\nHigh costs';
      opportunities.value = 'New market\nOnline sales';
      threats.value = 'New rivals\nPrice rises';
      calcNow();
    });
    root.querySelector('#swt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#swt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'swot-analysis-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
