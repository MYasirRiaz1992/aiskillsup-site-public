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

  function seeded(seed) {
    var s = seed >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function parseSeed(raw, label) {
    if (raw === undefined || raw === null) { return null; }
    var text = String(raw).trim();
    if (text === '') { return null; }
    var num = Number(text);
    if (isNaN(num)) { throw new Error(label + ' is not a number. Type a number.'); }
    if (num < 0 || Math.floor(num) !== num) { throw new Error(label + ' must be a whole number 0 or above.'); }
    return num;
  }

  function randomFromSeed(seedText, label) {
    var seedNum = parseSeed(seedText, label);
    if (seedNum === null) { return Math.random; }
    return seeded(seedNum);
  }

  function pickFrom(list, rnd) {
    return list[Math.floor(rnd() * list.length)];
  }

  function parseDate(raw, label) {
    if (raw === undefined || raw === null) { throw new Error(label + ' is empty. Type a date such as 2026-12-07.'); }
    var text = String(raw).trim();
    if (text === '') { throw new Error(label + ' is empty. Type a date such as 2026-12-07.'); }
    var parts = text.split('-');
    if (parts.length !== 3) { throw new Error(label + ' must be a date such as 2026-12-07.'); }
    var y = Number(parts[0]);
    var mo = Number(parts[1]);
    var d = Number(parts[2]);
    if (isNaN(y) || isNaN(mo) || isNaN(d)) { throw new Error(label + ' must be a date such as 2026-12-07.'); }
    var ms = Date.UTC(y, mo - 1, d);
    var check = new Date(ms);
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) { throw new Error(label + ' is not a real date.'); }
    return ms;
  }

  var SUDOKU_PUZZLE = [5, 3, 0, 0, 7, 0, 0, 0, 0, 6, 0, 0, 1, 9, 5, 0, 0, 0, 0, 9, 8, 0, 0, 0, 0, 6, 0, 8, 0, 0, 0, 6, 0, 0, 0, 3, 4, 0, 0, 8, 0, 3, 0, 0, 1, 7, 0, 0, 0, 2, 0, 0, 0, 6, 0, 6, 0, 0, 0, 0, 2, 8, 0, 0, 0, 0, 4, 1, 9, 0, 0, 5, 0, 0, 0, 0, 8, 0, 0, 7, 9];
  var SUDOKU_SOLUTION = [5, 3, 4, 6, 7, 8, 9, 1, 2, 6, 7, 2, 1, 9, 5, 3, 4, 8, 1, 9, 8, 3, 4, 2, 5, 6, 7, 8, 5, 9, 7, 6, 1, 4, 2, 3, 4, 2, 6, 8, 5, 3, 7, 9, 1, 7, 1, 3, 9, 2, 4, 8, 5, 6, 9, 6, 1, 5, 3, 7, 2, 8, 4, 2, 8, 7, 4, 1, 9, 6, 3, 5, 3, 4, 5, 2, 8, 6, 1, 7, 9];

  function parseGrid(gridText) {
    var text = requireText(gridText, 'Grid');
    var parts = text.split(',');
    if (parts.length !== 81) { throw new Error('A Sudoku grid has 81 cells.'); }
    var out = [];
    var i;
    for (i = 0; i < 81; i++) {
      var n = Number(parts[i].trim());
      if (isNaN(n) || n < 0 || n > 9 || Math.floor(n) !== n) { throw new Error('Each cell holds a number from 0 to 9.'); }
      out.push(n);
    }
    return out;
  }

  function checkSudokuCell(row, col, num) {
    var r = parseNumZero(String(row), 'Row');
    var c = parseNumZero(String(col), 'Column');
    var n = parseNumZero(String(num), 'Number');
    if (r < 1 || r > 9 || c < 1 || c > 9) { throw new Error('Row and column are 1 to 9.'); }
    if (n < 1 || n > 9) { throw new Error('Number is 1 to 9.'); }
    var idx = (r - 1) * 9 + (c - 1);
    return { row: r, col: c, num: n, correct: SUDOKU_SOLUTION[idx] === n, answer: SUDOKU_SOLUTION[idx] };
  }

  function checkSudokuGrid(gridText) {
    var grid = parseGrid(gridText);
    var filled = 0;
    var correct = 0;
    var i;
    for (i = 0; i < 81; i++) {
      if (grid[i] !== 0) {
        filled++;
        if (grid[i] === SUDOKU_SOLUTION[i]) { correct++; }
      }
    }
    var rowOne = grid.slice(0, 9);
    var rowOneFull = rowOne.indexOf(0) < 0;
    var rowOneSum = 0;
    for (i = 0; i < 9; i++) { rowOneSum += rowOne[i]; }
    return { filled: filled, correct: correct, total: 81, score: filled === 0 ? 0 : Math.round(correct / filled * 100), rowOneSum: rowOneFull ? rowOneSum : null };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Sudoku results (how many of your numbers are right)');
    lines.push('Filled cells: ' + outcome.filled + ' of ' + outcome.total);
    lines.push('Correct cells: ' + outcome.correct);
    lines.push('Score: ' + outcome.score + ' percent');
    lines.push('Row 1 sum: ' + (outcome.rowOneSum === null ? 'row 1 is not full yet' : outcome.rowOneSum));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Correct cells', num: outcome.correct },
      { label: 'Filled cells', num: outcome.filled },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkSudokuCell: checkSudokuCell, checkSudokuGrid: checkSudokuGrid, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'su-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'su-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'su-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="sudoku"]');
    if (!root) { return; }
    var result = root.querySelector('#su-result');
    var error = root.querySelector('#su-error');
    var status = root.querySelector('#su-status');
    var chart = root.querySelector('#su-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Sudoku checked.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var suBoard = root.querySelector('#su-board');
    var suInputs = [];

    function buildSudoku() {
      suBoard.textContent = '';
      suInputs = [];
      var i;
      for (i = 0; i < 81; i++) {
        var cell = document.createElement('input');
        cell.setAttribute('type', 'text');
        cell.setAttribute('maxlength', '1');
        cell.setAttribute('aria-label', 'Row ' + (Math.floor(i / 9) + 1) + ' column ' + (i % 9 + 1));
        if (SUDOKU_PUZZLE[i] !== 0) {
          cell.value = String(SUDOKU_PUZZLE[i]);
          cell.setAttribute('disabled', '');
        }
        suBoard.appendChild(cell);
        suInputs.push(cell);
      }
    }

    function readGridText() {
      var vals = [];
      var i;
      for (i = 0; i < 81; i++) {
        var text = suInputs[i].value.trim();
        vals.push(text === '' ? '0' : text);
      }
      return vals.join(',');
    }

    function doMain() {
      var outcome;
      try {
        outcome = checkSudokuGrid(readGridText());
      } catch (e) {
        showErrorText(e.message);
        return;
      }
      showOutcome(outcome);
      if (outcome.filled === 81 && outcome.correct === 81) { status.textContent = 'You solved the Sudoku!'; }
    }

    function clearAll() {
      var i;
      for (i = 0; i < 81; i++) {
        if (SUDOKU_PUZZLE[i] === 0) { suInputs[i].value = ''; }
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    buildSudoku();

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#su-calc').addEventListener('click', doMain);
    root.querySelector('#su-clear').addEventListener('click', clearAll);
    root.querySelector('#su-example').addEventListener('click', function () {
  var rowOne = [4, 6, 8, 9, 1, 2];
      var cols = [2, 3, 5, 6, 7, 8];
      var k;
      for (k = 0; k < 6; k++) {
        suInputs[cols[k]].value = String(rowOne[k]);
      }
      doMain();
    });
    root.querySelector('#su-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#su-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sudoku-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
