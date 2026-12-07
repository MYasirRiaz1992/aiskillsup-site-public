(function () {
  'use strict';

  function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  function parseDateText(text) {
    if (typeof text !== 'string') { return null; }
    var trimmed = text.trim();
    var parts = trimmed.split('-');
    if (parts.length !== 3) { return null; }
    if (parts[0].length !== 4 || parts[1].length !== 2 || parts[2].length !== 2) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isFinite(year) || !isFinite(month) || !isFinite(day)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31) { return null; }
    var check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day };
  }

  function padNum(num) {
    return (num < 10 ? '0' : '') + String(num);
  }

  function formatParts(parsed) {
    return String(parsed.year) + '-' + padNum(parsed.month) + '-' + padNum(parsed.day);
  }

  function parseAge(text) {
    var age = Number(String(text).trim());
    if (!isFinite(age) || Math.floor(age) !== age || age < 1 || age > 100) {
      throw new Error('Enter a retirement age from 1 to 100.');
    }
    return age;
  }

  function retirementDate(birthText, age) {
    var birth = parseDateText(birthText);
    if (!birth) { throw new Error('Enter a valid birth date.'); }
    var years = parseAge(age);
    var retYear = birth.year + years;
    var retDay = birth.day;
    if (birth.month === 2 && birth.day === 29 && !isLeapYear(retYear)) {
      retDay = 28;
    }
    return formatParts({ year: retYear, month: birth.month, day: retDay });
  }

  function yearsUntilRetirement(birthText, age, fromText) {
    var birth = parseDateText(birthText);
    if (!birth) { throw new Error('Enter a valid birth date.'); }
    var from = parseDateText(fromText);
    if (!from) { throw new Error('Enter a valid start date.'); }
    var retText = retirementDate(birthText, age);
    var ret = parseDateText(retText);
    var years = ret.year - from.year;
    if (ret.month < from.month || (ret.month === from.month && ret.day < from.day)) {
      years = years - 1;
    }
    if (years < 0) { years = 0; }
    return years;
  }

  function retirementText(birthText, age, fromText) {
    var retText = retirementDate(birthText, age);
    var years = yearsUntilRetirement(birthText, age, fromText);
    return 'Born on ' + birthText.trim() + ', with a retirement age of ' + parseAge(age) + ', your retirement date is ' + retText + '. That is ' + years + ' full years from ' + fromText.trim() + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isLeapYear: isLeapYear, parseDateText: parseDateText, retirementDate: retirementDate, yearsUntilRetirement: yearsUntilRetirement, retirementText: retirementText };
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

  function todayText() {
    var now = new Date();
    return formatParts({ year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() });
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="retirement-date-calculator"]');
    if (!root) { return; }
    var birthInput = root.querySelector('#rt-birth');
    var ageInput = root.querySelector('#rt-age');
    var result = root.querySelector('#rt-result');
    var error = root.querySelector('#rt-error');
    var status = root.querySelector('#rt-status');
    if (!birthInput || !ageInput || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        if (birthInput.value.trim() === '' || ageInput.value.trim() === '') {
          throw new Error('Enter your birth date and retirement age first.');
        }
        result.textContent = retirementText(birthInput.value, ageInput.value, todayText());
        status.textContent = 'Retirement date found.';
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      birthInput.value = '';
      ageInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      birthInput.focus();
    }

    birthInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rt-calc').addEventListener('click', calcNow);
    root.querySelector('#rt-clear').addEventListener('click', clearAll);
    root.querySelector('#rt-example').addEventListener('click', function () {
      birthInput.value = '1990-06-15';
      ageInput.value = '65';
      calcNow();
    });
    root.querySelector('#rt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'retirement-date-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
