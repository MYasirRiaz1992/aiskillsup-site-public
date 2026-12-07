(function () {
  'use strict';

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something in the box.');
    }
    return raw;
  }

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

  function buildMindMap(centralText, branchesText) {
    var central = readText(centralText, 'Central idea');
    var branches = splitLines(branchesText);
    if (branches.length === 0) {
      throw new Error('Add at least one branch, one per line.');
    }
    return { central: central, branches: branches };
  }

  function mindMapText(outcome) {
    var lines = [];
    var i;
    lines.push('Mind map');
    lines.push('Central idea: ' + outcome.central);
    lines.push('Branches: ' + String(outcome.branches.length));
    for (i = 0; i < outcome.branches.length; i++) {
      lines.push(String(i + 1) + '. ' + outcome.branches[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.branches.length; i++) {
      rows.push({ label: outcome.branches[i], num: outcome.branches[i].length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildMindMap: buildMindMap, mindMapText: mindMapText, chartRows: chartRows, splitLines: splitLines };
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
      row.setAttribute('class', 'mm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' characters';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="mind-map-maker"]');
    if (!root) { return; }
    var central = root.querySelector('#mm-central');
    var branches = root.querySelector('#mm-branches');
    var result = root.querySelector('#mm-result');
    var error = root.querySelector('#mm-error');
    var status = root.querySelector('#mm-status');
    var chart = root.querySelector('#mm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildMindMap(central.value, branches.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = mindMapText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Mind map built with ' + String(outcome.branches.length) + ' branches.';
    }

    function clearAll() {
      central.value = '';
      branches.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      central.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mm-calc').addEventListener('click', calcNow);
    root.querySelector('#mm-clear').addEventListener('click', clearAll);
    root.querySelector('#mm-example').addEventListener('click', function () {
      central.value = 'Grow the blog';
      branches.value = 'Write more posts\nShare on social media\nLearn SEO';
      calcNow();
    });
    root.querySelector('#mm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mind-map-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
