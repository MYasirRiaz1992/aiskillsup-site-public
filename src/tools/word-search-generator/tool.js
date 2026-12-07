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

  function seededRandom(seedNum) {
    var seed = seedNum;
    return function () {
      seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function calcWordSearch(wordsText, sizeText, seedText) {
    var words = splitList(wordsText, 'Words');
    var size = parseNum(sizeText, 'Grid size');
    var seed = parseNumZero(seedText, 'Seed number');
    if (size < 5 || size > 15) { throw new Error('Grid size must be between 5 and 15.'); }
    var clean = [];
    var i;
    for (i = 0; i < words.length; i++) {
      var w = words[i].toUpperCase().replace(/[^A-Z]/g, '');
      if (w === '') { throw new Error('Each word must have letters.'); }
      if (w.length > size) { throw new Error('The word ' + w + ' is too long for the grid.'); }
      clean.push(w);
    }
    var rand = seededRandom(seed);
    var grid = [];
    var r;
    var c;
    for (r = 0; r < size; r++) {
      grid.push([]);
      for (c = 0; c < size; c++) { grid[r].push(''); }
    }
    var placed = 0;
    var wi;
    var attempt;
    var dir;
    var row;
    var col;
    var ok;
    var k;
    for (wi = 0; wi < clean.length; wi++) {
      var word = clean[wi];
      var done = false;
      for (attempt = 0; attempt < 300 && !done; attempt++) {
        dir = Math.floor(rand() * 2);
        if (dir === 0) {
          row = Math.floor(rand() * size);
          col = Math.floor(rand() * (size - word.length + 1));
        } else {
          row = Math.floor(rand() * (size - word.length + 1));
          col = Math.floor(rand() * size);
        }
        ok = true;
        for (k = 0; k < word.length; k++) {
          var cell = dir === 0 ? grid[row][col + k] : grid[row + k][col];
          if (cell !== '' && cell !== word.charAt(k)) { ok = false; break; }
        }
        if (ok) {
          for (k = 0; k < word.length; k++) {
            if (dir === 0) { grid[row][col + k] = word.charAt(k); }
            else { grid[row + k][col] = word.charAt(k); }
          }
          done = true;
        }
      }
      if (done) { placed = placed + 1; }
    }
    if (placed < clean.length) { throw new Error('Not all words fit in the grid. Use a bigger grid or fewer words.'); }
    var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (r = 0; r < size; r++) {
      for (c = 0; c < size; c++) {
        if (grid[r][c] === '') { grid[r][c] = letters.charAt(Math.floor(rand() * 26)); }
      }
    }
    var rowsText = [];
    for (r = 0; r < size; r++) { rowsText.push(grid[r].join(' ')); }
    return { words: clean.length, size: size, cells: size * size, placed: placed, firstWord: clean[0], gridText: rowsText.join('\n') };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Word search generator results (a seeded puzzle gives the same grid every time for the same seed)');
    lines.push('Words in the puzzle: ' + outcome.words);
    lines.push('Grid size: ' + outcome.size + ' by ' + outcome.size);
    lines.push('Grid cells: ' + outcome.cells);
    lines.push('Words placed: ' + outcome.placed);
    lines.push('First word: ' + outcome.firstWord);
    lines.push('Grid: \n' + outcome.gridText);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Grid cells', num: outcome.cells },
      { label: 'Words placed', num: outcome.placed },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcWordSearch: calcWordSearch, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'ws-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ws-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ws-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="word-search-generator"]');
    if (!root) { return; }
    var wordsInput = root.querySelector('#ws-words');
    var sizeInput = root.querySelector('#ws-size');
    var seedInput = root.querySelector('#ws-seed');
    var result = root.querySelector('#ws-result');
    var error = root.querySelector('#ws-error');
    var status = root.querySelector('#ws-status');
    var chart = root.querySelector('#ws-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWordSearch(wordsInput.value, sizeInput.value, seedInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Word search puzzle built.';
    }

    function clearAll() {
      wordsInput.value = '';
      sizeInput.value = '';
      seedInput.value = '';
      wordsInput.focus();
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

    root.querySelector('#ws-calc').addEventListener('click', calcNow);
    root.querySelector('#ws-clear').addEventListener('click', clearAll);
    root.querySelector('#ws-example').addEventListener('click', function () {
      wordsInput.value = 'cat, dog, bird, fish, lion';
      sizeInput.value = '10';
      seedInput.value = '7';
      calcNow();
    });
    root.querySelector('#ws-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ws-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'word-search-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
