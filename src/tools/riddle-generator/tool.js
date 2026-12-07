(function () {
  'use strict';

  var RIDDLES = [
    { question: 'I have keys but I open no doors. I have space but I hold no rooms. I have a voice but I never speak. What am I?', answer: 'A keyboard', difficulty: 1 },
    { question: 'The more you take from me, the bigger I get. What am I?', answer: 'A hole', difficulty: 1 },
    { question: 'I am always in front of you, but you can never see me. What am I?', answer: 'The future', difficulty: 2 },
    { question: 'I have a face and two hands but no arms and no legs. I tell you the time but I never speak. What am I?', answer: 'A clock', difficulty: 1 },
    { question: 'I go up and down but I never move from my place. What am I?', answer: 'A staircase', difficulty: 2 },
    { question: 'I am as light as a feather, but no one can hold me for long. What am I?', answer: 'Your breath', difficulty: 2 },
    { question: 'I have cities but no houses, forests but no trees, and rivers but no water. What am I?', answer: 'A map', difficulty: 3 },
    { question: 'I get wet while I dry things. What am I?', answer: 'A towel', difficulty: 1 },
    { question: 'I have a neck but no head, and I wear a cap but I have no hair. What am I?', answer: 'A bottle', difficulty: 2 },
    { question: 'I have a head and a tail but no body at all. What am I?', answer: 'A coin', difficulty: 1 },
    { question: 'I am full of holes but I still hold water. What am I?', answer: 'A sponge', difficulty: 2 },
    { question: 'I run but I never walk. I have a mouth but I never talk. I have a bed but I never sleep. What am I?', answer: 'A river', difficulty: 3 }
  ];

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function randomFor(seed) {
    var n = Number(seed);
    if (seed === '' || seed === null || seed === undefined || !isFinite(n)) {
      return Math.random;
    }
    return mulberry32(n >>> 0);
  }

  function filterRiddles(list, difficulty) {
    var out = [];
    var i;
    var diffNum = Number(difficulty);
    for (i = 0; i < list.length; i++) {
      if (difficulty && difficulty !== 'Any' && list[i].difficulty !== diffNum) { continue; }
      out.push(list[i]);
    }
    return out;
  }

  function pickRiddle(list, seed, difficulty) {
    var pool = filterRiddles(list, difficulty);
    if (pool.length === 0) {
      throw new Error('No riddle matches that difficulty. Try Any.');
    }
    var rand = randomFor(seed);
    return pool[Math.floor(rand() * pool.length)];
  }

  function difficultyBar(level) {
    var n = Number(level);
    if (!isFinite(n)) { n = 1; }
    if (n < 1) { n = 1; }
    if (n > 3) { n = 3; }
    n = Math.floor(n);
    var filled = '';
    var empty = '';
    var i;
    for (i = 0; i < n; i++) { filled += '■'; }
    for (i = 0; i < 3 - n; i++) { empty += '□'; }
    return filled + empty;
  }

  function difficultyCounts(list) {
    var counts = { 1: 0, 2: 0, 3: 0 };
    var i;
    for (i = 0; i < list.length; i++) {
      counts[list[i].difficulty] += 1;
    }
    return counts;
  }

  function riddleText(item) {
    var lines = [];
    lines.push('Riddle: ' + item.question);
    lines.push('Difficulty: ' + difficultyBar(item.difficulty) + ' (' + item.difficulty + ' of 3)');
    lines.push('Think it over, then press Show answer.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RIDDLES: RIDDLES, mulberry32: mulberry32, pickRiddle: pickRiddle, filterRiddles: filterRiddles, difficultyBar: difficultyBar, difficultyCounts: difficultyCounts, riddleText: riddleText };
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

  function renderChart(chartEl, counts) {
    var names = ['1', '2', '3'];
    var max = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    chartEl.textContent = '';
    for (i = 0; i < names.length; i++) {
      if (counts[names[i]] > max) { max = counts[names[i]]; }
    }
    for (i = 0; i < names.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'rg-chart-row');
      label = document.createElement('span');
      label.textContent = 'Difficulty ' + names[i] + ': ' + counts[names[i]] + ' riddles';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rg-chart-bar');
      bar.style.width = Math.round(counts[names[i]] / max * 100) + '%';
      num = document.createElement('span');
      num.textContent = String(counts[names[i]]);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="riddle-generator"]');
    if (!root) { return; }
    var difficulty = root.querySelector('#rg-difficulty');
    var seed = root.querySelector('#rg-seed');
    var result = root.querySelector('#rg-result');
    var answerText = root.querySelector('#rg-answer-text');
    var error = root.querySelector('#rg-error');
    var status = root.querySelector('#rg-status');
    var chart = root.querySelector('#rg-chart');
    if (!difficulty || !seed || !result || !answerText || !error || !status || !chart) { return; }
    renderChart(chart, difficultyCounts(RIDDLES));
    var current = null;

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      answerText.textContent = '';
      try {
        current = pickRiddle(RIDDLES, seed.value.trim(), difficulty.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = riddleText(current);
      status.textContent = 'Riddle ready. Read it aloud.';
    }

    function clearAll() {
      difficulty.value = 'Any';
      seed.value = '';
      result.textContent = '';
      answerText.textContent = '';
      error.textContent = '';
      status.textContent = '';
      current = null;
      difficulty.focus();
    }

    difficulty.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rg-generate').addEventListener('click', generateNow);
    root.querySelector('#rg-clear').addEventListener('click', clearAll);
    root.querySelector('#rg-example').addEventListener('click', function () {
      difficulty.value = 'Any';
      seed.value = '42';
      generateNow();
    });
    root.querySelector('#rg-answer').addEventListener('click', function () {
      if (!current) { status.textContent = 'Generate a riddle first.'; return; }
      answerText.textContent = 'Answer: ' + current.answer;
      status.textContent = 'Answer shown.';
    });
    root.querySelector('#rg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + (answerText.textContent ? '\n' + answerText.textContent : ''), status, 'Result copied.');
    });
    root.querySelector('#rg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + (answerText.textContent ? '\n' + answerText.textContent : '') + '\n', 'riddle-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
