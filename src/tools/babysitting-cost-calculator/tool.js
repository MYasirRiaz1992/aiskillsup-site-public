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
  function babysittingCost(hours, rate) {
    checkNum(hours, 'Hours must be more than zero.');
    if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) {
      throw new Error('Hourly rate must be zero or more.');
    }
    return hours * rate;
  }

  function resultText(hours, rate) {
    var cost = babysittingCost(hours, rate);
    return 'Total cost ' + formatMoney(cost) + ' for ' + hours + ' hours at ' + formatMoney(rate) + ' per hour.';
  }

  function babysittingVisual(hours, rate) {
    var cost;
    try { cost = babysittingCost(hours, rate); } catch (e) { return null; }
    var top = Math.max(cost, rate);
    var bars = [];
    bars.push({ label: 'Hourly rate: ' + formatMoney(rate), value: rate, width: top === 0 ? 0 : rate / top * 100 });
    bars.push({ label: 'Total cost: ' + formatMoney(cost), value: cost, width: top === 0 ? 0 : cost / top * 100 });
    return { bars: bars, text: 'Total cost ' + formatMoney(cost) + ' for ' + hours + ' hours at ' + formatMoney(rate) + ' per hour.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, formatNum: formatNum, babysittingCost: babysittingCost, resultText: resultText, babysittingVisual: babysittingVisual };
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
    var root = document.querySelector('[data-tool-shell="babysitting-cost-calculator"]');
    if (!root) { return; }
    var hoursInput = root.querySelector('#bs-hours');
    var rateInput = root.querySelector('#bs-rate');
    var result = root.querySelector('#bs-result');
    var error = root.querySelector('#bs-error');
    var status = root.querySelector('#bs-status');
    var visualEmpty = root.querySelector('#bs-visual-empty');
    var visualContent = root.querySelector('#bs-visual-content');
    var visualText = root.querySelector('#bs-visual-text');
    var visualBars = root.querySelector('#bs-visual-bars');
    if (!hoursInput || !rateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (hoursInput.value.trim() === '' || rateInput.value.trim() === '') {
        error.textContent = 'Enter the hours and the hourly rate first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(Number(hoursInput.value), Number(rateInput.value)); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(babysittingVisual(Number(hoursInput.value), Number(rateInput.value)));
    }

    function clearAll() {
      hoursInput.value = '';
      rateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      hoursInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(hoursInput);
    bindKeys(rateInput);

    root.querySelector('#bs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bs-clear').addEventListener('click', clearAll);
    root.querySelector('#bs-example').addEventListener('click', function () {
      hoursInput.value = '4';
      rateInput.value = '15';
      calculateNow();
    });
    root.querySelector('#bs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bs-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
