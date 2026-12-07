(function () {
  'use strict';

  function calcAnnualized(totalReturn, years) {
    if (typeof totalReturn !== 'number' || isNaN(totalReturn) || !isFinite(totalReturn) || totalReturn < -100) {
      throw new Error('Total return must be more than negative 100 percent.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Years must be more than zero.');
    }
    return (Math.pow(1 + totalReturn / 100, 1 / years) - 1) * 100;
  }

  function growthAtRate(amount, yearlyRate, years) {
    return amount * Math.pow(1 + yearlyRate / 100, years);
  }

  function formatNum(value, places) {
    var rounded = Math.round(value * Math.pow(10, places)) / Math.pow(10, places);
    var parts = String(rounded).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function resultText(totalReturn, years, amount) {
    var yearly = calcAnnualized(totalReturn, years);
    var text = 'A total return of ' + formatNum(totalReturn, 2) + ' percent over ' + formatNum(years, 2) + ' years is an annualized return of ' + formatNum(yearly, 2) + ' percent per year.';
    if (typeof amount === 'number' && !isNaN(amount) && isFinite(amount) && amount > 0) {
      text += ' An amount of ' + formatNum(amount, 2) + ' grows to ' + formatNum(growthAtRate(amount, yearly, years), 2) + ' at that yearly rate.';
    }
    return text;
  }

  function returnVisual(totalReturn, years, amount) {
    var yearly;
    try { yearly = calcAnnualized(totalReturn, years); } catch (e) { return null; }
    var base = (typeof amount === 'number' && !isNaN(amount) && isFinite(amount) && amount > 0) ? amount : 1000;
    var afterYears = growthAtRate(base, yearly, years);
    var gain = afterYears - base;
    var top = Math.max(base, afterYears);
    var bars = [
      { label: 'Starting amount: ' + formatNum(base, 2), value: base, width: base / top * 100 },
      { label: 'Gain over ' + formatNum(years, 2) + ' years: ' + formatNum(gain, 2), value: gain, width: gain < 0 ? 0 : gain / top * 100 },
      { label: 'Amount after ' + formatNum(years, 2) + ' years: ' + formatNum(afterYears, 2), value: afterYears, width: afterYears / top * 100 }
    ];
    return {
      bars: bars,
      text: 'At ' + formatNum(yearly, 2) + ' percent per year, the money compounds year by year, so the gain grows faster in the later years than in the first year.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAnnualized: calcAnnualized, growthAtRate: growthAtRate, resultText: resultText, returnVisual: returnVisual, formatNum: formatNum };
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
    var root = document.querySelector('[data-tool-shell="annualized-return-calculator"]');
    if (!root) { return; }
    var totalInput = root.querySelector('#ar-total');
    var yearsInput = root.querySelector('#ar-years');
    var amountInput = root.querySelector('#ar-amount');
    var result = root.querySelector('#ar-result');
    var error = root.querySelector('#ar-error');
    var status = root.querySelector('#ar-status');
    var visualEmpty = root.querySelector('#ar-visual-empty');
    var visualContent = root.querySelector('#ar-visual-content');
    var visualText = root.querySelector('#ar-visual-text');
    var visualBars = root.querySelector('#ar-visual-bars');
    if (!totalInput || !yearsInput || !amountInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ar-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ar-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (totalInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the total return and the number of years first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var total = Number(totalInput.value);
      var years = Number(yearsInput.value);
      var amount = amountInput.value.trim() === '' ? null : Number(amountInput.value);
      if (isNaN(total) || !isFinite(total) || total < -100) {
        error.textContent = 'Total return must be more than negative 100 percent.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(years) || !isFinite(years) || years <= 0) {
        error.textContent = 'Years must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (amount !== null && (isNaN(amount) || !isFinite(amount) || amount < 0)) {
        error.textContent = 'Starting amount must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(total, years, amount); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(returnVisual(total, years, amount));
    }

    function clearAll() {
      totalInput.value = '';
      yearsInput.value = '';
      amountInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      totalInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(totalInput);
    bindKeys(yearsInput);
    bindKeys(amountInput);

    root.querySelector('#ar-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ar-clear').addEventListener('click', clearAll);
    root.querySelector('#ar-example').addEventListener('click', function () {
      totalInput.value = '21';
      yearsInput.value = '2';
      amountInput.value = '1000';
      calculateNow();
    });
    root.querySelector('#ar-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ar-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'annualized-return-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
