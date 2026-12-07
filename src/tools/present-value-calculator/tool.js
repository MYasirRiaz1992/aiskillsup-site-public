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

function presentValue(future, rate, years) {
  if (typeof future !== 'number' || isNaN(future) || !isFinite(future) || future <= 0) { throw new Error('Future value must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Interest rate must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  return future / Math.pow(1 + rate / 100, years);
}

function resultText(future, rate, years) {
  var value = presentValue(future, rate, years);
  return 'Present value ' + formatMoney(value) + '. Discount ' + formatMoney(future - value) + '.';
}

function toolVisual(future, rate, years) {
  var value;
  try { value = presentValue(future, rate, years); } catch (e) { return null; }
  var maxValue = Math.max(value, future);
  return { text: 'Present value ' + formatMoney(value) + '.', bars: [
    { label: 'Present value: ' + formatMoney(value), value: value, width: maxValue === 0 ? 0 : value / maxValue * 100 },
    { label: 'Future value: ' + formatMoney(future), value: future, width: maxValue === 0 ? 0 : future / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { presentValue, resultText, toolVisual, formatMoney };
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
    var root = document.querySelector('[data-tool-shell="present-value-calculator"]');
    if (!root) { return; }
    var el_future = root.querySelector('#pv-future');
    var el_rate = root.querySelector('#pv-rate');
    var el_years = root.querySelector('#pv-years');
    var result = root.querySelector('#pv-result');
    var error = root.querySelector('#pv-error');
    var status = root.querySelector('#pv-status');
    var visualEmpty = root.querySelector('#pv-visual-empty');
    var visualContent = root.querySelector('#pv-visual-content');
    var visualText = root.querySelector('#pv-visual-text');
    var visualBars = root.querySelector('#pv-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_future || !el_rate || !el_years) { return; }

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
        track.setAttribute('class', 'pv-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'pv-visual-fill');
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
      if (el_future.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_future.value));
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
      el_future.value = '';
      el_rate.value = '';
      el_years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_future.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_future);
    bindKeys(el_rate);
    bindKeys(el_years);

    root.querySelector('#pv-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pv-clear').addEventListener('click', clearAll);

    root.querySelector('#pv-example').addEventListener('click', function () {
      el_future.value = '2000';
      el_rate.value = '5';
      el_years.value = '5';
      calculateNow();
    });
    root.querySelector('#pv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'present-value-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
