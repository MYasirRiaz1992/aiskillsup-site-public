(function () {
  'use strict';

  var METHODS = {
    '14:10': { fastHours: 14, eatHours: 10 },
    '16:8': { fastHours: 16, eatHours: 8 },
    '18:6': { fastHours: 18, eatHours: 6 },
    '20:4': { fastHours: 20, eatHours: 4 }
  };

  function parseTime(raw, label) {
    if (raw === undefined || raw === null || String(raw).trim() === '') {
      throw new Error(label + ' is empty. Type a time like 20:00.');
    }
    var text = String(raw).trim();
    var parts = text.split(':');
    if (parts.length !== 2) {
      throw new Error(label + ' is not a time. Type a time like 20:00.');
    }
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);
    if (isNaN(hours) || isNaN(minutes) || parts[0].trim() === '' || parts[1].trim() === '') {
      throw new Error(label + ' is not a time. Type a time like 20:00.');
    }
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      throw new Error(label + ' is not a time. Hours must be 0 to 23 and minutes 0 to 59.');
    }
    return { hours: hours, minutes: minutes, totalMinutes: hours * 60 + minutes };
  }

  function formatTime(totalMinutes) {
    var mins = totalMinutes % (24 * 60);
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    var hText = h < 10 ? '0' + h : String(h);
    var mText = m < 10 ? '0' + m : String(m);
    return hText + ':' + mText;
  }

  function calcFasting(methodText, lastMealText) {
    if (methodText === undefined || methodText === null || String(methodText).trim() === '') {
      throw new Error('Method is empty. Pick a fasting method.');
    }
    var method = String(methodText).trim();
    if (!METHODS[method]) {
      throw new Error('Unknown method. Pick 14:10, 16:8, 18:6 or 20:4.');
    }
    var lastMeal = parseTime(lastMealText, 'Last meal time');
    var fastHours = METHODS[method].fastHours;
    var eatHours = METHODS[method].eatHours;
    var nextTotal = lastMeal.totalMinutes + fastHours * 60;
    var nextDay = nextTotal >= 24 * 60;
    var nextMeal = formatTime(nextTotal);
    var eatStart = nextMeal;
    var eatEnd = formatTime(nextTotal + eatHours * 60);
    return {
      method: method, fastHours: fastHours, eatHours: eatHours,
      lastMeal: formatTime(lastMeal.totalMinutes), nextMeal: nextMeal,
      nextDay: nextDay, eatStart: eatStart, eatEnd: eatEnd
    };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Intermittent fasting plan, ' + outcome.method + ' method');
    lines.push('Fasting hours: ' + outcome.fastHours);
    lines.push('Eating window: ' + outcome.eatHours + ' hours');
    lines.push('Last meal: ' + outcome.lastMeal);
    if (outcome.nextDay) {
      lines.push('Next meal: ' + outcome.nextMeal + ' the next day');
    } else {
      lines.push('Next meal: ' + outcome.nextMeal + ' the same day');
    }
    lines.push('Eating window: ' + outcome.eatStart + ' to ' + outcome.eatEnd);
    lines.push('Fasting is not right for everyone. Talk to a doctor first if you are pregnant, have diabetes, or take medicine that needs food.');
    lines.push('These numbers are general guidance for healthy adults. They are not personal medical or diet advice.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Fasting hours', num: outcome.fastHours },
      { label: 'Eating hours', num: outcome.eatHours }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcFasting: calcFasting, resultText: resultText, chartRows: chartRows, parseTime: parseTime, formatTime: formatTime };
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
      row.setAttribute('class', 'if-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'if-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'if-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="intermittent-fasting-calculator"]');
    if (!root) { return; }
    var methodInput = root.querySelector('#if-method');
    var lastMealInput = root.querySelector('#if-last-meal');
    var result = root.querySelector('#if-result');
    var error = root.querySelector('#if-error');
    var status = root.querySelector('#if-status');
    var chart = root.querySelector('#if-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcFasting(methodInput.value, lastMealInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Eating window worked out.';
    }

    function clearAll() {
      methodInput.value = '16:8';
      lastMealInput.value = '';
      lastMealInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
      if (event.metaKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#if-calc').addEventListener('click', calcNow);
    root.querySelector('#if-clear').addEventListener('click', clearAll);
    root.querySelector('#if-example').addEventListener('click', function () {
      methodInput.value = '16:8';
      lastMealInput.value = '20:00';
      calcNow();
    });
    root.querySelector('#if-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#if-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'intermittent-fasting-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
