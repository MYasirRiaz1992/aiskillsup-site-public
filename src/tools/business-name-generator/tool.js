(function () {
  'use strict';

  function cleanWord(word) {
    if (typeof word !== 'string') { return ''; }
    return word.replace(/\s+/g, ' ').trim();
  }

  function generateBusinessNames(wordOne, wordTwo, style) {
    var a = cleanWord(wordOne);
    var b = cleanWord(wordTwo);
    if (a === '' && b === '') { return null; }
    if (a === '') { a = b; }
    if (b === '') { b = a; }
    var names;
    if (style === 'classic') {
      names = [
        a + ' ' + b + ' House',
        a + ' and ' + b + ' Co',
        b + ' Trading',
        a + ' Emporium',
        b + ' Workshop',
        a + ' Mercantile',
        a + ' ' + b + ' Studio',
        b + ' Corner'
      ];
    } else if (style === 'playful') {
      names = [
        a + ' ' + b + ' Club',
        'The ' + a + ' ' + b,
        a + ' Pop',
        b + ' Joy',
        a + ' ' + b + ' Shack',
        b + ' Bunch',
        a + ' Twist',
        b + ' Nest'
      ];
    } else {
      names = [
        a + ' ' + b + ' Studio',
        a + ' Lab',
        b + ' Hub',
        a + ' Works',
        b + ' Collective',
        a + ' ' + b + ' Co',
        b + ' House',
        a + ' Space'
      ];
    }
    return names.slice();
  }

  function businessNamesVisual(names) {
    if (!names || names.length === 0) { return null; }
    return {
      count: names.length,
      text: names.length + ' names generated',
      items: names.slice()
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateBusinessNames: generateBusinessNames, businessNamesVisual: businessNamesVisual };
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
    var root = document.querySelector('[data-tool-shell="business-name-generator"]');
    if (!root) { return; }
    var wordOneInput = root.querySelector('#business-word-one');
    var wordTwoInput = root.querySelector('#business-word-two');
    var styleSelect = root.querySelector('#business-style');
    var result = root.querySelector('#business-result');
    var error = root.querySelector('#business-error');
    var status = root.querySelector('#business-status');
    var visualEmpty = root.querySelector('#business-visual-empty');
    var visualContent = root.querySelector('#business-visual-content');
    var visualText = root.querySelector('#business-visual-text');
    var visualList = root.querySelector('#business-visual-list');
    if (!wordOneInput || !wordTwoInput || !styleSelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualList) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        while (visualList.firstChild) { visualList.removeChild(visualList.firstChild); }
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualList.firstChild) { visualList.removeChild(visualList.firstChild); }
      data.items.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        visualList.appendChild(li);
      });
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      var names = generateBusinessNames(wordOneInput.value, wordTwoInput.value, styleSelect.value);
      if (!names) {
        error.textContent = 'Enter at least one keyword first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Here are ' + names.length + ' name ideas. The first idea is ' + names[0] + '.';
      renderVisual(businessNamesVisual(names));
    }
    root.querySelector('#business-generate').addEventListener('click', generate);

    function clearAll() {
      wordOneInput.value = '';
      wordTwoInput.value = '';
      styleSelect.value = 'modern';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      wordOneInput.focus();
    }
    root.querySelector('#business-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    wordOneInput.addEventListener('keydown', onKey);
    wordTwoInput.addEventListener('keydown', onKey);
    styleSelect.addEventListener('keydown', onKey);

    root.querySelector('#business-example').addEventListener('click', function () {
      wordOneInput.value = 'fresh';
      wordTwoInput.value = 'coffee';
      styleSelect.value = 'modern';
      generate();
    });
    root.querySelector('#business-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent + ' ' + visualList.textContent, status, 'Result copied.');
    });
    root.querySelector('#business-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n' + visualList.textContent + '\n', 'business-name-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
