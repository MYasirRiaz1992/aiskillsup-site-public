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

  function calcProteinIntake(weightText, rateText) {
    var weight = parseNum(weightText, 'Body weight in kg');
    var rate = parseNum(rateText, 'Protein in grams per kg');
    var grams = weight * rate;
    return { weight: weight, rate: rate, grams: grams };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Daily protein intake');
    lines.push('Body weight: ' + outcome.weight + ' kg');
    lines.push('Protein per kg: ' + outcome.rate + ' g per kg');
    lines.push('Daily protein: ' + outcome.grams.toFixed(1) + ' g per day');
    lines.push('Protein helps build and repair muscle. Spread it across your meals through the day.');
    lines.push('This is an estimate for general information only and is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Daily protein in grams', num: outcome.grams },
      { label: 'Body weight in kg', num: outcome.weight }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcProteinIntake: calcProteinIntake, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'pi-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(1);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pi-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pi-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num.toFixed(1));
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="protein-intake-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#pi-weight');
    var rateInput = root.querySelector('#pi-rate');
    var result = root.querySelector('#pi-result');
    var error = root.querySelector('#pi-error');
    var status = root.querySelector('#pi-status');
    var chart = root.querySelector('#pi-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcProteinIntake(weightInput.value, rateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Protein intake calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      rateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.target.tagName === 'INPUT' || event.target.tagName === 'SELECT')) { calcNow(); }
    });

    root.querySelector('#pi-calc').addEventListener('click', calcNow);
    root.querySelector('#pi-clear').addEventListener('click', clearAll);
    root.querySelector('#pi-example').addEventListener('click', function () {
      weightInput.value = '70';
      rateInput.value = '1.6';
      calcNow();
    });
    root.querySelector('#pi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'protein-intake-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
