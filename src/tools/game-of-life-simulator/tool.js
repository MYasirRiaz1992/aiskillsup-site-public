(function () {
  'use strict';

  var ROWS = 20;
  var COLS = 20;

  function makeGrid(rows, cols) {
    var grid = [];
    var r = 0;
    var c = 0;
    for (r = 0; r < rows; r++) {
      grid.push([]);
      for (c = 0; c < cols; c++) {
        grid[r].push(0);
      }
    }
    return grid;
  }

  function nextGeneration(grid) {
    var rows = grid.length;
    var cols = grid[0].length;
    var next = [];
    var r = 0;
    var c = 0;
    var dr = 0;
    var dc = 0;
    var rr = 0;
    var cc = 0;
    var n = 0;
    var live = 0;
    for (r = 0; r < rows; r++) {
      next.push([]);
      for (c = 0; c < cols; c++) {
        n = 0;
        for (dr = -1; dr <= 1; dr++) {
          for (dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) { continue; }
            rr = r + dr;
            cc = c + dc;
            if (rr >= 0 && rr < rows && cc >= 0 && cc < cols && grid[rr][cc]) { n++; }
          }
        }
        live = grid[r][c] ? 1 : 0;
        if (live && (n === 2 || n === 3)) { next[r].push(1); }
        else if (!live && n === 3) { next[r].push(1); }
        else { next[r].push(0); }
      }
    }
    return next;
  }

  function countLiveCells(grid) {
    var total = 0;
    var r = 0;
    var c = 0;
    for (r = 0; r < grid.length; r++) {
      for (c = 0; c < grid[r].length; c++) {
        if (grid[r][c]) { total++; }
      }
    }
    return total;
  }

  function blinkerGrid() {
    var grid = makeGrid(5, 5);
    grid[2][1] = 1;
    grid[2][2] = 1;
    grid[2][3] = 1;
    return grid;
  }

  function toggleCell(grid, row, col) {
    var next = [];
    var r = 0;
    for (r = 0; r < grid.length; r++) {
      next.push(grid[r].slice());
    }
    if (row >= 0 && row < grid.length && col >= 0 && col < grid[0].length) {
      next[row][col] = grid[row][col] ? 0 : 1;
    }
    return next;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makeGrid: makeGrid, nextGeneration: nextGeneration, countLiveCells: countLiveCells, blinkerGrid: blinkerGrid, toggleCell: toggleCell };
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
    var root = document.querySelector('[data-tool-shell="game-of-life-simulator"]');
    if (!root) { return; }
    var canvas = root.querySelector('#gl-canvas');
    var result = root.querySelector('#gl-result');
    var error = root.querySelector('#gl-error');
    var status = root.querySelector('#gl-status');
    if (!canvas || !result || !error || !status) { return; }
    var grid = makeGrid(ROWS, COLS);
    var step = 0;
    var timer = null;
    var cellSize = canvas.width / COLS;

    function drawGrid() {
      var ctx = canvas.getContext('2d');
      var r = 0;
      var c = 0;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          if (grid[r][c]) {
            ctx.fillStyle = '#2563eb';
            ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
          }
        }
      }
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (r = 0; r <= ROWS; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * cellSize);
        ctx.lineTo(canvas.width, r * cellSize);
        ctx.stroke();
      }
      for (c = 0; c <= COLS; c++) {
        ctx.beginPath();
        ctx.moveTo(c * cellSize, 0);
        ctx.lineTo(c * cellSize, canvas.height);
        ctx.stroke();
      }
    }

    function showState() {
      result.textContent = 'Step ' + step + '. Live cells: ' + countLiveCells(grid) + '.';
    }

    function stepOnce() {
      grid = nextGeneration(grid);
      step++;
      drawGrid();
      showState();
    }

    function stopRun() {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    }

    function clearAll() {
      stopRun();
      grid = makeGrid(ROWS, COLS);
      step = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      drawGrid();
      showState();
    }

    canvas.addEventListener('click', function (event) {
      var rect = canvas.getBoundingClientRect();
      var col = Math.floor((event.clientX - rect.left) / rect.width * COLS);
      var row = Math.floor((event.clientY - rect.top) / rect.height * ROWS);
      grid = toggleCell(grid, row, col);
      drawGrid();
      showState();
    });

    root.querySelector('#gl-step').addEventListener('click', function () {
      stopRun();
      stepOnce();
      status.textContent = 'Stepped one generation.';
    });
    root.querySelector('#gl-run').addEventListener('click', function () {
      if (timer !== null) { return; }
      timer = setInterval(stepOnce, 300);
      status.textContent = 'Running. Press Stop to pause.';
    });
    root.querySelector('#gl-stop').addEventListener('click', function () {
      stopRun();
      status.textContent = 'Paused.';
    });
    root.querySelector('#gl-random').addEventListener('click', function () {
      stopRun();
      var r = 0;
      var c = 0;
      grid = makeGrid(ROWS, COLS);
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          if (Math.random() < 0.25) { grid[r][c] = 1; }
        }
      }
      step = 0;
      drawGrid();
      showState();
      status.textContent = 'Random cells placed.';
    });
    root.querySelector('#gl-clear').addEventListener('click', clearAll);
    root.querySelector('#gl-example').addEventListener('click', function () {
      stopRun();
      var big = makeGrid(ROWS, COLS);
      big[10][9] = 1;
      big[10][10] = 1;
      big[10][11] = 1;
      grid = big;
      step = 0;
      drawGrid();
      showState();
      status.textContent = 'Blinker placed. Press Next step to watch it flip.';
    });
    root.querySelector('#gl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'game-of-life-simulator-result.txt');
      status.textContent = 'Result downloaded.';
    });

    drawGrid();
    showState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
