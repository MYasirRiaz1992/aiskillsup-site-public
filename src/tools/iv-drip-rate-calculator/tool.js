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

  function calcDrip(volumeText, dropFactorText, timeText) {
    var volume = parseNum(volumeText, 'Volume in mL');
    var dropFactor = parseNum(dropFactorText, 'Drop factor in drops per mL');
    var time = parseNum(timeText, 'Time in minutes');
    var rate = (volume * dropFactor) / time;
    return { volume: volume, dropFactor: dropFactor, time: time, rate: rate };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('IV drip rate');
    lines.push('Volume: ' + outcome.volume + ' mL');
    lines.push('Drop factor: ' + outcome.dropFactor + ' drops per mL');
    lines.push('Time: ' + outcome.time + ' minutes');
    lines.push('Drip rate: ' + outcome.rate.toFixed(2) + ' drops per minute');
    lines.push('The rate must be checked by a doctor or nurse before use. This tool is for general information and education only, is not medical advice, and does not replace a doctor or other health professional.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Drops per minute', num: outcome.rate },
      { label: 'Volume in mL', num: outcome.volume }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDrip: calcDrip, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'iv-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'iv-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'iv-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="iv-drip-rate-calculator"]');
    if (!root) { return; }
    var volumeInput = root.querySelector('#iv-volume');
    var dropFactorInput = root.querySelector('#iv-drop-factor');
    var timeInput = root.querySelector('#iv-time');
    var result = root.querySelector('#iv-result');
    var error = root.querySelector('#iv-error');
    var status = root.querySelector('#iv-status');
    var chart = root.querySelector('#iv-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcDrip(volumeInput.value, dropFactorInput.value, timeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Drip rate calculated.';
    }

    function clearAll() {
      volumeInput.value = '';
      dropFactorInput.value = '';
      timeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      volumeInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#iv-calc').addEventListener('click', calcNow);
    root.querySelector('#iv-clear').addEventListener('click', clearAll);
    root.querySelector('#iv-example').addEventListener('click', function () {
      volumeInput.value = '1000';
      dropFactorInput.value = '20';
      timeInput.value = '480';
      calcNow();
    });
    root.querySelector('#iv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#iv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'iv-drip-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
