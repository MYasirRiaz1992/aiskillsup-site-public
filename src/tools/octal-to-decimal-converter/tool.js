(function () {
  'use strict';

  function isValidOctal(text) {
    if (typeof text !== 'string' || text.length === 0) { return false; }
    var i;
    for (i = 0; i < text.length; i = i + 1) {
      if (text[i] < '0' || text[i] > '7') { return false; }
    }
    return true;
  }

  function octalToDecimal(text) {
    if (!isValidOctal(text)) {
      throw new Error('Enter an octal number using only the digits 0 to 7.');
    }
    return parseInt(text, 8);
  }

  function resultText(text) {
    var value = octalToDecimal(text);
    return 'Octal ' + text + ' equals decimal ' + value + '.';
  }

  function octalVisual(text) {
    var value;
    try { value = octalToDecimal(text); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Octal digits: ' + text.length, value: text.length, width: text.length / Math.max(value, 1) * 100 });
    bars.push({ label: 'Decimal value: ' + value, value: value, width: 100 });
    return { bars: bars, text: 'Octal ' + text + ' equals decimal ' + value + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isValidOctal: isValidOctal, octalToDecimal: octalToDecimal, resultText: resultText, octalVisual: octalVisual };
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
    var root = document.querySelector('[data-tool-shell="octal-to-decimal-converter"]');
    if (!root) { return; }
    var octalInput = root.querySelector('#od-octal');
    var result = root.querySelector('#od-result');
    var error = root.querySelector('#od-error');
    var status = root.querySelector('#od-status');
    var visualEmpty = root.querySelector('#od-visual-empty');
    var visualContent = root.querySelector('#od-visual-content');
    var visualText = root.querySelector('#od-visual-text');
    var visualBars = root.querySelector('#od-visual-bars');
    if (!octalInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'od-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'od-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (octalInput.value.trim() === '') {
        error.textContent = 'Enter an octal number first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(octalInput.value.trim()); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(octalVisual(octalInput.value.trim()));
    }

    function clearAll() {
      octalInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      octalInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(octalInput);

    root.querySelector('#od-calculate').addEventListener('click', calculateNow);
    root.querySelector('#od-clear').addEventListener('click', clearAll);
    root.querySelector('#od-example').addEventListener('click', function () {
      octalInput.value = '17';
      calculateNow();
    });
    root.querySelector('#od-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#od-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'od-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
