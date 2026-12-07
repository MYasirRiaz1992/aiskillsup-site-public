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

  function parseZeroOk(raw, label) {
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
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcWavelengthFrequency(mode, freqText, waveText) {
    var speed = 299792458;
    if (mode === 'wavelength-to-frequency') {
      var wavelength = parseNum(waveText, 'Wavelength in metres');
      var frequencyHz = speed / wavelength;
      return { wavelength: wavelength, frequencyMHz: frequencyHz / 1000000 };
    }
    var frequencyMHz = parseNum(freqText, 'Frequency in megahertz');
    var freqHz = frequencyMHz * 1000000;
    var wavelengthOut = speed / freqHz;
    return { wavelength: wavelengthOut, frequencyMHz: frequencyMHz };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Wavelength and frequency results (wavelength equals the speed of light divided by frequency)');
    lines.push('Frequency: ' + outcome.frequencyMHz.toFixed(2) + ' MHz');
    lines.push('Wavelength: ' + outcome.wavelength.toFixed(2) + ' m');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Wavelength in metres', num: roundTwo(outcome.wavelength) },
      { label: 'Frequency in megahertz', num: roundTwo(outcome.frequencyMHz) }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcWavelengthFrequency: calcWavelengthFrequency, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseZeroOk: parseZeroOk };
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
      row.setAttribute('class', 'wf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="wavelength-and-frequency-calculator"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#wf-mode');
    var freqInput = root.querySelector('#wf-frequency');
    var waveInput = root.querySelector('#wf-wavelength');
    var result = root.querySelector('#wf-result');
    var error = root.querySelector('#wf-error');
    var status = root.querySelector('#wf-status');
    var chart = root.querySelector('#wf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWavelengthFrequency(modeInput.value, freqInput.value, waveInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Wavelength and frequency worked out.';
    }

    function clearAll() {
      freqInput.value = '';
      waveInput.value = '';
      freqInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#wf-calc').addEventListener('click', calcNow);
    root.querySelector('#wf-clear').addEventListener('click', clearAll);
    root.querySelector('#wf-example').addEventListener('click', function () {
      modeInput.value = 'frequency-to-wavelength';
      freqInput.value = '100';
      waveInput.value = '';
      calcNow();
    });
    root.querySelector('#wf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'wavelength-and-frequency-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
