(function () {
  'use strict';

  var ROWS = 6;
  var COLS = 7;
  var RED = 1;
  var YELLOW = 2;

  function createBoard() {
    var board = [];
    var r = 0;
    var c = 0;
    for (r = 0; r < ROWS; r++) {
      board.push([]);
      for (c = 0; c < COLS; c++) {
        board[r].push(0);
      }
    }
    return board;
  }

  function dropDisc(board, col, player) {
    var next = [];
    var r = 0;
    if (col < 0 || col >= COLS) { return null; }
    if (player !== RED && player !== YELLOW) { return null; }
    for (r = 0; r < ROWS; r++) {
      next.push(board[r].slice());
    }
    for (r = ROWS - 1; r >= 0; r--) {
      if (next[r][col] === 0) {
        next[r][col] = player;
        return { board: next, row: r };
      }
    }
    return null;
  }

  function checkWin(board, player) {
    var r = 0;
    var c = 0;
    var i = 0;
    var dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    var d = 0;
    var ok = true;
    for (r = 0; r < ROWS; r++) {
      for (c = 0; c < COLS; c++) {
        if (board[r][c] !== player) { continue; }
        for (d = 0; d < dirs.length; d++) {
          ok = true;
          for (i = 0; i < 4; i++) {
            var rr = r + dirs[d][0] * i;
            var cc = c + dirs[d][1] * i;
            if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS || board[rr][cc] !== player) {
              ok = false;
              break;
            }
          }
          if (ok) { return true; }
        }
      }
    }
    return false;
  }

  function isBoardFull(board) {
    var c = 0;
    for (c = 0; c < COLS; c++) {
      if (board[0][c] === 0) { return false; }
    }
    return true;
  }

  function playerName(player) {
    return player === RED ? 'Red' : 'Yellow';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createBoard: createBoard, dropDisc: dropDisc, checkWin: checkWin, isBoardFull: isBoardFull, playerName: playerName, RED: RED, YELLOW: YELLOW };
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
    var root = document.querySelector('[data-tool-shell="connect-four"]');
    if (!root) { return; }
    var boardEl = root.querySelector('#cf-board');
    var result = root.querySelector('#cf-result');
    var error = root.querySelector('#cf-error');
    var status = root.querySelector('#cf-status');
    if (!boardEl || !result || !error || !status) { return; }
    var board = createBoard();
    var current = RED;
    var over = false;
    var cells = [];

    function buildBoard() {
      var r = 0;
      var c = 0;
      boardEl.textContent = '';
      cells = [];
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          var cell = document.createElement('div');
          cell.setAttribute('class', 'cf-cell');
          boardEl.appendChild(cell);
          cells.push(cell);
        }
      }
    }

    function drawBoard() {
      var r = 0;
      var c = 0;
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          var cell = cells[r * COLS + c];
          if (board[r][c] === RED) {
            cell.setAttribute('class', 'cf-cell cf-red');
          } else if (board[r][c] === YELLOW) {
            cell.setAttribute('class', 'cf-cell cf-yellow');
          } else {
            cell.setAttribute('class', 'cf-cell');
          }
        }
      }
    }

    function playColumn(col) {
      error.textContent = '';
      if (over) {
        error.textContent = 'The game is over. Press Clear to start a new game.';
        return;
      }
      var move = dropDisc(board, col, current);
      if (move === null) {
        error.textContent = 'Column ' + (col + 1) + ' is full. Pick a different column.';
        return;
      }
      board = move.board;
      drawBoard();
      if (checkWin(board, current)) {
        result.textContent = playerName(current) + ' wins the game with four discs in a line.';
        status.textContent = playerName(current) + ' wins.';
        over = true;
        return;
      }
      if (isBoardFull(board)) {
        result.textContent = 'Draw. The board is full with no line of four.';
        status.textContent = 'Draw.';
        over = true;
        return;
      }
      current = current === RED ? YELLOW : RED;
      result.textContent = playerName(current) + ' to move.';
      status.textContent = '';
    }

    function clearAll() {
      board = createBoard();
      current = RED;
      over = false;
      result.textContent = 'Red to move.';
      error.textContent = '';
      status.textContent = '';
      drawBoard();
    }

    var colButtons = root.querySelectorAll('.cf-col-btn');
    var i = 0;
    for (i = 0; i < colButtons.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          playColumn(Number(btn.getAttribute('data-col')));
        });
      })(colButtons[i]);
    }

    document.addEventListener('keydown', function (event) {
      if (!root.contains(document.activeElement) && document.activeElement !== document.body) { return; }
      var n = Number(event.key);
      if (n >= 1 && n <= 7) { playColumn(n - 1); }
    });

    root.querySelector('#cf-clear').addEventListener('click', clearAll);
    root.querySelector('#cf-example').addEventListener('click', function () {
      clearAll();
      var moves = [0, 1, 0, 1, 0, 1, 0];
      var j = 0;
      for (j = 0; j < moves.length; j++) {
        playColumn(moves[j]);
      }
      status.textContent = 'Example played. Red wins with four discs in column 1.';
    });
    root.querySelector('#cf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'connect-four-result.txt');
      status.textContent = 'Result downloaded.';
    });

    buildBoard();
    drawBoard();
    result.textContent = 'Red to move.';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
