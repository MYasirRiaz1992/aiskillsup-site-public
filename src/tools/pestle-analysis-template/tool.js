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

  function buildPestle(politicalText, economicText, socialText, technologicalText, legalText, environmentalText) {
    var sections = [
      { heading: 'Political', items: parseLines(politicalText) },
      { heading: 'Economic', items: parseLines(economicText) },
      { heading: 'Social', items: parseLines(socialText) },
      { heading: 'Technological', items: parseLines(technologicalText) },
      { heading: 'Legal', items: parseLines(legalText) },
      { heading: 'Environmental', items: parseLines(environmentalText) }
    ];
    var totalItems = 0;
    var i;
    for (i = 0; i < sections.length; i++) {
      totalItems = totalItems + sections[i].items.length;
    }
    if (totalItems === 0) {
      throw new Error('Type at least one factor under one of the six headings.');
    }
    return { sections: sections, totalItems: totalItems };
  }

  function pestleText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('PESTLE Analysis');
    for (i = 0; i < outcome.sections.length; i++) {
      lines.push(outcome.sections[i].heading);
      if (outcome.sections[i].items.length === 0) {
        lines.push('  No items added yet.');
      }
      for (j = 0; j < outcome.sections[i].items.length; j++) {
        lines.push('  - ' + outcome.sections[i].items[j]);
      }
    }
    lines.push('Total factors: ' + outcome.totalItems);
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
    module.exports = { parseLines: parseLines, buildPestle: buildPestle, pestleText: pestleText, chartRows: chartRows };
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
      row.setAttribute('class', 'pe-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pe-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pe-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="pestle-analysis-template"]');
    if (!root) { return; }
    var political = root.querySelector('#pe-political');
    var economic = root.querySelector('#pe-economic');
    var social = root.querySelector('#pe-social');
    var technological = root.querySelector('#pe-technological');
    var legal = root.querySelector('#pe-legal');
    var environmental = root.querySelector('#pe-environmental');
    var result = root.querySelector('#pe-result');
    var error = root.querySelector('#pe-error');
    var status = root.querySelector('#pe-status');
    var chart = root.querySelector('#pe-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildPestle(political.value, economic.value, social.value, technological.value, legal.value, environmental.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = pestleText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'PESTLE analysis built.';
    }

    function clearAll() {
      political.value = '';
      economic.value = '';
      social.value = '';
      technological.value = '';
      legal.value = '';
      environmental.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      political.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pe-calc').addEventListener('click', calcNow);
    root.querySelector('#pe-clear').addEventListener('click', clearAll);
    root.querySelector('#pe-example').addEventListener('click', function () {
      political.value = 'New trade rules\nChanges in tax policy';
      economic.value = 'Rising inflation';
      social.value = 'More people shop online';
      technological.value = 'AI tools for support\nFaster mobile internet';
      legal.value = 'New data protection rules';
      environmental.value = 'Pressure to cut waste';
      calcNow();
    });
    root.querySelector('#pe-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pe-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pestle-analysis-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
