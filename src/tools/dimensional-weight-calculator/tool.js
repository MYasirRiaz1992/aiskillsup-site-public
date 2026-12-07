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
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type zero or more.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function dimensionalWeight(lengthText, widthText, heightText, divisorText) {
    var length = parseNum(lengthText, 'Length in cm');
    var width = parseNum(widthText, 'Width in cm');
    var height = parseNum(heightText, 'Height in cm');
    var divisor = parseNum(divisorText, 'Divisor');
    if (divisor === 0) {
      throw new Error('Divisor must be more than zero. Type a divisor such as 5000.');
    }
    var volume = length * width * height;
    var weight = roundTwo(volume / divisor);
    return { length: length, width: width, height: height, divisor: divisor, volume: volume, weight: weight };
  }

  function dimensionalText(outcome) {
    var lines = [];
    lines.push('Dimensional weight');
    lines.push('Length: ' + outcome.length + ' cm');
    lines.push('Width: ' + outcome.width + ' cm');
    lines.push('Height: ' + outcome.height + ' cm');
    lines.push('Divisor: ' + outcome.divisor);
    lines.push('Volume: ' + outcome.volume + ' cubic cm');
    lines.push('Dimensional weight: ' + outcome.weight + ' kg');
    lines.push('Note: the divisor varies by carrier. 5000 is the common air freight divisor.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Length in cm', num: outcome.length },
      { label: 'Width in cm', num: outcome.width },
      { label: 'Height in cm', num: outcome.height },
      { label: 'Dimensional weight in kg', num: outcome.weight }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dimensionalWeight: dimensionalWeight, dimensionalText: dimensionalText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'dw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="dimensional-weight-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#dw-length');
    var widthInput = root.querySelector('#dw-width');
    var heightInput = root.querySelector('#dw-height');
    var divisorInput = root.querySelector('#dw-divisor');
    var result = root.querySelector('#dw-result');
    var error = root.querySelector('#dw-error');
    var status = root.querySelector('#dw-status');
    var chart = root.querySelector('#dw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = dimensionalWeight(lengthInput.value, widthInput.value, heightInput.value, divisorInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = dimensionalText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Dimensional weight worked out.';
    }

    function clearAll() {
      lengthInput.value = '';
      widthInput.value = '';
      heightInput.value = '';
      divisorInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      lengthInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dw-calc').addEventListener('click', calcNow);
    root.querySelector('#dw-clear').addEventListener('click', clearAll);
    root.querySelector('#dw-example').addEventListener('click', function () {
      lengthInput.value = '40';
      widthInput.value = '30';
      heightInput.value = '20';
      divisorInput.value = '5000';
      calcNow();
    });
    root.querySelector('#dw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'dimensional-weight-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
