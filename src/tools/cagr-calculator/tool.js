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

function cagr(start, end, years) {
  if (typeof start !== 'number' || isNaN(start) || !isFinite(start) || start <= 0) { throw new Error('Starting value must be more than zero.'); }
  if (typeof end !== 'number' || isNaN(end) || !isFinite(end) || end <= 0) { throw new Error('Ending value must be more than zero.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  return (Math.pow(end / start, 1 / years) - 1) * 100;
}

function resultText(start, end, years) {
  var value = cagr(start, end, years);
  return 'CAGR ' + formatPlain(value, 2) + ' percent a year.';
}

function toolVisual(start, end, years) {
  var value;
  try { value = cagr(start, end, years); } catch (e) { return null; }
  var maxValue = Math.max(start, end);
  return { text: 'CAGR ' + formatPlain(value, 2) + ' percent a year.', bars: [
    { label: 'Starting value: ' + formatMoney(start), value: start, width: maxValue === 0 ? 0 : start / maxValue * 100 },
    { label: 'Ending value: ' + formatMoney(end), value: end, width: maxValue === 0 ? 0 : end / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cagr, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="cagr-calculator"]');
    if (!root) { return; }
    var el_start = root.querySelector('#cagr-start');
    var el_end = root.querySelector('#cagr-end');
    var el_years = root.querySelector('#cagr-years');
    var result = root.querySelector('#cagr-result');
    var error = root.querySelector('#cagr-error');
    var status = root.querySelector('#cagr-status');
    var visualEmpty = root.querySelector('#cagr-visual-empty');
    var visualContent = root.querySelector('#cagr-visual-content');
    var visualText = root.querySelector('#cagr-visual-text');
    var visualBars = root.querySelector('#cagr-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_start || !el_end || !el_years) { return; }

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
        track.setAttribute('class', 'cagr-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cagr-visual-fill');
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
      if (el_start.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_start.value));
      if (el_end.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_end.value));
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
      el_start.value = '';
      el_end.value = '';
      el_years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_start.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_start);
    bindKeys(el_end);
    bindKeys(el_years);

    root.querySelector('#cagr-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cagr-clear').addEventListener('click', clearAll);

    root.querySelector('#cagr-example').addEventListener('click', function () {
      el_start.value = '10000';
      el_end.value = '20000';
      el_years.value = '5';
      calculateNow();
    });
    root.querySelector('#cagr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cagr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cagr-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
