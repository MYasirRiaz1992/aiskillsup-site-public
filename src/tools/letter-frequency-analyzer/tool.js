(function () {
  'use strict';

  function analyzeLetters(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type some text first.');
    }
    var lower = text.toLowerCase();
    var counts = {};
    var total = 0;
    var i;
    var ch;
    for (i = 0; i < lower.length; i = i + 1) {
      ch = lower[i];
      if (ch >= 'a' && ch <= 'z') {
        counts[ch] = (counts[ch] || 0) + 1;
        total = total + 1;
      }
    }
    if (total === 0) {
      throw new Error('Type some text with letters in it.');
    }
    var rows = [];
    var letter;
    for (letter in counts) {
      if (Object.prototype.hasOwnProperty.call(counts, letter)) {
        rows.push({ letter: letter, count: counts[letter], percent: Math.round(counts[letter] / total * 1000) / 10 });
      }
    }
    rows.sort(function (a, b) {
      if (b.count !== a.count) { return b.count - a.count; }
      if (a.letter < b.letter) { return -1; }
      if (a.letter > b.letter) { return 1; }
      return 0;
    });
    return { total: total, rows: rows, most: rows[0] };
  }

  function formatResult(analysis) {
    var parts = [];
    var i;
    for (i = 0; i < analysis.rows.length; i = i + 1) {
      parts.push(analysis.rows[i].letter + ': ' + analysis.rows[i].count);
    }
    return 'Total letters: ' + analysis.total + '. Most frequent letter: ' + analysis.most.letter + ' with ' + analysis.most.count + '. Counts: ' + parts.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { analyzeLetters: analyzeLetters, formatResult: formatResult };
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
    var root = document.querySelector('[data-tool-shell="letter-frequency-analyzer"]');
    if (!root) { return; }
    var input = root.querySelector('#lf-input');
    var result = root.querySelector('#lf-result');
    var bars = root.querySelector('#lf-bars');
    var error = root.querySelector('#lf-error');
    var status = root.querySelector('#lf-status');
    if (!input || !result || !error || !status || !bars) { return; }

    function analyzeNow() {
      error.textContent = '';
      status.textContent = '';
      bars.textContent = '';
      var analysis;
      try {
        analysis = analyzeLetters(input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = formatResult(analysis);
      var max = analysis.most.count;
      var i;
      for (i = 0; i < analysis.rows.length; i = i + 1) {
        (function (row) {
          var rowEl = document.createElement('div');
          rowEl.setAttribute('class', 'lf-bar-row');
          var labelEl = document.createElement('span');
          labelEl.setAttribute('class', 'lf-bar-label');
          labelEl.textContent = row.letter;
          var trackEl = document.createElement('div');
          trackEl.setAttribute('class', 'lf-bar-track');
          var fillEl = document.createElement('div');
          fillEl.setAttribute('class', 'lf-bar-fill');
          fillEl.style.width = Math.round(row.count / max * 100) + '%';
          trackEl.appendChild(fillEl);
          var countEl = document.createElement('span');
          countEl.textContent = row.count + ' (' + row.percent + '%)';
          rowEl.appendChild(labelEl);
          rowEl.appendChild(trackEl);
          rowEl.appendChild(countEl);
          bars.appendChild(rowEl);
        })(analysis.rows[i]);
      }
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      bars.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lf-analyze').addEventListener('click', analyzeNow);
    root.querySelector('#lf-clear').addEventListener('click', clearAll);
    root.querySelector('#lf-example').addEventListener('click', function () {
      input.value = 'hello';
      analyzeNow();
    });
    root.querySelector('#lf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'letter-frequency-analyzer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
