(function () {
  'use strict';

  function parseKpis(text) {
    var lines = String(text || '').split('\n');
    var out = [];
    var i;
    var line;
    var parts;
    var name;
    var target;
    var current;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      parts = line.split('=');
      if (parts.length !== 3) {
        throw new Error('Each KPI line needs the form name=target=current, for example Sales=100=75.');
      }
      name = parts[0].trim();
      target = Number(parts[1].trim());
      current = Number(parts[2].trim());
      if (name === '') {
        throw new Error('Each KPI line needs a name before the first equals sign.');
      }
      if (isNaN(target) || target <= 0) {
        throw new Error('Each KPI target must be a number more than zero.');
      }
      if (isNaN(current) || current < 0) {
        throw new Error('Each KPI current value must be a number of zero or more.');
      }
      out.push({ name: name, target: target, current: current, percent: current / target * 100 });
    }
    return out;
  }

  function buildKpiDashboard(kpiText) {
    var kpis = parseKpis(kpiText);
    if (kpis.length === 0) {
      throw new Error('Type at least one KPI, one per line.');
    }
    return { kpis: kpis };
  }

  function kpiDashboardText(outcome) {
    var lines = [];
    var i;
    var item;
    lines.push('KPI Dashboard');
    for (i = 0; i < outcome.kpis.length; i++) {
      item = outcome.kpis[i];
      lines.push(item.name + ': ' + item.current + ' of ' + item.target + ' target, ' + item.percent.toFixed(1) + ' percent of target');
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.kpis.length; i++) {
      rows.push({ label: outcome.kpis[i].name, num: outcome.kpis[i].percent });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildKpiDashboard: buildKpiDashboard, kpiDashboardText: kpiDashboardText, chartRows: chartRows, parseKpis: parseKpis };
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
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'kpi-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(1) + ' percent of target';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'kpi-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'kpi-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].num.toFixed(1) + '%';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="kpi-dashboard-template"]');
    if (!root) { return; }
    var list = root.querySelector('#kpi-list');
    var result = root.querySelector('#kpi-result');
    var error = root.querySelector('#kpi-error');
    var status = root.querySelector('#kpi-status');
    var chart = root.querySelector('#kpi-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildKpiDashboard(list.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = kpiDashboardText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'KPI dashboard built.';
    }

    function clearAll() {
      list.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      list.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#kpi-calc').addEventListener('click', calcNow);
    root.querySelector('#kpi-clear').addEventListener('click', clearAll);
    root.querySelector('#kpi-example').addEventListener('click', function () {
      list.value = 'Sales=100=75\nNew customers=50=40';
      calcNow();
    });
    root.querySelector('#kpi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#kpi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'kpi-dashboard-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
