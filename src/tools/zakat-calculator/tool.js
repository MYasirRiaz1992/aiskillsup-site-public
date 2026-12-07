(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function formatAmount(value) {
    return Math.round(value).toLocaleString('en-US');
  }

  function toAmount(value) {
    if (value === '' || value === null || typeof value === 'undefined') { return 0; }
    var number = Number(value);
    if (!isFinite(number) || number < 0 || number > 100000000000) { return null; }
    return number;
  }

  function calculateZakat(values) {
    if (!values || typeof values !== 'object') { return null; }
    var cash = toAmount(values.cash);
    var bank = toAmount(values.bank);
    var gold = toAmount(values.gold);
    var silver = toAmount(values.silver);
    var investments = toAmount(values.investments);
    var debts = toAmount(values.debts);
    var nisab = toAmount(values.nisab);
    if (cash === null || bank === null || gold === null || silver === null || investments === null || debts === null || nisab === null) { return null; }
    var total = cash + bank + gold + silver + investments;
    var net = total - debts;
    if (net < 0) { net = 0; }
    var belowNisab = nisab > 0 && net < nisab;
    var zakat = 0;
    if (!belowNisab && net > 0) {
      zakat = net * 0.025;
    }
    if (net === 0) { belowNisab = nisab > 0; }
    return { total: total, debts: debts, net: net, nisab: nisab, zakat: zakat, belowNisab: belowNisab };
  }

  function zakatVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.total) || data.total <= 0) { return null; }
    var zakatPercent = (data.zakat / data.total) * 100;
    if (zakatPercent < 0) { zakatPercent = 0; }
    if (zakatPercent > 100) { zakatPercent = 100; }
    var text;
    if (data.net === 0) {
      text = 'Zakat due: 0. Net wealth is 0, so no zakat is due.';
    } else if (data.belowNisab) {
      text = 'Zakat due: 0. Net wealth ' + formatAmount(data.net) + ' is below the nisab of ' + formatAmount(data.nisab) + ', so no zakat is due.';
    } else {
      text = 'Zakat due: ' + formatAmount(data.zakat) + ' (2.5 percent of ' + formatAmount(data.net) + ')';
    }
    return {
      wealthPercent: 100,
      zakatPercent: zakatPercent,
      wealthLabel: 'Total wealth: ' + formatAmount(data.total),
      zakatLabel: 'Zakat due: ' + formatAmount(data.zakat),
      text: text
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateZakat: calculateZakat, zakatVisual: zakatVisual, formatAmount: formatAmount };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="zakat-calculator"]');
    if (!root) { return; }
    var cashInput = root.querySelector('#zk-cash');
    var bankInput = root.querySelector('#zk-bank');
    var goldInput = root.querySelector('#zk-gold');
    var silverInput = root.querySelector('#zk-silver');
    var investmentsInput = root.querySelector('#zk-investments');
    var debtsInput = root.querySelector('#zk-debts');
    var nisabInput = root.querySelector('#zk-nisab');
    var result = root.querySelector('#zk-result');
    var error = root.querySelector('#zk-error');
    var status = root.querySelector('#zk-status');
    var visualEmpty = root.querySelector('#zk-visual-empty');
    var visualContent = root.querySelector('#zk-visual-content');
    var visualText = root.querySelector('#zk-visual-text');
    var wealthFill = root.querySelector('#zk-visual-wealth-fill');
    var wealthLabel = root.querySelector('#zk-visual-wealth-label');
    var zakatFill = root.querySelector('#zk-visual-zakat-fill');
    var zakatLabel = root.querySelector('#zk-visual-zakat-label');
    if (!cashInput || !bankInput || !goldInput || !silverInput || !investmentsInput || !debtsInput || !nisabInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !wealthFill || !wealthLabel || !zakatFill || !zakatLabel) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      wealthFill.style.width = data.wealthPercent + '%';
      wealthLabel.textContent = data.wealthLabel;
      zakatFill.style.width = data.zakatPercent + '%';
      zakatLabel.textContent = data.zakatLabel;
    }

    function allEmpty() {
      return cashInput.value.trim() === '' && bankInput.value.trim() === '' && goldInput.value.trim() === '' && silverInput.value.trim() === '' && investmentsInput.value.trim() === '' && debtsInput.value.trim() === '' && nisabInput.value.trim() === '';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      if (allEmpty()) {
        error.textContent = 'Enter at least one amount first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var data = calculateZakat({ cash: cashInput.value, bank: bankInput.value, gold: goldInput.value, silver: silverInput.value, investments: investmentsInput.value, debts: debtsInput.value, nisab: nisabInput.value });
      if (!data) {
        error.textContent = 'All amounts must be 0 or more. Check your numbers and try again.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var visual = zakatVisual(data);
      if (data.net === 0) {
        result.textContent = 'Total wealth: ' + formatAmount(data.total) + '. Debts: ' + formatAmount(data.debts) + '. Net wealth: 0, so no zakat is due.';
      } else if (data.belowNisab) {
        result.textContent = 'Total wealth: ' + formatAmount(data.total) + '. Debts: ' + formatAmount(data.debts) + '. Net wealth: ' + formatAmount(data.net) + '. This is below the nisab of ' + formatAmount(data.nisab) + ', so no zakat is due.';
      } else {
        result.textContent = 'Total wealth: ' + formatAmount(data.total) + '. Debts: ' + formatAmount(data.debts) + '. Net wealth: ' + formatAmount(data.net) + '. Zakat due: ' + formatAmount(data.zakat) + '.';
      }
      renderVisual(visual);
    }
    root.querySelector('#zk-calculate').addEventListener('click', calculate);

    function clearAll() {
      cashInput.value = '';
      bankInput.value = '';
      goldInput.value = '';
      silverInput.value = '';
      investmentsInput.value = '';
      debtsInput.value = '';
      nisabInput.value = '0';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      cashInput.focus();
    }
    root.querySelector('#zk-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    cashInput.addEventListener('keydown', onKey);
    bankInput.addEventListener('keydown', onKey);
    goldInput.addEventListener('keydown', onKey);
    silverInput.addEventListener('keydown', onKey);
    investmentsInput.addEventListener('keydown', onKey);
    debtsInput.addEventListener('keydown', onKey);
    nisabInput.addEventListener('keydown', onKey);

    root.querySelector('#zk-example').addEventListener('click', function () {
      cashInput.value = '20000';
      bankInput.value = '50000';
      goldInput.value = '20000';
      silverInput.value = '5000';
      investmentsInput.value = '5000';
      debtsInput.value = '0';
      nisabInput.value = '0';
      calculate();
    });
    root.querySelector('#zk-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#zk-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'zakat-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
