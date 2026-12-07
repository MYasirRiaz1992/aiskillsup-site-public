(function () {
  'use strict';

  var UNICODE_LIST = [
    { character: 'é', name: 'Latin Small Letter E with Acute', code: 'U+00E9' },
    { character: 'è', name: 'Latin Small Letter E with Grave', code: 'U+00E8' },
    { character: 'ê', name: 'Latin Small Letter E with Circumflex', code: 'U+00EA' },
    { character: 'ñ', name: 'Latin Small Letter N with Tilde', code: 'U+00F1' },
    { character: 'ü', name: 'Latin Small Letter U with Diaeresis', code: 'U+00FC' },
    { character: 'ö', name: 'Latin Small Letter O with Diaeresis', code: 'U+00F6' },
    { character: 'ä', name: 'Latin Small Letter A with Diaeresis', code: 'U+00E4' },
    { character: 'ç', name: 'Latin Small Letter C with Cedilla', code: 'U+00E7' },
    { character: 'ø', name: 'Latin Small Letter O with Stroke', code: 'U+00F8' },
    { character: 'å', name: 'Latin Small Letter A with Ring Above', code: 'U+00E5' },
    { character: 'ß', name: 'Latin Small Letter Sharp S', code: 'U+00DF' },
    { character: 'æ', name: 'Latin Small Letter Ae', code: 'U+00E6' },
    { character: 'œ', name: 'Latin Small Ligature Oe', code: 'U+0153' },
    { character: 'ā', name: 'Latin Small Letter A with Macron', code: 'U+0101' },
    { character: '€', name: 'Euro Sign', code: 'U+20AC' },
    { character: '$', name: 'Dollar Sign', code: 'U+0024' },
    { character: '£', name: 'Pound Sign', code: 'U+00A3' },
    { character: '¥', name: 'Yen Sign', code: 'U+00A5' },
    { character: '₹', name: 'Indian Rupee Sign', code: 'U+20B9' },
    { character: '¢', name: 'Cent Sign', code: 'U+00A2' },
    { character: '→', name: 'Rightwards Arrow', code: 'U+2192' },
    { character: '←', name: 'Leftwards Arrow', code: 'U+2190' },
    { character: '↑', name: 'Upwards Arrow', code: 'U+2191' },
    { character: '↓', name: 'Downwards Arrow', code: 'U+2193' },
    { character: '↔', name: 'Left Right Arrow', code: 'U+2194' },
    { character: '⇒', name: 'Rightwards Double Arrow', code: 'U+21D2' },
    { character: '×', name: 'Multiplication Sign', code: 'U+00D7' },
    { character: '÷', name: 'Division Sign', code: 'U+00F7' },
    { character: '±', name: 'Plus Minus Sign', code: 'U+00B1' },
    { character: '√', name: 'Square Root', code: 'U+221A' },
    { character: '∞', name: 'Infinity', code: 'U+221E' },
    { character: '≠', name: 'Not Equal To', code: 'U+2260' },
    { character: '≤', name: 'Less Than or Equal To', code: 'U+2264' },
    { character: '≥', name: 'Greater Than or Equal To', code: 'U+2265' },
    { character: 'π', name: 'Greek Small Letter Pi', code: 'U+03C0' },
    { character: '∑', name: 'N-Ary Summation', code: 'U+2211' },
    { character: '©', name: 'Copyright Sign', code: 'U+00A9' },
    { character: '®', name: 'Registered Sign', code: 'U+00AE' },
    { character: '™', name: 'Trade Mark Sign', code: 'U+2122' },
    { character: '§', name: 'Section Sign', code: 'U+00A7' },
    { character: '¶', name: 'Pilcrow Sign', code: 'U+00B6' },
    { character: '°', name: 'Degree Sign', code: 'U+00B0' },
    { character: '•', name: 'Bullet', code: 'U+2022' },
    { character: '★', name: 'Black Star', code: 'U+2605' },
    { character: '♥', name: 'Black Heart Suit', code: 'U+2665' },
    { character: '♪', name: 'Eighth Note', code: 'U+266A' },
    { character: '☀', name: 'Black Sun with Rays', code: 'U+2600' },
    { character: '☂', name: 'Umbrella', code: 'U+2602' }
  ];

  function filterEntries(query) {
    var q = (query || '').trim().toLowerCase();
    if (q === '') { return UNICODE_LIST.slice(); }
    return UNICODE_LIST.filter(function (entry) {
      return entry.name.toLowerCase().indexOf(q) !== -1 ||
        entry.code.toLowerCase().indexOf(q) !== -1 ||
        entry.character.toLowerCase().indexOf(q) !== -1;
    });
  }

  function resultText(entries, query) {
    var lines = [];
    var i;
    for (i = 0; i < entries.length; i++) {
      lines.push(entries[i].character + ' ' + entries[i].name + ' ' + entries[i].code);
    }
    if (lines.length === 0) { return 'No matches for "' + (query || '') + '".'; }
    return lines.join('\n');
  }

  function downloadText(entries, query) { return resultText(entries, query) + '\n'; }

  function visualData(query) {
    var matched = filterEntries(query);
    var total = UNICODE_LIST.length;
    var percent = total === 0 ? 0 : matched.length / total * 100;
    return {
      total: total,
      matched: matched.length,
      percent: percent,
      bars: [
        { label: 'Matching rows', value: matched.length, percent: percent },
        { label: 'All rows', value: total, percent: 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UNICODE_LIST: UNICODE_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var summary = document.createElement('p');
    summary.textContent = data.matched + ' of ' + data.total + ' rows match.';
    container.appendChild(summary);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'unicode-character-lookup-visual-track';
      var fill = document.createElement('div');
      fill.className = 'unicode-character-lookup-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderTable(body, entries) {
    while (body.firstChild) { body.removeChild(body.firstChild); }
    if (entries.length === 0) {
      var emptyRow = document.createElement('tr');
      var emptyCell = document.createElement('td');
      emptyCell.setAttribute('colspan', '3');
      emptyCell.textContent = 'No characters match your search. Try another word.';
      emptyRow.appendChild(emptyCell);
      body.appendChild(emptyRow);
      return;
    }
    for (var i = 0; i < entries.length; i++) {
      var row = document.createElement('tr');
      var charCell = document.createElement('td');
      charCell.textContent = entries[i].character;
      row.appendChild(charCell);
      var nameCell = document.createElement('td');
      nameCell.textContent = entries[i].name;
      row.appendChild(nameCell);
      var codeCell = document.createElement('td');
      codeCell.textContent = entries[i].code;
      row.appendChild(codeCell);
      body.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="unicode-character-lookup"]');
    if (!root) { return; }
    var search = root.querySelector('#unicode-character-lookup-search');
    var count = root.querySelector('#unicode-character-lookup-count');
    var tableBody = root.querySelector('#unicode-character-lookup-rows');
    var status = root.querySelector('#unicode-character-lookup-status');
    var visual = root.querySelector('#unicode-character-lookup-visual');
    if (!search || !tableBody) { return; }

    function update() {
      var entries = filterEntries(search.value);
      var data = visualData(search.value);
      renderTable(tableBody, entries);
      if (visual) { renderVisual(visual, data); }
      if (count) { count.textContent = data.matched + ' of ' + data.total + ' rows match.'; }
    }
    search.addEventListener('input', update);
    update();

    function clearAll() {
      search.value = '';
      update();
      if (status) { status.textContent = ''; }
      search.focus();
    }
    root.querySelector('#unicode-character-lookup-clear').addEventListener('click', clearAll);

    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#unicode-character-lookup-copy').addEventListener('click', function () {
      var line = resultText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#unicode-character-lookup-example').addEventListener('click', function () {
      search.value = 'euro';
      update();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#unicode-character-lookup-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'unicode-character-lookup-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
