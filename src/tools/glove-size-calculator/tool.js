(function () {
  'use strict';

  function gloveSize(handCircumference) {
    if (typeof handCircumference !== 'number' || isNaN(handCircumference) || !isFinite(handCircumference) || handCircumference <= 0) {
      throw new Error('Hand circumference must be more than zero inches.');
    }
    return Math.round(handCircumference * 2) / 2;
  }

  function formatSize(sizeNum) {
    if (sizeNum % 1 === 0) { return String(sizeNum); }
    return sizeNum.toFixed(1);
  }

  function resultText(handCircumference) {
    var sizeNum = gloveSize(handCircumference);
    return 'Your glove size is ' + formatSize(sizeNum) + ' for a hand circumference of ' + handCircumference + ' inches. Sizes vary by brand, so use this as a guide, not a guarantee of fit.';
  }

  function gloveVisual(handCircumference) {
    var sizeNum;
    try { sizeNum = gloveSize(handCircumference); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Hand circumference: ' + handCircumference + ' inches', value: handCircumference, width: handCircumference / 12 * 100 });
    bars.push({ label: 'Glove size: ' + formatSize(sizeNum), value: sizeNum, width: sizeNum / 12 * 100 });
    return {
      bars: bars,
      text: 'Glove size ' + formatSize(sizeNum) + ' for a hand circumference of ' + handCircumference + ' inches.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gloveSize: gloveSize, formatSize: formatSize, resultText: resultText, gloveVisual: gloveVisual };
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
    var root = document.querySelector('[data-tool-shell="glove-size-calculator"]');
    if (!root) { return; }
    var handInput = root.querySelector('#gl-hand');
    var result = root.querySelector('#gl-result');
    var error = root.querySelector('#gl-error');
    var status = root.querySelector('#gl-status');
    var visualEmpty = root.querySelector('#gl-visual-empty');
    var visualContent = root.querySelector('#gl-visual-content');
    var visualText = root.querySelector('#gl-visual-text');
    var visualBars = root.querySelector('#gl-visual-bars');
    if (!handInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'gl-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'gl-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (handInput.value.trim() === '') {
        error.textContent = 'Enter the hand circumference in inches first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var handNum = Number(handInput.value);
      var text;
      try { text = resultText(handNum); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(gloveVisual(handNum));
    }

    function clearAll() {
      handInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      handInput.focus();
    }

    handInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gl-calculate').addEventListener('click', calculateNow);
    root.querySelector('#gl-clear').addEventListener('click', clearAll);
    root.querySelector('#gl-example').addEventListener('click', function () {
      handInput.value = '9';
      calculateNow();
    });
    root.querySelector('#gl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'glove-size-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
