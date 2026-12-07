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

  function calcPizzaDough(flourText, hydrationText, saltText, yeastText) {
    var flour = parseNum(flourText, 'Flour in grams');
    var hydration = parseNum(hydrationText, 'Hydration in percent');
    var salt = parseNum(saltText, 'Salt in percent');
    var yeast = parseNum(yeastText, 'Yeast in percent');
    var water = flour * hydration / 100;
    var saltGrams = flour * salt / 100;
    var yeastGrams = flour * yeast / 100;
    var total = flour + water + saltGrams + yeastGrams;
    return { flour: flour, hydration: hydration, salt: salt, yeast: yeast, water: water, saltGrams: saltGrams, yeastGrams: yeastGrams, total: total };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Pizza dough ingredients (baker\'s percentages, relative to flour weight)');
    lines.push('Flour: ' + fmtNum(outcome.flour) + ' g');
    lines.push('Water: ' + fmtNum(outcome.water) + ' g (' + fmtNum(outcome.hydration) + ' percent hydration)');
    lines.push('Salt: ' + fmtNum(outcome.saltGrams) + ' g (' + fmtNum(outcome.salt) + ' percent)');
    lines.push('Yeast: ' + fmtNum(outcome.yeastGrams) + ' g (' + fmtNum(outcome.yeast) + ' percent)');
    lines.push('Total dough weight: ' + fmtNum(outcome.total) + ' g');
    lines.push('Baker\'s percentages always use the flour weight as 100 percent, so water, salt and yeast are each a percent of the flour.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Water in grams', num: outcome.water },
      { label: 'Flour in grams', num: outcome.flour },
      { label: 'Salt in grams', num: outcome.saltGrams },
      { label: 'Yeast in grams', num: outcome.yeastGrams }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcPizzaDough: calcPizzaDough, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'pd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + fmtNum(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="pizza-dough-calculator"]');
    if (!root) { return; }
    var flourInput = root.querySelector('#pd-flour');
    var hydrationInput = root.querySelector('#pd-hydration');
    var saltInput = root.querySelector('#pd-salt');
    var yeastInput = root.querySelector('#pd-yeast');
    var result = root.querySelector('#pd-result');
    var error = root.querySelector('#pd-error');
    var status = root.querySelector('#pd-status');
    var chart = root.querySelector('#pd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcPizzaDough(flourInput.value, hydrationInput.value, saltInput.value, yeastInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Dough calculated.';
    }

    function clearAll() {
      flourInput.value = '';
      hydrationInput.value = '';
      saltInput.value = '';
      yeastInput.value = '';
      flourInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#pd-calc').addEventListener('click', calcNow);
    root.querySelector('#pd-clear').addEventListener('click', clearAll);
    root.querySelector('#pd-example').addEventListener('click', function () {
      flourInput.value = '500';
      hydrationInput.value = '65';
      saltInput.value = '2';
      yeastInput.value = '0.5';
      calcNow();
    });
    root.querySelector('#pd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pizza-dough-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
