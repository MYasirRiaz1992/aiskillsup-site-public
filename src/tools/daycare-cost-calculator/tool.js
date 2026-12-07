(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function formatNum(value) {
    var rounded = Math.round(value * 100) / 100;
    return rounded.toFixed(2);
  }

  function checkNum(value, message) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0) {
      throw new Error(message);
    }
  }
  function daycareWeekly(dailyRate, daysPerWeek) {
    checkNum(dailyRate, 'Daily rate must be more than zero.');
    if (typeof daysPerWeek !== 'number' || isNaN(daysPerWeek) || !isFinite(daysPerWeek) || daysPerWeek <= 0 || daysPerWeek > 7) {
      throw new Error('Days per week must be between 1 and 7.');
    }
    return dailyRate * daysPerWeek;
  }

  function daycareMonthly(dailyRate, daysPerWeek) {
    return daycareWeekly(dailyRate, daysPerWeek) * 52 / 12;
  }

  function resultText(dailyRate, daysPerWeek) {
    var weekly = daycareWeekly(dailyRate, daysPerWeek);
    var monthly = daycareMonthly(dailyRate, daysPerWeek);
    return 'Weekly cost ' + formatMoney(weekly) + ' and monthly cost ' + formatMoney(monthly) + ' for ' + daysPerWeek + ' days per week at ' + formatMoney(dailyRate) + ' per day.';
  }

  function daycareVisual(dailyRate, daysPerWeek) {
    var weekly, monthly;
    try { weekly = daycareWeekly(dailyRate, daysPerWeek); monthly = daycareMonthly(dailyRate, daysPerWeek); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Weekly cost: ' + formatMoney(weekly), value: weekly, width: weekly / monthly * 100 });
    bars.push({ label: 'Monthly cost: ' + formatMoney(monthly), value: monthly, width: 100 });
    return { bars: bars, text: 'Weekly cost ' + formatMoney(weekly) + ' and monthly cost ' + formatMoney(monthly) + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, formatNum: formatNum, daycareWeekly: daycareWeekly, daycareMonthly: daycareMonthly, resultText: resultText, daycareVisual: daycareVisual };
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
    var root = document.querySelector('[data-tool-shell="daycare-cost-calculator"]');
    if (!root) { return; }
    var dailyInput = root.querySelector('#dc-daily');
    var daysInput = root.querySelector('#dc-days');
    var result = root.querySelector('#dc-result');
    var error = root.querySelector('#dc-error');
    var status = root.querySelector('#dc-status');
    var visualEmpty = root.querySelector('#dc-visual-empty');
    var visualContent = root.querySelector('#dc-visual-content');
    var visualText = root.querySelector('#dc-visual-text');
    var visualBars = root.querySelector('#dc-visual-bars');
    if (!dailyInput || !daysInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'dc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (dailyInput.value.trim() === '' || daysInput.value.trim() === '') {
        error.textContent = 'Enter the daily rate and the days per week first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(Number(dailyInput.value), Number(daysInput.value)); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(daycareVisual(Number(dailyInput.value), Number(daysInput.value)));
    }

    function clearAll() {
      dailyInput.value = '';
      daysInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dailyInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(dailyInput);
    bindKeys(daysInput);

    root.querySelector('#dc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dc-clear').addEventListener('click', clearAll);
    root.querySelector('#dc-example').addEventListener('click', function () {
      dailyInput.value = '50';
      daysInput.value = '5';
      calculateNow();
    });
    root.querySelector('#dc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'dc-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
