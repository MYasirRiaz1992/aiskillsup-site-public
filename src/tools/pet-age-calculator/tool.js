(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function calculatePetAge(petType, years, months) {
    if (petType !== 'dog' && petType !== 'cat') { return null; }
    if (!isValidNumber(years) || !isValidNumber(months)) { return null; }
    if (years < 0 || years > 30) { return null; }
    if (months < 0 || months > 11) { return null; }
    var totalYears = years + months / 12;
    if (totalYears <= 0 || totalYears > 30) { return null; }
    var humanYears = 0;
    if (petType === 'dog') {
      if (totalYears <= 2) {
        humanYears = totalYears * 10.5;
      } else {
        humanYears = 21 + (totalYears - 2) * 4;
      }
    } else {
      if (totalYears <= 1) {
        humanYears = totalYears * 15;
      } else if (totalYears <= 2) {
        humanYears = 15 + (totalYears - 1) * 9;
      } else {
        humanYears = 24 + (totalYears - 2) * 4;
      }
    }
    if (!isFinite(humanYears)) { return null; }
    return { petType: petType, petYears: totalYears, humanYears: humanYears };
  }

  function petAgeVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.humanYears) || data.humanYears <= 0) { return null; }
    var percent = (data.humanYears / 100) * 100;
    if (percent < 0) { percent = 0; }
    if (percent > 100) { percent = 100; }
    return {
      percent: percent,
      text: 'Your pet is ' + data.humanYears.toFixed(1) + ' in human years'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculatePetAge: calculatePetAge, petAgeVisual: petAgeVisual };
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
    var root = document.querySelector('[data-tool-shell="pet-age-calculator"]');
    if (!root) { return; }
    var typeSelect = root.querySelector('#pet-type');
    var yearsInput = root.querySelector('#pet-years');
    var monthsInput = root.querySelector('#pet-months');
    var result = root.querySelector('#pet-result');
    var error = root.querySelector('#pet-error');
    var status = root.querySelector('#pet-status');
    var visualEmpty = root.querySelector('#pet-visual-empty');
    var visualContent = root.querySelector('#pet-visual-content');
    var visualText = root.querySelector('#pet-visual-text');
    var visualBar = root.querySelector('#pet-visual-bar');
    if (!typeSelect || !yearsInput || !monthsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBar) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      visualBar.style.width = data.percent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var years = yearsInput.value === '' ? NaN : Number(yearsInput.value);
      var months = monthsInput.value === '' ? 0 : Number(monthsInput.value);
      var data = calculatePetAge(typeSelect.value, years, months);
      if (!data) {
        error.textContent = 'Enter a pet age from 0 to 30 years and 0 to 11 months, with at least one month in total.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var petLabel = typeSelect.value === 'dog' ? 'dog' : 'cat';
      result.textContent = 'Your ' + petLabel + ' is ' + data.humanYears.toFixed(1) + ' in human years.';
      renderVisual(petAgeVisual(data));
    }
    root.querySelector('#pet-calculate').addEventListener('click', calculate);

    function clearAll() {
      typeSelect.value = 'dog';
      yearsInput.value = '';
      monthsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      yearsInput.focus();
    }
    root.querySelector('#pet-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.target && event.target.tagName === 'TEXTAREA') { return; }
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    yearsInput.addEventListener('keydown', onKey);
    monthsInput.addEventListener('keydown', onKey);
    typeSelect.addEventListener('keydown', onKey);

    root.querySelector('#pet-example').addEventListener('click', function () {
      typeSelect.value = 'dog';
      yearsInput.value = '3';
      monthsInput.value = '0';
      calculate();
    });
    root.querySelector('#pet-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#pet-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'pet-age-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
