(function () {
  'use strict';

  function padNumber(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function convert12to24(hour, minute, period) {
    if (typeof hour !== 'number' || isNaN(hour) || !isFinite(hour) || Math.floor(hour) !== hour || hour < 1 || hour > 12) {
      throw new Error('Hour must be a whole number from 1 to 12.');
    }
    if (typeof minute !== 'number' || isNaN(minute) || !isFinite(minute) || Math.floor(minute) !== minute || minute < 0 || minute > 59) {
      throw new Error('Minutes must be a whole number from 0 to 59.');
    }
    if (period !== 'AM' && period !== 'PM') {
      throw new Error('Pick AM or PM.');
    }
    var hour24 = hour;
    if (period === 'AM' && hour === 12) { hour24 = 0; }
    if (period === 'PM' && hour !== 12) { hour24 = hour + 12; }
    return { hour24: hour24, minute: minute, text: padNumber(hour24) + ':' + padNumber(minute) };
  }

  function resultText(hour, minute, period) {
    var converted = convert12to24(hour, minute, period);
    var inputText = hour + ':' + padNumber(minute) + ' ' + period;
    return inputText + ' is ' + converted.text + ' in 24 hour time.';
  }

  function convertVisual(hour, minute, period) {
    var converted;
    try { converted = convert12to24(hour, minute, period); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Hour of the day: ' + converted.hour24 + ' of 24', value: converted.hour24, width: converted.hour24 / 24 * 100 });
    bars.push({ label: 'Minutes past the hour: ' + converted.minute + ' of 60', value: converted.minute, width: converted.minute / 60 * 100 });
    return {
      bars: bars,
      text: '24 hour time: ' + converted.text + '. The hour bar shows where the time falls in the day.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convert12to24: convert12to24, resultText: resultText, convertVisual: convertVisual };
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
    var root = document.querySelector('[data-tool-shell="12-hour-to-24-hour-converter"]');
    if (!root) { return; }
    var hourInput = root.querySelector('#h24-hour');
    var minuteInput = root.querySelector('#h24-minute');
    var periodInput = root.querySelector('#h24-period');
    var result = root.querySelector('#h24-result');
    var error = root.querySelector('#h24-error');
    var status = root.querySelector('#h24-status');
    var visualEmpty = root.querySelector('#h24-visual-empty');
    var visualContent = root.querySelector('#h24-visual-content');
    var visualText = root.querySelector('#h24-visual-text');
    var visualBars = root.querySelector('#h24-visual-bars');
    if (!hourInput || !minuteInput || !periodInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'h24-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'h24-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (hourInput.value.trim() === '' || minuteInput.value.trim() === '') {
        error.textContent = 'Enter the hour and the minutes first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var hour = Number(hourInput.value);
      var minute = Number(minuteInput.value);
      var text;
      try { text = resultText(hour, minute, periodInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(convertVisual(hour, minute, periodInput.value));
    }

    function clearAll() {
      hourInput.value = '';
      minuteInput.value = '';
      periodInput.selectedIndex = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      hourInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(hourInput);
    bindKeys(minuteInput);
    bindKeys(periodInput);

    root.querySelector('#h24-calculate').addEventListener('click', calculateNow);
    root.querySelector('#h24-clear').addEventListener('click', clearAll);
    root.querySelector('#h24-example').addEventListener('click', function () {
      hourInput.value = '3';
      minuteInput.value = '30';
      periodInput.value = 'PM';
      calculateNow();
    });
    root.querySelector('#h24-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#h24-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', '12-hour-to-24-hour-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
