(function () {
  'use strict';

  function letterValueSum(name) {
    if (typeof name !== 'string') { return 0; }
    var sum = 0;
    var i;
    for (i = 0; i < name.length; i++) {
      var ch = name[i].toLowerCase();
      if (ch >= 'a' && ch <= 'z') {
        sum += ch.charCodeAt(0) - 96;
      }
    }
    return sum;
  }

  function calculateLovePercent(nameOne, nameTwo) {
    if (typeof nameOne !== 'string' || typeof nameTwo !== 'string') { return null; }
    if (nameOne.trim() === '' || nameTwo.trim() === '') { return null; }
    var total = letterValueSum(nameOne) + letterValueSum(nameTwo);
    return total % 101;
  }

  function loveMessage(percent) {
    if (typeof percent !== 'number' || !isFinite(percent)) { return ''; }
    if (percent >= 80) { return 'A very strong match. You two look like a great pair, just for fun.'; }
    if (percent >= 60) { return 'A good match. There is a lot to like here, just for fun.'; }
    if (percent >= 40) { return 'A fair match. You get along in some ways, just for fun.'; }
    if (percent >= 20) { return 'A low match, but every pair is different, just for fun.'; }
    return 'A very low match on this fun scale, but it means nothing in real life.';
  }

  function calculateLove(nameOne, nameTwo) {
    var percent = calculateLovePercent(nameOne, nameTwo);
    if (percent === null) {
      return { error: 'Enter both names first, then calculate the match.' };
    }
    return { percent: percent, message: loveMessage(percent) };
  }

  function loveVisual(percent) {
    if (typeof percent !== 'number' || !isFinite(percent) || percent < 0 || percent > 100) { return null; }
    return { percent: percent, text: percent + ' percent match', note: loveMessage(percent) };
  }

  function loveResultLine(nameOne, nameTwo, percent) {
    if (percent === null || typeof percent !== 'number') { return ''; }
    return nameOne.trim() + ' and ' + nameTwo.trim() + ': ' + percent + ' percent match.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { letterValueSum: letterValueSum, calculateLovePercent: calculateLovePercent, loveMessage: loveMessage, calculateLove: calculateLove, loveVisual: loveVisual, loveResultLine: loveResultLine };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="love-calculator"]');
    if (!root) { return; }
    var nameOneInput = root.querySelector('#lc-name-one');
    var nameTwoInput = root.querySelector('#lc-name-two');
    var result = root.querySelector('#lc-result');
    var error = root.querySelector('#lc-error');
    var status = root.querySelector('#lc-status');
    var visualEmpty = root.querySelector('#lc-visual-empty');
    var visualContent = root.querySelector('#lc-visual-content');
    var visualText = root.querySelector('#lc-visual-text');
    var visualFill = root.querySelector('#lc-visual-fill');
    var visualNote = root.querySelector('#lc-visual-note');
    if (!nameOneInput || !nameTwoInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualFill || !visualNote) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      visualNote.textContent = data.note;
      visualFill.style.width = data.percent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var outcome = calculateLove(nameOneInput.value, nameTwoInput.value);
      if (outcome.error) {
        error.textContent = outcome.error;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var line = loveResultLine(nameOneInput.value, nameTwoInput.value, outcome.percent);
      result.textContent = line + ' ' + outcome.message;
      renderVisual(loveVisual(outcome.percent));
    }
    root.querySelector('#lc-calculate').addEventListener('click', calculate);

    function clearAll() {
      nameOneInput.value = '';
      nameTwoInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      nameOneInput.focus();
    }
    root.querySelector('#lc-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    nameOneInput.addEventListener('keydown', onKey);
    nameTwoInput.addEventListener('keydown', onKey);

    root.querySelector('#lc-example').addEventListener('click', function () {
      nameOneInput.value = 'Alex';
      nameTwoInput.value = 'Sam';
      calculate();
    });
    root.querySelector('#lc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'love-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
