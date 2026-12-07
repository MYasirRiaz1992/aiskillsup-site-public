(function () {
  'use strict';

  function formatMoney(amountNum) {
    var rounded = Math.round(amountNum * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function depreciationSummary(priceNum, salvageNum, yearsNum) {
    if (typeof priceNum !== 'number' || isNaN(priceNum) || !isFinite(priceNum) || priceNum <= 0) {
      throw new Error('Purchase price must be more than zero.');
    }
    if (typeof salvageNum !== 'number' || isNaN(salvageNum) || !isFinite(salvageNum) || salvageNum < 0) {
      throw new Error('Salvage value must be zero or more.');
    }
    if (salvageNum > priceNum) {
      throw new Error('Salvage value must not be more than the purchase price.');
    }
    if (typeof yearsNum !== 'number' || isNaN(yearsNum) || !isFinite(yearsNum) || yearsNum <= 0) {
      throw new Error('Years of use must be more than zero.');
    }
    var total = priceNum - salvageNum;
    var perYear = total / yearsNum;
    return {
      perYear: Math.round(perYear * 100) / 100,
      total: Math.round(total * 100) / 100,
      years: yearsNum
    };
  }

  function resultText(priceNum, salvageNum, yearsNum) {
    var out = depreciationSummary(priceNum, salvageNum, yearsNum);
    return 'Your car loses ' + formatMoney(out.perYear) + ' per year over ' + out.years + ' years. Total depreciation is ' + formatMoney(out.total) + '. This is the straight line method, and real resale values vary.';
  }

  function depreciationVisual(priceNum, salvageNum, yearsNum) {
    var out;
    try { out = depreciationSummary(priceNum, salvageNum, yearsNum); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Purchase price: ' + formatMoney(priceNum), value: priceNum, width: 100 });
    bars.push({ label: 'Salvage value: ' + formatMoney(salvageNum), value: salvageNum, width: priceNum === 0 ? 0 : salvageNum / priceNum * 100 });
    bars.push({ label: 'Total depreciation: ' + formatMoney(out.total), value: out.total, width: priceNum === 0 ? 0 : out.total / priceNum * 100 });
    return {
      bars: bars,
      text: 'Your car loses ' + formatMoney(out.perYear) + ' per year. Total depreciation ' + formatMoney(out.total) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, depreciationSummary: depreciationSummary, resultText: resultText, depreciationVisual: depreciationVisual };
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
    var root = document.querySelector('[data-tool-shell="car-depreciation-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#cd-price');
    var salvageInput = root.querySelector('#cd-salvage');
    var yearsInput = root.querySelector('#cd-years');
    var result = root.querySelector('#cd-result');
    var error = root.querySelector('#cd-error');
    var status = root.querySelector('#cd-status');
    var visualEmpty = root.querySelector('#cd-visual-empty');
    var visualContent = root.querySelector('#cd-visual-content');
    var visualText = root.querySelector('#cd-visual-text');
    var visualBars = root.querySelector('#cd-visual-bars');
    if (!priceInput || !salvageInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (priceInput.value.trim() === '' || salvageInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the purchase price, the salvage value and the years of use first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var priceNum = Number(priceInput.value);
      var salvageNum = Number(salvageInput.value);
      var yearsNum = Number(yearsInput.value);
      var text;
      try { text = resultText(priceNum, salvageNum, yearsNum); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(depreciationVisual(priceNum, salvageNum, yearsNum));
    }

    function clearAll() {
      priceInput.value = '';
      salvageInput.value = '';
      yearsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      priceInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(priceInput);
    bindKeys(salvageInput);
    bindKeys(yearsInput);

    root.querySelector('#cd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cd-clear').addEventListener('click', clearAll);
    root.querySelector('#cd-example').addEventListener('click', function () {
      priceInput.value = '30000';
      salvageInput.value = '5000';
      yearsInput.value = '5';
      calculateNow();
    });
    root.querySelector('#cd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'car-depreciation-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
