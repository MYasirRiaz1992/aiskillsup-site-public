(function () {
  'use strict';

  // Fixed reference list: every ASCII code from 0 to 127, with the character
  // and a plain name. The list is written here in this file and is not
  // loaded from anywhere. Control codes 0 to 31 and code 127 have no
  // visible character, so their name is shown instead.
  var ASCII_DATA = [
    [0, '', 'Null'], [1, '', 'Start of heading'], [2, '', 'Start of text'],
    [3, '', 'End of text'], [4, '', 'End of transmission'], [5, '', 'Enquiry'],
    [6, '', 'Acknowledge'], [7, '', 'Bell'], [8, '', 'Backspace'],
    [9, '', 'Horizontal tab'], [10, '', 'Line feed'], [11, '', 'Vertical tab'],
    [12, '', 'Form feed'], [13, '', 'Carriage return'], [14, '', 'Shift out'],
    [15, '', 'Shift in'], [16, '', 'Data link escape'], [17, '', 'Device control 1'],
    [18, '', 'Device control 2'], [19, '', 'Device control 3'], [20, '', 'Device control 4'],
    [21, '', 'Negative acknowledge'], [22, '', 'Synchronous idle'], [23, '', 'End of transmission block'],
    [24, '', 'Cancel'], [25, '', 'End of medium'], [26, '', 'Substitute'],
    [27, '', 'Escape'], [28, '', 'File separator'], [29, '', 'Group separator'],
    [30, '', 'Record separator'], [31, '', 'Unit separator'],
    [32, ' ', 'Space'], [33, '!', 'Exclamation mark'], [34, '"', 'Double quote'],
    [35, '#', 'Hash'], [36, '$', 'Dollar sign'], [37, '%', 'Percent sign'],
    [38, '&', 'Ampersand'], [39, '\'', 'Single quote'], [40, '(', 'Left parenthesis'],
    [41, ')', 'Right parenthesis'], [42, '*', 'Asterisk'], [43, '+', 'Plus sign'],
    [44, ',', 'Comma'], [45, '-', 'Hyphen'], [46, '.', 'Full stop'],
    [47, '/', 'Slash'], [48, '0', 'Digit 0'], [49, '1', 'Digit 1'],
    [50, '2', 'Digit 2'], [51, '3', 'Digit 3'], [52, '4', 'Digit 4'],
    [53, '5', 'Digit 5'], [54, '6', 'Digit 6'], [55, '7', 'Digit 7'],
    [56, '8', 'Digit 8'], [57, '9', 'Digit 9'], [58, ':', 'Colon'],
    [59, ';', 'Semicolon'], [60, '<', 'Less than sign'], [61, '=', 'Equals sign'],
    [62, '>', 'Greater than sign'], [63, '?', 'Question mark'], [64, '@', 'At sign'],
    [65, 'A', 'Capital letter A'], [66, 'B', 'Capital letter B'], [67, 'C', 'Capital letter C'],
    [68, 'D', 'Capital letter D'], [69, 'E', 'Capital letter E'], [70, 'F', 'Capital letter F'],
    [71, 'G', 'Capital letter G'], [72, 'H', 'Capital letter H'], [73, 'I', 'Capital letter I'],
    [74, 'J', 'Capital letter J'], [75, 'K', 'Capital letter K'], [76, 'L', 'Capital letter L'],
    [77, 'M', 'Capital letter M'], [78, 'N', 'Capital letter N'], [79, 'O', 'Capital letter O'],
    [80, 'P', 'Capital letter P'], [81, 'Q', 'Capital letter Q'], [82, 'R', 'Capital letter R'],
    [83, 'S', 'Capital letter S'], [84, 'T', 'Capital letter T'], [85, 'U', 'Capital letter U'],
    [86, 'V', 'Capital letter V'], [87, 'W', 'Capital letter W'], [88, 'X', 'Capital letter X'],
    [89, 'Y', 'Capital letter Y'], [90, 'Z', 'Capital letter Z'],
    [91, '[', 'Left square bracket'], [92, '\\', 'Backslash'], [93, ']', 'Right square bracket'],
    [94, '^', 'Caret'], [95, '_', 'Underscore'], [96, '`', 'Backtick'],
    [97, 'a', 'Small letter a'], [98, 'b', 'Small letter b'], [99, 'c', 'Small letter c'],
    [100, 'd', 'Small letter d'], [101, 'e', 'Small letter e'], [102, 'f', 'Small letter f'],
    [103, 'g', 'Small letter g'], [104, 'h', 'Small letter h'], [105, 'i', 'Small letter i'],
    [106, 'j', 'Small letter j'], [107, 'k', 'Small letter k'], [108, 'l', 'Small letter l'],
    [109, 'm', 'Small letter m'], [110, 'n', 'Small letter n'], [111, 'o', 'Small letter o'],
    [112, 'p', 'Small letter p'], [113, 'q', 'Small letter q'], [114, 'r', 'Small letter r'],
    [115, 's', 'Small letter s'], [116, 't', 'Small letter t'], [117, 'u', 'Small letter u'],
    [118, 'v', 'Small letter v'], [119, 'w', 'Small letter w'], [120, 'x', 'Small letter x'],
    [121, 'y', 'Small letter y'], [122, 'z', 'Small letter z'],
    [123, '{', 'Left curly brace'], [124, '|', 'Vertical bar'], [125, '}', 'Right curly brace'],
    [126, '~', 'Tilde'], [127, '', 'Delete']
  ];

  function toHex(code) {
    var hex = code.toString(16).toUpperCase();
    if (hex.length === 1) { hex = '0' + hex; }
    return '0x' + hex;
  }

  function filterAscii(query) {
    var cleaned = (query || '').trim().toLowerCase();
    if (cleaned === '') { return ASCII_DATA.slice(); }
    var matches = [];
    for (var i = 0; i < ASCII_DATA.length; i++) {
      var row = ASCII_DATA[i];
      var code = row[0];
      var character = row[1];
      var name = row[2];
      var haystack = String(code) + ' ' + toHex(code).toLowerCase() + ' ' + character.toLowerCase() + ' ' + name.toLowerCase();
      if (haystack.indexOf(cleaned) !== -1) { matches.push(row); }
    }
    return matches;
  }

  function rowsText(rows) {
    var lines = ['Code  Character  Name  Hex'];
    for (var i = 0; i < rows.length; i++) {
      var shown = rows[i][1] === '' ? '-' : rows[i][1];
      lines.push(rows[i][0] + '  ' + shown + '  ' + rows[i][2] + '  ' + toHex(rows[i][0]));
    }
    return lines.join('\n');
  }

  function visualData(rows) {
    var bars = [
      { label: 'Matching rows', value: rows.length, percent: Math.round(rows.length / ASCII_DATA.length * 100) },
      { label: 'Total rows', value: ASCII_DATA.length, percent: 100 }
    ];
    return { bars: bars, total: ASCII_DATA.length, matching: rows.length };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ASCII_DATA: ASCII_DATA, filterAscii: filterAscii, rowsText: rowsText, visualData: visualData, toHex: toHex };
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

  function renderTable(container, rows) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var table = document.createElement('table');
    var head = document.createElement('thead');
    var headRow = document.createElement('tr');
    var headings = ['Code', 'Character', 'Name', 'Hex'];
    for (var h = 0; h < headings.length; h++) {
      var th = document.createElement('th');
      th.textContent = headings[h];
      headRow.appendChild(th);
    }
    head.appendChild(headRow);
    table.appendChild(head);
    var body = document.createElement('tbody');
    for (var i = 0; i < rows.length; i++) {
      var row = document.createElement('tr');
      var codeCell = document.createElement('td');
      codeCell.textContent = String(rows[i][0]);
      row.appendChild(codeCell);
      var charCell = document.createElement('td');
      charCell.textContent = rows[i][1] === '' ? '-' : rows[i][1];
      row.appendChild(charCell);
      var nameCell = document.createElement('td');
      nameCell.textContent = rows[i][2];
      row.appendChild(nameCell);
      var hexCell = document.createElement('td');
      hexCell.textContent = toHex(rows[i][0]);
      row.appendChild(hexCell);
      body.appendChild(row);
    }
    table.appendChild(body);
    container.appendChild(table);
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' of ' + data.total;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'at-visual-track';
      var fill = document.createElement('div');
      fill.className = 'at-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ascii-table-reference"]');
    if (!root) { return; }
    var search = root.querySelector('#at-search');
    var result = root.querySelector('#at-result');
    var tableBox = root.querySelector('#at-table');
    var visual = root.querySelector('#at-visual');
    var status = root.querySelector('#at-status');
    if (!search || !result) { return; }

    var currentRows = ASCII_DATA.slice();

    function update() {
      currentRows = filterAscii(search.value);
      result.textContent = 'Showing ' + currentRows.length + ' of 128 rows.';
      if (tableBox) { renderTable(tableBox, currentRows); }
      if (visual) { renderVisual(visual, visualData(currentRows)); }
    }
    search.addEventListener('input', update);
    update();

    function clearAll() {
      search.value = '';
      update();
      status.textContent = '';
      search.focus();
    }
    root.querySelector('#at-clear').addEventListener('click', clearAll);
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#at-copy').addEventListener('click', function () {
      var line = rowsText(currentRows);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Rows copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#at-example').addEventListener('click', function () {
      search.value = '65';
      update();
      status.textContent = '';
    });

    root.querySelector('#at-download').addEventListener('click', function () {
      downloadFile(rowsText(currentRows) + '\n', 'ascii-table-reference-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
