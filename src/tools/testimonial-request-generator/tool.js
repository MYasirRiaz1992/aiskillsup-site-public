(function () {
  'use strict';

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something in.');
    }
    return raw;
  }

  function buildRequest(clientText, projectText, serviceText) {
    var clientName = readText(clientText, 'Client name');
    var projectName = readText(projectText, 'Project');
    var serviceName = readText(serviceText, 'Service');
    return { clientName: clientName, projectName: projectName, serviceName: serviceName };
  }

  function requestText(outcome) {
    var lines = [];
    lines.push('Testimonial request');
    lines.push('Client: ' + outcome.clientName);
    lines.push('Project: ' + outcome.projectName);
    lines.push('Service: ' + outcome.serviceName);
    lines.push('');
    lines.push('Dear ' + outcome.clientName + ',');
    lines.push('');
    lines.push('Thank you for working with us on ' + outcome.projectName + '. We loved delivering the ' + outcome.serviceName + ' for you, and we hope you are happy with the result.');
    lines.push('');
    lines.push('Would you be willing to share a short testimonial about your experience? A few honest sentences would help a lot, and you can mention what stood out to you, such as the quality of the work, the speed, or how easy it was to work together.');
    lines.push('');
    lines.push('You can reply to this message with your words, and we will only publish it with your approval. Thank you so much for your time.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var text = requestText(outcome);
    var words = text.split(/\s+/).filter(function (w) { return w !== ''; }).length;
    var sentences = text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    return [
      { label: 'Words in request', num: words },
      { label: 'Sentences in request', num: sentences }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildRequest: buildRequest, requestText: requestText, chartRows: chartRows };
  }

  if (typeof document === 'undefined') { return; }

  function formatNum(n) {
    return String(n);
  }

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
      row.setAttribute('class', 'tr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + formatNum(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tr-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = formatNum(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="testimonial-request-generator"]');
    if (!root) { return; }
    var client = root.querySelector('#tr-client');
    var project = root.querySelector('#tr-project');
    var service = root.querySelector('#tr-service');
    var result = root.querySelector('#tr-result');
    var error = root.querySelector('#tr-error');
    var status = root.querySelector('#tr-status');
    var chart = root.querySelector('#tr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildRequest(client.value, project.value, service.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = requestText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Request built.';
    }

    function clearAll() {
      client.value = '';
      project.value = '';
      service.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      client.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tr-calc').addEventListener('click', calcNow);
    root.querySelector('#tr-clear').addEventListener('click', clearAll);
    root.querySelector('#tr-example').addEventListener('click', function () {
      client.value = 'Northwind Traders';
      project.value = 'Online store launch';
      service.value = 'Web design';
      calcNow();
    });
    root.querySelector('#tr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'testimonial-request-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
