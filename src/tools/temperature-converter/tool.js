(function () {
  'use strict';

  function formatNumber(value) {
    if (value === 0) { return '0'; }
    var rounded = Math.round(value * 1000000) / 1000000;
    var parts = String(rounded).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function toCelsius(value, from) {
    if (from === 'celsius') { return value; }
    if (from === 'fahrenheit') { return (value - 32) * 5 / 9; }
    if (from === 'kelvin') { return value - 273.15; }
    throw new Error('Choose a unit from each list.');
  }

  function fromCelsius(celsius, to) {
    if (to === 'celsius') { return celsius; }
    if (to === 'fahrenheit') { return celsius * 9 / 5 + 32; }
    if (to === 'kelvin') { return celsius + 273.15; }
    throw new Error('Choose a unit from each list.');
  }

  function convertTemperature(value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) {
      throw new Error('Enter a temperature first.');
    }
    if (from !== 'celsius' && from !== 'fahrenheit' && from !== 'kelvin') {
      throw new Error('Choose a unit from each list.');
    }
    if (to !== 'celsius' && to !== 'fahrenheit' && to !== 'kelvin') {
      throw new Error('Choose a unit from each list.');
    }
    var celsius = toCelsius(value, from);
    if (celsius < -273.15) {
      throw new Error('That temperature is below absolute zero, which is not possible.');
    }
    return fromCelsius(celsius, to);
  }

  function resultText(value, from, to) {
    return formatNumber(value) + ' ' + from + ' = ' + formatNumber(convertTemperature(value, from, to)) + ' ' + to;
  }

  function temperatureVisual(value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { return null; }
    var converted;
    try { converted = convertTemperature(value, from, to); } catch (e) { return null; }
    var biggest = Math.max(Math.abs(value), Math.abs(converted));
    var inputWidth = biggest === 0 || value < 0 ? 0 : value / biggest * 100;
    var outputWidth = biggest === 0 || converted < 0 ? 0 : converted / biggest * 100;
    return {
      input: { label: formatNumber(value) + ' ' + from, width: inputWidth },
      output: { label: formatNumber(converted) + ' ' + to, width: outputWidth },
      text: formatNumber(value) + ' ' + from + ' = ' + formatNumber(converted) + ' ' + to
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertTemperature: convertTemperature, toCelsius: toCelsius, fromCelsius: fromCelsius, formatNumber: formatNumber, resultText: resultText, temperatureVisual: temperatureVisual };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="temperature-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#tc-value');
    var from = root.querySelector('#tc-from');
    var to = root.querySelector('#tc-to');
    var result = root.querySelector('#tc-result');
    var error = root.querySelector('#tc-error');
    var status = root.querySelector('#tc-status');
    var visualEmpty = root.querySelector('#tc-visual-empty');
    var visualContent = root.querySelector('#tc-visual-content');
    var visualText = root.querySelector('#tc-visual-text');
    var visualInputLabel = root.querySelector('#tc-visual-input-label');
    var visualInputFill = root.querySelector('#tc-visual-input-fill');
    var visualOutputLabel = root.querySelector('#tc-visual-output-label');
    var visualOutputFill = root.querySelector('#tc-visual-output-fill');
    if (!valueInput || !from || !to || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualInputLabel || !visualInputFill || !visualOutputLabel || !visualOutputFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      visualInputLabel.textContent = data.input.label;
      visualInputFill.style.width = data.input.width + '%';
      visualOutputLabel.textContent = data.output.label;
      visualOutputFill.style.width = data.output.width + '%';
    }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (valueInput.value.trim() === '') {
        error.textContent = 'Enter a temperature first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var value = Number(valueInput.value);
      if (isNaN(value) || !isFinite(value)) {
        error.textContent = 'Enter a temperature as a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(value, from.value, to.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(temperatureVisual(value, from.value, to.value));
    }

    function clearAll() {
      valueInput.value = '';
      from.value = 'celsius';
      to.value = 'fahrenheit';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      valueInput.focus();
    }

    root.querySelector('#tc-convert').addEventListener('click', convertNow);
    root.querySelector('#tc-clear').addEventListener('click', clearAll);
    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });
    from.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });
    to.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tc-example').addEventListener('click', function () {
      valueInput.value = '100';
      from.value = 'celsius';
      to.value = 'fahrenheit';
      convertNow();
    });
    root.querySelector('#tc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'temperature-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
