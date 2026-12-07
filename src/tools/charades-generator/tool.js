(function () {
  'use strict';

  var CHARADES = [
    { word: 'Elephant', category: 'Animals', difficulty: 1 },
    { word: 'Penguin', category: 'Animals', difficulty: 2 },
    { word: 'Kangaroo', category: 'Animals', difficulty: 2 },
    { word: 'Octopus', category: 'Animals', difficulty: 3 },
    { word: 'Giraffe', category: 'Animals', difficulty: 1 },
    { word: 'Owl', category: 'Animals', difficulty: 1 },
    { word: 'Pizza', category: 'Food', difficulty: 1 },
    { word: 'Ice cream', category: 'Food', difficulty: 1 },
    { word: 'Popcorn', category: 'Food', difficulty: 2 },
    { word: 'Spaghetti', category: 'Food', difficulty: 3 },
    { word: 'Banana', category: 'Food', difficulty: 1 },
    { word: 'Sandwich', category: 'Food', difficulty: 2 },
    { word: 'Swimming', category: 'Actions', difficulty: 1 },
    { word: 'Dancing', category: 'Actions', difficulty: 1 },
    { word: 'Juggling', category: 'Actions', difficulty: 3 },
    { word: 'Climbing', category: 'Actions', difficulty: 2 },
    { word: 'Painting', category: 'Actions', difficulty: 2 },
    { word: 'Sleeping', category: 'Actions', difficulty: 1 },
    { word: 'Umbrella', category: 'Objects', difficulty: 1 },
    { word: 'Guitar', category: 'Objects', difficulty: 2 },
    { word: 'Telescope', category: 'Objects', difficulty: 3 },
    { word: 'Bicycle', category: 'Objects', difficulty: 2 },
    { word: 'Lamp', category: 'Objects', difficulty: 1 },
    { word: 'Backpack', category: 'Objects', difficulty: 2 }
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

  function filterCharades(list, category, difficulty) {
    var out = [];
    var i;
    var item;
    var diffNum = Number(difficulty);
    for (i = 0; i < list.length; i++) {
      item = list[i];
      if (category && category !== 'Any' && item.category !== category) { continue; }
      if (difficulty && difficulty !== 'Any' && item.difficulty !== diffNum) { continue; }
      out.push(item);
    }
    return out;
  }

  function pickCharade(list, seed, category, difficulty) {
    var pool = filterCharades(list, category, difficulty);
    if (pool.length === 0) {
      throw new Error('No charade word matches that category and difficulty. Try Any for one of them.');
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

  function categoryCounts(list) {
    var counts = {};
    var i;
    for (i = 0; i < list.length; i++) {
      if (!counts[list[i].category]) { counts[list[i].category] = 0; }
      counts[list[i].category] += 1;
    }
    return counts;
  }

  function charadeText(item) {
    var lines = [];
    lines.push('Your word: ' + item.word);
    lines.push('Category: ' + item.category);
    lines.push('Difficulty: ' + difficultyBar(item.difficulty) + ' (' + item.difficulty + ' of 3)');
    lines.push('Act it out without speaking. Your team guesses the word.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CHARADES: CHARADES, mulberry32: mulberry32, pickCharade: pickCharade, filterCharades: filterCharades, difficultyBar: difficultyBar, categoryCounts: categoryCounts, charadeText: charadeText };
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
    var names = Object.keys(counts);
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
      row.setAttribute('class', 'cg-chart-row');
      label = document.createElement('span');
      label.textContent = names[i] + ': ' + counts[names[i]] + ' words';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="charades-generator"]');
    if (!root) { return; }
    var category = root.querySelector('#cg-category');
    var difficulty = root.querySelector('#cg-difficulty');
    var seed = root.querySelector('#cg-seed');
    var result = root.querySelector('#cg-result');
    var error = root.querySelector('#cg-error');
    var status = root.querySelector('#cg-status');
    var chart = root.querySelector('#cg-chart');
    if (!category || !difficulty || !seed || !result || !error || !status || !chart) { return; }
    renderChart(chart, categoryCounts(CHARADES));

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      var item;
      try {
        item = pickCharade(CHARADES, seed.value.trim(), category.value, difficulty.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = charadeText(item);
      status.textContent = 'Word ready. Act it out.';
    }

    function clearAll() {
      category.value = 'Any';
      difficulty.value = 'Any';
      seed.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      category.focus();
    }

    category.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cg-generate').addEventListener('click', generateNow);
    root.querySelector('#cg-clear').addEventListener('click', clearAll);
    root.querySelector('#cg-example').addEventListener('click', function () {
      category.value = 'Any';
      difficulty.value = 'Any';
      seed.value = '42';
      generateNow();
    });
    root.querySelector('#cg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'charades-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
