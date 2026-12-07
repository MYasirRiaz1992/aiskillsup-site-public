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

function dtiRatio(income, debts) {
  if (typeof income !== 'number' || isNaN(income) || !isFinite(income) || income <= 0) { throw new Error('Monthly income must be more than zero.'); }
  if (typeof debts !== 'number' || isNaN(debts) || !isFinite(debts) || debts < 0) { throw new Error('Monthly debt payments must be zero or more.'); }
  return debts / income * 100;
}

function resultText(income, debts) {
  var ratio = dtiRatio(income, debts);
  return 'Debt to income ratio ' + formatPlain(ratio, 2) + ' percent. Monthly income ' + formatMoney(income) + ', monthly debt payments ' + formatMoney(debts) + '.';
}

function toolVisual(income, debts) {
  var ratio;
  try { ratio = dtiRatio(income, debts); } catch (e) { return null; }
  var maxValue = Math.max(income, debts);
  return { text: 'Debt to income ratio ' + formatPlain(ratio, 2) + ' percent.', bars: [
    { label: 'Monthly income: ' + formatMoney(income), value: income, width: maxValue === 0 ? 0 : income / maxValue * 100 },
    { label: 'Monthly debt payments: ' + formatMoney(debts), value: debts, width: maxValue === 0 ? 0 : debts / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dtiRatio, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="debt-to-income-calculator"]');
    if (!root) { return; }
    var el_income = root.querySelector('#dti-income');
    var el_debts = root.querySelector('#dti-debts');
    var result = root.querySelector('#dti-result');
    var error = root.querySelector('#dti-error');
    var status = root.querySelector('#dti-status');
    var visualEmpty = root.querySelector('#dti-visual-empty');
    var visualContent = root.querySelector('#dti-visual-content');
    var visualText = root.querySelector('#dti-visual-text');
    var visualBars = root.querySelector('#dti-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_income || !el_debts) { return; }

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
        track.setAttribute('class', 'dti-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dti-visual-fill');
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
      if (el_income.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_income.value));
      if (el_debts.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_debts.value));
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
      el_income.value = '';
      el_debts.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_income.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_income);
    bindKeys(el_debts);

    root.querySelector('#dti-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dti-clear').addEventListener('click', clearAll);

    root.querySelector('#dti-example').addEventListener('click', function () {
      el_income.value = '5000';
      el_debts.value = '1500';
      calculateNow();
    });
    root.querySelector('#dti-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dti-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'debt-to-income-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
