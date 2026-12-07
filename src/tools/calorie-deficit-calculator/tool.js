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

  function calcDeficit(tdeeText, deficitText) {
    var tdee = parseNum(tdeeText, 'TDEE in calories per day');
    var deficit = parseNum(deficitText, 'Daily deficit in calories');
    if (deficit >= tdee) {
      throw new Error('Daily deficit must be smaller than TDEE. Type a smaller deficit.');
    }
    var target = tdee - deficit;
    return { tdee: tdee, deficit: deficit, target: target };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Daily calorie target');
    lines.push('TDEE: ' + outcome.tdee + ' calories per day');
    lines.push('Daily deficit: ' + outcome.deficit + ' calories per day');
    lines.push('Daily target: ' + outcome.target.toFixed(2) + ' calories per day');
    lines.push('Eat about this many calories each day to keep the deficit you picked. This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'TDEE calories per day', num: outcome.tdee },
      { label: 'Daily target calories per day', num: outcome.target },
      { label: 'Daily deficit calories per day', num: outcome.deficit }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDeficit: calcDeficit, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="calorie-deficit-calculator"]');
    if (!root) { return; }
    var tdeeInput = root.querySelector('#cd-tdee');
    var deficitInput = root.querySelector('#cd-deficit');
    var result = root.querySelector('#cd-result');
    var error = root.querySelector('#cd-error');
    var status = root.querySelector('#cd-status');
    var chart = root.querySelector('#cd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcDeficit(tdeeInput.value, deficitInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Daily target calculated.';
    }

    function clearAll() {
      tdeeInput.value = '';
      deficitInput.value = '';
      tdeeInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter' || (event.key === 'Enter' && event.ctrlKey)) { calcNow(); }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#cd-calc').addEventListener('click', calcNow);
    root.querySelector('#cd-clear').addEventListener('click', clearAll);
    root.querySelector('#cd-example').addEventListener('click', function () {
      tdeeInput.value = '2555.56';
      deficitInput.value = '500';
      calcNow();
    });
    root.querySelector('#cd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'calorie-deficit-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
