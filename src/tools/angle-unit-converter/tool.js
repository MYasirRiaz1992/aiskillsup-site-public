(function () {
  'use strict';

  var UNITS = {
    deg: { label: 'degrees', singular: 'degree', toDeg: 1 },
    rad: { label: 'radians', singular: 'radian', toDeg: 180 / Math.PI },
    grad: { label: 'gradians', singular: 'gradian', toDeg: 0.9 },
    turn: { label: 'turns', singular: 'turn', toDeg: 360 },
    arcmin: { label: 'arcminutes', singular: 'arcminute', toDeg: 1 / 60 },
    arcsec: { label: 'arcseconds', singular: 'arcsecond', toDeg: 1 / 3600 }
  };

  function unitLabel(unit, amount) {
    return amount === 1 ? UNITS[unit].singular : UNITS[unit].label;
  }

  function formatNum(num) {
    var rounded = Math.round(num * 10000) / 10000;
    var parts = String(rounded).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function convertAngle(amount, fromUnit, toUnit) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount)) {
      throw new Error('Angle must be a number.');
    }
    if (!UNITS[fromUnit] || !UNITS[toUnit]) {
      throw new Error('Pick a valid unit.');
    }
    return amount * UNITS[fromUnit].toDeg / UNITS[toUnit].toDeg;
  }

  function resultText(amount, fromUnit, toUnit) {
    var converted = convertAngle(amount, fromUnit, toUnit);
    return formatNum(amount) + ' ' + unitLabel(fromUnit, amount) + ' = ' + formatNum(converted) + ' ' + unitLabel(toUnit, converted) + '.';
  }

  function angleVisual(amount, fromUnit) {
    var inDeg;
    try { inDeg = convertAngle(amount, fromUnit, 'deg'); } catch (e) { return null; }
    var shown = ['deg', 'rad', 'grad', 'turn'];
    var top = 0;
    var bars = [];
    shown.forEach(function (unit) {
      var num = convertAngle(amount, fromUnit, unit);
      var absNum = Math.abs(num);
      if (absNum > top) { top = absNum; }
      bars.push({ label: unitLabel(unit, num) + ': ' + formatNum(num), num: num, width: 0 });
    });
    var topLog = Math.log10(top + 1);
    bars.forEach(function (bar) {
      bar.width = topLog === 0 ? 0 : Math.log10(Math.abs(bar.num) + 1) / topLog * 100;
    });
    return {
      bars: bars,
      text: formatNum(amount) + ' ' + unitLabel(fromUnit, amount) + ' is ' + formatNum(inDeg) + ' degrees. The bars use a log scale so small and large units stay visible side by side.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertAngle: convertAngle, resultText: resultText, angleVisual: angleVisual, formatNum: formatNum };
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
    var root = document.querySelector('[data-tool-shell="angle-unit-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#an-amount');
    var fromInput = root.querySelector('#an-from');
    var toInput = root.querySelector('#an-to');
    var result = root.querySelector('#an-result');
    var error = root.querySelector('#an-error');
    var status = root.querySelector('#an-status');
    var visualEmpty = root.querySelector('#an-visual-empty');
    var visualContent = root.querySelector('#an-visual-content');
    var visualText = root.querySelector('#an-visual-text');
    var visualBars = root.querySelector('#an-visual-bars');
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
        track.setAttribute('class', 'an-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'an-visual-fill');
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
        error.textContent = 'Enter the angle first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var amount = Number(amountInput.value);
      if (isNaN(amount) || !isFinite(amount)) {
        error.textContent = 'Angle must be a number.';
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
      renderVisual(angleVisual(amount, fromInput.value));
    }

    function clearAll() {
      amountInput.value = '';
      fromInput.value = 'deg';
      toInput.value = 'rad';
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

    root.querySelector('#an-calculate').addEventListener('click', calculateNow);
    root.querySelector('#an-clear').addEventListener('click', clearAll);
    root.querySelector('#an-example').addEventListener('click', function () {
      amountInput.value = '180';
      fromInput.value = 'deg';
      toInput.value = 'rad';
      calculateNow();
    });
    root.querySelector('#an-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#an-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'angle-unit-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
