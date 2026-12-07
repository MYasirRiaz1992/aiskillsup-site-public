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

  function mergeRowLeft(row) {
    if (row.length !== 4) { throw new Error('A row has 4 tiles.'); }
    var tiles = [];
    var i;
    for (i = 0; i < 4; i++) {
      var n = Number(row[i]);
      if (isNaN(n) || n < 0 || Math.floor(n) !== n) { throw new Error('Tiles hold whole numbers 0 or above.'); }
      if (n !== 0) { tiles.push(n); }
    }
    var out = [];
    var score = 0;
    for (i = 0; i < tiles.length; i++) {
      if (i + 1 < tiles.length && tiles[i] === tiles[i + 1]) {
        out.push(tiles[i] * 2);
        score += tiles[i] * 2;
        i++;
      } else {
        out.push(tiles[i]);
      }
    }
    while (out.length < 4) { out.push(0); }
    var moved = out.join(',') !== row.join(',');
    return { row: out, rowText: out.join(', '), score: score, moved: moved };
  }

  function moveBoardLeft(board) {
    if (board.length !== 16) { throw new Error('A board has 16 tiles.'); }
    var out = [];
    var score = 0;
    var moved = false;
    var r;
    for (r = 0; r < 4; r++) {
      var res = mergeRowLeft(board.slice(r * 4, r * 4 + 4));
      out = out.concat(res.row);
      score += res.score;
      if (res.moved) { moved = true; }
    }
    var best = 0;
    var i;
    for (i = 0; i < 16; i++) { if (out[i] > best) { best = out[i]; } }
    return { board: out, boardText: out.join(', '), score: score, best: best, moved: moved };
  }

  function reverseRows(board) {
    var out = [];
    var r;
    for (r = 0; r < 4; r++) {
      var row = board.slice(r * 4, r * 4 + 4);
      out = out.concat(row.reverse());
    }
    return out;
  }

  function transposeBoard(board) {
    var out = [];
    var r;
    var c;
    for (c = 0; c < 4; c++) {
      for (r = 0; r < 4; r++) { out.push(board[r * 4 + c]); }
    }
    return out;
  }

  function moveBoard(board, dir) {
    var work = board.slice();
    var res;
    if (dir === 'left') {
      res = moveBoardLeft(work);
    } else if (dir === 'right') {
      res = moveBoardLeft(reverseRows(work));
      res.board = reverseRows(res.board);
      res.boardText = res.board.join(', ');
    } else if (dir === 'up') {
      res = moveBoardLeft(transposeBoard(work));
      res.board = transposeBoard(res.board);
      res.boardText = res.board.join(', ');
    } else if (dir === 'down') {
      res = moveBoardLeft(reverseRows(transposeBoard(work)));
      res.board = transposeBoard(reverseRows(res.board));
      res.boardText = res.board.join(', ');
    } else {
      throw new Error('Direction is left, right, up, or down.');
    }
    var best = 0;
    var i;
    for (i = 0; i < 16; i++) { if (res.board[i] > best) { best = res.board[i]; } }
    res.best = best;
    return res;
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('2048 results (your score and best tile)');
    lines.push('Score: ' + outcome.score);
    lines.push('Best tile: ' + outcome.best);
    lines.push('Board: ' + outcome.boardText);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Score', num: outcome.score },
      { label: 'Best tile', num: outcome.best },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mergeRowLeft: mergeRowLeft, moveBoardLeft: moveBoardLeft, moveBoard: moveBoard, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'tf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="2048-game"]');
    if (!root) { return; }
    var result = root.querySelector('#tf-result');
    var error = root.querySelector('#tf-error');
    var status = root.querySelector('#tf-status');
    var chart = root.querySelector('#tf-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'New 2048 game started.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var tfBoard = root.querySelector('#tf-board');
    var tfTiles = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    var tfScore = 0;
    var tfOver = false;

    function render2048() {
      tfBoard.textContent = '';
      var i;
      for (i = 0; i < 16; i++) {
        var cell = document.createElement('div');
        cell.textContent = tfTiles[i] === 0 ? '' : String(tfTiles[i]);
        tfBoard.appendChild(cell);
      }
    }

    function spawnTile() {
      var empty = [];
      var i;
      for (i = 0; i < 16; i++) { if (tfTiles[i] === 0) { empty.push(i); } }
      if (empty.length === 0) { return; }
      var pick = empty[Math.floor(Math.random() * empty.length)];
      tfTiles[pick] = Math.random() < 0.9 ? 2 : 4;
    }

    function doMove(dir, spawnAfter) {
      if (tfOver) { return; }
      var res = moveBoard(tfTiles, dir);
      if (!res.moved) { return; }
      tfTiles = res.board;
      tfScore += res.score;
      if (spawnAfter) { spawnTile(); }
      render2048();
      var outcome = { board: tfTiles, boardText: tfTiles.join(', '), score: tfScore, best: res.best, moved: true };
      showOutcome(outcome);
      if (res.best >= 2048) { status.textContent = 'You win! You built the 2048 tile.'; tfOver = true; }
    }

    function doMain() {
      tfTiles = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      tfScore = 0;
      tfOver = false;
      spawnTile();
      spawnTile();
      render2048();
      result.textContent = '';
      error.textContent = '';
      status.textContent = 'New game started. Use the arrow keys or the buttons.';
      chart.textContent = '';
    }

    function clearAll() {
      tfTiles = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      tfScore = 0;
      tfOver = false;
      render2048();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.querySelector('#tf-up').addEventListener('click', function () { doMove('up', true); });
    root.querySelector('#tf-left').addEventListener('click', function () { doMove('left', true); });
    root.querySelector('#tf-right').addEventListener('click', function () { doMove('right', true); });
    root.querySelector('#tf-down').addEventListener('click', function () { doMove('down', true); });
    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); doMove('left', true); }
      if (event.key === 'ArrowRight') { event.preventDefault(); doMove('right', true); }
      if (event.key === 'ArrowUp') { event.preventDefault(); doMove('up', true); }
      if (event.key === 'ArrowDown') { event.preventDefault(); doMove('down', true); }
    });

    render2048();

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#tf-calc').addEventListener('click', doMain);
    root.querySelector('#tf-clear').addEventListener('click', clearAll);
    root.querySelector('#tf-example').addEventListener('click', function () {
  tfTiles = [2, 2, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      tfScore = 0;
      tfOver = false;
      render2048();
      doMove('left', false);
    });
    root.querySelector('#tf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', '2048-game-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
