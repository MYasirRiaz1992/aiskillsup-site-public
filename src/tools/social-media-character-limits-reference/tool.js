(function () {
  'use strict';

  var LIMIT_LIST = [
    { platform: 'X', field: 'Post', limit: 280 },
    { platform: 'Facebook', field: 'Post', limit: 63206 },
    { platform: 'Instagram', field: 'Caption', limit: 2200 },
    { platform: 'LinkedIn', field: 'Post', limit: 3000 },
    { platform: 'YouTube', field: 'Title', limit: 100 },
    { platform: 'TikTok', field: 'Caption', limit: 2200 }
  ];

  function getLimit(platform) {
    var key = String(platform === undefined || platform === null ? '' : platform).trim().toLowerCase();
    if (key === '') {
      throw new Error('Platform is empty. Pick a platform.');
    }
    if (key === 'x' || key === 'x post' || key === 'twitter') { return 280; }
    if (key === 'facebook' || key === 'facebook post') { return 63206; }
    if (key === 'instagram' || key === 'instagram caption') { return 2200; }
    if (key === 'linkedin' || key === 'linkedin post') { return 3000; }
    if (key === 'youtube' || key === 'youtube title') { return 100; }
    if (key === 'tiktok' || key === 'tiktok caption') { return 2200; }
    throw new Error('Unknown platform. Pick one from the list.');
  }

  function limitOutcome(platform) {
    var key = String(platform === undefined || platform === null ? '' : platform).trim();
    var limitNum = getLimit(key);
    var i;
    var label = key;
    for (i = 0; i < LIMIT_LIST.length; i++) {
      if (LIMIT_LIST[i].platform.toLowerCase() === key.toLowerCase() || (LIMIT_LIST[i].platform + ' ' + LIMIT_LIST[i].field).toLowerCase() === key.toLowerCase()) {
        label = LIMIT_LIST[i].platform + ' ' + LIMIT_LIST[i].field;
      }
    }
    return { platform: label, limit: limitNum, list: LIMIT_LIST };
  }

  function limitText(outcome) {
    var lines = [];
    var i;
    lines.push('Character limit');
    lines.push(outcome.platform + ': ' + outcome.limit + ' characters');
    lines.push('These are the platforms published limits at the time of writing, and limits can change.');
    lines.push('Full list:');
    for (i = 0; i < outcome.list.length; i++) {
      lines.push(outcome.list[i].platform + ' ' + outcome.list[i].field + ': ' + outcome.list[i].limit + ' characters');
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.list.length; i++) {
      rows.push({ label: outcome.list[i].platform + ' ' + outcome.list[i].field, num: outcome.list[i].limit });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getLimit: getLimit, limitOutcome: limitOutcome, limitText: limitText, chartRows: chartRows, LIMIT_LIST: LIMIT_LIST };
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
      row.setAttribute('class', 'cl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="social-media-character-limits-reference"]');
    if (!root) { return; }
    var platform = root.querySelector('#cl-platform');
    var result = root.querySelector('#cl-result');
    var error = root.querySelector('#cl-error');
    var status = root.querySelector('#cl-status');
    var chart = root.querySelector('#cl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = limitOutcome(platform.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = limitText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Character limit shown.';
    }

    function clearAll() {
      platform.value = 'X';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      platform.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cl-calc').addEventListener('click', calcNow);
    root.querySelector('#cl-clear').addEventListener('click', clearAll);
    root.querySelector('#cl-example').addEventListener('click', function () {
      platform.value = 'X';
      calcNow();
    });
    root.querySelector('#cl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'social-media-character-limits-reference-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
