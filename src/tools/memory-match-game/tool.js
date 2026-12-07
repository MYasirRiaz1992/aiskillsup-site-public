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

  var MEMORY_PAIRS = ['Apple', 'Banana', 'Cherry', 'Grape', 'Lemon', 'Mango', 'Orange', 'Peach'];

  function buildDeck(seedText) {
    var seedNum = parseSeed(seedText, 'Seed');
    var rnd = seedNum === null ? Math.random : seeded(seedNum);
    var deck = [];
    MEMORY_PAIRS.forEach(function (p) { deck.push(p); deck.push(p); });
    var i;
    for (i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
    return { deck: deck, deckText: deck.join(', '), pairs: 8, cards: 16 };
  }

  function checkMatch(a, b) {
    return a === b;
  }

  function scoreGame(matched, total) {
    var m = parseNumZero(String(matched), 'Matched pairs');
    var t = parseNum(String(total), 'Total pairs');
    return { matched: m, total: t, left: t - m, score: Math.round(m / t * 100) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Memory match results (pairs matched so far)');
    lines.push('Pairs matched: ' + outcome.matched + ' of ' + outcome.total);
    lines.push('Pairs left: ' + outcome.left);
    lines.push('Score: ' + outcome.score + ' percent');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Pairs matched', num: outcome.matched },
      { label: 'Pairs left', num: outcome.left },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildDeck: buildDeck, checkMatch: checkMatch, scoreGame: scoreGame, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'mm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="memory-match-game"]');
    if (!root) { return; }
    var result = root.querySelector('#mm-result');
    var error = root.querySelector('#mm-error');
    var status = root.querySelector('#mm-status');
    var chart = root.querySelector('#mm-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'New memory game started.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var seedInput = root.querySelector('#mm-seed');
    var board = root.querySelector('#mm-board');
    var currentDeck = [];
    var flipped = [];
    var matchedSet = {};
    var pairsMatched = 0;
    var lock = false;

    function renderBoard() {
      board.textContent = '';
      var i;
      for (i = 0; i < 16; i++) {
        var btn = document.createElement('button');
        btn.setAttribute('type', 'button');
        btn.setAttribute('data-index', String(i));
        btn.textContent = '?';
        (function (idx, b) {
          b.addEventListener('click', function () { flipCard(idx); });
        })(i, btn);
        board.appendChild(btn);
      }
    }

    function startGame() {
      var deckOut = buildDeck(seedInput.value);
      currentDeck = deckOut.deck;
      flipped = [];
      matchedSet = {};
      pairsMatched = 0;
      lock = false;
      renderBoard();
      result.textContent = '';
      error.textContent = '';
      status.textContent = 'New game started. Flip two cards.';
      chart.textContent = '';
    }

    function flipCard(idx) {
      if (lock) { return; }
      if (matchedSet[idx]) { return; }
      if (flipped.indexOf(idx) >= 0) { return; }
      var btn = board.querySelector('[data-index="' + idx + '"]');
      if (!btn) { return; }
      btn.textContent = currentDeck[idx];
      flipped.push(idx);
      if (flipped.length < 2) { return; }
      var a = flipped[0];
      var b = flipped[1];
      if (checkMatch(currentDeck[a], currentDeck[b])) {
        matchedSet[a] = true;
        matchedSet[b] = true;
        pairsMatched++;
        flipped = [];
        var outcome = scoreGame(pairsMatched, 8);
        showOutcome(outcome);
        if (pairsMatched === 8) { status.textContent = 'You win! All 8 pairs matched.'; }
      } else {
        lock = true;
        setTimeout(function () {
          var btnA = board.querySelector('[data-index="' + a + '"]');
          var btnB = board.querySelector('[data-index="' + b + '"]');
          if (btnA) { btnA.textContent = '?'; }
          if (btnB) { btnB.textContent = '?'; }
          flipped = [];
          lock = false;
        }, 700);
      }
    }

    function doMain() {
      startGame();
    }

    function clearAll() {
      currentDeck = [];
      flipped = [];
      matchedSet = {};
      pairsMatched = 0;
      lock = false;
      seedInput.value = '';
      board.textContent = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    renderBoard();

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#mm-calc').addEventListener('click', doMain);
    root.querySelector('#mm-clear').addEventListener('click', clearAll);
    root.querySelector('#mm-example').addEventListener('click', function () {
  seedInput.value = '42';
      startGame();
      var seen = {};
      var pairIdx = [];
      var k;
      for (k = 0; k < currentDeck.length; k++) {
        if (seen[currentDeck[k]] !== undefined) { pairIdx = [seen[currentDeck[k]], k]; break; }
        seen[currentDeck[k]] = k;
      }
      if (pairIdx.length === 2) { flipCard(pairIdx[0]); flipCard(pairIdx[1]); }
    });
    root.querySelector('#mm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'memory-match-game-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
