(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  // The 50/30/20 rule splits income after tax into needs at 50 percent,
  // wants at 30 percent and savings at 20 percent.
  function fiftyThirtyTwenty(income) {
    if (typeof income !== 'number' || isNaN(income) || !isFinite(income) || income <= 0) {
      throw new Error('Monthly income must be more than zero.');
    }
    return { needs: income * 0.5, wants: income * 0.3, savings: income * 0.2 };
  }

  function resultText(income) {
    var out = fiftyThirtyTwenty(income);
    return 'Needs ' + formatMoney(out.needs) + ', wants ' + formatMoney(out.wants) + ', savings ' + formatMoney(out.savings) + ' from a monthly income of ' + formatMoney(income) + '.';
  }

  function toolVisual(income) {
    var out;
    try { out = fiftyThirtyTwenty(income); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Needs, 50 percent: ' + formatMoney(out.needs), value: out.needs, width: 50 });
    bars.push({ label: 'Wants, 30 percent: ' + formatMoney(out.wants), value: out.wants, width: 30 });
    bars.push({ label: 'Savings, 20 percent: ' + formatMoney(out.savings), value: out.savings, width: 20 });
    return {
      bars: bars,
      text: 'Needs ' + formatMoney(out.needs) + ', wants ' + formatMoney(out.wants) + ', savings ' + formatMoney(out.savings) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, fiftyThirtyTwenty: fiftyThirtyTwenty, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="50-30-20-budget-calculator"]');
    if (!root) { return; }
    var incomeInput = root.querySelector('#ft-income');
    var result = root.querySelector('#ft-result');
    var error = root.querySelector('#ft-error');
    var status = root.querySelector('#ft-status');
    var visualEmpty = root.querySelector('#ft-visual-empty');
    var visualContent = root.querySelector('#ft-visual-content');
    var visualText = root.querySelector('#ft-visual-text');
    var visualBars = root.querySelector('#ft-visual-bars');
    if (!incomeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ft-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ft-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (incomeInput.value.trim() === '') {
        error.textContent = 'Enter your monthly income after tax first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var income = Number(incomeInput.value);
      if (isNaN(income) || !isFinite(income) || income <= 0) {
        error.textContent = 'Monthly income must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(income); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(income));
    }

    function clearAll() {
      incomeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      incomeInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(incomeInput);

    root.querySelector('#ft-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ft-clear').addEventListener('click', clearAll);
    root.querySelector('#ft-example').addEventListener('click', function () {
      incomeInput.value = '5000';
      calculateNow();
    });
    root.querySelector('#ft-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ft-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', '50-30-20-budget-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
