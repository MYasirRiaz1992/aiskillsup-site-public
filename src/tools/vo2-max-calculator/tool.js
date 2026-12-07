(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function cooperVo2Max(distance) {
    return (distance - 504.9) / 44.73;
  }

  function calcVo2Max(distanceText) {
    var distance = parseNum(distanceText, 'Distance run in 12 minutes, in metres');
    if (distance > 6000) {
      throw new Error('Distance run in 12 minutes must be 6000 metres or less. Type a distance you can run in 12 minutes.');
    }
    var vo2 = cooperVo2Max(distance);
    if (vo2 <= 0) {
      throw new Error('Distance run in 12 minutes is too short for the Cooper test formula. Run at least 505 metres in 12 minutes.');
    }
    return { distance: distance, vo2: vo2 };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('VO2 max (Cooper test formula)');
    lines.push('Distance run in 12 minutes: ' + outcome.distance + ' metres');
    lines.push('VO2 max: ' + outcome.vo2.toFixed(1) + ' ml per kg per min');
    lines.push('The Cooper test formula is VO2 max equals distance in metres minus 504.9, divided by 44.73.');
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var distances = [2000, 2400, 2800, 3200];
    var rows = [];
    var i;
    for (i = 0; i < distances.length; i++) {
      rows.push({ label: 'VO2 max at ' + distances[i] + ' metres', num: Math.round(cooperVo2Max(distances[i]) * 10) / 10 });
    }
    rows.push({ label: 'Your VO2 max', num: Math.round(outcome.vo2 * 10) / 10 });
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcVo2Max: calcVo2Max, resultText: resultText, chartRows: chartRows, parseNum: parseNum, cooperVo2Max: cooperVo2Max };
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
      row.setAttribute('class', 'vo2-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vo2-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vo2-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="vo2-max-calculator"]');
    if (!root) { return; }
    var distanceInput = root.querySelector('#vo2-distance');
    var result = root.querySelector('#vo2-result');
    var error = root.querySelector('#vo2-error');
    var status = root.querySelector('#vo2-status');
    var chart = root.querySelector('#vo2-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcVo2Max(distanceInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'VO2 max calculated.';
    }

    function clearAll() {
      distanceInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      distanceInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) {
        var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'select') { calcNow(); }
      }
    });

    root.querySelector('#vo2-calc').addEventListener('click', calcNow);
    root.querySelector('#vo2-clear').addEventListener('click', clearAll);
    root.querySelector('#vo2-example').addEventListener('click', function () {
      distanceInput.value = '2400';
      calcNow();
    });
    root.querySelector('#vo2-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vo2-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'vo2-max-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
