(function () {
  'use strict';

  function daysInMonth(year, monthZeroBased) {
    return new Date(Date.UTC(year, monthZeroBased + 1, 0)).getUTCDate();
  }

  function parseDateInput(value) {
    if (typeof value !== 'string' || value === '') { return null; }
    var parts = value.split('-');
    if (parts.length !== 3) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isFinite(year) || !isFinite(month) || !isFinite(day)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31) { return null; }
    var date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) { return null; }
    return date;
  }

  function calculateAge(birthDate, todayDate) {
    if (!(birthDate instanceof Date) || !(todayDate instanceof Date)) { return null; }
    if (isNaN(birthDate.getTime()) || isNaN(todayDate.getTime())) { return null; }
    if (birthDate.getTime() > todayDate.getTime()) { return null; }
    var years = todayDate.getUTCFullYear() - birthDate.getUTCFullYear();
    var months = todayDate.getUTCMonth() - birthDate.getUTCMonth();
    var days = todayDate.getUTCDate() - birthDate.getUTCDate();
    if (days < 0) {
      months -= 1;
      var prevMonth = todayDate.getUTCMonth() - 1;
      var prevYear = todayDate.getUTCFullYear();
      if (prevMonth < 0) { prevMonth = 11; prevYear -= 1; }
      days += daysInMonth(prevYear, prevMonth);
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years: years, months: months, days: days };
  }

  function ageVisual(data) {
    if (!data) { return null; }
    if (typeof data.years !== 'number' || typeof data.months !== 'number' || typeof data.days !== 'number') { return null; }
    if (!isFinite(data.years) || !isFinite(data.months) || !isFinite(data.days)) { return null; }
    var yearsPercent = (data.years / 100) * 100;
    if (yearsPercent < 0) { yearsPercent = 0; }
    if (yearsPercent > 100) { yearsPercent = 100; }
    return {
      yearsPercent: yearsPercent,
      text: 'You are ' + data.years + ' years, ' + data.months + ' months, ' + data.days + ' days old'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateAge: calculateAge, parseDateInput: parseDateInput, ageVisual: ageVisual, daysInMonth: daysInMonth };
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
    var root = document.querySelector('[data-tool-shell="age-calculator"]');
    if (!root) { return; }
    var birthInput = root.querySelector('#age-birth');
    var result = root.querySelector('#age-result');
    var error = root.querySelector('#age-error');
    var status = root.querySelector('#age-status');
    var visualEmpty = root.querySelector('#age-visual-empty');
    var visualContent = root.querySelector('#age-visual-content');
    var visualText = root.querySelector('#age-visual-text');
    var yearsFill = root.querySelector('#age-visual-years-fill');
    if (!birthInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !yearsFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      yearsFill.style.width = data.yearsPercent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var birthDate = parseDateInput(birthInput.value);
      if (!birthDate) {
        error.textContent = 'Enter your date of birth first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var now = new Date();
      var today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      var data = calculateAge(birthDate, today);
      if (!data) {
        error.textContent = 'Your date of birth must be today or in the past.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'You are ' + data.years + ' years, ' + data.months + ' months, and ' + data.days + ' days old.';
      renderVisual(ageVisual(data));
    }
    root.querySelector('#age-calculate').addEventListener('click', calculate);

    function clearAll() {
      birthInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      birthInput.focus();
    }
    root.querySelector('#age-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    birthInput.addEventListener('keydown', onKey);

    root.querySelector('#age-example').addEventListener('click', function () {
      birthInput.value = '2000-01-01';
      calculate();
    });
    root.querySelector('#age-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#age-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'age-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
