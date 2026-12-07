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

  function calcMarathonPace(paceText, distanceText) {
    var pace = parseNum(paceText, 'Pace in minutes per km');
    var distance = parseNum(distanceText, 'Distance in km');
    var totalMinutes = pace * distance;
    var hours = Math.floor(totalMinutes / 60);
    var minutes = Math.round(totalMinutes - hours * 60);
    if (minutes >= 60) {
      hours += 1;
      minutes = 0;
    }
    return { pace: pace, distance: distance, totalMinutes: totalMinutes, hours: hours, minutes: minutes };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Marathon finish time');
    lines.push('Pace: ' + outcome.pace + ' minutes per km');
    lines.push('Distance: ' + outcome.distance + ' km');
    lines.push('Finish time: ' + outcome.totalMinutes.toFixed(1) + ' minutes');
    lines.push('That is ' + outcome.hours + ' hours ' + outcome.minutes + ' minutes');
    lines.push('This is an estimate for general information only and is not medical advice.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Finish time in minutes', num: Math.round(outcome.totalMinutes * 10) / 10 },
      { label: 'Pace in minutes per km', num: outcome.pace }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMarathonPace: calcMarathonPace, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'mp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="marathon-pace-calculator"]');
    if (!root) { return; }
    var paceInput = root.querySelector('#mp-pace');
    var distanceInput = root.querySelector('#mp-distance');
    var result = root.querySelector('#mp-result');
    var error = root.querySelector('#mp-error');
    var status = root.querySelector('#mp-status');
    var chart = root.querySelector('#mp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMarathonPace(paceInput.value, distanceInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Finish time calculated.';
    }

    function clearAll() {
      paceInput.value = '';
      distanceInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      paceInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) { calcNow(); }
    });

    root.querySelector('#mp-calc').addEventListener('click', calcNow);
    root.querySelector('#mp-clear').addEventListener('click', clearAll);
    root.querySelector('#mp-example').addEventListener('click', function () {
      paceInput.value = '6';
      distanceInput.value = '42.195';
      calcNow();
    });
    root.querySelector('#mp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'marathon-pace-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
