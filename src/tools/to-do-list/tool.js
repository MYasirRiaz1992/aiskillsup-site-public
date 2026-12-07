(function () {
  'use strict';

  function addTask(list, text) {
    var clean = String(text || '').trim();
    if (clean === '') {
      throw new Error('Task text is empty. Type a task first.');
    }
    list.push({ text: clean, done: false });
    return list.length;
  }

  function toggleTask(list, index) {
    var i = Number(index);
    if (isNaN(i) || i < 0 || i >= list.length || Math.floor(i) !== i) {
      throw new Error('Task number is not valid. Pick a number from the list.');
    }
    list[i].done = !list[i].done;
    return list[i].done;
  }

  function doneCount(list) {
    var n = 0;
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].done) { n++; }
    }
    return n;
  }

  function totalCount(list) {
    return list.length;
  }

  function listText(list) {
    var lines = [];
    var i;
    var mark;
    lines.push('To do list');
    lines.push('Done: ' + doneCount(list) + ' out of ' + totalCount(list));
    for (i = 0; i < list.length; i++) {
      mark = list[i].done ? '[done] ' : '[to do] ';
      lines.push((i + 1) + '. ' + mark + list[i].text);
    }
    return lines.join('\n');
  }

  function chartRows(list) {
    var done = doneCount(list);
    return [
      { label: 'Done', num: done },
      { label: 'To do', num: totalCount(list) - done }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addTask: addTask, toggleTask: toggleTask, doneCount: doneCount, totalCount: totalCount, listText: listText, chartRows: chartRows };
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

  function renderChart(chartEl, list) {
    var rows = chartRows(list);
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
      row.setAttribute('class', 'td-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'td-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'td-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="to-do-list"]');
    if (!root) { return; }
    var task = root.querySelector('#td-task');
    var number = root.querySelector('#td-number');
    var result = root.querySelector('#td-result');
    var error = root.querySelector('#td-error');
    var status = root.querySelector('#td-status');
    var chart = root.querySelector('#td-chart');
    if (!result || !error || !status || !chart) { return; }
    var tasks = [];

    function showList() {
      error.textContent = '';
      result.textContent = listText(tasks);
      renderChart(chart, tasks);
    }

    function calcNow() {
      if (tasks.length === 0) {
        error.textContent = 'The list is empty. Add a task first.';
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      showList();
      status.textContent = 'To do list updated.';
    }

    function clearAll() {
      tasks.length = 0;
      task.value = '';
      number.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      task.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#td-add').addEventListener('click', function () {
      error.textContent = '';
      status.textContent = '';
      try {
        addTask(tasks, task.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      task.value = '';
      showList();
      status.textContent = 'Task added.';
      task.focus();
    });
    root.querySelector('#td-toggle').addEventListener('click', function () {
      error.textContent = '';
      status.textContent = '';
      try {
        toggleTask(tasks, Number(number.value) - 1);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      number.value = '';
      showList();
      status.textContent = 'Task updated.';
    });
    root.querySelector('#td-calc').addEventListener('click', calcNow);
    root.querySelector('#td-clear').addEventListener('click', clearAll);
    root.querySelector('#td-example').addEventListener('click', function () {
      tasks.length = 0;
      addTask(tasks, 'Finish homework');
      toggleTask(tasks, 0);
      showList();
      status.textContent = 'Example loaded. One task done out of one.';
    });
    root.querySelector('#td-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#td-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'to-do-list-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
