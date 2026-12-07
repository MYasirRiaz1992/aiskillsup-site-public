(function () {
  'use strict';

  function atbashChar(ch) {
    var code = ch.charCodeAt(0);
    if (code >= 97 && code <= 122) {
      return String.fromCharCode(122 - (code - 97));
    }
    if (code >= 65 && code <= 90) {
      return String.fromCharCode(90 - (code - 65));
    }
    return ch;
  }

  function atbash(text) {
    var input = text || '';
    if (input.trim() === '') {
      return { error: 'Type some text first.', value: '' };
    }
    var out = '';
    var i;
    for (i = 0; i < input.length; i++) {
      out += atbashChar(input.charAt(i));
    }
    return { error: '', value: out };
  }

  function countLetters(text) {
    var letters = 0;
    var other = 0;
    var i;
    var input = text || '';
    for (i = 0; i < input.length; i++) {
      var code = input.charCodeAt(i);
      if ((code >= 97 && code <= 122) || (code >= 65 && code <= 90)) {
        letters += 1;
      } else {
        other += 1;
      }
    }
    return { letters: letters, other: other, total: input.length };
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) {
      return parsed && parsed.error ? parsed.error : 'Type some text first.';
    }
    return parsed.value;
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed, inputText) {
    if (!parsed || parsed.error) {
      return { bars: [] };
    }
    var counts = countLetters(inputText || '');
    var biggest = Math.max(counts.total, 1);
    return {
      bars: [
        { label: 'Total characters', value: counts.total, percent: counts.total / biggest * 100 },
        { label: 'Letters changed', value: counts.letters, percent: counts.letters / biggest * 100 },
        { label: 'Other characters', value: counts.other, percent: counts.other / biggest * 100 }
      ],
      counts: counts
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { atbash: atbash, atbashChar: atbashChar, countLetters: countLetters, resultText: resultText, downloadText: downloadText, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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

  function renderVisual(container, parsed, inputText) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(parsed, inputText);
    if (!parsed || parsed.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Type text to see the counts.';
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
      track.className = 'atbash-cipher-visual-track';
      var fill = document.createElement('div');
      fill.className = 'atbash-cipher-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="atbash-cipher"]');
    if (!root) { return; }
    var input = root.querySelector('#atbash-cipher-input');
    var result = root.querySelector('#atbash-cipher-result');
    var status = root.querySelector('#atbash-cipher-status');
    var visual = root.querySelector('#atbash-cipher-visual');
    if (!input || !result) { return; }

    function show() {
      var parsed = atbash(input.value);
      if (parsed.error) {
        result.textContent = parsed.error;
        if (visual) { renderVisual(visual, parsed, input.value); }
        return parsed;
      }
      result.textContent = parsed.value;
      if (visual) { renderVisual(visual, parsed, input.value); }
      return parsed;
    }

    function clearAll() {
      input.value = '';
      result.textContent = 'Type text to see the Atbash result.';
      if (visual) { renderVisual(visual, null, ''); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        show();
      }
    });

    root.querySelector('#atbash-cipher-example').addEventListener('click', function () {
      input.value = 'hello';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#atbash-cipher-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#atbash-cipher-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'atbash-cipher-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#atbash-cipher-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
