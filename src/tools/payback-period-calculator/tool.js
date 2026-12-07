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

function paybackPeriod(cost, annual) {
  if (typeof cost !== 'number' || isNaN(cost) || !isFinite(cost) || cost <= 0) { throw new Error('Initial cost must be more than zero.'); }
  if (typeof annual !== 'number' || isNaN(annual) || !isFinite(annual) || annual <= 0) { throw new Error('Yearly cash inflow must be more than zero.'); }
  return cost / annual;
}

function resultText(cost, annual) {
  var years = paybackPeriod(cost, annual);
  return 'Payback period ' + formatPlain(years, 2) + ' years.';
}

function toolVisual(cost, annual) {
  var years;
  try { years = paybackPeriod(cost, annual); } catch (e) { return null; }
  var wholeYears = Math.ceil(years);
  var bars = [];
  for (var i = 1; i <= wholeYears; i++) {
    var recovered = Math.min(annual * i, cost);
    bars.push({ label: 'Year ' + i + ' recovered: ' + formatMoney(recovered), value: recovered, width: cost === 0 ? 0 : recovered / cost * 100 });
  }
  return { text: 'Payback period ' + formatPlain(years, 2) + ' years.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { paybackPeriod, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="payback-period-calculator"]');
    if (!root) { return; }
    var el_cost = root.querySelector('#pbp-cost');
    var el_annual = root.querySelector('#pbp-annual');
    var result = root.querySelector('#pbp-result');
    var error = root.querySelector('#pbp-error');
    var status = root.querySelector('#pbp-status');
    var visualEmpty = root.querySelector('#pbp-visual-empty');
    var visualContent = root.querySelector('#pbp-visual-content');
    var visualText = root.querySelector('#pbp-visual-text');
    var visualBars = root.querySelector('#pbp-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_cost || !el_annual) { return; }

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
        track.setAttribute('class', 'pbp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'pbp-visual-fill');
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
      if (el_cost.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_cost.value));
      if (el_annual.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_annual.value));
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
      el_cost.value = '';
      el_annual.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_cost.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_cost);
    bindKeys(el_annual);

    root.querySelector('#pbp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pbp-clear').addEventListener('click', clearAll);

    root.querySelector('#pbp-example').addEventListener('click', function () {
      el_cost.value = '10000';
      el_annual.value = '2500';
      calculateNow();
    });
    root.querySelector('#pbp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pbp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'payback-period-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
