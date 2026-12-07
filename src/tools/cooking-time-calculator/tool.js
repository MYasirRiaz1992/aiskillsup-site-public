(function () {
  'use strict';

  function parsePositive(text, label) {
    var num = Number(text);
    if (text === '' || text === null || isNaN(num) || num <= 0) {
      throw new Error(label + ' must be a number above zero.');
    }
    return num;
  }

  function cookingTime(weightGrams, minutesPer500) {
    var weight = parsePositive(weightGrams, 'Weight');
    var rate = parsePositive(minutesPer500, 'Minutes per 500 grams');
    var totalMinutes = Math.round(weight / 500 * rate);
    var hours = Math.floor(totalMinutes / 60);
    var minutes = totalMinutes % 60;
    return { weight: weight, rate: rate, totalMinutes: totalMinutes, hours: hours, minutes: minutes };
  }

  function formatTime(outcome) {
    if (outcome.hours === 0) { return outcome.totalMinutes + ' minutes'; }
    if (outcome.minutes === 0) { return outcome.hours + ' hour' + (outcome.hours === 1 ? '' : 's'); }
    return outcome.hours + ' hour' + (outcome.hours === 1 ? '' : 's') + ' ' + outcome.minutes + ' minutes';
  }

  function cookingText(weightGrams, minutesPer500) {
    var outcome = cookingTime(weightGrams, minutesPer500);
    var lines = [];
    lines.push('Weight: ' + outcome.weight + ' grams. Rate: ' + outcome.rate + ' minutes per 500 grams.');
    lines.push('Cooking time: ' + outcome.totalMinutes + ' minutes (' + formatTime(outcome) + ').');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePositive: parsePositive, cookingTime: cookingTime, formatTime: formatTime, cookingText: cookingText };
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
      { label: 'Hours', num: outcome.hours, max: 12 },
      { label: 'Minutes part', num: outcome.minutes, max: 60 },
      { label: 'Total minutes', num: outcome.totalMinutes, max: Math.max(outcome.totalMinutes, 60) }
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
      row.setAttribute('class', 'cooking-time-calculator-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cooking-time-calculator-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cooking-time-calculator-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cooking-time-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#cooking-time-calculator-weight');
    var rateInput = root.querySelector('#cooking-time-calculator-rate');
    var result = root.querySelector('#cooking-time-calculator-result');
    var error = root.querySelector('#cooking-time-calculator-error');
    var status = root.querySelector('#cooking-time-calculator-status');
    var chart = root.querySelector('#cooking-time-calculator-chart');
    if (!weightInput || !rateInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = cookingTime(weightInput.value, rateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = cookingText(weightInput.value, rateInput.value);
      renderChart(chart, outcome);
      status.textContent = 'Cooking time worked out.';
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

    weightInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    rateInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cooking-time-calculator-calc').addEventListener('click', calcNow);
    root.querySelector('#cooking-time-calculator-clear').addEventListener('click', clearAll);
    root.querySelector('#cooking-time-calculator-example').addEventListener('click', function () {
      weightInput.value = '2000';
      rateInput.value = '20';
      calcNow();
    });
    root.querySelector('#cooking-time-calculator-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cooking-time-calculator-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cooking-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
