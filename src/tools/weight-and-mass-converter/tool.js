(function () {
  'use strict';

  var TO_KG = {
    milligram: 0.000001,
    gram: 0.001,
    kilogram: 1,
    tonne: 1000,
    pound: 0.45359237,
    ounce: 0.028349523125
  };

  function formatNumber(value) {
    if (value === 0) { return '0'; }
    var rounded = Math.round(value * 1000000) / 1000000;
    var parts = String(rounded).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function convertWeight(value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) {
      throw new Error('Enter a weight first.');
    }
    if (value < 0) { throw new Error('Weight cannot be below zero.'); }
    if (!TO_KG[from] && TO_KG[from] !== 0 || !TO_KG[to] && TO_KG[to] !== 0) {
      throw new Error('Choose a unit from each list.');
    }
    if (!TO_KG[from] || !TO_KG[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * TO_KG[from]) / TO_KG[to];
  }

  function resultText(value, from, to) {
    return formatNumber(value) + ' ' + from + ' = ' + formatNumber(convertWeight(value, from, to)) + ' ' + to;
  }

  function weightVisual(value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0) { return null; }
    var converted;
    try { converted = convertWeight(value, from, to); } catch (e) { return null; }
    var biggest = Math.max(Math.abs(value), Math.abs(converted));
    var inputWidth = biggest === 0 ? 0 : Math.abs(value) / biggest * 100;
    var outputWidth = biggest === 0 ? 0 : Math.abs(converted) / biggest * 100;
    return {
      input: { label: formatNumber(value) + ' ' + from, width: inputWidth },
      output: { label: formatNumber(converted) + ' ' + to, width: outputWidth },
      text: formatNumber(value) + ' ' + from + ' = ' + formatNumber(converted) + ' ' + to
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TO_KG: TO_KG, convertWeight: convertWeight, formatNumber: formatNumber, resultText: resultText, weightVisual: weightVisual };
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
    var root = document.querySelector('[data-tool-shell="weight-and-mass-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#wm-value');
    var from = root.querySelector('#wm-from');
    var to = root.querySelector('#wm-to');
    var result = root.querySelector('#wm-result');
    var error = root.querySelector('#wm-error');
    var status = root.querySelector('#wm-status');
    var visualEmpty = root.querySelector('#wm-visual-empty');
    var visualContent = root.querySelector('#wm-visual-content');
    var visualText = root.querySelector('#wm-visual-text');
    var visualInputLabel = root.querySelector('#wm-visual-input-label');
    var visualInputFill = root.querySelector('#wm-visual-input-fill');
    var visualOutputLabel = root.querySelector('#wm-visual-output-label');
    var visualOutputFill = root.querySelector('#wm-visual-output-fill');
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
        error.textContent = 'Enter a weight first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var value = Number(valueInput.value);
      if (isNaN(value) || !isFinite(value) || value < 0) {
        error.textContent = 'Enter a weight of zero or more.';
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
      renderVisual(weightVisual(value, from.value, to.value));
    }

    function clearAll() {
      valueInput.value = '';
      from.value = 'kilogram';
      to.value = 'pound';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      valueInput.focus();
    }

    root.querySelector('#wm-convert').addEventListener('click', convertNow);
    root.querySelector('#wm-clear').addEventListener('click', clearAll);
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

    root.querySelector('#wm-example').addEventListener('click', function () {
      valueInput.value = '1';
      from.value = 'kilogram';
      to.value = 'pound';
      convertNow();
    });
    root.querySelector('#wm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'weight-and-mass-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
