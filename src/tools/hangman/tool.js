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

  var HANGMAN_WORDS = ['APPLE', 'BANANA', 'ORANGE', 'GRAPE', 'MANGO', 'LEMON', 'PEACH', 'CHERRY'];

  function pickWord(seedText) {
    var rnd = randomFromSeed(seedText, 'Seed');
    return HANGMAN_WORDS[Math.floor(rnd() * HANGMAN_WORDS.length)];
  }

  function hangmanShow(word, guessedText) {
    var wordText = String(word).toUpperCase();
    var guessed = String(guessedText).toUpperCase().replace(/[^A-Z]/g, '');
    var shown = [];
    var i;
    for (i = 0; i < wordText.length; i++) {
      shown.push(guessed.indexOf(wordText[i]) !== -1 ? wordText[i] : '_');
    }
    var wrong = 0;
    for (i = 0; i < guessed.length; i++) {
      if (wordText.indexOf(guessed[i]) === -1) { wrong++; }
    }
    var won = shown.join('') === wordText;
    return { word: wordText, display: shown.join(' '), guessed: guessed, wrong: wrong, left: 6 - wrong, won: won, lost: wrong >= 6 && !won };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Hangman (the word so far)');
    lines.push('Word: ' + outcome.display);
    lines.push('Wrong guesses: ' + outcome.wrong);
    lines.push('Guesses left: ' + outcome.left);
    lines.push((outcome.won ? 'You won! The word is ' + outcome.word : (outcome.lost ? 'Game over. The word was ' + outcome.word : 'Keep guessing.')));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Wrong guesses', num: outcome.wrong },
      { label: 'Guesses left', num: outcome.left },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pickWord: pickWord, hangmanShow: hangmanShow, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'hm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'hm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'hm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="hangman"]');
    if (!root) { return; }
    var result = root.querySelector('#hm-result');
    var error = root.querySelector('#hm-error');
    var status = root.querySelector('#hm-status');
    var chart = root.querySelector('#hm-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Letter guessed.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var letterInput = root.querySelector('#hm-letter');
    var wordText = root.querySelector('#hm-word');
    var usedText = root.querySelector('#hm-used');
    var word = 'APPLE';
    var guessed = '';
    var over = false;

    function doMain() {
      if (over) {
        word = pickWord('');
        guessed = '';
        over = false;
        wordText.textContent = word.split('').map(function () { return '_'; }).join(' ');
        usedText.textContent = 'Letters used: none yet.';
      }
      var letter = letterInput.value.trim().toUpperCase();
      if (letter === '' || letter.length !== 1 || letter < 'A' || letter > 'Z') {
        showErrorText('Type one letter from A to Z.');
        return;
      }
      if (guessed.indexOf(letter) !== -1) {
        showErrorText('You already guessed ' + letter + '. Try another letter.');
        return;
      }
      guessed += letter;
      var outcome = hangmanShow(word, guessed);
      wordText.textContent = outcome.display;
      usedText.textContent = 'Letters used: ' + guessed.split('').join(', ') + '.';
      letterInput.value = '';
      showOutcome(outcome);
      if (outcome.won || outcome.lost) { over = true; }
    }

    function clearAll() {
      word = 'APPLE';
      guessed = '';
      over = false;
      wordText.textContent = '_ _ _ _ _';
      usedText.textContent = 'Letters used: none yet.';
      letterInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#hm-calc').addEventListener('click', doMain);
    root.querySelector('#hm-clear').addEventListener('click', clearAll);
    root.querySelector('#hm-example').addEventListener('click', function () {
  letterInput.value = 'A';
      doMain();
    });
    root.querySelector('#hm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hangman-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
