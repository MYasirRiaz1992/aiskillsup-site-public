(function () {
  'use strict';

  var ONES = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
    eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
    fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19
  };

  var TENS = {
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
    seventy: 70, eighty: 80, ninety: 90
  };

  var SCALES = {
    hundred: 100, thousand: 1000, million: 1000000, billion: 1000000000
  };

  function wordsToNumber(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type some number words first.');
    }
    var words = text.toLowerCase().replace(/-/g, ' ').split(/\s+/);
    var negative = false;
    var total = 0;
    var current = 0;
    var seenDigit = false;
    var decimalPart = '';
    var inDecimal = false;
    var i;
    var word;
    for (i = 0; i < words.length; i = i + 1) {
      word = words[i];
      if (word === '' || word === 'and') { continue; }
      if ((word === 'negative' || word === 'minus') && i === 0) {
        negative = true;
        continue;
      }
      if (word === 'point') {
        if (inDecimal) { throw new Error('The word point can appear only once.'); }
        inDecimal = true;
        continue;
      }
      if (inDecimal) {
        if (ONES[word] !== undefined && ONES[word] <= 9) {
          decimalPart += String(ONES[word]);
          seenDigit = true;
          continue;
        }
        throw new Error('After point, use single digit words like five.');
      }
      if (ONES[word] !== undefined) {
        current += ONES[word];
        seenDigit = true;
        continue;
      }
      if (TENS[word] !== undefined) {
        current += TENS[word];
        seenDigit = true;
        continue;
      }
      if (word === 'hundred') {
        if (current === 0) { current = 1; }
        current = current * 100;
        seenDigit = true;
        continue;
      }
      if (SCALES[word] !== undefined) {
        if (current === 0) { current = 1; }
        total += current * SCALES[word];
        current = 0;
        seenDigit = true;
        continue;
      }
      throw new Error('I do not know the word "' + word + '". Use number words only.');
    }
    if (!seenDigit) {
      throw new Error('Type some number words first.');
    }
    var whole = total + current;
    var result = whole;
    if (decimalPart !== '') {
      result = Number(String(whole) + '.' + decimalPart);
    }
    if (negative) { result = -result; }
    return result;
  }

  function resultText(text) {
    var num = wordsToNumber(text);
    return '"' + text.trim() + '" = ' + String(num) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { wordsToNumber: wordsToNumber, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="words-to-number-converter"]');
    if (!root) { return; }
    var wordsInput = root.querySelector('#wn-words');
    var result = root.querySelector('#wn-result');
    var error = root.querySelector('#wn-error');
    var status = root.querySelector('#wn-status');
    if (!wordsInput || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (wordsInput.value.trim() === '') {
        error.textContent = 'Type some number words first.';
        result.textContent = '';
        return;
      }
      var text;
      try { text = resultText(wordsInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
    }

    function clearAll() {
      wordsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      wordsInput.focus();
    }

    wordsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wn-convert').addEventListener('click', convertNow);
    root.querySelector('#wn-clear').addEventListener('click', clearAll);
    root.querySelector('#wn-example').addEventListener('click', function () {
      wordsInput.value = 'one hundred twenty three';
      convertNow();
    });
    root.querySelector('#wn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'words-to-number-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
