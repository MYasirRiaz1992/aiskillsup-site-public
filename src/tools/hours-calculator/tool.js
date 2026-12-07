(function () {
  'use strict';

  function validateDuration(hours, minutes) {
    if (typeof hours !== 'number' || isNaN(hours) || !isFinite(hours) || hours < 0 || Math.floor(hours) !== hours) {
      throw new Error('Hours must be a whole number of zero or more.');
    }
    if (typeof minutes !== 'number' || isNaN(minutes) || !isFinite(minutes) || minutes < 0 || minutes > 59 || Math.floor(minutes) !== minutes) {
      throw new Error('Minutes must be a whole number from 0 to 59.');
    }
  }

  function durationMinutes(hours, minutes) {
    validateDuration(hours, minutes);
    return hours * 60 + minutes;
  }

  function fmtDuration(hours, minutes) {
    var h = hours === 1 ? '1 hour' : hours + ' hours';
    var m = minutes === 1 ? '1 minute' : minutes + ' minutes';
    return h + ' ' + m;
  }

  function combineDurations(hoursOne, minutesOne, hoursTwo, minutesTwo, operation) {
    if (operation !== 'add' && operation !== 'subtract') {
      throw new Error('Operation must be add or subtract.');
    }
    var first = durationMinutes(hoursOne, minutesOne);
    var second = durationMinutes(hoursTwo, minutesTwo);
    var total = operation === 'add' ? first + second : first - second;
    if (total < 0) {
      throw new Error('The result would be negative. The second duration cannot be larger than the first when you subtract.');
    }
    return { hours: Math.floor(total / 60), minutes: total % 60, totalMinutes: total };
  }

  function resultText(hoursOne, minutesOne, hoursTwo, minutesTwo, operation) {
    var out = combineDurations(hoursOne, minutesOne, hoursTwo, minutesTwo, operation);
    var word = operation === 'add' ? 'plus' : 'minus';
    return fmtDuration(hoursOne, minutesOne) + ' ' + word + ' ' + fmtDuration(hoursTwo, minutesTwo) + ' is ' + fmtDuration(out.hours, out.minutes) + '.';
  }

  function toolVisual(hoursOne, minutesOne, hoursTwo, minutesTwo, operation) {
    var out;
    try { out = combineDurations(hoursOne, minutesOne, hoursTwo, minutesTwo, operation); } catch (e) { return null; }
    var first = durationMinutes(hoursOne, minutesOne);
    var second = durationMinutes(hoursTwo, minutesTwo);
    var maxValue = Math.max(first, second, out.totalMinutes);
    var bars = [];
    bars.push({ label: 'First duration: ' + fmtDuration(hoursOne, minutesOne), value: first, width: maxValue === 0 ? 0 : first / maxValue * 100 });
    bars.push({ label: 'Second duration: ' + fmtDuration(hoursTwo, minutesTwo), value: second, width: maxValue === 0 ? 0 : second / maxValue * 100 });
    bars.push({ label: 'Result: ' + fmtDuration(out.hours, out.minutes), value: out.totalMinutes, width: maxValue === 0 ? 0 : out.totalMinutes / maxValue * 100 });
    return {
      bars: bars,
      text: resultText(hoursOne, minutesOne, hoursTwo, minutesTwo, operation)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { durationMinutes: durationMinutes, combineDurations: combineDurations, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="hours-calculator"]');
    if (!root) { return; }
    var hoursOneInput = root.querySelector('#hc-hours-one');
    var minutesOneInput = root.querySelector('#hc-minutes-one');
    var hoursTwoInput = root.querySelector('#hc-hours-two');
    var minutesTwoInput = root.querySelector('#hc-minutes-two');
    var operationSelect = root.querySelector('#hc-operation');
    var result = root.querySelector('#hc-result');
    var error = root.querySelector('#hc-error');
    var status = root.querySelector('#hc-status');
    var visualEmpty = root.querySelector('#hc-visual-empty');
    var visualContent = root.querySelector('#hc-visual-content');
    var visualText = root.querySelector('#hc-visual-text');
    var visualBars = root.querySelector('#hc-visual-bars');
    if (!hoursOneInput || !minutesOneInput || !hoursTwoInput || !minutesTwoInput || !operationSelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'hc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'hc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (hoursOneInput.value.trim() === '' || minutesOneInput.value.trim() === '' || hoursTwoInput.value.trim() === '' || minutesTwoInput.value.trim() === '') {
        error.textContent = 'Enter both durations in hours and minutes first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var hoursOne = Number(hoursOneInput.value);
      var minutesOne = Number(minutesOneInput.value);
      var hoursTwo = Number(hoursTwoInput.value);
      var minutesTwo = Number(minutesTwoInput.value);
      var text;
      try { text = resultText(hoursOne, minutesOne, hoursTwo, minutesTwo, operationSelect.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(hoursOne, minutesOne, hoursTwo, minutesTwo, operationSelect.value));
    }

    function clearAll() {
      hoursOneInput.value = '';
      minutesOneInput.value = '';
      hoursTwoInput.value = '';
      minutesTwoInput.value = '';
      operationSelect.value = 'add';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      hoursOneInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(hoursOneInput);
    bindKeys(minutesOneInput);
    bindKeys(hoursTwoInput);
    bindKeys(minutesTwoInput);
    bindKeys(operationSelect);

    root.querySelector('#hc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#hc-clear').addEventListener('click', clearAll);
    root.querySelector('#hc-example').addEventListener('click', function () {
      hoursOneInput.value = '2';
      minutesOneInput.value = '30';
      hoursTwoInput.value = '1';
      minutesTwoInput.value = '45';
      operationSelect.value = 'add';
      calculateNow();
    });
    root.querySelector('#hc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hours-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
