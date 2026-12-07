(function () {
  'use strict';

  function hatSize(circumferenceInches) {
    if (typeof circumferenceInches !== 'number' || isNaN(circumferenceInches) || !isFinite(circumferenceInches) || circumferenceInches <= 0) {
      throw new Error('Head circumference must be more than zero inches.');
    }
    return circumferenceInches / Math.PI;
  }

  function formatSize(sizeNum) {
    return (Math.round(sizeNum * 100) / 100).toFixed(2);
  }

  function resultText(circumferenceInches) {
    var sizeNum = hatSize(circumferenceInches);
    return 'Your US hat size is about ' + formatSize(sizeNum) + ' for a head circumference of ' + circumferenceInches + ' inches. Sizes vary by brand, so use this as a guide, not a guarantee of fit.';
  }

  function hatVisual(circumferenceInches) {
    var sizeNum;
    try { sizeNum = hatSize(circumferenceInches); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Head circumference: ' + circumferenceInches + ' inches', value: circumferenceInches, width: circumferenceInches / 30 * 100 });
    bars.push({ label: 'US hat size: ' + formatSize(sizeNum), value: sizeNum, width: sizeNum / 8 * 100 });
    return {
      bars: bars,
      text: 'US hat size about ' + formatSize(sizeNum) + ' for a head circumference of ' + circumferenceInches + ' inches.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hatSize: hatSize, formatSize: formatSize, resultText: resultText, hatVisual: hatVisual };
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
    var root = document.querySelector('[data-tool-shell="hat-size-calculator"]');
    if (!root) { return; }
    var circInput = root.querySelector('#hs-circ');
    var result = root.querySelector('#hs-result');
    var error = root.querySelector('#hs-error');
    var status = root.querySelector('#hs-status');
    var visualEmpty = root.querySelector('#hs-visual-empty');
    var visualContent = root.querySelector('#hs-visual-content');
    var visualText = root.querySelector('#hs-visual-text');
    var visualBars = root.querySelector('#hs-visual-bars');
    if (!circInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'hs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'hs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (circInput.value.trim() === '') {
        error.textContent = 'Enter the head circumference in inches first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var circNum = Number(circInput.value);
      var text;
      try { text = resultText(circNum); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(hatVisual(circNum));
    }

    function clearAll() {
      circInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      circInput.focus();
    }

    circInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#hs-clear').addEventListener('click', clearAll);
    root.querySelector('#hs-example').addEventListener('click', function () {
      circInput.value = '22';
      calculateNow();
    });
    root.querySelector('#hs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hat-size-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
