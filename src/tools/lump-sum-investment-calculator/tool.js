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

function lumpSumValue(amount, rate, years) {
  if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount <= 0) { throw new Error('Lump sum amount must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Annual return must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  return amount * Math.pow(1 + rate / 100, years);
}

function resultText(amount, rate, years) {
  var value = lumpSumValue(amount, rate, years);
  return 'Final value ' + formatMoney(value) + '. Growth ' + formatMoney(value - amount) + '.';
}

function toolVisual(amount, rate, years) {
  var value;
  try { value = lumpSumValue(amount, rate, years); } catch (e) { return null; }
  var marks = [5, 10, 15, 20];
  var bars = [];
  var i;
  for (i = 0; i < marks.length; i++) {
    var cappedYear = marks[i] > years ? years : marks[i];
    var atYear = lumpSumValue(amount, rate, cappedYear);
    bars.push({ label: 'Year ' + marks[i] + ': ' + formatMoney(atYear), value: atYear, width: value === 0 ? 0 : atYear / value * 100 });
  }
  return { text: 'Final value ' + formatMoney(value) + '. Growth ' + formatMoney(value - amount) + '.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lumpSumValue, resultText, toolVisual, formatMoney };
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
    var root = document.querySelector('[data-tool-shell="lump-sum-investment-calculator"]');
    if (!root) { return; }
    var el_amount = root.querySelector('#lsi-amount');
    var el_rate = root.querySelector('#lsi-rate');
    var el_years = root.querySelector('#lsi-years');
    var result = root.querySelector('#lsi-result');
    var error = root.querySelector('#lsi-error');
    var status = root.querySelector('#lsi-status');
    var visualEmpty = root.querySelector('#lsi-visual-empty');
    var visualContent = root.querySelector('#lsi-visual-content');
    var visualText = root.querySelector('#lsi-visual-text');
    var visualBars = root.querySelector('#lsi-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_amount || !el_rate || !el_years) { return; }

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
        track.setAttribute('class', 'lsi-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lsi-visual-fill');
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
      if (el_amount.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_amount.value));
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
      el_amount.value = '';
      el_rate.value = '';
      el_years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_amount.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_amount);
    bindKeys(el_rate);
    bindKeys(el_years);

    root.querySelector('#lsi-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lsi-clear').addEventListener('click', clearAll);

    root.querySelector('#lsi-example').addEventListener('click', function () {
      el_amount.value = '50000';
      el_rate.value = '7';
      el_years.value = '20';
      calculateNow();
    });
    root.querySelector('#lsi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lsi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'lump-sum-investment-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
