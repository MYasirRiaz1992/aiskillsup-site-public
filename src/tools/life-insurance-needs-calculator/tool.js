(function () {
  'use strict';

  function parseMoney(value, label) {
    if (value === '' || value === null || value === undefined) {
      throw new Error('Enter a value for ' + label + '.');
    }
    var n = Number(value);
    if (!isFinite(n)) { throw new Error(label + ' must be a number.'); }
    if (n < 0) { throw new Error(label + ' cannot be less than zero.'); }
    return n;
  }

  function parseMultiplier(value) {
    if (value === '' || value === null || value === undefined) {
      throw new Error('Enter the income multiplier.');
    }
    var n = Number(value);
    if (!isFinite(n)) { throw new Error('Income multiplier must be a number.'); }
    if (n <= 0) { throw new Error('Income multiplier must be more than zero.'); }
    return n;
  }

  function calcLifeInsurance(income, multiplier, debts, existingCover) {
    var inc = parseMoney(income, 'Annual income');
    var mult = parseMultiplier(multiplier);
    var debtsAmount = parseMoney(debts, 'Debts to pay off');
    var existing = parseMoney(existingCover, 'Existing cover');
    var baseCover = inc * mult;
    var needed = baseCover + debtsAmount - existing;
    if (needed < 0) { needed = 0; }
    return { baseCover: baseCover, needed: needed };
  }

  function formatMoney(amount) {
    var parts = amount.toFixed(2).split('.');
    var whole = parts[0];
    var grouped = '';
    while (whole.length > 3) {
      grouped = ',' + whole.slice(-3) + grouped;
      whole = whole.slice(0, -3);
    }
    grouped = whole + grouped;
    return '$' + grouped + '.' + parts[1];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcLifeInsurance: calcLifeInsurance, formatMoney: formatMoney, parseMoney: parseMoney, parseMultiplier: parseMultiplier };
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
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="life-insurance-needs-calculator"]');
    if (!root) { return; }
    var income = root.querySelector('#li-income');
    var multiplier = root.querySelector('#li-multiplier');
    var debts = root.querySelector('#li-debts');
    var existing = root.querySelector('#li-existing');
    var result = root.querySelector('#li-result');
    var error = root.querySelector('#li-error');
    var status = root.querySelector('#li-status');
    if (!income || !multiplier || !debts || !existing || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcLifeInsurance(income.value, multiplier.value, debts.value, existing.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var lines = [];
      lines.push('Cover from income: ' + formatMoney(out.baseCover) + '.');
      lines.push('Cover needed after debts and existing cover: ' + formatMoney(out.needed) + '.');
      result.textContent = lines.join('\n');
      status.textContent = 'Life insurance need calculated.';
    }

    function clearAll() {
      income.value = '';
      multiplier.value = '';
      debts.value = '';
      existing.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      income.focus();
    }

    income.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#li-calc').addEventListener('click', calcNow);
    root.querySelector('#li-clear').addEventListener('click', clearAll);
    root.querySelector('#li-example').addEventListener('click', function () {
      income.value = '60000';
      multiplier.value = '10';
      debts.value = '0';
      existing.value = '0';
      calcNow();
    });
    root.querySelector('#li-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#li-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'life-insurance-needs-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
