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

  function stepSnake(snake, dir, food) {
    if (!snake || snake.length === 0) { throw new Error('The snake needs at least one part.'); }
    var head = snake[0];
    var next = [head[0], head[1]];
    if (dir === 'right') { next[0] += 1; }
    else if (dir === 'left') { next[0] -= 1; }
    else if (dir === 'up') { next[1] -= 1; }
    else if (dir === 'down') { next[1] += 1; }
    else { throw new Error('Direction is right, left, up, or down.'); }
    var alive = next[0] >= 0 && next[0] < 10 && next[1] >= 0 && next[1] < 10;
    var i;
    if (alive) {
      for (i = 0; i < snake.length; i++) {
        if (snake[i][0] === next[0] && snake[i][1] === next[1]) { alive = false; break; }
      }
    }
    var ate = alive && food && next[0] === food[0] && next[1] === food[1];
    var out = [next].concat(snake);
    if (!ate) { out.pop(); }
    return { snake: out, head: next, length: out.length, score: ate ? 1 : 0, ate: ate, alive: alive };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Snake game results (snake length and points)');
    lines.push('Snake length: ' + outcome.length);
    lines.push('Points this step: ' + outcome.score);
    lines.push('Ate food: ' + (outcome.ate ? 'yes' : 'no'));
    lines.push('Alive: ' + (outcome.alive ? 'yes' : 'no'));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Snake length', num: outcome.length },
      { label: 'Points this step', num: outcome.score },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { stepSnake: stepSnake, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'sn-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sn-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sn-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="snake-game"]');
    if (!root) { return; }
    var result = root.querySelector('#sn-result');
    var error = root.querySelector('#sn-error');
    var status = root.querySelector('#sn-status');
    var chart = root.querySelector('#sn-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Snake game started.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var snBoard = root.querySelector('#sn-board');
    var snSnake = [[5, 5]];
    var snDir = 'right';
    var snFood = [7, 5];
    var snScore = 0;
    var snTimer = null;
    var snRunning = false;

    function renderSnake() {
      snBoard.textContent = '';
      var y;
      var x;
      for (y = 0; y < 10; y++) {
        for (x = 0; x < 10; x++) {
          var cell = document.createElement('div');
          var isSnake = false;
          var i;
          for (i = 0; i < snSnake.length; i++) {
            if (snSnake[i][0] === x && snSnake[i][1] === y) { isSnake = true; break; }
          }
          if (isSnake) { cell.textContent = 'O'; }
          else if (snFood[0] === x && snFood[1] === y) { cell.textContent = '*'; }
          else { cell.textContent = '.'; }
          snBoard.appendChild(cell);
        }
      }
    }

    function spawnFood() {
      var spot = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
      var i;
      var onSnake = false;
      for (i = 0; i < snSnake.length; i++) {
        if (snSnake[i][0] === spot[0] && snSnake[i][1] === spot[1]) { onSnake = true; break; }
      }
      if (onSnake) { spawnFood(); return; }
      snFood = spot;
    }

    function tickSnake() {
      var res = stepSnake(snSnake, snDir, snFood);
      snSnake = res.snake;
      if (res.ate) {
        snScore += 1;
        spawnFood();
      }
      renderSnake();
      var outcome = { snake: snSnake, head: res.head, length: res.length, score: snScore, ate: res.ate, alive: res.alive };
      if (!res.alive) {
        stopSnake();
        showOutcome(outcome);
        status.textContent = 'Game over! You scored ' + snScore + ' points.';
        return;
      }
      showOutcome(outcome);
    }

    function stopSnake() {
      if (snTimer !== null) { clearInterval(snTimer); snTimer = null; }
      snRunning = false;
    }

    function doMain() {
      stopSnake();
      snSnake = [[5, 5]];
      snDir = 'right';
      snFood = [7, 5];
      snScore = 0;
      snRunning = true;
      renderSnake();
      result.textContent = '';
      error.textContent = '';
      status.textContent = 'Snake started. Use the arrow keys to steer.';
      chart.textContent = '';
      snTimer = setInterval(tickSnake, 250);
    }

    function clearAll() {
      stopSnake();
      snSnake = [[5, 5]];
      snDir = 'right';
      snFood = [7, 5];
      snScore = 0;
      renderSnake();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' && snDir !== 'right') { event.preventDefault(); snDir = 'left'; }
      if (event.key === 'ArrowRight' && snDir !== 'left') { event.preventDefault(); snDir = 'right'; }
      if (event.key === 'ArrowUp' && snDir !== 'down') { event.preventDefault(); snDir = 'up'; }
      if (event.key === 'ArrowDown' && snDir !== 'up') { event.preventDefault(); snDir = 'down'; }
    });

    renderSnake();

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#sn-calc').addEventListener('click', doMain);
    root.querySelector('#sn-clear').addEventListener('click', clearAll);
    root.querySelector('#sn-example').addEventListener('click', function () {
  stopSnake();
      snSnake = [[5, 5]];
      snDir = 'right';
      snFood = [6, 5];
      snScore = 0;
      renderSnake();
      var res = stepSnake(snSnake, snDir, snFood);
      snSnake = res.snake;
      if (res.ate) { snScore += 1; }
      renderSnake();
      showOutcome({ snake: snSnake, head: res.head, length: res.length, score: snScore, ate: res.ate, alive: res.alive });
    });
    root.querySelector('#sn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'snake-game-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
