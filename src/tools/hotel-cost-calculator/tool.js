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

  function calcHotel(nights, nightlyRate, taxRate) {
    var nightCount = Number(nights);
    var rate = Number(nightlyRate);
    var taxPct = taxRate === undefined || taxRate === null || taxRate === '' ? 0 : Number(taxRate);
    if (!isFinite(nightCount) || !isFinite(rate) || !isFinite(taxPct)) {
      throw new Error('Enter numbers for nights, nightly rate and tax rate.');
    }
    if (nightCount < 0 || Math.floor(nightCount) !== nightCount) {
      throw new Error('Nights must be a whole number of 0 or more.');
    }
    if (rate < 0) {
      throw new Error('Nightly rate must be 0 or more.');
    }
    if (taxPct < 0) {
      throw new Error('Tax rate must be 0 or more.');
    }
    var roomCost = round2(nightCount * rate);
    var tax = round2(roomCost * taxPct / 100);
    var total = round2(roomCost + tax);
    return { nights: nightCount, nightlyRate: round2(rate), taxRate: round2(taxPct), roomCost: roomCost, tax: tax, total: total };
  }

  function calcText(nights, nightlyRate, taxRate) {
    var outcome = calcHotel(nights, nightlyRate, taxRate);
    var lines = [];
    lines.push('Nights: ' + outcome.nights + '.');
    lines.push('Nightly rate: ' + outcome.nightlyRate + '.');
    lines.push('Room cost: ' + outcome.roomCost + '.');
    lines.push('Tax: ' + outcome.tax + '.');
    lines.push('Total cost: ' + outcome.total + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcHotel: calcHotel, calcText: calcText };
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
      { label: 'Room cost', num: outcome.roomCost },
      { label: 'Tax', num: outcome.tax },
      { label: 'Total cost', num: outcome.total }
    ];
    var maxNum = Math.max(rows[0].num, rows[1].num, rows[2].num, 1);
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
      row.setAttribute('class', 'hcc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'hcc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'hcc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="hotel-cost-calculator"]');
    if (!root) { return; }
    var nights = root.querySelector('#hcc-nights');
    var nightlyRate = root.querySelector('#hcc-nightly-rate');
    var taxRate = root.querySelector('#hcc-tax-rate');
    var result = root.querySelector('#hcc-result');
    var error = root.querySelector('#hcc-error');
    var status = root.querySelector('#hcc-status');
    var chart = root.querySelector('#hcc-chart');
    if (!nights || !nightlyRate || !taxRate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var nightCount = readNum(nights.value, 'Nights');
        var rate = readNum(nightlyRate.value, 'Nightly rate');
        var taxPct = taxRate.value.trim() === '' ? 0 : readNum(taxRate.value, 'Tax rate');
        outcome = calcHotel(nightCount, rate, taxPct);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = calcText(nights.value, nightlyRate.value, taxRate.value);
      renderChart(chart, outcome);
      status.textContent = 'Total cost worked out.';
    }

    function clearAll() {
      nights.value = '';
      nightlyRate.value = '';
      taxRate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      nights.focus();
    }

    nights.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hcc-calc').addEventListener('click', calcNow);
    root.querySelector('#hcc-clear').addEventListener('click', clearAll);
    root.querySelector('#hcc-example').addEventListener('click', function () {
      nights.value = '3';
      nightlyRate.value = '120';
      taxRate.value = '0';
      calcNow();
    });
    root.querySelector('#hcc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hcc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hotel-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
