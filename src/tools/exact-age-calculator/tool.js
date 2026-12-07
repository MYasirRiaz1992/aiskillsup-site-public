(function () {
  'use strict';

  function daysInMonth(year, monthZeroBased) {
    return new Date(Date.UTC(year, monthZeroBased + 1, 0)).getUTCDate();
  }

  function parseDateTimeInput(value) {
    if (typeof value !== 'string' || value === '') { return null; }
    var parts = value.split('T');
    if (parts.length !== 2) { return null; }
    var dateParts = parts[0].split('-');
    var timeParts = parts[1].split(':');
    if (dateParts.length !== 3 || timeParts.length < 2) { return null; }
    var year = Number(dateParts[0]);
    var month = Number(dateParts[1]);
    var day = Number(dateParts[2]);
    var hour = Number(timeParts[0]);
    var minute = Number(timeParts[1]);
    if (!isFinite(year) || !isFinite(month) || !isFinite(day) || !isFinite(hour) || !isFinite(minute)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31 || hour < 0 || hour > 23 || minute < 0 || minute > 59) { return null; }
    var date = new Date(Date.UTC(year, month - 1, day, hour, minute));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day || date.getUTCHours() !== hour || date.getUTCMinutes() !== minute) { return null; }
    return date;
  }

  function borrowOneMonth(todayDate) {
    var prevMonth = todayDate.getUTCMonth() - 1;
    var prevYear = todayDate.getUTCFullYear();
    if (prevMonth < 0) { prevMonth = 11; prevYear -= 1; }
    return daysInMonth(prevYear, prevMonth);
  }

  function calculateExactAge(birthDate, nowDate) {
    if (!(birthDate instanceof Date) || !(nowDate instanceof Date)) { return null; }
    if (isNaN(birthDate.getTime()) || isNaN(nowDate.getTime())) { return null; }
    if (birthDate.getTime() > nowDate.getTime()) { return null; }
    var years = nowDate.getUTCFullYear() - birthDate.getUTCFullYear();
    var months = nowDate.getUTCMonth() - birthDate.getUTCMonth();
    var days = nowDate.getUTCDate() - birthDate.getUTCDate();
    if (days < 0) {
      months -= 1;
      days += borrowOneMonth(nowDate);
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    var minutesDiff = (nowDate.getUTCHours() * 60 + nowDate.getUTCMinutes()) - (birthDate.getUTCHours() * 60 + birthDate.getUTCMinutes());
    if (minutesDiff < 0) {
      minutesDiff += 24 * 60;
      days -= 1;
      if (days < 0) {
        months -= 1;
        days += borrowOneMonth(nowDate);
        if (months < 0) {
          years -= 1;
          months += 12;
        }
      }
    }
    var hours = Math.floor(minutesDiff / 60);
    return { years: years, months: months, days: days, hours: hours };
  }

  function exactAgeVisual(data) {
    if (!data) { return null; }
    if (typeof data.years !== 'number' || typeof data.months !== 'number' || typeof data.days !== 'number' || typeof data.hours !== 'number') { return null; }
    if (!isFinite(data.years) || !isFinite(data.months) || !isFinite(data.days) || !isFinite(data.hours)) { return null; }
    var yearsPercent = (data.years / 100) * 100;
    if (yearsPercent < 0) { yearsPercent = 0; }
    if (yearsPercent > 100) { yearsPercent = 100; }
    return {
      yearsPercent: yearsPercent,
      text: data.years + ' years, ' + data.months + ' months, ' + data.days + ' days, ' + data.hours + ' hours old'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateExactAge: calculateExactAge, parseDateTimeInput: parseDateTimeInput, exactAgeVisual: exactAgeVisual, daysInMonth: daysInMonth };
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
    var root = document.querySelector('[data-tool-shell="exact-age-calculator"]');
    if (!root) { return; }
    var birthInput = root.querySelector('#ea-birth');
    var result = root.querySelector('#ea-result');
    var error = root.querySelector('#ea-error');
    var status = root.querySelector('#ea-status');
    var visualEmpty = root.querySelector('#ea-visual-empty');
    var visualContent = root.querySelector('#ea-visual-content');
    var visualText = root.querySelector('#ea-visual-text');
    var yearsFill = root.querySelector('#ea-visual-years-fill');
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
      var birthDate = parseDateTimeInput(birthInput.value);
      if (!birthDate) {
        error.textContent = 'Enter your date and time of birth first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var now = new Date();
      var nowDate = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes()));
      var data = calculateExactAge(birthDate, nowDate);
      if (!data) {
        error.textContent = 'Your date and time of birth must be now or in the past.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'You are ' + data.years + ' years, ' + data.months + ' months, ' + data.days + ' days, and ' + data.hours + ' hours old.';
      renderVisual(exactAgeVisual(data));
    }
    root.querySelector('#ea-calculate').addEventListener('click', calculate);

    function clearAll() {
      birthInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      birthInput.focus();
    }
    root.querySelector('#ea-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    birthInput.addEventListener('keydown', onKey);

    root.querySelector('#ea-example').addEventListener('click', function () {
      birthInput.value = '2000-06-15T12:00';
      calculate();
    });
    root.querySelector('#ea-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#ea-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'exact-age-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
