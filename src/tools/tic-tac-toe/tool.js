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

  var TT_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

  function checkWinner(board) {
    var cells = typeof board === 'string' ? board.split('') : board.slice();
    if (cells.length !== 9) { throw new Error('A board has 9 cells.'); }
    var xCount = 0;
    var oCount = 0;
    var i;
    for (i = 0; i < 9; i++) {
      if (cells[i] === 'X') { xCount++; }
      else if (cells[i] === 'O') { oCount++; }
      else if (cells[i] !== '' && cells[i] !== '.') { throw new Error('Cells hold X, O, or nothing.'); }
    }
    var line = null;
    var winner = null;
    for (i = 0; i < TT_LINES.length; i++) {
      var a = TT_LINES[i][0], b = TT_LINES[i][1], c = TT_LINES[i][2];
      if (cells[a] !== '' && cells[a] !== '.' && cells[a] === cells[b] && cells[b] === cells[c]) {
        winner = cells[a];
        line = TT_LINES[i];
        break;
      }
    }
    var full = xCount + oCount === 9;
    if (winner === null && full) { winner = 'Draw'; }
    return { winner: winner, line: line, xCount: xCount, oCount: oCount, boardText: cells.join('') };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Tic tac toe results (who won the game)');
    lines.push('Winner: ' + (outcome.winner === null ? 'No winner yet' : outcome.winner));
    lines.push('X marks: ' + outcome.xCount);
    lines.push('O marks: ' + outcome.oCount);
    lines.push('Winning line: ' + (outcome.line === null ? 'none' : outcome.line.join(', ')));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'X marks', num: outcome.xCount },
      { label: 'O marks', num: outcome.oCount },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkWinner: checkWinner, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'tt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="tic-tac-toe"]');
    if (!root) { return; }
    var result = root.querySelector('#tt-result');
    var error = root.querySelector('#tt-error');
    var status = root.querySelector('#tt-status');
    var chart = root.querySelector('#tt-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'New tic tac toe game started.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var boardBox = root.querySelector('#tt-board');
    var cells = ['', '', '', '', '', '', '', '', ''];
    var turn = 'X';
    var over = false;

    function renderTicTac() {
      boardBox.textContent = '';
      var i;
      for (i = 0; i < 9; i++) {
        var btn = document.createElement('button');
        btn.setAttribute('type', 'button');
        btn.setAttribute('data-cell', String(i));
        btn.textContent = cells[i] === '' ? ' ' : cells[i];
        (function (idx, b) {
          b.addEventListener('click', function () { placeMark(idx); });
        })(i, btn);
        boardBox.appendChild(btn);
      }
    }

    function placeMark(idx) {
      if (over) { return; }
      if (cells[idx] !== '') { return; }
      cells[idx] = turn;
      renderTicTac();
      var outcome = checkWinner(cells.join(''));
      if (outcome.winner !== null) {
        over = true;
        showOutcome(outcome);
        if (outcome.winner === 'Draw') { status.textContent = 'Draw! No one wins.'; }
        else { status.textContent = outcome.winner + ' wins!'; }
      } else {
        turn = turn === 'X' ? 'O' : 'X';
        status.textContent = turn + ' to play.';
      }
    }

    function doMain() {
      cells = ['', '', '', '', '', '', '', '', ''];
      turn = 'X';
      over = false;
      renderTicTac();
      result.textContent = '';
      error.textContent = '';
      status.textContent = 'New game started. X to play.';
      chart.textContent = '';
    }

    function clearAll() {
      cells = ['', '', '', '', '', '', '', '', ''];
      turn = 'X';
      over = false;
      renderTicTac();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    renderTicTac();

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#tt-calc').addEventListener('click', doMain);
    root.querySelector('#tt-clear').addEventListener('click', clearAll);
    root.querySelector('#tt-example').addEventListener('click', function () {
  doMain();
      placeMark(0);
      placeMark(3);
      placeMark(1);
      placeMark(4);
      placeMark(2);
    });
    root.querySelector('#tt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'tic-tac-toe-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
