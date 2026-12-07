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

  function fmtNum(num) {
    var text = num.toFixed(2);
    if (text.indexOf('.') !== -1) {
      text = text.replace(/0+$/, '').replace(/\.$/, '');
    }
    return text;
  }

  function calcCoffeeRatio(coffeeText, ratioText) {
    var coffee = parseNum(coffeeText, 'Coffee in grams');
    var ratio = parseNum(ratioText, 'Ratio');
    var water = coffee * ratio;
    return { coffee: coffee, ratio: ratio, water: water };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Coffee brew water (1 part coffee to ' + fmtNum(outcome.ratio) + ' parts water)');
    lines.push('Coffee: ' + fmtNum(outcome.coffee) + ' g');
    lines.push('Water: ' + fmtNum(outcome.water) + ' g');
    lines.push('Use ' + fmtNum(outcome.water) + ' g of water for ' + fmtNum(outcome.coffee) + ' g of coffee at a 1 to ' + fmtNum(outcome.ratio) + ' ratio. One gram of water is about one millilitre, so the same number works in millilitres.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Water in grams', num: outcome.water },
      { label: 'Coffee in grams', num: outcome.coffee }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCoffeeRatio: calcCoffeeRatio, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + fmtNum(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cf-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = fmtNum(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="coffee-ratio-calculator"]');
    if (!root) { return; }
    var coffeeInput = root.querySelector('#cf-coffee');
    var ratioInput = root.querySelector('#cf-ratio');
    var result = root.querySelector('#cf-result');
    var error = root.querySelector('#cf-error');
    var status = root.querySelector('#cf-status');
    var chart = root.querySelector('#cf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCoffeeRatio(coffeeInput.value, ratioInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Water calculated.';
    }

    function clearAll() {
      coffeeInput.value = '';
      ratioInput.value = '';
      coffeeInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#cf-calc').addEventListener('click', calcNow);
    root.querySelector('#cf-clear').addEventListener('click', clearAll);
    root.querySelector('#cf-example').addEventListener('click', function () {
      coffeeInput.value = '20';
      ratioInput.value = '15';
      calcNow();
    });
    root.querySelector('#cf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'coffee-ratio-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
