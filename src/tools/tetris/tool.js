(function () {
  'use strict';

  var BOARD_WIDTH = 10;
  var BOARD_HEIGHT = 20;
  var PIECES = {
    I: [[1, 1, 1, 1]],
    O: [[1, 1], [1, 1]],
    T: [[0, 1, 0], [1, 1, 1]],
    S: [[0, 1, 1], [1, 1, 0]],
    Z: [[1, 1, 0], [0, 1, 1]],
    J: [[1, 0, 0], [1, 1, 1]],
    L: [[0, 0, 1], [1, 1, 1]]
  };
  var PIECE_TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
  var LINE_POINTS = [0, 100, 300, 500, 800];

  function createBoard() {
    var board = [];
    var r;
    var c;
    for (r = 0; r < BOARD_HEIGHT; r++) {
      var row = [];
      for (c = 0; c < BOARD_WIDTH; c++) { row.push(0); }
      board.push(row);
    }
    return board;
  }

  function copyShape(shape) {
    var out = [];
    var i;
    for (i = 0; i < shape.length; i++) { out.push(shape[i].slice()); }
    return out;
  }

  function spawnPiece(type) {
    var t = type && PIECES[type] ? type : PIECE_TYPES[Math.floor(Math.random() * PIECE_TYPES.length)];
    var shape = copyShape(PIECES[t]);
    return { type: t, shape: shape, x: 3, y: 0, value: PIECE_TYPES.indexOf(t) + 1 };
  }

  function rotateShape(shape) {
    var rows = shape.length;
    var cols = shape[0].length;
    var out = [];
    var c;
    var r;
    for (c = 0; c < cols; c++) {
      var row = [];
      for (r = rows - 1; r >= 0; r--) { row.push(shape[r][c]); }
      out.push(row);
    }
    return out;
  }

  function canPlace(board, shape, x, y) {
    var r;
    var c;
    for (r = 0; r < shape.length; r++) {
      for (c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) { continue; }
        var bx = x + c;
        var by = y + r;
        if (bx < 0 || bx >= BOARD_WIDTH || by >= BOARD_HEIGHT) { return false; }
        if (by >= 0 && board[by][bx]) { return false; }
      }
    }
    return true;
  }

  function placePiece(board, shape, x, y, value) {
    var next = [];
    var r;
    for (r = 0; r < board.length; r++) { next.push(board[r].slice()); }
    var sr;
    var sc;
    for (sr = 0; sr < shape.length; sr++) {
      for (sc = 0; sc < shape[sr].length; sc++) {
        if (!shape[sr][sc]) { continue; }
        var by = y + sr;
        var bx = x + sc;
        if (by >= 0 && by < BOARD_HEIGHT && bx >= 0 && bx < BOARD_WIDTH) {
          next[by][bx] = value || 1;
        }
      }
    }
    return next;
  }

  function clearLines(board) {
    var kept = [];
    var linesCleared = 0;
    var r;
    for (r = 0; r < board.length; r++) {
      var full = true;
      var c;
      for (c = 0; c < board[r].length; c++) {
        if (!board[r][c]) { full = false; break; }
      }
      if (full) { linesCleared++; } else { kept.push(board[r].slice()); }
    }
    var next = [];
    var i;
    for (i = 0; i < linesCleared; i++) {
      var empty = [];
      var c2;
      for (c2 = 0; c2 < BOARD_WIDTH; c2++) { empty.push(0); }
      next.push(empty);
    }
    for (i = 0; i < kept.length; i++) { next.push(kept[i]); }
    return { board: next, linesCleared: linesCleared };
  }

  function lineScore(lines, level) {
    var lv = typeof level === 'number' && isFinite(level) && level >= 1 ? Math.floor(level) : 1;
    if (lines < 0 || lines > 4) { return 0; }
    return LINE_POINTS[lines] * lv;
  }

  function lockPiece(board, piece, level) {
    var placed = placePiece(board, piece.shape, piece.x, piece.y, piece.value);
    var cleared = clearLines(placed);
    return { board: cleared.board, linesCleared: cleared.linesCleared, points: lineScore(cleared.linesCleared, level) };
  }

  function formatScoreLine(score, lines, level) {
    return 'Score: ' + score + ', lines: ' + lines + ', level: ' + level;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BOARD_WIDTH: BOARD_WIDTH, BOARD_HEIGHT: BOARD_HEIGHT, PIECES: PIECES, PIECE_TYPES: PIECE_TYPES, createBoard: createBoard, spawnPiece: spawnPiece, rotateShape: rotateShape, canPlace: canPlace, placePiece: placePiece, clearLines: clearLines, lineScore: lineScore, lockPiece: lockPiece, formatScoreLine: formatScoreLine };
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
    var root = document.querySelector('[data-tool-shell="tetris"]');
    if (!root) { return; }
    var boardEl = root.querySelector('#tet-board');
    var result = root.querySelector('#tet-result');
    var error = root.querySelector('#tet-error');
    var status = root.querySelector('#tet-status');
    var visualEmpty = root.querySelector('#tet-visual-empty');
    var visualContent = root.querySelector('#tet-visual-content');
    var visualText = root.querySelector('#tet-visual-text');
    if (!boardEl || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var board = createBoard();
    var current = null;
    var score = 0;
    var lines = 0;
    var level = 1;
    var playing = false;
    var paused = false;
    var timerId = null;

    function dropInterval() {
      var ms = 800 - (level - 1) * 70;
      if (ms < 100) { ms = 100; }
      return ms;
    }

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      timerId = setInterval(function () { stepDown(); }, dropInterval());
    }

    function render() {
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = formatScoreLine(score, lines, level);
      var display = [];
      var r;
      for (r = 0; r < board.length; r++) { display.push(board[r].slice()); }
      if (current) {
        var sr;
        var sc;
        for (sr = 0; sr < current.shape.length; sr++) {
          for (sc = 0; sc < current.shape[sr].length; sc++) {
            if (!current.shape[sr][sc]) { continue; }
            var by = current.y + sr;
            var bx = current.x + sc;
            if (by >= 0 && by < BOARD_HEIGHT && bx >= 0 && bx < BOARD_WIDTH) {
              display[by][bx] = current.value;
            }
          }
        }
      }
      boardEl.textContent = '';
      for (r = 0; r < BOARD_HEIGHT; r++) {
        var c;
        for (c = 0; c < BOARD_WIDTH; c++) {
          var cell = document.createElement('div');
          cell.className = display[r][c] ? 'tet-cell tet-filled' : 'tet-cell';
          boardEl.appendChild(cell);
        }
      }
      result.textContent = formatScoreLine(score, lines, level) + '.';
    }

    function gameOver() {
      playing = false;
      stopTimer();
      result.textContent = 'Game over. ' + formatScoreLine(score, lines, level) + '.';
      status.textContent = 'Game over. Press Restart to play again.';
    }

    function spawnNext() {
      current = spawnPiece();
      if (!canPlace(board, current.shape, current.x, current.y)) {
        current = null;
        render();
        gameOver();
      }
    }

    function stepDown() {
      if (!playing || paused || !current) { return; }
      if (canPlace(board, current.shape, current.x, current.y + 1)) {
        current.y++;
        render();
      } else {
        var locked = lockPiece(board, current, level);
        board = locked.board;
        score += locked.points;
        lines += locked.linesCleared;
        level = Math.floor(lines / 10) + 1;
        if (locked.linesCleared > 0) { startTimer(); }
        spawnNext();
        render();
      }
    }

    function hardDrop() {
      if (!playing || paused || !current) { return; }
      while (canPlace(board, current.shape, current.x, current.y + 1)) { current.y++; }
      stepDown();
    }

    function startGame() {
      board = createBoard();
      score = 0;
      lines = 0;
      level = 1;
      playing = true;
      paused = false;
      error.textContent = '';
      status.textContent = 'Game started. Use the arrow keys to play.';
      spawnNext();
      render();
      startTimer();
    }

    root.querySelector('#tet-start').addEventListener('click', function () {
      if (!playing) { startGame(); return; }
      paused = false;
      status.textContent = 'Game started. Use the arrow keys to play.';
      startTimer();
    });
    root.querySelector('#tet-pause').addEventListener('click', function () {
      if (!playing) { return; }
      paused = !paused;
      if (paused) {
        stopTimer();
        status.textContent = 'Paused.';
      } else {
        status.textContent = 'Game started. Use the arrow keys to play.';
        startTimer();
      }
    });
    root.querySelector('#tet-restart').addEventListener('click', startGame);
    root.querySelector('#tet-example').addEventListener('click', startGame);
    root.querySelector('#tet-copy').addEventListener('click', function () {
      copyText(formatScoreLine(score, lines, level), status, 'Result copied.');
    });
    root.querySelector('#tet-download').addEventListener('click', function () {
      downloadFile(formatScoreLine(score, lines, level) + '\n', 'tetris-result.txt');
      status.textContent = 'Result downloaded.';
    });
    document.addEventListener('keydown', function (event) {
      if (!root.contains(document.activeElement) && document.activeElement !== document.body) { return; }
      if (!playing || paused || !current) { return; }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (canPlace(board, current.shape, current.x - 1, current.y)) { current.x--; render(); }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (canPlace(board, current.shape, current.x + 1, current.y)) { current.x++; render(); }
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        stepDown();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        var rotated = rotateShape(current.shape);
        if (canPlace(board, rotated, current.x, current.y)) { current.shape = rotated; render(); }
      } else if (event.key === ' ') {
        event.preventDefault();
        hardDrop();
      }
    });
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
