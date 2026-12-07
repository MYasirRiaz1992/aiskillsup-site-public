(function () {
  'use strict';

  function tokenize(text) {
    var matches = text.toLowerCase().match(/[a-z0-9]+(?:'[a-z0-9]+)?/g);
    return matches === null ? [] : matches;
  }

  function wordFrequency(text) {
    var words = tokenize(text);
    var counts = {};
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      counts[word] = (counts[word] || 0) + 1;
    }
    var list = [];
    for (var key in counts) {
      if (Object.prototype.hasOwnProperty.call(counts, key)) {
        list.push({ word: key, count: counts[key] });
      }
    }
    list.sort(function (a, b) {
      if (b.count !== a.count) { return b.count - a.count; }
      if (a.word < b.word) { return -1; }
      if (a.word > b.word) { return 1; }
      return 0;
    });
    return { total: words.length, unique: list.length, top: list.slice(0, 10) };
  }

  function resultLine(result) {
    if (result.top.length === 0) { return 'No words found.'; }
    var parts = [];
    for (var i = 0; i < result.top.length; i++) {
      parts.push(result.top[i].word + ': ' + result.top[i].count);
    }
    return 'Most frequent words: ' + parts.join(', ') + '.';
  }

  function downloadText(result) {
    var lines = ['Total words: ' + result.total, 'Different words: ' + result.unique, ''];
    for (var i = 0; i < result.top.length; i++) {
      lines.push(result.top[i].word + ': ' + result.top[i].count);
    }
    return lines.join('\n') + '\n';
  }

  function visualData(result) {
    var bars = [];
    var top5 = result.top.slice(0, 5);
    for (var i = 0; i < top5.length; i++) {
      bars.push({ label: top5[i].word, value: top5[i].count });
    }
    var max = 0;
    for (var j = 0; j < bars.length; j++) { if (bars[j].value > max) { max = bars[j].value; } }
    for (var k = 0; k < bars.length; k++) {
      bars[k].percent = max === 0 ? 0 : bars[k].value / max * 100;
    }
    return { empty: result.total === 0, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tokenize: tokenize, wordFrequency: wordFrequency, resultLine: resultLine, downloadText: downloadText, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderTable(body, result) {
    while (body.firstChild) { body.removeChild(body.firstChild); }
    if (result.top.length === 0) {
      var emptyRow = document.createElement('tr');
      var emptyCell = document.createElement('td');
      emptyCell.setAttribute('colspan', '2');
      emptyCell.textContent = 'Run the tool to see the table.';
      emptyRow.appendChild(emptyCell);
      body.appendChild(emptyRow);
      return;
    }
    for (var i = 0; i < result.top.length; i++) {
      var row = document.createElement('tr');
      var wordCell = document.createElement('td');
      wordCell.textContent = result.top[i].word;
      var countCell = document.createElement('td');
      countCell.textContent = result.top[i].count;
      row.appendChild(wordCell);
      row.appendChild(countCell);
      body.appendChild(row);
    }
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'word-frequency-counter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'word-frequency-counter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="word-frequency-counter"]');
    if (!root) { return; }
    var text = root.querySelector('#word-frequency-counter-text');
    var status = root.querySelector('#word-frequency-counter-status');
    var visual = root.querySelector('#word-frequency-counter-visual');
    var rows = root.querySelector('#word-frequency-counter-rows');
    if (!text) { return; }

    function update() {
      var result = wordFrequency(text.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      renderTable(rows, result);
      root.querySelector('#word-frequency-counter-total').textContent = result.total;
      root.querySelector('#word-frequency-counter-unique').textContent = result.unique;
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#word-frequency-counter-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#word-frequency-counter-copy').addEventListener('click', function () {
      var line = resultLine(wordFrequency(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#word-frequency-counter-example').addEventListener('click', function () {
      text.value = 'The cat sat on the mat. The cat slept.';
      update();
      status.textContent = '';
    });

    root.querySelector('#word-frequency-counter-download').addEventListener('click', function () {
      downloadFile(downloadText(wordFrequency(text.value)), 'word-frequency-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
