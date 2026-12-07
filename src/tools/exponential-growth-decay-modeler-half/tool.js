(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function parseNumber(value, label) {
    if (value === '' || value === null || typeof value === 'undefined') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  // Growth: amount = initial times (1 + rate) to the power time.
  // Decay: amount = initial times (1 - rate) to the power time.
  // Half-life: amount = initial times one half to the power (time / half-life).
  // The rate is given in percent, so it is divided by 100 first.
  function exponentialValue(mode, initial, rate, halfLife, time) {
    if (initial < 0) { throw new Error('The initial amount cannot be below zero.'); }
    if (time < 0) { throw new Error('The time cannot be below zero.'); }
    var amount;
    var factor;
    if (mode === 'growth') {
      if (rate < 0) { throw new Error('The growth rate cannot be below zero. Use decay for a falling amount.'); }
      factor = 1 + rate / 100;
      amount = initial * Math.pow(factor, time);
    } else if (mode === 'decay') {
      if (rate < 0 || rate >= 100) { throw new Error('The decay rate must be from 0 up to below 100 percent.'); }
      factor = 1 - rate / 100;
      amount = initial * Math.pow(factor, time);
    } else if (mode === 'half-life') {
      if (halfLife <= 0) { throw new Error('The half-life must be above zero.'); }
      factor = Math.pow(0.5, time / halfLife);
      amount = initial * factor;
    } else {
      throw new Error('Pick a model type from the list.');
    }
    var percentRemaining = initial === 0 ? 0 : amount / initial * 100;
    return { amount: amount, percentRemaining: percentRemaining, factor: factor };
  }

  function modeLabel(mode) {
    if (mode === 'growth') { return 'growth'; }
    if (mode === 'decay') { return 'decay'; }
    return 'half-life';
  }

  function resultText(mode, initial, rate, halfLife, time) {
    var out = exponentialValue(mode, initial, rate, halfLife, time);
    var text;
    if (mode === 'half-life') {
      text = 'Half-life model: initial amount ' + round2(initial) + ', half-life ' + round2(halfLife) + ', time ' + round2(time) + '. ';
    } else {
      text = 'Exponential ' + modeLabel(mode) + ': initial amount ' + round2(initial) + ', rate ' + round2(rate) + ' percent, time ' + round2(time) + '. ';
    }
    text = text + 'Final amount is about ' + round2(out.amount) + '. ';
    text = text + 'That is about ' + round2(out.percentRemaining) + ' percent of the starting amount.';
    return text;
  }

  function exponentialVisual(mode, initial, rate, halfLife, time) {
    var out;
    try { out = exponentialValue(mode, initial, rate, halfLife, time); } catch (e) { return null; }
    var maxAbs = Math.max(Math.abs(initial), Math.abs(out.amount));
    var bars = [
      { label: 'Starting amount: ' + round2(initial), value: initial, width: maxAbs === 0 ? 0 : Math.abs(initial) / maxAbs * 100 },
      { label: 'Final amount: ' + round2(out.amount), value: out.amount, width: maxAbs === 0 ? 0 : Math.abs(out.amount) / maxAbs * 100 }
    ];
    return { bars: bars, text: 'Starting amount compared with the final amount. About ' + round2(out.percentRemaining) + ' percent remains.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumber: parseNumber, exponentialValue: exponentialValue, resultText: resultText, exponentialVisual: exponentialVisual };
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
    var root = document.querySelector('[data-tool-shell="exponential-growth-decay-modeler-half"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#eg-mode');
    var initialInput = root.querySelector('#eg-initial');
    var rateInput = root.querySelector('#eg-rate');
    var halfLifeInput = root.querySelector('#eg-half-life');
    var timeInput = root.querySelector('#eg-time');
    var result = root.querySelector('#eg-result');
    var error = root.querySelector('#eg-error');
    var status = root.querySelector('#eg-status');
    var visualEmpty = root.querySelector('#eg-visual-empty');
    var visualContent = root.querySelector('#eg-visual-content');
    var visualText = root.querySelector('#eg-visual-text');
    var visualBars = root.querySelector('#eg-visual-bars');
    if (!modeInput || !initialInput || !rateInput || !halfLifeInput || !timeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'eg-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'eg-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      var mode = modeInput.value;
      var initial = parseNumber(initialInput.value, 'initial amount');
      var time = parseNumber(timeInput.value, 'time');
      var rate = 0;
      var halfLife = 0;
      if (mode === 'half-life') {
        halfLife = parseNumber(halfLifeInput.value, 'half-life');
      } else {
        rate = parseNumber(rateInput.value, 'rate');
      }
      return { mode: mode, initial: initial, rate: rate, halfLife: halfLife, time: time };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (initialInput.value.trim() === '' || timeInput.value.trim() === '') {
        error.textContent = 'Enter the initial amount and the time first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (modeInput.value === 'half-life' && halfLifeInput.value.trim() === '') {
        error.textContent = 'Enter the half-life first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (modeInput.value !== 'half-life' && rateInput.value.trim() === '') {
        error.textContent = 'Enter the rate first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var values;
      try { values = readValues(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(values.mode, values.initial, values.rate, values.halfLife, values.time); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(exponentialVisual(values.mode, values.initial, values.rate, values.halfLife, values.time));
    }

    function clearAll() {
      initialInput.value = '';
      rateInput.value = '';
      halfLifeInput.value = '';
      timeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      initialInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(initialInput);
    bindKeys(rateInput);
    bindKeys(halfLifeInput);
    bindKeys(timeInput);
    modeInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#eg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#eg-clear').addEventListener('click', clearAll);
    root.querySelector('#eg-example').addEventListener('click', function () {
      modeInput.value = 'growth';
      initialInput.value = '1000';
      rateInput.value = '5';
      halfLifeInput.value = '';
      timeInput.value = '10';
      calculateNow();
    });
    root.querySelector('#eg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#eg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'exponential-growth-decay-modeler-half-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
