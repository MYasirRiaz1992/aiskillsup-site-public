(function () {
  'use strict';

  var STACKS = {
    node: {
      label: 'Node',
      rules: ['node_modules/', 'npm-debug.log*', 'yarn-debug.log*', 'yarn-error.log*', '.npm', 'dist/', 'build/', '.env', '.env.local', 'coverage/']
    },
    python: {
      label: 'Python',
      rules: ['__pycache__/', '*.py[cod]', '*.so', '.Python', 'venv/', '.venv/', 'env/', '.env', '*.egg-info/', 'dist/', 'build/', '.pytest_cache/']
    },
    java: {
      label: 'Java',
      rules: ['*.class', '*.jar', '*.war', '*.ear', 'target/', '.classpath', '.project', '.settings/', '*.log']
    },
    dotnet: {
      label: '.NET',
      rules: ['bin/', 'obj/', '*.user', '*.suo', '.vs/', 'packages/', '*.dll', '*.exe']
    },
    macos: {
      label: 'macOS',
      rules: ['.DS_Store', '.AppleDouble', '.LSOverride', 'Icon?', '._*']
    },
    windows: {
      label: 'Windows',
      rules: ['Thumbs.db', 'ehthumbs.db', 'Desktop.ini', '$RECYCLE.BIN/', '*.lnk']
    },
    linux: {
      label: 'Linux',
      rules: ['*~', '.fuse_hidden*', '.directory', '.Trash-*', '.nfs*']
    }
  };

  function buildGitignore(selected, customText) {
    var sections = [];
    var seen = {};
    var keys = Object.keys(STACKS);
    var i, j;
    for (i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (selected.indexOf(key) === -1) { continue; }
      var stack = STACKS[key];
      var lines = ['# ' + stack.label];
      for (j = 0; j < stack.rules.length; j++) {
        if (!seen[stack.rules[j]]) {
          seen[stack.rules[j]] = true;
          lines.push(stack.rules[j]);
        }
      }
      sections.push(lines.join('\n'));
    }
    var custom = [];
    if (typeof customText === 'string') {
      var parts = customText.split('\n');
      for (i = 0; i < parts.length; i++) {
        var rule = parts[i].trim();
        if (rule !== '' && !seen[rule]) {
          seen[rule] = true;
          custom.push(rule);
        }
      }
    }
    if (custom.length > 0) {
      sections.push('# Custom\n' + custom.join('\n'));
    }
    return sections.join('\n\n');
  }

  function countRules(text) {
    if (typeof text !== 'string' || text.trim() === '') { return 0; }
    var lines = text.split('\n');
    var count = 0;
    var i;
    for (i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line !== '' && line.charAt(0) !== '#') { count++; }
    }
    return count;
  }

  function gitignoreVisual(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var count = countRules(text);
    if (count === 0) { return null; }
    return {
      count: count,
      pct: Math.min(100, Math.round((count / 20) * 100)),
      preview: text
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { STACKS: STACKS, buildGitignore: buildGitignore, countRules: countRules, gitignoreVisual: gitignoreVisual };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="gitignore-generator"]');
    if (!root) { return; }
    var boxes = {
      node: root.querySelector('#gi-node'),
      python: root.querySelector('#gi-python'),
      java: root.querySelector('#gi-java'),
      dotnet: root.querySelector('#gi-dotnet'),
      macos: root.querySelector('#gi-macos'),
      windows: root.querySelector('#gi-windows'),
      linux: root.querySelector('#gi-linux')
    };
    var custom = root.querySelector('#gi-custom');
    var result = root.querySelector('#gi-result');
    var error = root.querySelector('#gi-error');
    var status = root.querySelector('#gi-status');
    var visualEmpty = root.querySelector('#gi-visual-empty');
    var visualContent = root.querySelector('#gi-visual-content');
    var visualText = root.querySelector('#gi-visual-text');
    var visualFill = root.querySelector('#gi-visual-fill');
    var visualPreview = root.querySelector('#gi-visual-preview');
    if (!custom || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualFill || !visualPreview) { return; }
    var keys = Object.keys(boxes);
    var i;
    for (i = 0; i < keys.length; i++) {
      if (!boxes[keys[i]]) { return; }
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.count + ' rules generated';
      visualFill.style.width = data.pct + '%';
      visualPreview.textContent = data.preview;
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      var selected = [];
      var j;
      for (j = 0; j < keys.length; j++) {
        if (boxes[keys[j]].checked) { selected.push(keys[j]); }
      }
      if (selected.length === 0 && custom.value.trim() === '') {
        error.textContent = 'Tick at least one stack or type a rule of your own.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text = buildGitignore(selected, custom.value);
      result.textContent = text;
      renderVisual(gitignoreVisual(text));
    }
    root.querySelector('#gi-generate').addEventListener('click', generate);

    function clearAll() {
      var j;
      for (j = 0; j < keys.length; j++) { boxes[keys[j]].checked = false; }
      custom.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      boxes.node.focus();
    }
    root.querySelector('#gi-clear').addEventListener('click', clearAll);

    custom.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gi-example').addEventListener('click', function () {
      boxes.node.checked = true;
      boxes.python.checked = true;
      custom.value = 'secrets.txt';
      generate();
    });
    root.querySelector('#gi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gitignore-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
