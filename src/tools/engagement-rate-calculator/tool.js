(function () {
  'use strict';

  function parseNum(raw, label) {
    var text = String(raw === undefined || raw === null ? '' : raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' cannot be negative. Type zero or more.');
    }
    return num;
  }

  function calcEngagementRate(engagements, followers) {
    var engage = parseNum(engagements, 'Engagements');
    var follow = parseNum(followers, 'Followers');
    if (follow === 0) {
      throw new Error('Followers cannot be zero. Type a number above zero.');
    }
    var rate = engage / follow * 100;
    return { engagements: engage, followers: follow, rate: rate };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Engagement rate');
    lines.push('Engagements: ' + outcome.engagements);
    lines.push('Followers: ' + outcome.followers);
    lines.push('Engagement rate: ' + outcome.rate.toFixed(2) + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Engagements', num: outcome.engagements },
      { label: 'Followers', num: outcome.followers }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcEngagementRate: calcEngagementRate, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'er-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'er-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'er-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="engagement-rate-calculator"]');
    if (!root) { return; }
    var engagements = root.querySelector('#er-engagements');
    var followers = root.querySelector('#er-followers');
    var result = root.querySelector('#er-result');
    var error = root.querySelector('#er-error');
    var status = root.querySelector('#er-status');
    var chart = root.querySelector('#er-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcEngagementRate(engagements.value, followers.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Engagement rate worked out.';
    }

    function clearAll() {
      engagements.value = '';
      followers.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      engagements.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#er-calc').addEventListener('click', calcNow);
    root.querySelector('#er-clear').addEventListener('click', clearAll);
    root.querySelector('#er-example').addEventListener('click', function () {
      engagements.value = '500';
      followers.value = '10000';
      calcNow();
    });
    root.querySelector('#er-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#er-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'engagement-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
