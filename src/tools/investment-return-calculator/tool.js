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

function investmentReturn(start, end, years) {
  if (typeof start !== 'number' || isNaN(start) || !isFinite(start) || start <= 0) { throw new Error('Starting value must be more than zero.'); }
  if (typeof end !== 'number' || isNaN(end) || !isFinite(end) || end < 0) { throw new Error('Ending value must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  var total = (end - start) / start * 100;
  var annual = (Math.pow(end / start, 1 / years) - 1) * 100;
  return { total: total, annual: annual };
}

function resultText(start, end, years) {
  var out = investmentReturn(start, end, years);
  return 'Total return ' + formatPlain(out.total, 2) + ' percent, annualised return ' + formatPlain(out.annual, 2) + ' percent.';
}

function toolVisual(start, end, years) {
  var out;
  try { out = investmentReturn(start, end, years); } catch (e) { return null; }
  var maxValue = Math.max(start, end);
  return { text: 'Total return ' + formatPlain(out.total, 2) + ' percent, annualised return ' + formatPlain(out.annual, 2) + ' percent.', bars: [
    { label: 'Starting value: ' + formatMoney(start), value: start, width: maxValue === 0 ? 0 : start / maxValue * 100 },
    { label: 'Ending value: ' + formatMoney(end), value: end, width: maxValue === 0 ? 0 : end / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { investmentReturn, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="investment-return-calculator"]');
    if (!root) { return; }
    var el_start = root.querySelector('#inv-start');
    var el_end = root.querySelector('#inv-end');
    var el_years = root.querySelector('#inv-years');
    var result = root.querySelector('#inv-result');
    var error = root.querySelector('#inv-error');
    var status = root.querySelector('#inv-status');
    var visualEmpty = root.querySelector('#inv-visual-empty');
    var visualContent = root.querySelector('#inv-visual-content');
    var visualText = root.querySelector('#inv-visual-text');
    var visualBars = root.querySelector('#inv-visual-bars');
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
        track.setAttribute('class', 'inv-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'inv-visual-fill');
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

    root.querySelector('#inv-calculate').addEventListener('click', calculateNow);
    root.querySelector('#inv-clear').addEventListener('click', clearAll);

    root.querySelector('#inv-example').addEventListener('click', function () {
      el_start.value = '10000';
      el_end.value = '15000';
      el_years.value = '5';
      calculateNow();
    });
    root.querySelector('#inv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#inv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'investment-return-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
