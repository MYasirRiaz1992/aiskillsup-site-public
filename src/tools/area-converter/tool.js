(function () {
  'use strict';

  var UNITS = {
    sqm: { label: 'square metres', singular: 'square metre', toSqm: 1 },
    sqft: { label: 'square feet', singular: 'square foot', toSqm: 0.09290304 },
    sqcm: { label: 'square centimetres', singular: 'square centimetre', toSqm: 0.0001 },
    sqyd: { label: 'square yards', singular: 'square yard', toSqm: 0.83612736 },
    sqkm: { label: 'square kilometres', singular: 'square kilometre', toSqm: 1000000 },
    hectare: { label: 'hectares', singular: 'hectare', toSqm: 10000 },
    acre: { label: 'acres', singular: 'acre', toSqm: 4046.8564224 },
    sqmi: { label: 'square miles', singular: 'square mile', toSqm: 2589988.110336 }
  };

  function unitLabel(unit, amount) {
    return amount === 1 ? UNITS[unit].singular : UNITS[unit].label;
  }

  function formatNum(value) {
    var rounded = Math.round(value * 10000) / 10000;
    var parts = String(rounded).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function convertArea(amount, fromUnit, toUnit) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount < 0) {
      throw new Error('Area must be zero or more.');
    }
    if (!UNITS[fromUnit] || !UNITS[toUnit]) {
      throw new Error('Pick a valid unit.');
    }
    return amount * UNITS[fromUnit].toSqm / UNITS[toUnit].toSqm;
  }

  function resultText(amount, fromUnit, toUnit) {
    var converted = convertArea(amount, fromUnit, toUnit);
    return formatNum(amount) + ' ' + unitLabel(fromUnit, amount) + ' = ' + formatNum(converted) + ' ' + unitLabel(toUnit, converted) + '.';
  }

  function areaVisual(amount, fromUnit) {
    var inSqm;
    try { inSqm = convertArea(amount, fromUnit, 'sqm'); } catch (e) { return null; }
    var shown = ['sqm', 'sqft', 'hectare', 'acre'];
    var top = 0;
    var bars = [];
    shown.forEach(function (unit) {
      var num = convertArea(amount, fromUnit, unit);
      if (num > top) { top = num; }
      bars.push({ label: unitLabel(unit, num) + ': ' + formatNum(num), value: num, width: 0 });
    });
    var topLog = Math.log10(top + 1);
    bars.forEach(function (bar) {
      bar.width = topLog === 0 ? 0 : Math.log10(bar.value + 1) / topLog * 100;
    });
    return {
      bars: bars,
      text: formatNum(amount) + ' ' + unitLabel(fromUnit, amount) + ' is ' + formatNum(inSqm) + ' square metres. The bars use a log scale so small and large units stay visible side by side.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertArea: convertArea, resultText: resultText, areaVisual: areaVisual, formatNum: formatNum };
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
    var root = document.querySelector('[data-tool-shell="area-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#ac-amount');
    var fromInput = root.querySelector('#ac-from');
    var toInput = root.querySelector('#ac-to');
    var result = root.querySelector('#ac-result');
    var error = root.querySelector('#ac-error');
    var status = root.querySelector('#ac-status');
    var visualEmpty = root.querySelector('#ac-visual-empty');
    var visualContent = root.querySelector('#ac-visual-content');
    var visualText = root.querySelector('#ac-visual-text');
    var visualBars = root.querySelector('#ac-visual-bars');
    if (!amountInput || !fromInput || !toInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'ac-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ac-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (amountInput.value.trim() === '') {
        error.textContent = 'Enter the area first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var amount = Number(amountInput.value);
      if (isNaN(amount) || !isFinite(amount) || amount < 0) {
        error.textContent = 'Area must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(amount, fromInput.value, toInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(areaVisual(amount, fromInput.value));
    }

    function clearAll() {
      amountInput.value = '';
      fromInput.value = 'sqm';
      toInput.value = 'sqft';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      amountInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(amountInput);
    bindKeys(fromInput);
    bindKeys(toInput);

    root.querySelector('#ac-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ac-clear').addEventListener('click', clearAll);
    root.querySelector('#ac-example').addEventListener('click', function () {
      amountInput.value = '1';
      fromInput.value = 'sqm';
      toInput.value = 'sqft';
      calculateNow();
    });
    root.querySelector('#ac-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ac-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'area-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
