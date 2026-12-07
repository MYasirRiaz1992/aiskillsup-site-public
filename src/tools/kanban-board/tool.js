(function () {
  'use strict';

  function makeBoard() {
    return { todo: [], doing: [], done: [], nextId: 1 };
  }

  function addTask(board, text) {
    var clean = String(text || '').trim();
    if (clean === '') {
      throw new Error('Task text is empty. Type a task first.');
    }
    var task = { id: board.nextId, text: clean };
    board.nextId += 1;
    board.todo.push(task);
    return task.id;
  }

  function findTask(board, taskId) {
    var cols = ['todo', 'doing', 'done'];
    var c;
    var i;
    for (c = 0; c < cols.length; c++) {
      for (i = 0; i < board[cols[c]].length; i++) {
        if (board[cols[c]][i].id === taskId) {
          return { column: cols[c], index: i, task: board[cols[c]][i] };
        }
      }
    }
    return null;
  }

  function moveTask(board, taskId, column) {
    var id = Number(taskId);
    if (isNaN(id) || id < 1 || Math.floor(id) !== id) {
      throw new Error('Task id is not valid. Pick an id from the board.');
    }
    var cols = ['todo', 'doing', 'done'];
    if (cols.indexOf(column) < 0) {
      throw new Error('Column must be to do, doing or done.');
    }
    var found = findTask(board, id);
    if (!found) {
      throw new Error('No task has that id. Check the board and try again.');
    }
    board[found.column].splice(found.index, 1);
    board[column].push(found.task);
    return column;
  }

  function columnCount(board, column) {
    var cols = ['todo', 'doing', 'done'];
    if (cols.indexOf(column) < 0) {
      throw new Error('Column must be to do, doing or done.');
    }
    return board[column].length;
  }

  function boardText(board) {
    var lines = [];
    var cols = [
      { key: 'todo', name: 'To do' },
      { key: 'doing', name: 'Doing' },
      { key: 'done', name: 'Done' }
    ];
    var c;
    var i;
    lines.push('Kanban board');
    lines.push('To do: ' + board.todo.length + ', Doing: ' + board.doing.length + ', Done: ' + board.done.length);
    for (c = 0; c < cols.length; c++) {
      lines.push(cols[c].name);
      for (i = 0; i < board[cols[c].key].length; i++) {
        lines.push('  ' + board[cols[c].key][i].id + '. ' + board[cols[c].key][i].text);
      }
    }
    return lines.join('\n');
  }

  function chartRows(board) {
    return [
      { label: 'To do', num: board.todo.length },
      { label: 'Doing', num: board.doing.length },
      { label: 'Done', num: board.done.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makeBoard: makeBoard, addTask: addTask, moveTask: moveTask, columnCount: columnCount, boardText: boardText, chartRows: chartRows };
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

  function renderChart(chartEl, board) {
    var rows = chartRows(board);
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
      row.setAttribute('class', 'kb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'kb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'kb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="kanban-board"]');
    if (!root) { return; }
    var task = root.querySelector('#kb-task');
    var taskId = root.querySelector('#kb-id');
    var column = root.querySelector('#kb-column');
    var result = root.querySelector('#kb-result');
    var error = root.querySelector('#kb-error');
    var status = root.querySelector('#kb-status');
    var chart = root.querySelector('#kb-chart');
    if (!result || !error || !status || !chart) { return; }
    var board = makeBoard();

    function showBoard() {
      error.textContent = '';
      result.textContent = boardText(board);
      renderChart(chart, board);
    }

    function calcNow() {
      if (board.todo.length + board.doing.length + board.done.length === 0) {
        error.textContent = 'The board is empty. Add a task first.';
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      showBoard();
      status.textContent = 'Kanban board updated.';
    }

    function clearAll() {
      board = makeBoard();
      task.value = '';
      taskId.value = '';
      column.value = 'todo';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      task.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#kb-add').addEventListener('click', function () {
      error.textContent = '';
      status.textContent = '';
      var newId;
      try {
        newId = addTask(board, task.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      task.value = '';
      showBoard();
      status.textContent = 'Task added with id ' + newId + '.';
      task.focus();
    });
    root.querySelector('#kb-move').addEventListener('click', function () {
      error.textContent = '';
      status.textContent = '';
      try {
        moveTask(board, taskId.value, column.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      taskId.value = '';
      showBoard();
      status.textContent = 'Task moved.';
    });
    root.querySelector('#kb-calc').addEventListener('click', calcNow);
    root.querySelector('#kb-clear').addEventListener('click', clearAll);
    root.querySelector('#kb-example').addEventListener('click', function () {
      board = makeBoard();
      addTask(board, 'Write report');
      moveTask(board, 1, 'doing');
      showBoard();
      status.textContent = 'Example loaded. One task in doing and none in to do.';
    });
    root.querySelector('#kb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#kb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'kanban-board-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
