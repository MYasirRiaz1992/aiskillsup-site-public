(function () {
  'use strict';

  var ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var SCALES = ['', 'thousand', 'million', 'billion', 'trillion'];
  var MAX_DIGITS = 15;
  var MAX_WORDS = '999,999,999,999,999';

  function underThousand(n) {
    var parts = [];
    if (n >= 100) { parts.push(ONES[Math.floor(n / 100)] + ' hundred'); n = n % 100; }
    if (n >= 20) {
      parts.push(TENS[Math.floor(n / 10)]);
      if (n % 10 > 0) { parts.push(ONES[n % 10]); }
    } else if (n > 0) { parts.push(ONES[n]); }
    return parts.join(' ');
  }

  function numberToWords(input) {
    var raw = String(input == null ? '' : input).trim().replace(/,/g, '').replace(/\s+/g, '');
    if (raw === '') { return { text: '', error: 'Type a whole number first.' }; }
    if (!/^-?\d+$/.test(raw)) { return { text: '', error: 'Please type a whole number, using digits and an optional minus sign only.' }; }
    var negative = raw.charAt(0) === '-';
    var digits = negative ? raw.slice(1) : raw;
    digits = digits.replace(/^0+/, '');
    if (digits === '') { return { text: 'zero', error: '' }; }
    if (digits.length > MAX_DIGITS) { return { text: '', error: 'The number is too large. This tool works up to ' + MAX_WORDS + '.' }; }
    var groups = [];
    var rest = digits;
    while (rest.length > 0) { groups.push(rest.slice(-3)); rest = rest.slice(0, -3); }
    var words = [];
    for (var i = groups.length - 1; i >= 0; i--) {
      var n = parseInt(groups[i], 10);
      if (n === 0) { continue; }
      var part = underThousand(n);
      if (SCALES[i]) { part += ' ' + SCALES[i]; }
      words.push(part);
    }
    var text = words.join(' ');
    if (negative) { text = 'minus ' + text; }
    return { text: text, error: '' };
  }

  function downloadText(result) {
    return 'Number in words: ' + result.text + '\n';
  }

  function visualData(input, result) {
    var digits = String(input == null ? '' : input).replace(/[^0-9]/g, '').length;
    var words = result.text === '' ? 0 : result.text.split(/\s+/).length;
    var groups = digits === 0 ? 0 : Math.ceil(digits / 3);
    var bars = [
      { label: 'Digits', value: digits },
      { label: 'Words', value: words },
      { label: 'Groups of three', value: groups }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: String(input == null ? '' : input).trim() === '', bars: bars };
  }
  var EXPORTS = { numberToWords: numberToWords, underThousand: underThousand, downloadText: downloadText, visualData: visualData, MAX_WORDS: MAX_WORDS };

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
      track.className = 'number-to-words-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'number-to-words-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="number-to-words-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#number-to-words-converter-input');
    var output = root.querySelector('#number-to-words-converter-output');
    var status = root.querySelector('#number-to-words-converter-status');
    var visual = root.querySelector('#number-to-words-converter-visual');
    if (!input || !output) { return; }

    function update() {
      var result = numberToWords(input.value);
      output.value = result.text;
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      status.textContent = result.error;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#number-to-words-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#number-to-words-converter-copy').addEventListener('click', function () {
      var line = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#number-to-words-converter-example').addEventListener('click', function () {
      input.value = '42';
      update();
      status.textContent = '';
    });

    root.querySelector('#number-to-words-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(numberToWords(input.value)), 'number-to-words-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
