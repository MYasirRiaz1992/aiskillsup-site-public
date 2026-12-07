(function () {
  'use strict';

  function toNum(raw, label) {
    var text = String(raw === undefined || raw === null ? '' : raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type digits only.');
    }
    if (num < 0) {
      throw new Error(label + ' cannot be less than zero.');
    }
    return num;
  }

  function roundNum(num) {
    return Math.round(num * 100) / 100;
  }

  function calcFollowerGrowth(startFollowers, endFollowers) {
    var startNum = toNum(startFollowers, 'Start followers');
    var endNum = toNum(endFollowers, 'End followers');
    if (startNum === 0) {
      throw new Error('Start followers cannot be zero. Growth needs a start count above zero.');
    }
    return roundNum((endNum - startNum) / startNum * 100);
  }

  function growthOutcome(startFollowers, endFollowers) {
    var startNum = toNum(startFollowers, 'Start followers');
    var endNum = toNum(endFollowers, 'End followers');
    var growth = calcFollowerGrowth(startNum, endNum);
    return { start: startNum, end: endNum, growth: growth };
  }

  function growthText(outcome) {
    var lines = [];
    lines.push('Follower growth');
    lines.push('Start followers: ' + outcome.start);
    lines.push('End followers: ' + outcome.end);
    lines.push('Growth: ' + outcome.growth + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Start followers', num: outcome.start },
      { label: 'End followers', num: outcome.end }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcFollowerGrowth: calcFollowerGrowth, growthOutcome: growthOutcome, growthText: growthText, chartRows: chartRows };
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
      row.setAttribute('class', 'fg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="follower-growth-calculator"]');
    if (!root) { return; }
    var start = root.querySelector('#fg-start');
    var end = root.querySelector('#fg-end');
    var result = root.querySelector('#fg-result');
    var error = root.querySelector('#fg-error');
    var status = root.querySelector('#fg-status');
    var chart = root.querySelector('#fg-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = growthOutcome(start.value, end.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = growthText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Follower growth calculated.';
    }

    function clearAll() {
      start.value = '';
      end.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      start.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fg-calc').addEventListener('click', calcNow);
    root.querySelector('#fg-clear').addEventListener('click', clearAll);
    root.querySelector('#fg-example').addEventListener('click', function () {
      start.value = '1000';
      end.value = '1500';
      calcNow();
    });
    root.querySelector('#fg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'follower-growth-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
