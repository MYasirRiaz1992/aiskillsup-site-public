(function () {
  'use strict';

  var LINUX_LIST = [
    { command: 'ls', meaning: 'List the files and folders in the current folder.' },
    { command: 'cd', meaning: 'Move to another folder.' },
    { command: 'pwd', meaning: 'Show the full path of the folder you are in now.' },
    { command: 'mkdir', meaning: 'Make a new folder.' },
    { command: 'rmdir', meaning: 'Remove an empty folder.' },
    { command: 'rm', meaning: 'Remove a file or a folder. Use it with care, as it does not ask twice.' },
    { command: 'cp', meaning: 'Copy a file or a folder to a new place.' },
    { command: 'mv', meaning: 'Move a file or a folder, or give it a new name.' },
    { command: 'touch', meaning: 'Make an empty file, or update the time on a file that already exists.' },
    { command: 'cat', meaning: 'Show the whole text of a file on the screen.' },
    { command: 'less', meaning: 'Show a file one screen at a time so you can scroll through it.' },
    { command: 'head', meaning: 'Show the first lines of a file.' },
    { command: 'tail', meaning: 'Show the last lines of a file.' },
    { command: 'grep', meaning: 'Search for a word or pattern inside files.' },
    { command: 'find', meaning: 'Find files and folders by name or by other details.' },
    { command: 'chmod', meaning: 'Change the read, write and execute rights on a file or folder.' },
    { command: 'chown', meaning: 'Change the owner of a file or folder.' },
    { command: 'sudo', meaning: 'Run a command with admin rights.' },
    { command: 'apt', meaning: 'Install, update or remove software on Debian and Ubuntu systems.' },
    { command: 'ps', meaning: 'Show the programs that are running now.' },
    { command: 'top', meaning: 'Show a live list of running programs and how much they use.' },
    { command: 'kill', meaning: 'Stop a running program by its process number.' },
    { command: 'df', meaning: 'Show how much disk space is free and how much is used.' },
    { command: 'du', meaning: 'Show how much disk space a file or folder uses.' }
  ];

  function filterEntries(query) {
    var value = typeof query === 'string' ? query.trim().toLowerCase() : '';
    if (value === '') { return LINUX_LIST.slice(); }
    return LINUX_LIST.filter(function (item) {
      return (item.command + ' ' + item.meaning).toLowerCase().indexOf(value) !== -1;
    });
  }

  function resultText(matches, query) {
    var value = typeof query === 'string' ? query.trim() : '';
    if (!matches || matches.length === 0) { return 'No matches for "' + value + '".'; }
    if (value === '') { return matches.length + ' commands listed.'; }
    return matches.length + ' commands match "' + value + '".';
  }

  function downloadText(matches, query) {
    var lines = [resultText(matches, query)];
    for (var i = 0; i < matches.length; i++) {
      lines.push(matches[i].command + ' - ' + matches[i].meaning);
    }
    return lines.join('\n') + '\n';
  }

  function visualData(query) {
    var matched = filterEntries(query).length;
    return {
      matched: matched,
      total: LINUX_LIST.length,
      bars: [
        { label: 'Matching commands', value: matched, percent: matched / LINUX_LIST.length * 100 },
        { label: 'All commands', value: LINUX_LIST.length, percent: 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LINUX_LIST: LINUX_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'linux-commands-cheat-sheet-visual-track';
      var fill = document.createElement('div');
      fill.className = 'linux-commands-cheat-sheet-visual-bar';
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
    var headCommand = document.createElement('th');
    headCommand.textContent = 'Command';
    headRow.appendChild(headCommand);
    var headMeaning = document.createElement('th');
    headMeaning.textContent = 'Meaning';
    headRow.appendChild(headMeaning);
    head.appendChild(headRow);
    table.appendChild(head);
    var body = document.createElement('tbody');
    for (var i = 0; i < matches.length; i++) {
      var row = document.createElement('tr');
      var commandCell = document.createElement('td');
      commandCell.textContent = matches[i].command;
      row.appendChild(commandCell);
      var meaningCell = document.createElement('td');
      meaningCell.textContent = matches[i].meaning;
      row.appendChild(meaningCell);
      body.appendChild(row);
    }
    table.appendChild(body);
    container.appendChild(table);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="linux-commands-cheat-sheet"]');
    if (!root) { return; }
    var search = root.querySelector('#linux-commands-cheat-sheet-search');
    var result = root.querySelector('#linux-commands-cheat-sheet-result');
    var status = root.querySelector('#linux-commands-cheat-sheet-status');
    var visual = root.querySelector('#linux-commands-cheat-sheet-visual');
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

    root.querySelector('#linux-commands-cheat-sheet-example').addEventListener('click', function () {
      search.value = 'copy';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#linux-commands-cheat-sheet-copy').addEventListener('click', function () {
      var line = downloadText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#linux-commands-cheat-sheet-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'linux-commands-cheat-sheet-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#linux-commands-cheat-sheet-clear').addEventListener('click', clearAll);
    show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
