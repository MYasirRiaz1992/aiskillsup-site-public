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

function recurringDepositValue(monthly, rate, years) {
  if (typeof monthly !== 'number' || isNaN(monthly) || !isFinite(monthly) || monthly <= 0) { throw new Error('Monthly deposit must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Interest rate must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  var months = years * 12;
  if (rate === 0) { return monthly * months; }
  var r = rate / 100 / 12;
  return monthly * (Math.pow(1 + r, months) - 1) / r;
}

function recurringDepositAt(monthly, rate, year) {
  if (rate === 0) { return monthly * year * 12; }
  var r = rate / 100 / 12;
  return monthly * (Math.pow(1 + r, year * 12) - 1) / r;
}

function resultText(monthly, rate, years) {
  var value = recurringDepositValue(monthly, rate, years);
  var deposits = monthly * years * 12;
  return 'Maturity value ' + formatMoney(value) + '. Total deposits ' + formatMoney(deposits) + ', interest earned ' + formatMoney(value - deposits) + '.';
}

function toolVisual(monthly, rate, years) {
  var value;
  try { value = recurringDepositValue(monthly, rate, years); } catch (e) { return null; }
  var marks = [1, 3, 5];
  var bars = [];
  var i;
  for (i = 0; i < marks.length; i++) {
    var cappedYear = marks[i] > years ? years : marks[i];
    var atYear = recurringDepositAt(monthly, rate, cappedYear);
    bars.push({ label: 'Year ' + marks[i] + ': ' + formatMoney(atYear), value: atYear, width: value === 0 ? 0 : atYear / value * 100 });
  }
  return { text: 'Maturity value ' + formatMoney(value) + '.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { recurringDepositValue, recurringDepositAt, resultText, toolVisual, formatMoney };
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
    var root = document.querySelector('[data-tool-shell="recurring-deposit-calculator"]');
    if (!root) { return; }
    var el_monthly = root.querySelector('#rd-monthly');
    var el_rate = root.querySelector('#rd-rate');
    var el_years = root.querySelector('#rd-years');
    var result = root.querySelector('#rd-result');
    var error = root.querySelector('#rd-error');
    var status = root.querySelector('#rd-status');
    var visualEmpty = root.querySelector('#rd-visual-empty');
    var visualContent = root.querySelector('#rd-visual-content');
    var visualText = root.querySelector('#rd-visual-text');
    var visualBars = root.querySelector('#rd-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_monthly || !el_rate || !el_years) { return; }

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
        track.setAttribute('class', 'rd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'rd-visual-fill');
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
      if (el_monthly.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_monthly.value));
      if (el_rate.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_rate.value));
      if (el_years.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_years.value));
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
      el_monthly.value = '';
      el_rate.value = '';
      el_years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_monthly.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_monthly);
    bindKeys(el_rate);
    bindKeys(el_years);

    root.querySelector('#rd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#rd-clear').addEventListener('click', clearAll);

    root.querySelector('#rd-example').addEventListener('click', function () {
      el_monthly.value = '5000';
      el_rate.value = '6';
      el_years.value = '5';
      calculateNow();
    });
    root.querySelector('#rd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'recurring-deposit-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
