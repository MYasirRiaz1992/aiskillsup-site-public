(function () {
  'use strict';

  function binaryToDecimal(text) {
    var clean = String(text).trim();
    if (clean === '') { throw new Error('Enter a binary number first.'); }
    if (/[^01]/.test(clean)) { throw new Error('A binary number uses only 0 and 1.'); }
    if (clean.length > 53) { throw new Error('That binary number is too long. Use 53 bits or fewer.'); }
    var decimal = parseInt(clean, 2);
    var bits = [];
    var i;
    for (i = 0; i < clean.length; i++) {
      var place = Math.pow(2, clean.length - 1 - i);
      bits.push({ bit: clean.charAt(i), place: place, amount: clean.charAt(i) === '1' ? place : 0 });
    }
    return { binary: clean, decimal: decimal, bits: bits };
  }

  function binaryResultText(text) {
    var out = binaryToDecimal(text);
    var parts = [];
    var i;
    for (i = 0; i < out.bits.length; i++) {
      if (out.bits[i].bit === '1') { parts.push(String(out.bits[i].place)); }
    }
    if (parts.length === 0) { parts.push('0'); }
    return 'Binary ' + out.binary + ' equals decimal ' + out.decimal + ' (' + parts.join(' + ') + ' = ' + out.decimal + ').';
  }

  function binaryVisual(text) {
    var out;
    try { out = binaryToDecimal(text); } catch (e) { return null; }
    var bars = [];
    var i;
    for (i = 0; i < out.bits.length; i++) {
      bars.push({
        label: 'Bit ' + out.bits[i].bit + ' at place ' + out.bits[i].place + ': ' + out.bits[i].amount,
        amount: out.bits[i].amount,
        width: out.decimal === 0 ? 0 : out.bits[i].amount / out.decimal * 100
      });
    }
    return { bars: bars, text: 'Binary ' + out.binary + ' equals decimal ' + out.decimal + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { binaryToDecimal: binaryToDecimal, binaryResultText: binaryResultText, binaryVisual: binaryVisual };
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
    var root = document.querySelector('[data-tool-shell="binary-to-decimal-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#bd-input');
    var result = root.querySelector('#bd-result');
    var error = root.querySelector('#bd-error');
    var status = root.querySelector('#bd-status');
    var visualEmpty = root.querySelector('#bd-visual-empty');
    var visualContent = root.querySelector('#bd-visual-content');
    var visualText = root.querySelector('#bd-visual-text');
    var visualBars = root.querySelector('#bd-visual-bars');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Enter a binary number first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = binaryResultText(input.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(binaryVisual(input.value));
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bd-clear').addEventListener('click', clearAll);
    root.querySelector('#bd-example').addEventListener('click', function () {
      input.value = '1010';
      calculateNow();
    });
    root.querySelector('#bd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'binary-to-decimal-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
