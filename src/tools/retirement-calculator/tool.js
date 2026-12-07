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

function retirementValue(monthly, rate, years) {
  if (typeof monthly !== 'number' || isNaN(monthly) || !isFinite(monthly) || monthly <= 0) { throw new Error('Monthly contribution must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Annual return must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  var months = years * 12;
  if (rate === 0) { return monthly * months; }
  var r = rate / 100 / 12;
  return monthly * (Math.pow(1 + r, months) - 1) / r;
}

function retirementAt(monthly, rate, year) {
  if (rate === 0) { return monthly * year * 12; }
  var r = rate / 100 / 12;
  return monthly * (Math.pow(1 + r, year * 12) - 1) / r;
}

function resultText(monthly, rate, years) {
  var finalValue = retirementValue(monthly, rate, years);
  var contributions = monthly * years * 12;
  return 'Final value ' + formatMoney(finalValue) + '. Total contributions ' + formatMoney(contributions) + ', growth ' + formatMoney(finalValue - contributions) + '.';
}

function toolVisual(monthly, rate, years) {
  var finalValue;
  try { finalValue = retirementValue(monthly, rate, years); } catch (e) { return null; }
  var marks = [10, 20, 30];
  var bars = [];
  var i;
  for (i = 0; i < marks.length; i++) {
    var cappedYear = marks[i] > years ? years : marks[i];
    var value = retirementAt(monthly, rate, cappedYear);
    bars.push({ label: 'Year ' + marks[i] + ': ' + formatMoney(value), value: value, width: finalValue === 0 ? 0 : value / finalValue * 100 });
  }
  return { text: 'Final value ' + formatMoney(finalValue) + '. Total contributions ' + formatMoney(monthly * years * 12) + '.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { retirementValue, retirementAt, resultText, toolVisual, formatMoney };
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
    var root = document.querySelector('[data-tool-shell="retirement-calculator"]');
    if (!root) { return; }
    var el_monthly = root.querySelector('#ret-monthly');
    var el_rate = root.querySelector('#ret-rate');
    var el_years = root.querySelector('#ret-years');
    var result = root.querySelector('#ret-result');
    var error = root.querySelector('#ret-error');
    var status = root.querySelector('#ret-status');
    var visualEmpty = root.querySelector('#ret-visual-empty');
    var visualContent = root.querySelector('#ret-visual-content');
    var visualText = root.querySelector('#ret-visual-text');
    var visualBars = root.querySelector('#ret-visual-bars');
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
        track.setAttribute('class', 'ret-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ret-visual-fill');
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

    root.querySelector('#ret-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ret-clear').addEventListener('click', clearAll);

    root.querySelector('#ret-example').addEventListener('click', function () {
      el_monthly.value = '500';
      el_rate.value = '7';
      el_years.value = '30';
      calculateNow();
    });
    root.querySelector('#ret-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ret-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'retirement-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
