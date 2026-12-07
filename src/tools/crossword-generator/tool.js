(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseNumZero(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function parseAnyNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    return num;
  }

  function requireText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type something.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type something.');
    }
    return text;
  }

  function splitList(raw, label) {
    var text = requireText(raw, label);
    var parts = text.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item !== '') { out.push(item); }
    }
    if (out.length === 0) { throw new Error(label + ' is empty. Type at least one item.'); }
    return out;
  }

  function parseOptional(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function calcCrossword(entriesText) {
    var text = requireText(entriesText, 'Entries');
    var parts = text.split(',');
    var entries = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item === '') { continue; }
      var fields = item.split('|');
      if (fields.length !== 2 || fields[0].trim() === '' || fields[1].trim() === '') { throw new Error('Each entry needs a word and a clue, written as word | clue.'); }
      var w = fields[0].trim().toUpperCase().replace(/[^A-Z]/g, '');
      if (w === '') { throw new Error('Each word must have letters.'); }
      entries.push({ word: w, clue: fields[1].trim() });
    }
    if (entries.length === 0) { throw new Error('Entries is empty. Type at least one entry.'); }
    var size = 15;
    var grid = [];
    var r;
    var c;
    for (r = 0; r < size; r++) {
      grid.push([]);
      for (c = 0; c < size; c++) { grid[r].push(''); }
    }
    function canPlace(word, row, col, dir) {
      var k;
      for (k = 0; k < word.length; k++) {
        var rr = dir === 0 ? row : row + k;
        var cc = dir === 0 ? col + k : col;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) { return false; }
        var cell = grid[rr][cc];
        if (cell !== '' && cell !== word.charAt(k)) { return false; }
      }
      return true;
    }
    function doPlace(word, row, col, dir) {
      var k;
      for (k = 0; k < word.length; k++) {
        if (dir === 0) { grid[row][col + k] = word.charAt(k); }
        else { grid[row + k][col] = word.charAt(k); }
      }
    }
    var first = entries[0].word;
    doPlace(first, 0, 0, 0);
    var placedWords = [{ word: first, row: 0, col: 0, dir: 0 }];
    var placed = 1;
    var ei;
    var wi2;
    var li;
    var lj;
    for (ei = 1; ei < entries.length; ei++) {
      var word = entries[ei].word;
      var done = false;
      for (wi2 = 0; wi2 < placedWords.length && !done; wi2++) {
        var pw = placedWords[wi2];
        for (li = 0; li < word.length && !done; li++) {
          for (lj = 0; lj < pw.word.length && !done; lj++) {
            if (word.charAt(li) === pw.word.charAt(lj)) {
              if (pw.dir === 0) {
                var crossRow = pw.row;
                var crossCol = pw.col + lj;
                if (canPlace(word, crossRow - li, crossCol, 1)) {
                  doPlace(word, crossRow - li, crossCol, 1);
                  placedWords.push({ word: word, row: crossRow - li, col: crossCol, dir: 1 });
                  done = true;
                }
              } else {
                var crossRow2 = pw.row + lj;
                var crossCol2 = pw.col;
                if (canPlace(word, crossRow2, crossCol2 - li, 0)) {
                  doPlace(word, crossRow2, crossCol2 - li, 0);
                  placedWords.push({ word: word, row: crossRow2, col: crossCol2 - li, dir: 0 });
                  done = true;
                }
              }
            }
          }
        }
      }
      if (!done) {
        var row2;
        for (row2 = 0; row2 < size && !done; row2++) {
          if (canPlace(word, row2, 0, 0)) {
            doPlace(word, row2, 0, 0);
            placedWords.push({ word: word, row: row2, col: 0, dir: 0 });
            done = true;
          }
        }
      }
      if (done) { placed = placed + 1; }
    }
    if (placed < entries.length) { throw new Error('Not all words fit in the crossword. Use fewer words or words that share letters.'); }
    var rowsText = [];
    for (r = 0; r < size; r++) {
      var rowText = '';
      for (c = 0; c < size; c++) { rowText = rowText + (grid[r][c] === '' ? '.' : grid[r][c]); }
      if (rowText.replace(/\./g, '') !== '') { rowsText.push(rowText); }
    }
    var clueText = '';
    for (i = 0; i < entries.length; i++) {
      clueText = clueText + (i + 1) + '. ' + entries[i].clue + ' (' + entries[i].word.length + ' letters); ';
    }
    return { words: entries.length, clues: entries.length, placed: placed, firstWord: entries[0].word, gridText: rowsText.join('\n'), cluesText: clueText };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Crossword generator results (words cross where they share a letter)');
    lines.push('Words in the puzzle: ' + outcome.words);
    lines.push('Clues: ' + outcome.clues);
    lines.push('Words placed: ' + outcome.placed);
    lines.push('First word: ' + outcome.firstWord);
    lines.push('Clues: ' + outcome.cluesText);
    lines.push('Grid: \n' + outcome.gridText);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Words in the puzzle', num: outcome.words },
      { label: 'Words placed', num: outcome.placed },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCrossword: calcCrossword, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'cw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cw-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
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
    var root = document.querySelector('[data-tool-shell="crossword-generator"]');
    if (!root) { return; }
    var entriesInput = root.querySelector('#cw-entries');
    var result = root.querySelector('#cw-result');
    var error = root.querySelector('#cw-error');
    var status = root.querySelector('#cw-status');
    var chart = root.querySelector('#cw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCrossword(entriesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Crossword puzzle built.';
    }

    function clearAll() {
      entriesInput.value = '';
      entriesInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#cw-calc').addEventListener('click', calcNow);
    root.querySelector('#cw-clear').addEventListener('click', clearAll);
    root.querySelector('#cw-example').addEventListener('click', function () {
      entriesInput.value = 'apple|a fruit, pear|a fruit, grape|a fruit, lemon|a sour fruit, melon|a fruit';
      calcNow();
    });
    root.querySelector('#cw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'crossword-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
