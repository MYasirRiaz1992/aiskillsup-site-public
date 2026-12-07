(function () {
  'use strict';

  function parseTime(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a time like 07:00.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a time like 07:00.');
    }
    var parts = text.split(':');
    if (parts.length !== 2) {
      throw new Error(label + ' is not a time. Type a time like 07:00.');
    }
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);
    if (isNaN(hours) || isNaN(minutes) || parts[0].trim() === '' || parts[1].trim() === '') {
      throw new Error(label + ' is not a time. Type a time like 07:00.');
    }
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      throw new Error(label + ' is not a real time. Hours must be 0 to 23 and minutes 0 to 59.');
    }
    return hours * 60 + minutes;
  }

  function parseCycles(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Sleep cycles is empty. Pick 4, 5 or 6 cycles.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error('Sleep cycles is empty. Pick 4, 5 or 6 cycles.');
    }
    var num = Number(text);
    if (isNaN(num) || num < 1 || num > 10 || Math.floor(num) !== num) {
      throw new Error('Sleep cycles must be a whole number from 1 to 10.');
    }
    return num;
  }

  function padNum(num) {
    if (num < 10) { return '0' + num; }
    return String(num);
  }

  function calcBedtime(wakeText, cyclesText) {
    var wakeMinutes = parseTime(wakeText, 'Wake time');
    var cycles = parseCycles(cyclesText);
    var sleepMinutes = cycles * 90;
    var bedMinutes = wakeMinutes - sleepMinutes;
    if (bedMinutes < 0) { bedMinutes += 24 * 60; }
    var hours = Math.floor(bedMinutes / 60);
    var minutes = bedMinutes % 60;
    return padNum(hours) + ':' + padNum(minutes);
  }

  function calcSleepCycle(wakeText, cyclesText) {
    var wakeMinutes = parseTime(wakeText, 'Wake time');
    var cycles = parseCycles(cyclesText);
    var sleepMinutes = cycles * 90;
    var bedtime = calcBedtime(wakeText, cyclesText);
    var sleepHours = sleepMinutes / 60;
    var wakeHours = Math.floor(wakeMinutes / 60);
    var wakeMins = wakeMinutes % 60;
    var wakeTime = padNum(wakeHours) + ':' + padNum(wakeMins);
    return { wakeTime: wakeTime, cycles: cycles, bedtime: bedtime, sleepMinutes: sleepMinutes, sleepHours: sleepHours };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Sleep cycle bedtime');
    lines.push('Wake time: ' + outcome.wakeTime);
    lines.push('Sleep cycles: ' + outcome.cycles + ' cycles of 90 minutes');
    lines.push('Sleep time: ' + outcome.sleepHours + ' hours');
    lines.push('Go to bed at: ' + outcome.bedtime);
    lines.push('A sleep cycle is about 90 minutes and most adults need 5 to 6 cycles.');
    lines.push('This is an estimate for general information only and is not medical advice.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Sleep hours', num: outcome.sleepHours },
      { label: 'Sleep cycles', num: outcome.cycles }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBedtime: calcBedtime, calcSleepCycle: calcSleepCycle, resultText: resultText, chartRows: chartRows, parseTime: parseTime, parseCycles: parseCycles };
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
      row.setAttribute('class', 'sl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="sleep-cycle-calculator"]');
    if (!root) { return; }
    var wakeInput = root.querySelector('#sl-wake');
    var cyclesInput = root.querySelector('#sl-cycles');
    var result = root.querySelector('#sl-result');
    var error = root.querySelector('#sl-error');
    var status = root.querySelector('#sl-status');
    var chart = root.querySelector('#sl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcSleepCycle(wakeInput.value, cyclesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Bedtime calculated.';
    }

    function clearAll() {
      wakeInput.value = '';
      cyclesInput.value = '5';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      wakeInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) { calcNow(); }
    });

    root.querySelector('#sl-calc').addEventListener('click', calcNow);
    root.querySelector('#sl-clear').addEventListener('click', clearAll);
    root.querySelector('#sl-example').addEventListener('click', function () {
      wakeInput.value = '07:00';
      cyclesInput.value = '5';
      calcNow();
    });
    root.querySelector('#sl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sleep-cycle-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
