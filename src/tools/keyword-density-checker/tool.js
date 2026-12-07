(function () {
  'use strict';

  var STOPWORDS = ['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'it', 'on', 'for', 'with', 'as', 'by', 'at', 'from', 'that', 'this', 'are', 'was', 'be', 'you', 'your', 'we', 'our', 'they', 'their', 'can', 'will', 'have', 'has', 'not', 'but', 'so', 'if', 'then', 'than', 'when', 'which', 'who', 'what'];

  function splitWords(text) {
    return text.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(function (w) { return w !== ''; });
  }

  function keywordDensity(text, keyword) {
    var words = splitWords(text);
    var key = keyword.toLowerCase().trim();
    if (words.length === 0 || key === '') { return { words: words.length, count: 0, density: 0 }; }
    var count = 0;
    for (var i = 0; i < words.length; i++) { if (words[i] === key) { count++; } }
    return { words: words.length, count: count, density: Math.round(count / words.length * 1000) / 10 };
  }

  function topWords(text, n) {
    var words = splitWords(text);
    var counts = {};
    for (var i = 0; i < words.length; i++) {
      if (STOPWORDS.indexOf(words[i]) !== -1) { continue; }
      counts[words[i]] = (counts[words[i]] || 0) + 1;
    }
    var list = [];
    for (var w in counts) { list.push([w, counts[w]]); }
    list.sort(function (a, b) { return b[1] - a[1]; });
    return list.slice(0, n);
  }

  function keywordVisual(text) {
    var words = splitWords(text || '');
    var total = words.length;
    var top = topWords(text || '', 5);
    var bars = [];
    for (var i = 0; i < top.length; i++) {
      bars.push({
        word: top[i][0],
        count: top[i][1],
        density: total === 0 ? 0 : Math.round(top[i][1] / total * 1000) / 10
      });
    }
    return { total: total, bars: bars, empty: total === 0 };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { keywordDensity: keywordDensity, topWords: topWords, keywordVisual: keywordVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="keyword-density-checker"]');
    if (!root) { return; }
    var text = root.querySelector('#kdc-text');
    var keyword = root.querySelector('#kdc-keyword');
    var top = root.querySelector('#kdc-top');
    var status = root.querySelector('#kdc-status');
    if (!text || !keyword) { return; }

    function renderVisual(data) {
      var empty = root.querySelector('#kdc-visual-empty');
      var bars = root.querySelector('#kdc-visual-bars');
      bars.textContent = '';
      if (data.empty) { empty.hidden = false; bars.hidden = true; return; }
      empty.hidden = true; bars.hidden = false;
      for (var i = 0; i < data.bars.length; i++) {
        var b = data.bars[i];
        var label = document.createElement('p');
        label.textContent = b.word + ': ' + b.density + '% (' + b.count + ' times)';
        bars.appendChild(label);
        var track = document.createElement('div');
        track.className = 'kdc-bar-track';
        var fill = document.createElement('div');
        fill.className = 'kdc-bar-fill';
        fill.style.width = b.density + '%';
        track.appendChild(fill);
        bars.appendChild(track);
      }
    }

    root.querySelector('#kdc-check').addEventListener('click', function () {
      if (text.value.trim() === '') { status.textContent = 'Paste some text first.'; return; }
      if (keyword.value.trim() === '') { status.textContent = 'Type a keyword to check.'; return; }
      var r = keywordDensity(text.value, keyword.value);
      root.querySelector('#kdc-words').textContent = r.words;
      root.querySelector('#kdc-count').textContent = r.count;
      root.querySelector('#kdc-density').textContent = r.density + '%';
      var topList = topWords(text.value, 10);
      top.textContent = '';
      for (var i = 0; i < topList.length; i++) {
        var li = document.createElement('li');
        li.textContent = topList[i][0] + ' (' + topList[i][1] + ')';
        top.appendChild(li);
      }
      renderVisual(keywordVisual(text.value));
      status.textContent = r.count === 0 ? 'The keyword does not appear in the text.' : 'Density of ' + r.density + '%. A density of 1 to 2% is a common guide for one keyword.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();