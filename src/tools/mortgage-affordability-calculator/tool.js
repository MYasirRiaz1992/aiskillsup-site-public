(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(income, debt, frontRatio, backRatio) {
    if (typeof income !== 'number' || isNaN(income) || !isFinite(income) || income <= 0) {
      throw new Error('Monthly income must be more than zero.');
    }
    if (typeof debt !== 'number' || isNaN(debt) || !isFinite(debt) || debt < 0) {
      throw new Error('Monthly debt payments must be zero or more.');
    }
    if (typeof frontRatio !== 'number' || isNaN(frontRatio) || !isFinite(frontRatio) || frontRatio <= 0 || frontRatio > 100) {
      throw new Error('Front end ratio must be more than zero and no more than 100.');
    }
    if (typeof backRatio !== 'number' || isNaN(backRatio) || !isFinite(backRatio) || backRatio <= 0 || backRatio > 100) {
      throw new Error('Back end ratio must be more than zero and no more than 100.');
    }
  }

  function affordability(income, debt, frontRatio, backRatio) {
    validateInputs(income, debt, frontRatio, backRatio);
    var frontMax = income * frontRatio / 100;
    var backMax = income * backRatio / 100 - debt;
    var affordable = Math.min(frontMax, backMax);
    return { frontMax: frontMax, backMax: backMax, affordable: affordable, limiting: frontMax <= backMax ? 'front-end' : 'back-end' };
  }

  function resultText(income, debt, frontRatio, backRatio) {
    var result = affordability(income, debt, frontRatio, backRatio);
    return 'Affordable monthly mortgage payment ' + formatMoney(result.affordable) + '. Front end limit ' + formatMoney(result.frontMax) + ', back end limit ' + formatMoney(result.backMax) + '. The ' + result.limiting + ' limit is the lower one, so it sets the affordable payment.';
  }

  function affordabilityVisual(income, debt, frontRatio, backRatio) {
    var result;
    try { result = affordability(income, debt, frontRatio, backRatio); } catch (e) { return null; }
    var biggest = Math.max(result.frontMax, result.backMax);
    var bars = [];
    bars.push({ label: 'Front end limit: ' + formatMoney(result.frontMax), value: result.frontMax, width: biggest === 0 ? 0 : result.frontMax / biggest * 100 });
    bars.push({ label: 'Back end limit: ' + formatMoney(result.backMax), value: result.backMax, width: biggest === 0 ? 0 : result.backMax / biggest * 100 });
    bars.push({ label: 'Affordable payment: ' + formatMoney(result.affordable), value: result.affordable, width: biggest === 0 ? 0 : result.affordable / biggest * 100 });
    return {
      bars: bars,
      text: 'Affordable monthly mortgage payment ' + formatMoney(result.affordable) + '. The ' + result.limiting + ' limit sets it.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, affordability: affordability, resultText: resultText, affordabilityVisual: affordabilityVisual };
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
    var root = document.querySelector('[data-tool-shell="mortgage-affordability-calculator"]');
    if (!root) { return; }
    var incomeInput = root.querySelector('#ma-income');
    var debtInput = root.querySelector('#ma-debt');
    var frontInput = root.querySelector('#ma-front');
    var backInput = root.querySelector('#ma-back');
    var result = root.querySelector('#ma-result');
    var error = root.querySelector('#ma-error');
    var status = root.querySelector('#ma-status');
    var visualEmpty = root.querySelector('#ma-visual-empty');
    var visualContent = root.querySelector('#ma-visual-content');
    var visualText = root.querySelector('#ma-visual-text');
    var visualBars = root.querySelector('#ma-visual-bars');
    if (!incomeInput || !debtInput || !frontInput || !backInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ma-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ma-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (incomeInput.value.trim() === '' || debtInput.value.trim() === '' || frontInput.value.trim() === '' || backInput.value.trim() === '') {
        error.textContent = 'Enter your monthly income, monthly debt payments and both ratios first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var income = Number(incomeInput.value);
      var debt = Number(debtInput.value);
      var front = Number(frontInput.value);
      var back = Number(backInput.value);
      if (isNaN(income) || !isFinite(income) || income <= 0) {
        error.textContent = 'Monthly income must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(debt) || !isFinite(debt) || debt < 0) {
        error.textContent = 'Monthly debt payments must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(front) || !isFinite(front) || front <= 0 || front > 100) {
        error.textContent = 'Front end ratio must be more than zero and no more than 100.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(back) || !isFinite(back) || back <= 0 || back > 100) {
        error.textContent = 'Back end ratio must be more than zero and no more than 100.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(income, debt, front, back); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(affordabilityVisual(income, debt, front, back));
    }

    function clearAll() {
      incomeInput.value = '';
      debtInput.value = '';
      frontInput.value = '28';
      backInput.value = '36';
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
    bindKeys(debtInput);
    bindKeys(frontInput);
    bindKeys(backInput);

    root.querySelector('#ma-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ma-clear').addEventListener('click', clearAll);
    root.querySelector('#ma-example').addEventListener('click', function () {
      incomeInput.value = '5000';
      debtInput.value = '500';
      frontInput.value = '28';
      backInput.value = '36';
      calculateNow();
    });
    root.querySelector('#ma-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ma-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mortgage-affordability-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
