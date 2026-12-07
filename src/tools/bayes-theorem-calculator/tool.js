(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function validateProb(p, name) {
    if (typeof p !== 'number' || isNaN(p) || !isFinite(p) || p < 0 || p > 1) {
      throw new Error(name + ' must be a number from 0 to 1.');
    }
  }

  // P(B) from the law of total probability: P(B|A) times P(A) plus
  // P(B|not A) times P(not A). P(A) and P(not A) must add up to 1.
  function computePB(pA, pBgivenA, pNotA, pBgivenNotA) {
    validateProb(pA, 'P(A)');
    validateProb(pBgivenA, 'P(B|A)');
    validateProb(pNotA, 'P(not A)');
    validateProb(pBgivenNotA, 'P(B|not A)');
    if (Math.abs(pA + pNotA - 1) > 1e-9) {
      throw new Error('P(A) and P(not A) must add up to 1.');
    }
    return pBgivenA * pA + pBgivenNotA * pNotA;
  }

  // Bayes theorem: P(A|B) equals P(B|A) times P(A), divided by P(B).
  function bayes(pA, pBgivenA, pB) {
    validateProb(pA, 'P(A)');
    validateProb(pBgivenA, 'P(B|A)');
    validateProb(pB, 'P(B)');
    if (pB <= 0) {
      throw new Error('P(B) must be more than zero, or the answer cannot be worked out.');
    }
    return pBgivenA * pA / pB;
  }

  function resultText(pA, pBgivenA, pB) {
    var answer = bayes(pA, pBgivenA, pB);
    return 'P(A|B) = ' + round4(answer) + '. With P(A) = ' + pA + ', P(B|A) = ' + pBgivenA + ' and P(B) = ' + pB + ', the chance of A happening now that B has happened is ' + round4(answer) + '.';
  }

  function resultTextWithParts(pA, pBgivenA, pNotA, pBgivenNotA) {
    var pB = computePB(pA, pBgivenA, pNotA, pBgivenNotA);
    var answer = bayes(pA, pBgivenA, pB);
    return 'P(B) = ' + round4(pB) + ', worked out from P(B|A) times P(A) plus P(B|not A) times P(not A). P(A|B) = ' + round4(answer) + '. With P(A) = ' + pA + ', P(B|A) = ' + pBgivenA + ' and P(B) = ' + round4(pB) + ', the chance of A happening now that B has happened is ' + round4(answer) + '.';
  }

  function bayesVisual(pA, pBgivenA, pB) {
    var answer;
    try { answer = bayes(pA, pBgivenA, pB); } catch (e) { return null; }
    var bars = [
      { label: 'P(A): ' + pA, value: pA, width: pA * 100 },
      { label: 'P(B|A): ' + pBgivenA, value: pBgivenA, width: pBgivenA * 100 },
      { label: 'P(B): ' + pB, value: pB, width: pB * 100 },
      { label: 'P(A|B): ' + round4(answer), value: answer, width: answer * 100 }
    ];
    return { bars: bars, text: 'P(A|B) = ' + round4(answer) + ' from P(A) = ' + pA + ', P(B|A) = ' + pBgivenA + ' and P(B) = ' + pB + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateProb: validateProb, computePB: computePB, bayes: bayes, resultText: resultText, resultTextWithParts: resultTextWithParts, bayesVisual: bayesVisual };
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
    var root = document.querySelector('[data-tool-shell="bayes-theorem-calculator"]');
    if (!root) { return; }
    var paInput = root.querySelector('#bt-pa');
    var pBgivenAInput = root.querySelector('#bt-pbgivena');
    var modeInput = root.querySelector('#bt-mode');
    var pbInput = root.querySelector('#bt-pb');
    var pNotAInput = root.querySelector('#bt-pnota');
    var pBgivenNotAInput = root.querySelector('#bt-pbgivennota');
    var directGroup = root.querySelector('#bt-direct-group');
    var partsGroup = root.querySelector('#bt-parts-group');
    var result = root.querySelector('#bt-result');
    var error = root.querySelector('#bt-error');
    var status = root.querySelector('#bt-status');
    var visualEmpty = root.querySelector('#bt-visual-empty');
    var visualContent = root.querySelector('#bt-visual-content');
    var visualText = root.querySelector('#bt-visual-text');
    var visualBars = root.querySelector('#bt-visual-bars');
    if (!paInput || !pBgivenAInput || !modeInput || !pbInput || !pNotAInput || !pBgivenNotAInput || !directGroup || !partsGroup || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function updateMode() {
      if (modeInput.value === 'parts') {
        directGroup.hidden = true;
        partsGroup.hidden = false;
      } else {
        directGroup.hidden = false;
        partsGroup.hidden = true;
      }
    }
    modeInput.addEventListener('change', updateMode);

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
        track.setAttribute('class', 'bt-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bt-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (paInput.value.trim() === '' || pBgivenAInput.value.trim() === '') {
        error.textContent = 'Enter P(A) and P(B|A) first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var pA = Number(paInput.value);
      var pBgivenA = Number(pBgivenAInput.value);
      var text;
      var pB;
      try {
        if (modeInput.value === 'parts') {
          if (pNotAInput.value.trim() === '' || pBgivenNotAInput.value.trim() === '') {
            error.textContent = 'Enter P(not A) and P(B|not A) first.';
            result.textContent = '';
            renderVisual(null);
            return;
          }
          var pNotA = Number(pNotAInput.value);
          var pBgivenNotA = Number(pBgivenNotAInput.value);
          text = resultTextWithParts(pA, pBgivenA, pNotA, pBgivenNotA);
          pB = computePB(pA, pBgivenA, pNotA, pBgivenNotA);
        } else {
          if (pbInput.value.trim() === '') {
            error.textContent = 'Enter P(B) first.';
            result.textContent = '';
            renderVisual(null);
            return;
          }
          pB = Number(pbInput.value);
          text = resultText(pA, pBgivenA, pB);
        }
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(bayesVisual(pA, pBgivenA, pB));
    }

    function clearAll() {
      paInput.value = '';
      pBgivenAInput.value = '';
      pbInput.value = '';
      pNotAInput.value = '';
      pBgivenNotAInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      paInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(paInput);
    bindKeys(pBgivenAInput);
    bindKeys(pbInput);
    bindKeys(pNotAInput);
    bindKeys(pBgivenNotAInput);

    root.querySelector('#bt-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bt-clear').addEventListener('click', clearAll);
    root.querySelector('#bt-example').addEventListener('click', function () {
      modeInput.value = 'direct';
      updateMode();
      paInput.value = '0.3';
      pBgivenAInput.value = '0.8';
      pbInput.value = '0.4';
      calculateNow();
    });
    root.querySelector('#bt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bayes-theorem-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
