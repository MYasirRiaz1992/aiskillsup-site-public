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

  function parseSeconds(raw) {
    if (raw === undefined || raw === null) {
      return 0;
    }
    var text = String(raw).trim();
    if (text === '') {
      return 0;
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error('Extra seconds is not a number. Type a number of seconds.');
    }
    if (num < 0) {
      throw new Error('Extra seconds must be 0 or more. Type a number of seconds from 0 to 59.');
    }
    if (num >= 60) {
      throw new Error('Extra seconds must be less than 60. Put 60 seconds or more into the minutes box.');
    }
    return num;
  }

  function formatPace(paceMin) {
    var totalSeconds = Math.round(paceMin * 60);
    var mins = Math.floor(totalSeconds / 60);
    var secs = totalSeconds - mins * 60;
    var secsText = secs < 10 ? '0' + secs : String(secs);
    return mins + ':' + secsText;
  }

  function calcRunningPace(distanceText, minutesText, secondsText) {
    var distance = parseNum(distanceText, 'Distance in km');
    var minutes = parseNum(minutesText, 'Time in minutes');
    var seconds = parseSeconds(secondsText);
    var totalMinutes = minutes + seconds / 60;
    var pacePerKm = totalMinutes / distance;
    var pacePerMile = pacePerKm * 1.60934;
    var speedKmh = distance / (totalMinutes / 60);
    return {
      distance: distance,
      minutes: minutes,
      seconds: seconds,
      totalMinutes: totalMinutes,
      pacePerKm: pacePerKm,
      pacePerMile: pacePerMile,
      speedKmh: speedKmh
    };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Running pace');
    lines.push('Distance: ' + outcome.distance + ' km');
    lines.push('Time: ' + outcome.minutes + ' minutes ' + outcome.seconds + ' seconds');
    lines.push('Pace per km: ' + outcome.pacePerKm.toFixed(2) + ' minutes per km (' + formatPace(outcome.pacePerKm) + ' per km)');
    lines.push('Pace per mile: ' + outcome.pacePerMile.toFixed(2) + ' minutes per mile (' + formatPace(outcome.pacePerMile) + ' per mile)');
    lines.push('Speed: ' + outcome.speedKmh.toFixed(2) + ' km per hour');
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Pace per km in minutes', num: Math.round(outcome.pacePerKm * 100) / 100 },
      { label: 'Pace per mile in minutes', num: Math.round(outcome.pacePerMile * 100) / 100 },
      { label: 'Speed in km per hour', num: Math.round(outcome.speedKmh * 100) / 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRunningPace: calcRunningPace, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseSeconds: parseSeconds, formatPace: formatPace };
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
      row.setAttribute('class', 'rp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="running-pace-calculator"]');
    if (!root) { return; }
    var distanceInput = root.querySelector('#rp-distance');
    var minutesInput = root.querySelector('#rp-minutes');
    var secondsInput = root.querySelector('#rp-seconds');
    var result = root.querySelector('#rp-result');
    var error = root.querySelector('#rp-error');
    var status = root.querySelector('#rp-status');
    var chart = root.querySelector('#rp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcRunningPace(distanceInput.value, minutesInput.value, secondsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Running pace calculated.';
    }

    function clearAll() {
      distanceInput.value = '';
      minutesInput.value = '';
      secondsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      distanceInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) {
        var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'select') { calcNow(); }
      }
    });

    root.querySelector('#rp-calc').addEventListener('click', calcNow);
    root.querySelector('#rp-clear').addEventListener('click', clearAll);
    root.querySelector('#rp-example').addEventListener('click', function () {
      distanceInput.value = '5';
      minutesInput.value = '30';
      secondsInput.value = '0';
      calcNow();
    });
    root.querySelector('#rp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'running-pace-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
