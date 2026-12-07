(function () {
  'use strict';

  function countWords(text) {
    var clean = String(text || '').trim();
    if (clean === '') { return 0; }
    return clean.split(/\s+/).length;
  }

  function countChars(text) {
    return String(text || '').length;
  }

  function findVariables(text) {
    var found = [];
    var re = /\{([A-Za-z0-9_]+)\}/g;
    var m;
    while ((m = re.exec(String(text || ''))) !== null) {
      if (found.indexOf(m[1]) === -1) { found.push(m[1]); }
    }
    return found;
  }

  function countSentences(text) {
    var parts = String(text || '').split(/[.!?]+/);
    var total = 0;
    var i;
    for (i = 0; i < parts.length; i++) {
      if (parts[i].trim() !== '') { total++; }
    }
    return total;
  }

  function measurePrompt(text) {
    return {
      words: countWords(text),
      chars: countChars(text),
      variables: findVariables(text),
      sentences: countSentences(text)
    };
  }

  function comparePrompts(first, second) {
    var a = measurePrompt(first);
    var b = measurePrompt(second);
    var longer = 'equal';
    if (a.words > b.words) { longer = 'first'; }
    if (b.words > a.words) { longer = 'second'; }
    return {
      first: a,
      second: b,
      longerByWords: longer,
      wordDifference: Math.abs(a.words - b.words)
    };
  }

  function compareText(first, second) {
    var outcome = comparePrompts(first, second);
    var lines = [];
    lines.push('First prompt: ' + outcome.first.words + ' words, ' + outcome.first.chars + ' characters, ' + outcome.first.variables.length + ' variables, ' + outcome.first.sentences + ' sentences.');
    lines.push('Second prompt: ' + outcome.second.words + ' words, ' + outcome.second.chars + ' characters, ' + outcome.second.variables.length + ' variables, ' + outcome.second.sentences + ' sentences.');
    if (outcome.longerByWords === 'equal') {
      lines.push('Both prompts have the same word count.');
    } else if (outcome.longerByWords === 'first') {
      lines.push('The first prompt has more words, by ' + outcome.wordDifference + '.');
    } else {
      lines.push('The second prompt has more words, by ' + outcome.wordDifference + '.');
    }
    if (outcome.first.variables.length > 0) {
      lines.push('Variables in the first prompt: ' + outcome.first.variables.join(', ') + '.');
    }
    if (outcome.second.variables.length > 0) {
      lines.push('Variables in the second prompt: ' + outcome.second.variables.join(', ') + '.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countWords: countWords, countChars: countChars, findVariables: findVariables, countSentences: countSentences, measurePrompt: measurePrompt, comparePrompts: comparePrompts, compareText: compareText };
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

  function renderChart(chartEl, rows) {
    var max = 1;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > max) { max = rows[i].num; }
    }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'pc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pc-chart-bar');
      pct = Math.round(rows[i].num / max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="prompt-comparison-tool"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#pc-first');
    var secondInput = root.querySelector('#pc-second');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var chart = root.querySelector('#pc-chart');
    if (!firstInput || !secondInput || !result || !error || !status || !chart) { return; }

    function compareNow() {
      error.textContent = '';
      status.textContent = '';
      if (firstInput.value.trim() === '' || secondInput.value.trim() === '') {
        error.textContent = 'Type both prompts first.';
        result.textContent = '';
        return;
      }
      var outcome = comparePrompts(firstInput.value, secondInput.value);
      result.textContent = compareText(firstInput.value, secondInput.value);
      renderChart(chart, [
        { label: 'First prompt words', num: outcome.first.words },
        { label: 'Second prompt words', num: outcome.second.words },
        { label: 'First prompt characters', num: outcome.first.chars },
        { label: 'Second prompt characters', num: outcome.second.chars }
      ]);
      status.textContent = 'Prompts compared.';
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      firstInput.focus();
    }

    firstInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-compare').addEventListener('click', compareNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      firstInput.value = 'Write a long story about a hero';
      secondInput.value = 'Write a story';
      compareNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-comparison-tool-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
