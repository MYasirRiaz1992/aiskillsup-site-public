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

function inflationValue(amount, rate, years) {
  if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount <= 0) { throw new Error('Amount must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Inflation rate must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years < 0) { throw new Error('Years must be zero or more.'); }
  var factor = Math.pow(1 + rate / 100, years);
  return { futureCost: amount * factor, buyingPower: amount / factor };
}

function resultText(amount, rate, years) {
  var out = inflationValue(amount, rate, years);
  return 'In ' + years + ' years ' + formatMoney(amount) + ' will cost about ' + formatMoney(out.futureCost) + ', and ' + formatMoney(amount) + ' will buy what ' + formatMoney(out.buyingPower) + ' buys today.';
}

function toolVisual(amount, rate, years) {
  var out;
  try { out = inflationValue(amount, rate, years); } catch (e) { return null; }
  var half = inflationValue(amount, rate, years / 2);
  var bars = [
    { label: 'Today: ' + formatMoney(amount), value: amount, width: 100 },
    { label: 'After ' + formatPlain(years / 2, 1) + ' years: ' + formatMoney(half.buyingPower), value: half.buyingPower, width: amount === 0 ? 0 : half.buyingPower / amount * 100 },
    { label: 'After ' + years + ' years: ' + formatMoney(out.buyingPower), value: out.buyingPower, width: amount === 0 ? 0 : out.buyingPower / amount * 100 }
  ];
  return { text: 'In ' + years + ' years, ' + formatMoney(amount) + ' will buy what ' + formatMoney(out.buyingPower) + ' buys today.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { inflationValue, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="inflation-calculator"]');
    if (!root) { return; }
    var el_amount = root.querySelector('#inf-amount');
    var el_rate = root.querySelector('#inf-rate');
    var el_years = root.querySelector('#inf-years');
    var result = root.querySelector('#inf-result');
    var error = root.querySelector('#inf-error');
    var status = root.querySelector('#inf-status');
    var visualEmpty = root.querySelector('#inf-visual-empty');
    var visualContent = root.querySelector('#inf-visual-content');
    var visualText = root.querySelector('#inf-visual-text');
    var visualBars = root.querySelector('#inf-visual-bars');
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
        track.setAttribute('class', 'inf-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'inf-visual-fill');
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

    root.querySelector('#inf-calculate').addEventListener('click', calculateNow);
    root.querySelector('#inf-clear').addEventListener('click', clearAll);

    root.querySelector('#inf-example').addEventListener('click', function () {
      el_amount.value = '1000';
      el_rate.value = '3';
      el_years.value = '10';
      calculateNow();
    });
    root.querySelector('#inf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#inf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'inflation-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
