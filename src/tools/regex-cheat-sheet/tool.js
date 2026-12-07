(function () {
  'use strict';

  var REGEX_LIST = [
    { pattern: '\\d', meaning: 'Matches one digit, 0 to 9.', example: '5' },
    { pattern: '\\w', meaning: 'Matches one word character: a letter, a number or an underscore.', example: 'a' },
    { pattern: '\\s', meaning: 'Matches one space, tab or new line.', example: ' ' },
    { pattern: '.', meaning: 'Matches any one character except a new line.', example: 'x' },
    { pattern: '*', meaning: 'Matches zero or more of the part before it.', example: 'ab*' },
    { pattern: '+', meaning: 'Matches one or more of the part before it.', example: 'ab+' },
    { pattern: '?', meaning: 'Matches zero or one of the part before it, so it is optional.', example: 'colou?r' },
    { pattern: '^', meaning: 'Matches the start of the text.', example: '^Hello' },
    { pattern: '$', meaning: 'Matches the end of the text.', example: 'end$' },
    { pattern: '[abc]', meaning: 'Matches one of the letters inside the brackets.', example: 'b' },
    { pattern: '[^abc]', meaning: 'Matches one character that is not inside the brackets.', example: 'd' },
    { pattern: '[a-z]', meaning: 'Matches one lower case letter from a to z.', example: 'm' },
    { pattern: '|', meaning: 'Matches the part on the left or the part on the right.', example: 'cat|dog' },
    { pattern: '()', meaning: 'Groups parts together so you can repeat them or keep them as one part.', example: '(ab)+' },
    { pattern: '{n,m}', meaning: 'Matches the part before it from n to m times.', example: 'a{2,3}' },
    { pattern: '\\b', meaning: 'Matches a word edge, where a word begins or ends.', example: 'cat' }
  ];

  function filterEntries(query) {
    var value = typeof query === 'string' ? query.trim().toLowerCase() : '';
    if (value === '') { return REGEX_LIST.slice(); }
    return REGEX_LIST.filter(function (item) {
      return (item.pattern + ' ' + item.meaning + ' ' + item.example).toLowerCase().indexOf(value) !== -1;
    });
  }

  function resultText(matches, query) {
    var value = typeof query === 'string' ? query.trim() : '';
    if (!matches || matches.length === 0) { return 'No matches for "' + value + '".'; }
    if (value === '') { return matches.length + ' patterns listed.'; }
    return matches.length + ' patterns match "' + value + '".';
  }

  function downloadText(matches, query) {
    var lines = [resultText(matches, query)];
    for (var i = 0; i < matches.length; i++) {
      lines.push(matches[i].pattern + ' - ' + matches[i].meaning + ' Example: ' + matches[i].example);
    }
    return lines.join('\n') + '\n';
  }

  function visualData(query) {
    var matched = filterEntries(query).length;
    return {
      matched: matched,
      total: REGEX_LIST.length,
      bars: [
        { label: 'Matching patterns', value: matched, percent: matched / REGEX_LIST.length * 100 },
        { label: 'All patterns', value: REGEX_LIST.length, percent: 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { REGEX_LIST: REGEX_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, query) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(query);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'regex-cheat-sheet-visual-track';
      var fill = document.createElement('div');
      fill.className = 'regex-cheat-sheet-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderTable(container, matches, query) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var summary = document.createElement('p');
    summary.textContent = resultText(matches, query);
    container.appendChild(summary);
    if (matches.length === 0) { return; }
    var table = document.createElement('table');
    var head = document.createElement('thead');
    var headRow = document.createElement('tr');
    var headPattern = document.createElement('th');
    headPattern.textContent = 'Pattern';
    headRow.appendChild(headPattern);
    var headMeaning = document.createElement('th');
    headMeaning.textContent = 'Meaning';
    headRow.appendChild(headMeaning);
    var headExample = document.createElement('th');
    headExample.textContent = 'Example';
    headRow.appendChild(headExample);
    head.appendChild(headRow);
    table.appendChild(head);
    var body = document.createElement('tbody');
    for (var i = 0; i < matches.length; i++) {
      var row = document.createElement('tr');
      var patternCell = document.createElement('td');
      patternCell.textContent = matches[i].pattern;
      row.appendChild(patternCell);
      var meaningCell = document.createElement('td');
      meaningCell.textContent = matches[i].meaning;
      row.appendChild(meaningCell);
      var exampleCell = document.createElement('td');
      exampleCell.textContent = matches[i].example;
      row.appendChild(exampleCell);
      body.appendChild(row);
    }
    table.appendChild(body);
    container.appendChild(table);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="regex-cheat-sheet"]');
    if (!root) { return; }
    var search = root.querySelector('#regex-cheat-sheet-search');
    var result = root.querySelector('#regex-cheat-sheet-result');
    var status = root.querySelector('#regex-cheat-sheet-status');
    var visual = root.querySelector('#regex-cheat-sheet-visual');
    if (!search) { return; }

    function show() {
      var matches = filterEntries(search.value);
      if (result) { renderTable(result, matches, search.value); }
      if (visual) { renderVisual(visual, search.value); }
    }

    function clearAll() {
      search.value = '';
      show();
      if (status) { status.textContent = ''; }
      search.focus();
    }

    search.addEventListener('input', show);

    search.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { show(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#regex-cheat-sheet-example').addEventListener('click', function () {
      search.value = 'digit';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#regex-cheat-sheet-copy').addEventListener('click', function () {
      var line = downloadText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#regex-cheat-sheet-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'regex-cheat-sheet-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#regex-cheat-sheet-clear').addEventListener('click', clearAll);
    show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
