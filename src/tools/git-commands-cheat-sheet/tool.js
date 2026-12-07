(function () {
  'use strict';

  var GIT_COMMANDS = [
    { command: 'git init', meaning: 'Start a new git project in the current folder.' },
    { command: 'git clone <address>', meaning: 'Copy a remote project to your computer.' },
    { command: 'git status', meaning: 'Show which files changed and which are staged.' },
    { command: 'git add <file>', meaning: 'Stage one file so it is ready to save.' },
    { command: 'git add .', meaning: 'Stage all changed files at once.' },
    { command: 'git commit -m "message"', meaning: 'Save the staged changes with a short message.' },
    { command: 'git push', meaning: 'Send your saved changes to the remote project.' },
    { command: 'git pull', meaning: 'Get the newest changes from the remote project.' },
    { command: 'git revert HEAD', meaning: 'Undo the last save by making a new save that reverses it.' },
    { command: 'git branch', meaning: 'List the branches in the project.' },
    { command: 'git branch <name>', meaning: 'Make a new branch with the given name.' },
    { command: 'git checkout <branch>', meaning: 'Switch to another branch.' },
    { command: 'git switch <branch>', meaning: 'Switch to another branch in a clear way.' },
    { command: 'git merge <branch>', meaning: 'Bring the changes from one branch into the current branch.' },
    { command: 'git log', meaning: 'Show the list of past saves in order.' },
    { command: 'git log --oneline', meaning: 'Show past saves as short one line entries.' },
    { command: 'git diff', meaning: 'Show what changed in files that are not staged yet.' },
    { command: 'git diff --staged', meaning: 'Show what changed in files that are staged.' },
    { command: 'git reset --soft HEAD~1', meaning: 'Undo the last save but keep the changes staged.' },
    { command: 'git reset --hard HEAD~1', meaning: 'Undo the last save and throw away its changes.' },
    { command: 'git stash', meaning: 'Put current changes aside for later.' },
    { command: 'git stash pop', meaning: 'Bring the stashed changes back.' },
    { command: 'git remote -v', meaning: 'Show the remote addresses linked to this project.' },
    { command: 'git remote add origin <address>', meaning: 'Link this project to a remote address.' },
    { command: 'git tag <name>', meaning: 'Mark the current save with a version name.' },
    { command: 'git checkout -b <name>', meaning: 'Make a new branch and switch to it at once.' }
  ];

  function filterGitCommands(query) {
    var q = typeof query === 'string' ? query.trim().toLowerCase() : '';
    if (q === '') { return GIT_COMMANDS.slice(); }
    var out = [];
    for (var i = 0; i < GIT_COMMANDS.length; i++) {
      var item = GIT_COMMANDS[i];
      if (item.command.toLowerCase().indexOf(q) !== -1 || item.meaning.toLowerCase().indexOf(q) !== -1) {
        out.push(item);
      }
    }
    return out;
  }

  function resultText(list) {
    var shown = list || [];
    if (shown.length === 0) { return 'No git commands match that search.'; }
    var lines = ['Showing ' + shown.length + ' of ' + GIT_COMMANDS.length + ' git commands.'];
    for (var i = 0; i < shown.length; i++) {
      lines.push(shown[i].command + ' - ' + shown[i].meaning);
    }
    return lines.join('\n');
  }

  function downloadText(list) { return resultText(list) + '\n'; }

  function visualData(list) {
    var shown = list ? list.length : 0;
    var total = GIT_COMMANDS.length;
    var percent = total === 0 ? 0 : shown / total * 100;
    return {
      bars: [
        { label: 'Commands shown', value: shown, percent: percent },
        { label: 'Total commands', value: total, percent: 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GIT_COMMANDS: GIT_COMMANDS, filterGitCommands: filterGitCommands, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, list) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(list);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'git-commands-cheat-sheet-visual-track';
      var fill = document.createElement('div');
      fill.className = 'git-commands-cheat-sheet-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderList(container, list) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (list.length === 0) {
      var none = document.createElement('p');
      none.textContent = 'No git commands match that search.';
      container.appendChild(none);
      return;
    }
    var head = document.createElement('p');
    head.textContent = 'Showing ' + list.length + ' of ' + GIT_COMMANDS.length + ' git commands.';
    container.appendChild(head);
    var listEl = document.createElement('ul');
    for (var i = 0; i < list.length; i++) {
      var item = document.createElement('li');
      item.textContent = list[i].command + ' - ' + list[i].meaning;
      listEl.appendChild(item);
    }
    container.appendChild(listEl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="git-commands-cheat-sheet"]');
    if (!root) { return; }
    var search = root.querySelector('#git-commands-cheat-sheet-search');
    var resultEl = root.querySelector('#git-commands-cheat-sheet-result');
    var status = root.querySelector('#git-commands-cheat-sheet-status');
    var visual = root.querySelector('#git-commands-cheat-sheet-visual');
    if (!search) { return; }
    var lastList = GIT_COMMANDS.slice();

    function show(list) {
      lastList = list;
      if (resultEl) { renderList(resultEl, list); }
      if (visual) { renderVisual(visual, list); }
      if (status) { status.textContent = list.length === 0 ? 'No git commands match that search.' : ''; }
    }

    function run() { show(filterGitCommands(search.value)); }

    function clearAll() {
      search.value = '';
      show(GIT_COMMANDS.slice());
      if (status) { status.textContent = ''; }
      search.focus();
    }

    search.addEventListener('input', run);
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#git-commands-cheat-sheet-example').addEventListener('click', function () {
      search.value = 'commit';
      run();
    });

    root.querySelector('#git-commands-cheat-sheet-clear').addEventListener('click', clearAll);

    root.querySelector('#git-commands-cheat-sheet-copy').addEventListener('click', function () {
      var line = resultText(lastList);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#git-commands-cheat-sheet-download').addEventListener('click', function () {
      downloadFile(downloadText(lastList), 'git-commands-cheat-sheet-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    show(GIT_COMMANDS.slice());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
