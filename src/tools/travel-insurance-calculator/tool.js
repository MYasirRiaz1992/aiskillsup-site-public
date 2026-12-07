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

  function calcInsurance(tripCost, rate) {
    var cost = Number(tripCost);
    var pct = Number(rate);
    if (!isFinite(cost) || !isFinite(pct)) {
      throw new Error('Enter numbers for trip cost and rate.');
    }
    if (cost < 0) {
      throw new Error('Trip cost must be 0 or more.');
    }
    if (pct < 0) {
      throw new Error('Rate must be 0 or more.');
    }
    var premium = round2(cost * pct / 100);
    return { tripCost: round2(cost), rate: round2(pct), premium: premium };
  }

  function calcText(tripCost, rate) {
    var outcome = calcInsurance(tripCost, rate);
    var lines = [];
    lines.push('Trip cost: ' + outcome.tripCost + '.');
    lines.push('Rate: ' + outcome.rate + ' percent.');
    lines.push('Premium: ' + outcome.premium + '.');
    lines.push('This is an example rate and real premiums vary.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcInsurance: calcInsurance, calcText: calcText };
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
      { label: 'Trip cost', num: outcome.tripCost },
      { label: 'Premium', num: outcome.premium }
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
      row.setAttribute('class', 'tic-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tic-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tic-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="travel-insurance-calculator"]');
    if (!root) { return; }
    var tripCost = root.querySelector('#tic-trip-cost');
    var rate = root.querySelector('#tic-rate');
    var result = root.querySelector('#tic-result');
    var error = root.querySelector('#tic-error');
    var status = root.querySelector('#tic-status');
    var chart = root.querySelector('#tic-chart');
    if (!tripCost || !rate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var cost = readNum(tripCost.value, 'Trip cost');
        var pct = readNum(rate.value, 'Rate');
        outcome = calcInsurance(cost, pct);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = calcText(tripCost.value, rate.value);
      renderChart(chart, outcome);
      status.textContent = 'Premium worked out.';
    }

    function clearAll() {
      tripCost.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      tripCost.focus();
    }

    tripCost.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tic-calc').addEventListener('click', calcNow);
    root.querySelector('#tic-clear').addEventListener('click', clearAll);
    root.querySelector('#tic-example').addEventListener('click', function () {
      tripCost.value = '2000';
      rate.value = '5';
      calcNow();
    });
    root.querySelector('#tic-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tic-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'travel-insurance-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
