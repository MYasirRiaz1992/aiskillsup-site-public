(function () {
  'use strict';

  function readAmount(raw, label) {
    var clean = String(raw === undefined || raw === null ? '' : raw).trim();
    if (clean === '') { throw new Error('Type the ' + label + ' first.'); }
    var num = Number(clean);
    if (!isFinite(num) || num < 0) { throw new Error('Type a valid number of 0 or more for the ' + label + '.'); }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcSourdough(starterRaw, flourPartsRaw, waterPartsRaw) {
    var starter = readAmount(starterRaw, 'starter in grams');
    var flourParts = readAmount(flourPartsRaw, 'flour parts');
    var waterParts = readAmount(waterPartsRaw, 'water parts');
    if (starter <= 0) { throw new Error('Type a starter amount greater than 0 grams.'); }
    if (flourParts <= 0) { throw new Error('Type flour parts greater than 0.'); }
    if (waterParts <= 0) { throw new Error('Type water parts greater than 0.'); }
    var flour = roundTwo(starter * flourParts);
    var water = roundTwo(starter * waterParts);
    var total = roundTwo(starter + flour + water);
    var ratioText = '1:' + flourParts + ':' + waterParts;
    return { starter: starter, flour: flour, water: water, total: total, flourParts: flourParts, waterParts: waterParts, ratio: ratioText };
  }

  function sourdoughText(starterRaw, flourPartsRaw, waterPartsRaw) {
    var outcome = calcSourdough(starterRaw, flourPartsRaw, waterPartsRaw);
    var lines = [];
    lines.push('Ratio: ' + outcome.ratio + ' (starter:flour:water).');
    lines.push('Starter: ' + outcome.starter + ' grams. Flour: ' + outcome.flour + ' grams. Water: ' + outcome.water + ' grams.');
    lines.push('Total: ' + outcome.total + ' grams.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcSourdough: calcSourdough, sourdoughText: sourdoughText };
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
    var top = Math.max(outcome.starter, outcome.flour, outcome.water, 1);
    var rows = [
      { label: 'Starter grams', num: outcome.starter, max: top },
      { label: 'Flour grams', num: outcome.flour, max: top },
      { label: 'Water grams', num: outcome.water, max: top }
    ];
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
      row.setAttribute('class', 'ssc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ssc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ssc-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="sourdough-starter-calculator"]');
    if (!root) { return; }
    var starter = root.querySelector('#ssc-starter');
    var flourParts = root.querySelector('#ssc-flour');
    var waterParts = root.querySelector('#ssc-water');
    var result = root.querySelector('#ssc-result');
    var error = root.querySelector('#ssc-error');
    var status = root.querySelector('#ssc-status');
    var chart = root.querySelector('#ssc-chart');
    if (!starter || !flourParts || !waterParts || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcSourdough(starter.value, flourParts.value, waterParts.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = sourdoughText(starter.value, flourParts.value, waterParts.value);
      renderChart(chart, outcome);
      status.textContent = 'Amounts worked out for a ' + outcome.ratio + ' ratio.';
    }

    function clearAll() {
      starter.value = '';
      flourParts.value = '';
      waterParts.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      starter.focus();
    }

    starter.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    flourParts.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    waterParts.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ssc-calc').addEventListener('click', calcNow);
    root.querySelector('#ssc-clear').addEventListener('click', clearAll);
    root.querySelector('#ssc-example').addEventListener('click', function () {
      starter.value = '100';
      flourParts.value = '1';
      waterParts.value = '1';
      calcNow();
    });
    root.querySelector('#ssc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ssc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sourdough-starter-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
