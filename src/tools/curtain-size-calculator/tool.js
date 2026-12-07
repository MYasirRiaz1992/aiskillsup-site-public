(function () {
  'use strict';

  function curtainCalc(windowWidthInches, fullness) {
    if (typeof windowWidthInches !== 'number' || isNaN(windowWidthInches) || !isFinite(windowWidthInches) || windowWidthInches <= 0) {
      throw new Error('Window width must be more than zero inches.');
    }
    if (typeof fullness !== 'number' || isNaN(fullness) || !isFinite(fullness) || fullness <= 0) {
      throw new Error('Fullness must be more than zero.');
    }
    var widthInches = windowWidthInches * fullness;
    return {
      widthInches: Math.round(widthInches * 100) / 100,
      widthFeet: Math.round(widthInches / 12 * 100) / 100
    };
  }

  function resultText(windowWidthInches, fullness) {
    var out = curtainCalc(windowWidthInches, fullness);
    return 'Curtain width ' + out.widthInches + ' inches (' + out.widthFeet + ' feet) for a ' + windowWidthInches + ' inch window with fullness ' + fullness + '.';
  }

  function curtainVisual(windowWidthInches, fullness) {
    var out;
    try { out = curtainCalc(windowWidthInches, fullness); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Window width: ' + windowWidthInches + ' inches', value: windowWidthInches, width: Math.min(100, windowWidthInches / 1.2) });
    bars.push({ label: 'Curtain width: ' + out.widthInches + ' inches', value: out.widthInches, width: Math.min(100, out.widthInches / 1.2) });
    return {
      bars: bars,
      text: 'Curtain width ' + out.widthInches + ' inches (' + out.widthFeet + ' feet).'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { curtainCalc: curtainCalc, resultText: resultText, curtainVisual: curtainVisual };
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
    var root = document.querySelector('[data-tool-shell="curtain-size-calculator"]');
    if (!root) { return; }
    var windowInput = root.querySelector('#cu-window');
    var fullInput = root.querySelector('#cu-full');
    var result = root.querySelector('#cu-result');
    var error = root.querySelector('#cu-error');
    var status = root.querySelector('#cu-status');
    var visualEmpty = root.querySelector('#cu-visual-empty');
    var visualContent = root.querySelector('#cu-visual-content');
    var visualText = root.querySelector('#cu-visual-text');
    var visualBars = root.querySelector('#cu-visual-bars');
    if (!windowInput || !fullInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cu-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cu-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (windowInput.value.trim() === '' || fullInput.value.trim() === '') {
        error.textContent = 'Enter the window width and the fullness first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var windowNum = Number(windowInput.value);
      var fullNum = Number(fullInput.value);
      var text;
      try { text = resultText(windowNum, fullNum); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(curtainVisual(windowNum, fullNum));
    }

    function clearAll() {
      windowInput.value = '';
      fullInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      windowInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(windowInput);
    bindKeys(fullInput);

    root.querySelector('#cu-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cu-clear').addEventListener('click', clearAll);
    root.querySelector('#cu-example').addEventListener('click', function () {
      windowInput.value = '48';
      fullInput.value = '2';
      calculateNow();
    });
    root.querySelector('#cu-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cu-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'curtain-size-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
