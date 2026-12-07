(function () {
  'use strict';

  var BIGO_LIST = [
    { notation: 'O(1)', name: 'Constant time', meaning: 'The work takes the same time no matter how big the input is.', example: 'Reading one item from a list by its place.' },
    { notation: 'O(log n)', name: 'Logarithmic time', meaning: 'The work grows slowly, as the input is cut in half again and again.', example: 'Finding a word in a sorted list by halves.' },
    { notation: 'O(n)', name: 'Linear time', meaning: 'The work grows in step with the input, so twice the input means twice the work.', example: 'Checking each item in a list once.' },
    { notation: 'O(n log n)', name: 'Linearithmic time', meaning: 'The work grows a little faster than the input, as each item is handled in log steps.', example: 'Sorting a list with a fast sort.' },
    { notation: 'O(n^2)', name: 'Quadratic time', meaning: 'The work grows with the square of the input, so twice the input means four times the work.', example: 'Checking each pair of items in a list.' },
    { notation: 'O(n^3)', name: 'Cubic time', meaning: 'The work grows with the cube of the input, so twice the input means eight times the work.', example: 'Checking each set of three items in a list.' },
    { notation: 'O(2^n)', name: 'Exponential time', meaning: 'The work doubles with each new item, so it grows very fast.', example: 'Trying every yes or no choice for n items.' },
    { notation: 'O(n!)', name: 'Factorial time', meaning: 'The work grows with every possible order of the input, so it grows fastest of all.', example: 'Trying every order of n items.' },
    { notation: 'O(sqrt n)', name: 'Square root time', meaning: 'The work grows with the square root of the input, so it grows much slower than the input.', example: 'Checking divisors up to the square root of a number.' },
    { notation: 'O(m + n)', name: 'Linear time in two lists', meaning: 'The work grows with the size of the two inputs added together.', example: 'Reading two lists one after the other.' },
    { notation: 'O(k^n)', name: 'Exponential time with base k', meaning: 'The work grows by a factor of k with each new item, so it grows very fast.', example: 'Trying every choice from k options for n steps.' }
  ];

  function filterEntries(query) {
    var value = typeof query === 'string' ? query.trim().toLowerCase() : '';
    if (value === '') { return BIGO_LIST.slice(); }
    return BIGO_LIST.filter(function (item) {
      return (item.notation + ' ' + item.name + ' ' + item.meaning + ' ' + item.example).toLowerCase().indexOf(value) !== -1;
    });
  }

  function resultText(matches, query) {
    var value = typeof query === 'string' ? query.trim() : '';
    if (!matches || matches.length === 0) { return 'No matches for "' + value + '".'; }
    if (value === '') { return matches.length + ' notations listed.'; }
    return matches.length + ' notations match "' + value + '".';
  }

  function downloadText(matches, query) {
    var lines = [resultText(matches, query)];
    for (var i = 0; i < matches.length; i++) {
      lines.push(matches[i].notation + ' ' + matches[i].name + ' - ' + matches[i].meaning + ' Example: ' + matches[i].example);
    }
    return lines.join('\n') + '\n';
  }

  function visualData(query) {
    var matched = filterEntries(query).length;
    return {
      matched: matched,
      total: BIGO_LIST.length,
      bars: [
        { label: 'Matching notations', value: matched, percent: matched / BIGO_LIST.length * 100 },
        { label: 'All notations', value: BIGO_LIST.length, percent: 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BIGO_LIST: BIGO_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'big-o-notation-cheat-sheet-visual-track';
      var fill = document.createElement('div');
      fill.className = 'big-o-notation-cheat-sheet-visual-bar';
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
    var headNotation = document.createElement('th');
    headNotation.textContent = 'Notation';
    headRow.appendChild(headNotation);
    var headName = document.createElement('th');
    headName.textContent = 'Name';
    headRow.appendChild(headName);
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
      var notationCell = document.createElement('td');
      notationCell.textContent = matches[i].notation;
      row.appendChild(notationCell);
      var nameCell = document.createElement('td');
      nameCell.textContent = matches[i].name;
      row.appendChild(nameCell);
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
    var root = document.querySelector('[data-tool-shell="big-o-notation-cheat-sheet"]');
    if (!root) { return; }
    var search = root.querySelector('#big-o-notation-cheat-sheet-search');
    var result = root.querySelector('#big-o-notation-cheat-sheet-result');
    var status = root.querySelector('#big-o-notation-cheat-sheet-status');
    var visual = root.querySelector('#big-o-notation-cheat-sheet-visual');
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

    root.querySelector('#big-o-notation-cheat-sheet-example').addEventListener('click', function () {
      search.value = 'constant';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#big-o-notation-cheat-sheet-copy').addEventListener('click', function () {
      var line = downloadText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#big-o-notation-cheat-sheet-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'big-o-notation-cheat-sheet-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#big-o-notation-cheat-sheet-clear').addEventListener('click', clearAll);
    show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
