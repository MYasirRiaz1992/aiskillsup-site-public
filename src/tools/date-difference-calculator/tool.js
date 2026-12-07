(function () {
  'use strict';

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

  function dateDifference(startDate, endDate) {
    if (!(startDate instanceof Date) || !(endDate instanceof Date)) { return null; }
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) { return null; }
    var start = startDate;
    var end = endDate;
    if (start.getTime() > end.getTime()) {
      start = endDate;
      end = startDate;
    }
    var msPerDay = 24 * 60 * 60 * 1000;
    var days = Math.round((end.getTime() - start.getTime()) / msPerDay);
    var weeks = Math.floor(days / 7);
    var months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + (end.getUTCMonth() - start.getUTCMonth());
    if (end.getUTCDate() < start.getUTCDate()) { months -= 1; }
    return { days: days, weeks: weeks, months: months };
  }

  function dateDifferenceVisual(data) {
    if (!data) { return null; }
    if (typeof data.days !== 'number' || typeof data.weeks !== 'number' || typeof data.months !== 'number') { return null; }
    if (!isFinite(data.days) || !isFinite(data.weeks) || !isFinite(data.months)) { return null; }
    var daysPercent = (data.days / 365) * 100;
    if (daysPercent < 0) { daysPercent = 0; }
    if (daysPercent > 100) { daysPercent = 100; }
    return {
      daysPercent: daysPercent,
      text: data.days + ' days, ' + data.weeks + ' weeks, ' + data.months + ' months between the dates'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dateDifference: dateDifference, parseDateInput: parseDateInput, dateDifferenceVisual: dateDifferenceVisual };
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
    var root = document.querySelector('[data-tool-shell="date-difference-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#dd-start');
    var endInput = root.querySelector('#dd-end');
    var result = root.querySelector('#dd-result');
    var error = root.querySelector('#dd-error');
    var status = root.querySelector('#dd-status');
    var visualEmpty = root.querySelector('#dd-visual-empty');
    var visualContent = root.querySelector('#dd-visual-content');
    var visualText = root.querySelector('#dd-visual-text');
    var daysFill = root.querySelector('#dd-visual-days-fill');
    if (!startInput || !endInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !daysFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      daysFill.style.width = data.daysPercent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var startDate = parseDateInput(startInput.value);
      var endDate = parseDateInput(endInput.value);
      if (!startDate || !endDate) {
        error.textContent = 'Enter both a start date and an end date.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var data = dateDifference(startDate, endDate);
      if (!data) {
        error.textContent = 'Enter two valid dates.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'There are ' + data.days + ' days, ' + data.weeks + ' weeks, and ' + data.months + ' months between the dates.';
      renderVisual(dateDifferenceVisual(data));
    }
    root.querySelector('#dd-calculate').addEventListener('click', calculate);

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      startInput.focus();
    }
    root.querySelector('#dd-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    startInput.addEventListener('keydown', onKey);
    endInput.addEventListener('keydown', onKey);

    root.querySelector('#dd-example').addEventListener('click', function () {
      startInput.value = '2026-01-01';
      endInput.value = '2026-12-06';
      calculate();
    });
    root.querySelector('#dd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#dd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'date-difference-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
