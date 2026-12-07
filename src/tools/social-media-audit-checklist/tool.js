(function () {
  'use strict';

  var AUDIT_ITEMS = [
    'Profile photo',
    'Bio',
    'Links',
    'Last 10 posts',
    'Follower count',
    'Engagement',
    'Top post',
    'Posting frequency'
  ];

  function buildAudit(brandName) {
    var brand = String(brandName || '').trim();
    if (brand === '') {
      throw new Error('Brand name is empty. Type a brand name.');
    }
    var items = [];
    var i;
    for (i = 0; i < AUDIT_ITEMS.length; i++) {
      items.push({ item: AUDIT_ITEMS[i], done: false });
    }
    return { brand: brand, items: items, itemTotal: items.length, doneTotal: 0 };
  }

  function auditText(outcome) {
    var lines = [];
    lines.push('Social media audit checklist');
    lines.push('Brand: ' + outcome.brand);
    lines.push('');
    var i;
    for (i = 0; i < outcome.items.length; i++) {
      var mark = outcome.items[i].done ? 'Done' : 'Not done';
      lines.push((i + 1) + '. ' + outcome.items[i].item + ' - ' + mark);
    }
    lines.push('');
    lines.push('Total checks: ' + outcome.itemTotal);
    lines.push('Done: ' + outcome.doneTotal);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Checks', num: outcome.itemTotal },
      { label: 'Done', num: outcome.doneTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildAudit: buildAudit, auditText: auditText, chartRows: chartRows };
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
      row.setAttribute('class', 'sa-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sa-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sa-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="social-media-audit-checklist"]');
    if (!root) { return; }
    var brand = root.querySelector('#sa-brand');
    var result = root.querySelector('#sa-result');
    var error = root.querySelector('#sa-error');
    var status = root.querySelector('#sa-status');
    var chart = root.querySelector('#sa-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildAudit(brand.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = auditText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Audit checklist built.';
    }

    function clearAll() {
      brand.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      brand.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sa-calc').addEventListener('click', calcNow);
    root.querySelector('#sa-clear').addEventListener('click', clearAll);
    root.querySelector('#sa-example').addEventListener('click', function () {
      brand.value = 'AISkillsUp';
      calcNow();
    });
    root.querySelector('#sa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'social-media-audit-checklist-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
