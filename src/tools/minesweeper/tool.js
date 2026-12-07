(function () {
  'use strict';

  var DIFFICULTIES = {
    beginner: { rows: 9, cols: 9, mines: 10 },
    intermediate: { rows: 16, cols: 16, mines: 40 },
    expert: { rows: 16, cols: 30, mines: 99 }
  };

  function cellIndex(board, row, col) {
    return row * board.cols + col;
  }

  function inBounds(board, row, col) {
    return row >= 0 && row < board.rows && col >= 0 && col < board.cols;
  }

  function createBoard(difficultyKey, minePositions) {
    var key = DIFFICULTIES[difficultyKey] ? difficultyKey : 'beginner';
    var spec = DIFFICULTIES[key];
    var board = {
      difficulty: key,
      rows: spec.rows,
      cols: spec.cols,
      mines: spec.mines,
      status: 'playing',
      revealedCount: 0,
      flagCount: 0,
      cells: []
    };
    var total = spec.rows * spec.cols;
    var i;
    for (i = 0; i < total; i++) {
      board.cells.push({ mine: false, revealed: false, flagged: false, adjacent: 0 });
    }
    var positions = [];
    if (minePositions && minePositions.length) {
      positions = minePositions;
    } else {
      var all = [];
      for (i = 0; i < total; i++) { all.push(i); }
      for (i = all.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = all[i];
        all[i] = all[j];
        all[j] = tmp;
      }
      for (i = 0; i < spec.mines; i++) {
        positions.push([Math.floor(all[i] / spec.cols), all[i] % spec.cols]);
      }
    }
    var p;
    for (p = 0; p < positions.length; p++) {
      var r = positions[p][0];
      var c = positions[p][1];
      if (inBounds(board, r, c)) {
        board.cells[cellIndex(board, r, c)].mine = true;
      }
    }
    var r2;
    var c2;
    for (r2 = 0; r2 < board.rows; r2++) {
      for (c2 = 0; c2 < board.cols; c2++) {
        if (board.cells[cellIndex(board, r2, c2)].mine) { continue; }
        var count = 0;
        var dr;
        var dc;
        for (dr = -1; dr <= 1; dr++) {
          for (dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) { continue; }
            var nr = r2 + dr;
            var nc = c2 + dc;
            if (inBounds(board, nr, nc) && board.cells[cellIndex(board, nr, nc)].mine) { count++; }
          }
        }
        board.cells[cellIndex(board, r2, c2)].adjacent = count;
      }
    }
    return board;
  }

  function countMines(board) {
    if (!board || !board.cells) { return 0; }
    var count = 0;
    var i;
    for (i = 0; i < board.cells.length; i++) {
      if (board.cells[i].mine) { count++; }
    }
    return count;
  }

  function countRevealed(board) {
    if (!board || !board.cells) { return 0; }
    var count = 0;
    var i;
    for (i = 0; i < board.cells.length; i++) {
      if (board.cells[i].revealed) { count++; }
    }
    return count;
  }

  function revealCell(board, row, col) {
    if (!board || !inBounds(board, row, col)) { return board; }
    if (board.status !== 'playing') { return board; }
    var cell = board.cells[cellIndex(board, row, col)];
    if (cell.revealed || cell.flagged) { return board; }
    if (cell.mine) {
      cell.revealed = true;
      board.revealedCount = countRevealed(board);
      board.status = 'lost';
      return board;
    }
    var stack = [[row, col]];
    while (stack.length > 0) {
      var pos = stack.pop();
      var r = pos[0];
      var c = pos[1];
      if (!inBounds(board, r, c)) { continue; }
      var cur = board.cells[cellIndex(board, r, c)];
      if (cur.revealed || cur.flagged || cur.mine) { continue; }
      cur.revealed = true;
      if (cur.adjacent === 0) {
        var dr;
        var dc;
        for (dr = -1; dr <= 1; dr++) {
          for (dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) { continue; }
            stack.push([r + dr, c + dc]);
          }
        }
      }
    }
    board.revealedCount = countRevealed(board);
    if (board.revealedCount === board.rows * board.cols - board.mines) {
      board.status = 'won';
    }
    return board;
  }

  function toggleFlag(board, row, col) {
    if (!board || !inBounds(board, row, col)) { return board; }
    if (board.status !== 'playing') { return board; }
    var cell = board.cells[cellIndex(board, row, col)];
    if (cell.revealed) { return board; }
    cell.flagged = !cell.flagged;
    board.flagCount = board.flagCount + (cell.flagged ? 1 : -1);
    if (board.flagCount < 0) { board.flagCount = 0; }
    return board;
  }

  function boardStatusLine(board, seconds) {
    if (!board) { return ''; }
    var s = typeof seconds === 'number' && isFinite(seconds) && seconds >= 0 ? Math.floor(seconds) : 0;
    return 'Mines: ' + board.mines + ', flags: ' + board.flagCount + ', time: ' + s + ' seconds';
  }

  function gameResultLine(board, seconds) {
    if (!board) { return ''; }
    var state = board.status === 'won' ? 'You won.' : board.status === 'lost' ? 'You hit a mine.' : 'Game in progress.';
    return state + ' ' + boardStatusLine(board, seconds) + '. Revealed: ' + board.revealedCount + ' of ' + (board.rows * board.cols - board.mines) + ' safe squares.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DIFFICULTIES: DIFFICULTIES, createBoard: createBoard, revealCell: revealCell, toggleFlag: toggleFlag, countMines: countMines, countRevealed: countRevealed, boardStatusLine: boardStatusLine, gameResultLine: gameResultLine };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="minesweeper"]');
    if (!root) { return; }
    var difficultySelect = root.querySelector('#ms-difficulty');
    var boardEl = root.querySelector('#ms-board');
    var flagModeBtn = root.querySelector('#ms-flag-mode');
    var result = root.querySelector('#ms-result');
    var error = root.querySelector('#ms-error');
    var status = root.querySelector('#ms-status');
    var visualEmpty = root.querySelector('#ms-visual-empty');
    var visualContent = root.querySelector('#ms-visual-content');
    var visualText = root.querySelector('#ms-visual-text');
    if (!difficultySelect || !boardEl || !flagModeBtn || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var board = null;
    var flagMode = false;
    var seconds = 0;
    var timerId = null;

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function render() {
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = boardStatusLine(board, seconds);
      boardEl.textContent = '';
      boardEl.style.gridTemplateColumns = 'repeat(' + board.cols + ', 1fr)';
      var r;
      var c;
      for (r = 0; r < board.rows; r++) {
        for (c = 0; c < board.cols; c++) {
          (function (row, col) {
            var cell = board.cells[cellIndex(board, row, col)];
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ms-cell';
            btn.setAttribute('aria-label', 'Row ' + (row + 1) + ' column ' + (col + 1));
            if (cell.revealed) {
              btn.className = 'ms-cell ms-revealed';
              if (cell.mine) {
                btn.textContent = 'X';
              } else if (cell.adjacent > 0) {
                btn.textContent = String(cell.adjacent);
              } else {
                btn.textContent = '';
              }
            } else if (cell.flagged) {
              btn.textContent = 'F';
            } else {
              btn.textContent = '';
            }
            btn.addEventListener('click', function () {
              if (flagMode) { toggleFlag(board, row, col); } else { revealCell(board, row, col); }
              afterMove();
            });
            btn.addEventListener('contextmenu', function (event) {
              event.preventDefault();
              toggleFlag(board, row, col);
              afterMove();
            });
            boardEl.appendChild(btn);
          })(r, c);
        }
      }
      if (board.status === 'won') {
        result.textContent = 'You won. ' + boardStatusLine(board, seconds) + '.';
        stopTimer();
      } else if (board.status === 'lost') {
        result.textContent = 'You hit a mine. ' + boardStatusLine(board, seconds) + '.';
        stopTimer();
      } else {
        result.textContent = '';
      }
    }

    function afterMove() {
      error.textContent = '';
      render();
    }

    function newGame() {
      stopTimer();
      seconds = 0;
      board = createBoard(difficultySelect.value);
      error.textContent = '';
      status.textContent = 'New game started.';
      result.textContent = '';
      timerId = setInterval(function () {
        seconds++;
        if (board && board.status === 'playing') {
          visualText.textContent = boardStatusLine(board, seconds);
        }
      }, 1000);
      render();
    }

    difficultySelect.addEventListener('change', newGame);
    root.querySelector('#ms-new').addEventListener('click', newGame);
    root.querySelector('#ms-example').addEventListener('click', function () {
      difficultySelect.value = 'beginner';
      newGame();
    });
    flagModeBtn.addEventListener('click', function () {
      flagMode = !flagMode;
      flagModeBtn.textContent = flagMode ? 'Flag mode: on' : 'Flag mode: off';
      flagModeBtn.setAttribute('aria-pressed', flagMode ? 'true' : 'false');
    });
    root.querySelector('#ms-copy').addEventListener('click', function () {
      if (!board) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(gameResultLine(board, seconds), status, 'Result copied.');
    });
    root.querySelector('#ms-download').addEventListener('click', function () {
      if (!board) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(gameResultLine(board, seconds) + '\n', 'minesweeper-result.txt');
      status.textContent = 'Result downloaded.';
    });
    newGame();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
