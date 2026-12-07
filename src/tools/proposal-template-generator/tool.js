(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type some text.');
    }
    return raw;
  }

  function readNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function buildProposal(clientText, projectText, scopeText, priceText, timelineText) {
    var clientName = readText(clientText, 'Client');
    var projectName = readText(projectText, 'Project');
    var scopeDetail = readText(scopeText, 'Scope');
    var priceAmount = readNumber(priceText, 'Price');
    var timelineDetail = readText(timelineText, 'Timeline');
    return { clientName: clientName, projectName: projectName, scopeDetail: scopeDetail, priceAmount: priceAmount, timelineDetail: timelineDetail };
  }

  function proposalText(outcome) {
    var lines = [];
    lines.push('Proposal');
    lines.push('Client: ' + outcome.clientName);
    lines.push('Project: ' + outcome.projectName);
    lines.push('Scope: ' + outcome.scopeDetail);
    lines.push('Price: ' + money(outcome.priceAmount));
    lines.push('Timeline: ' + outcome.timelineDetail);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Price', num: outcome.priceAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildProposal: buildProposal, proposalText: proposalText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'pt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pt-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = money(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="proposal-template-generator"]');
    if (!root) { return; }
    var client = root.querySelector('#pt-client');
    var project = root.querySelector('#pt-project');
    var scope = root.querySelector('#pt-scope');
    var price = root.querySelector('#pt-price');
    var timeline = root.querySelector('#pt-timeline');
    var result = root.querySelector('#pt-result');
    var error = root.querySelector('#pt-error');
    var status = root.querySelector('#pt-status');
    var chart = root.querySelector('#pt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildProposal(client.value, project.value, scope.value, price.value, timeline.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = proposalText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Proposal built.';
    }

    function clearAll() {
      client.value = '';
      project.value = '';
      scope.value = '';
      price.value = '';
      timeline.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      client.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pt-calc').addEventListener('click', calcNow);
    root.querySelector('#pt-clear').addEventListener('click', clearAll);
    root.querySelector('#pt-example').addEventListener('click', function () {
      client.value = 'Acme Ltd';
      project.value = 'New company website';
      scope.value = 'Design and build a five page website with a contact form';
      price.value = '2000';
      timeline.value = 'Four weeks from approval';
      calcNow();
    });
    root.querySelector('#pt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'proposal-template-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
