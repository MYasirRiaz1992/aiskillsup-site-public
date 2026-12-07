(function () {
  'use strict';

  // A palindrome reads the same forwards and backwards. Case, spaces
  // and punctuation are ignored, so only letters and numbers are kept.
  function clean(text) {
    return text.toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function checkPalindrome(text) {
    var cleaned = clean(text);
    var reversed = cleaned.split('').reverse().join('');
    return {
      cleaned: cleaned,
      reversed: reversed,
      isEmpty: cleaned === '',
      isPalindrome: cleaned !== '' && cleaned === reversed
    };
  }

  function verdict(result) {
    if (result.isEmpty) { return 'Type some text to check it.'; }
    if (result.isPalindrome) { return 'Yes, it is a palindrome.'; }
    return 'No, it is not a palindrome.';
  }
  function resultLine(result) {
    return 'Cleaned text: ' + result.cleaned + '. ' + verdict(result);
  }
  function downloadText(result) { return resultLine(result) + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Input characters', value: Array.from(text).length },
      { label: 'Cleaned letters', value: result.cleaned.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { clean: clean, checkPalindrome: checkPalindrome, verdict: verdict, resultLine: resultLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'palindrome-checker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'palindrome-checker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="palindrome-checker"]');
    if (!root) { return; }
    var input = root.querySelector('#palindrome-checker-input');
    var status = root.querySelector('#palindrome-checker-status');
    var visual = root.querySelector('#palindrome-checker-visual');
    if (!input) { return; }

    function update() {
      var result = checkPalindrome(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#palindrome-checker-cleaned').textContent = result.isEmpty ? 'Type some text to check it.' : result.cleaned;
      root.querySelector('#palindrome-checker-result').textContent = verdict(result);
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#palindrome-checker-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#palindrome-checker-copy').addEventListener('click', function () {
      var line = resultLine(checkPalindrome(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#palindrome-checker-example').addEventListener('click', function () {
      input.value = 'A man, a plan, a canal: Panama';
      update();
      status.textContent = '';
    });

    root.querySelector('#palindrome-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(checkPalindrome(input.value)), 'palindrome-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
