(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function futureValueAnnual(contribution, years, annualReturnPercent) {
    if (!isValidNumber(contribution) || !isValidNumber(years) || !isValidNumber(annualReturnPercent)) { return null; }
    if (contribution <= 0 || contribution > 1000000) { return null; }
    if (years < 1 || years > 60) { return null; }
    if (annualReturnPercent < 0 || annualReturnPercent > 30) { return null; }
    var rate = annualReturnPercent / 100;
    var value = 0;
    if (rate === 0) {
      value = contribution * years;
    } else {
      value = contribution * ((Math.pow(1 + rate, years) - 1) / rate);
    }
    if (!isFinite(value) || value <= 0) { return null; }
    return value;
  }

  function calculateIra(contribution, years, annualReturnPercent, currentTaxPercent, retirementTaxPercent) {
    if (!isValidNumber(currentTaxPercent) || !isValidNumber(retirementTaxPercent)) { return null; }
    if (currentTaxPercent < 0 || currentTaxPercent > 90) { return null; }
    if (retirementTaxPercent < 0 || retirementTaxPercent > 90) { return null; }
    var futureValue = futureValueAnnual(contribution, years, annualReturnPercent);
    if (futureValue === null) { return null; }
    var taxPaidNow = contribution * years * (currentTaxPercent / 100);
    var taxAtWithdrawal = futureValue * (retirementTaxPercent / 100);
    var rothFinal = futureValue;
    var traditionalFinal = futureValue - taxAtWithdrawal;
    if (!isFinite(rothFinal) || !isFinite(traditionalFinal) || rothFinal <= 0 || traditionalFinal <= 0) { return null; }
    return {
      futureValue: futureValue,
      rothFinal: rothFinal,
      traditionalFinal: traditionalFinal,
      taxPaidNow: taxPaidNow,
      taxAtWithdrawal: taxAtWithdrawal
    };
  }

  function iraVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.rothFinal) || !isFinite(data.traditionalFinal)) { return null; }
    if (data.rothFinal <= 0 || data.traditionalFinal <= 0) { return null; }
    var larger = Math.max(data.rothFinal, data.traditionalFinal);
    return {
      rothPercent: (data.rothFinal / larger) * 100,
      traditionalPercent: (data.traditionalFinal / larger) * 100,
      text: 'Roth: ' + data.rothFinal.toFixed(2) + ', Traditional: ' + data.traditionalFinal.toFixed(2)
    };
  }

  function formatMoney(value) {
    return value.toFixed(2);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { futureValueAnnual: futureValueAnnual, calculateIra: calculateIra, iraVisual: iraVisual };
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
    var root = document.querySelector('[data-tool-shell="roth-ira-vs-traditional-ira-calculator"]');
    if (!root) { return; }
    var contributionInput = root.querySelector('#ira-contribution');
    var yearsInput = root.querySelector('#ira-years');
    var returnInput = root.querySelector('#ira-return');
    var currentTaxInput = root.querySelector('#ira-current-tax');
    var retirementTaxInput = root.querySelector('#ira-retirement-tax');
    var result = root.querySelector('#ira-result');
    var error = root.querySelector('#ira-error');
    var status = root.querySelector('#ira-status');
    var visualEmpty = root.querySelector('#ira-visual-empty');
    var visualContent = root.querySelector('#ira-visual-content');
    var visualText = root.querySelector('#ira-visual-text');
    var barRoth = root.querySelector('#ira-visual-bar-roth');
    var barTraditional = root.querySelector('#ira-visual-bar-traditional');
    if (!contributionInput || !yearsInput || !returnInput || !currentTaxInput || !retirementTaxInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !barRoth || !barTraditional) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      barRoth.style.width = data.rothPercent + '%';
      barTraditional.style.width = data.traditionalPercent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var data = calculateIra(Number(contributionInput.value), Number(yearsInput.value), Number(returnInput.value), Number(currentTaxInput.value), Number(retirementTaxInput.value));
      if (!data) {
        error.textContent = 'Enter a contribution above 0, years from 1 to 60, a return from 0 to 30 percent, and tax rates from 0 to 90 percent.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Roth final value ' + formatMoney(data.rothFinal) + '. Traditional final value ' + formatMoney(data.traditionalFinal) + '. Tax paid now for Roth ' + formatMoney(data.taxPaidNow) + ', tax at withdrawal for Traditional ' + formatMoney(data.taxAtWithdrawal) + '.';
      renderVisual(iraVisual(data));
    }
    root.querySelector('#ira-calculate').addEventListener('click', calculate);

    function clearAll() {
      contributionInput.value = '';
      yearsInput.value = '';
      returnInput.value = '';
      currentTaxInput.value = '';
      retirementTaxInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      contributionInput.focus();
    }
    root.querySelector('#ira-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.target && event.target.tagName === 'TEXTAREA') { return; }
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    contributionInput.addEventListener('keydown', onKey);
    yearsInput.addEventListener('keydown', onKey);
    returnInput.addEventListener('keydown', onKey);
    currentTaxInput.addEventListener('keydown', onKey);
    retirementTaxInput.addEventListener('keydown', onKey);

    root.querySelector('#ira-example').addEventListener('click', function () {
      contributionInput.value = '6000';
      yearsInput.value = '30';
      returnInput.value = '7';
      currentTaxInput.value = '22';
      retirementTaxInput.value = '15';
      calculate();
    });
    root.querySelector('#ira-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#ira-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'roth-ira-vs-traditional-ira-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
