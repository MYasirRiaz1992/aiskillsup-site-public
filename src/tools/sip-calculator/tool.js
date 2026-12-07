(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function formatAmount(value) {
    return Math.round(value).toLocaleString('en-US');
  }

  function calculateSip(monthly, annualRate, years) {
    if (!isValidNumber(monthly) || !isValidNumber(annualRate) || !isValidNumber(years)) { return null; }
    if (monthly <= 0 || monthly > 100000000) { return null; }
    if (annualRate < 0 || annualRate > 100) { return null; }
    if (years <= 0 || years > 50) { return null; }
    var months = Math.round(years * 12);
    if (months < 1) { return null; }
    var i = annualRate / 100 / 12;
    var futureValue;
    if (i === 0) {
      futureValue = monthly * months;
    } else {
      var growth = Math.pow(1 + i, months);
      futureValue = monthly * ((growth - 1) / i) * (1 + i);
    }
    if (!isFinite(futureValue)) { return null; }
    var invested = monthly * months;
    return { monthly: monthly, annualRate: annualRate, years: years, months: months, invested: invested, futureValue: futureValue, returns: futureValue - invested };
  }

  function sipVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.futureValue) || data.futureValue <= 0) { return null; }
    var investedPercent = (data.invested / data.futureValue) * 100;
    if (investedPercent < 0) { investedPercent = 0; }
    if (investedPercent > 100) { investedPercent = 100; }
    return {
      investedPercent: investedPercent,
      finalPercent: 100,
      investedLabel: 'Total invested: ' + formatAmount(data.invested),
      finalLabel: 'Final value: ' + formatAmount(data.futureValue),
      text: 'Invested ' + formatAmount(data.invested) + ', returns ' + formatAmount(data.returns) + ', final ' + formatAmount(data.futureValue)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateSip: calculateSip, sipVisual: sipVisual, formatAmount: formatAmount };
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
    var root = document.querySelector('[data-tool-shell="sip-calculator"]');
    if (!root) { return; }
    var monthlyInput = root.querySelector('#sip-monthly');
    var returnInput = root.querySelector('#sip-return');
    var yearsInput = root.querySelector('#sip-years');
    var result = root.querySelector('#sip-result');
    var error = root.querySelector('#sip-error');
    var status = root.querySelector('#sip-status');
    var visualEmpty = root.querySelector('#sip-visual-empty');
    var visualContent = root.querySelector('#sip-visual-content');
    var visualText = root.querySelector('#sip-visual-text');
    var investedFill = root.querySelector('#sip-visual-invested-fill');
    var investedLabel = root.querySelector('#sip-visual-invested-label');
    var finalFill = root.querySelector('#sip-visual-final-fill');
    var finalLabel = root.querySelector('#sip-visual-final-label');
    if (!monthlyInput || !returnInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !investedFill || !investedLabel || !finalFill || !finalLabel) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      investedFill.style.width = data.investedPercent + '%';
      investedLabel.textContent = data.investedLabel;
      finalFill.style.width = data.finalPercent + '%';
      finalLabel.textContent = data.finalLabel;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var data = calculateSip(Number(monthlyInput.value), Number(returnInput.value), Number(yearsInput.value));
      if (!data) {
        error.textContent = 'Enter a monthly investment above 0, an annual return from 0 to 100, and years from 1 to 50.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Future value: ' + formatAmount(data.futureValue) + '. Total invested: ' + formatAmount(data.invested) + '. Returns: ' + formatAmount(data.returns) + '.';
      renderVisual(sipVisual(data));
    }
    root.querySelector('#sip-calculate').addEventListener('click', calculate);

    function clearAll() {
      monthlyInput.value = '';
      returnInput.value = '';
      yearsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      monthlyInput.focus();
    }
    root.querySelector('#sip-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    monthlyInput.addEventListener('keydown', onKey);
    returnInput.addEventListener('keydown', onKey);
    yearsInput.addEventListener('keydown', onKey);

    root.querySelector('#sip-example').addEventListener('click', function () {
      monthlyInput.value = '5000';
      returnInput.value = '12';
      yearsInput.value = '10';
      calculate();
    });
    root.querySelector('#sip-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#sip-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'sip-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
