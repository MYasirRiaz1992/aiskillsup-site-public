(function () {
  'use strict';

function formatMoney(value) {
  var rounded = Math.round(value * 100) / 100;
  var parts = rounded.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function formatPlain(value, decimals) {
  var factor = Math.pow(10, decimals);
  var rounded = Math.round(value * factor) / factor;
  var parts = rounded.toFixed(decimals).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function checkNumber(value, message) {
  if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { throw new Error(message); }
}

var FREQUENCY = { yearly: 1, halfyearly: 2, quarterly: 4, monthly: 12 };

function savingsValue(principal, rate, years, frequency) {
  if (typeof principal !== 'number' || isNaN(principal) || !isFinite(principal) || principal <= 0) { throw new Error('Starting deposit must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Interest rate must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  if (!FREQUENCY[frequency]) { throw new Error('Choose a compounding frequency.'); }
  var n = FREQUENCY[frequency];
  return principal * Math.pow(1 + rate / 100 / n, n * years);
}

function resultText(principal, rate, years, frequency) {
  var finalValue = savingsValue(principal, rate, years, frequency);
  return 'Final amount ' + formatMoney(finalValue) + ', interest earned ' + formatMoney(finalValue - principal) + '.';
}

function toolVisual(principal, rate, years, frequency) {
  var finalValue;
  try { finalValue = savingsValue(principal, rate, years, frequency); } catch (e) { return null; }
  var marks = [1, 5, 10];
  var bars = [];
  var i;
  for (i = 0; i < marks.length; i++) {
    var cappedYear = marks[i] > years ? years : marks[i];
    var value = savingsValue(principal, rate, cappedYear, frequency);
    bars.push({ label: 'Year ' + marks[i] + ': ' + formatMoney(value), value: value, width: finalValue === 0 ? 0 : value / finalValue * 100 });
  }
  bars.push({ label: 'Final year ' + years + ': ' + formatMoney(finalValue), value: finalValue, width: 100 });
  return { text: 'Final amount ' + formatMoney(finalValue) + ', interest earned ' + formatMoney(finalValue - principal) + '.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FREQUENCY, savingsValue, resultText, toolVisual, formatMoney };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function parseList(text) {
    var parts = text.split(',');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item === '') { continue; }
      var num = Number(item);
      if (isNaN(num) || !isFinite(num)) { throw new Error('Cash flows must be numbers separated by commas.'); }
      out.push(num);
    }
    if (out.length === 0) { throw new Error('Enter at least one cash flow.'); }
    return out;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="savings-calculator"]');
    if (!root) { return; }
    var el_principal = root.querySelector('#sav-principal');
    var el_rate = root.querySelector('#sav-rate');
    var el_years = root.querySelector('#sav-years');
    var el_frequency = root.querySelector('#sav-frequency');
    var result = root.querySelector('#sav-result');
    var error = root.querySelector('#sav-error');
    var status = root.querySelector('#sav-status');
    var visualEmpty = root.querySelector('#sav-visual-empty');
    var visualContent = root.querySelector('#sav-visual-content');
    var visualText = root.querySelector('#sav-visual-text');
    var visualBars = root.querySelector('#sav-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_principal || !el_rate || !el_years || !el_frequency) { return; }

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
        track.setAttribute('class', 'sav-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sav-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values = [];
      if (el_principal.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_principal.value));
      if (el_rate.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_rate.value));
      if (el_years.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_years.value));
      values.push(el_frequency.value);
      var text;
      var visualData;
      try {
        text = resultText.apply(null, values);
        visualData = toolVisual.apply(null, values);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(visualData);
    }

    function clearAll() {
      el_principal.value = '';
      el_rate.value = '';
      el_years.value = '';
      el_frequency.value = 'yearly';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_principal.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_principal);
    bindKeys(el_rate);
    bindKeys(el_years);
    bindKeys(el_frequency);

    root.querySelector('#sav-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sav-clear').addEventListener('click', clearAll);

    root.querySelector('#sav-example').addEventListener('click', function () {
      el_principal.value = '1000';
      el_rate.value = '5';
      el_years.value = '10';
      el_frequency.value = 'yearly';
      calculateNow();
    });
    root.querySelector('#sav-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sav-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'savings-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
