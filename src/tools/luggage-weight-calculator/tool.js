(function () {
  'use strict';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function readNum(text, label) {
    var s = String(text || '').trim();
    if (s === '') {
      throw new Error(label + ' is missing. Type a number first.');
    }
    var n = Number(s);
    if (!isFinite(n)) {
      throw new Error(label + ' must be a number.');
    }
    return n;
  }

  function calcLuggage(bags, weightPerBag, limit) {
    var bagCount = Number(bags);
    var perBag = Number(weightPerBag);
    var maxWeight = Number(limit);
    if (!isFinite(bagCount) || !isFinite(perBag) || !isFinite(maxWeight)) {
      throw new Error('Enter numbers for bags, weight per bag and limit.');
    }
    if (bagCount < 0 || Math.floor(bagCount) !== bagCount) {
      throw new Error('Bags must be a whole number of 0 or more.');
    }
    if (perBag < 0) {
      throw new Error('Weight per bag must be 0 or more.');
    }
    if (maxWeight < 0) {
      throw new Error('Limit must be 0 or more.');
    }
    var totalWeight = round2(bagCount * perBag);
    var over = round2(totalWeight - maxWeight);
    var withinLimit = totalWeight <= maxWeight;
    return { bags: bagCount, weightPerBag: round2(perBag), limit: round2(maxWeight), totalWeight: totalWeight, over: over, withinLimit: withinLimit };
  }

  function calcText(bags, weightPerBag, limit) {
    var outcome = calcLuggage(bags, weightPerBag, limit);
    var lines = [];
    lines.push('Total weight: ' + outcome.totalWeight + ' kg.');
    lines.push('Limit: ' + outcome.limit + ' kg.');
    if (outcome.withinLimit) {
      lines.push('Your luggage is within the limit.');
    } else {
      lines.push('Your luggage is over the limit by ' + outcome.over + ' kg.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcLuggage: calcLuggage, calcText: calcText };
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
    var rows = [
      { label: 'Total weight', num: outcome.totalWeight },
      { label: 'Limit', num: outcome.limit }
    ];
    var maxNum = Math.max(rows[0].num, rows[1].num, 1);
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'lwc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' kg';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lwc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lwc-chart-bar');
      pct = Math.round(rows[i].num / maxNum * 100);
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
    var root = document.querySelector('[data-tool-shell="luggage-weight-calculator"]');
    if (!root) { return; }
    var bags = root.querySelector('#lwc-bags');
    var weightPerBag = root.querySelector('#lwc-weight-per-bag');
    var limit = root.querySelector('#lwc-limit');
    var result = root.querySelector('#lwc-result');
    var error = root.querySelector('#lwc-error');
    var status = root.querySelector('#lwc-status');
    var chart = root.querySelector('#lwc-chart');
    if (!bags || !weightPerBag || !limit || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var bagCount = readNum(bags.value, 'Bags');
        var perBag = readNum(weightPerBag.value, 'Weight per bag');
        var maxWeight = readNum(limit.value, 'Limit');
        outcome = calcLuggage(bagCount, perBag, maxWeight);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = calcText(bags.value, weightPerBag.value, limit.value);
      renderChart(chart, outcome);
      status.textContent = 'Total weight worked out.';
    }

    function clearAll() {
      bags.value = '';
      weightPerBag.value = '';
      limit.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      bags.focus();
    }

    bags.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lwc-calc').addEventListener('click', calcNow);
    root.querySelector('#lwc-clear').addEventListener('click', clearAll);
    root.querySelector('#lwc-example').addEventListener('click', function () {
      bags.value = '2';
      weightPerBag.value = '23';
      limit.value = '46';
      calcNow();
    });
    root.querySelector('#lwc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lwc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'luggage-weight-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
