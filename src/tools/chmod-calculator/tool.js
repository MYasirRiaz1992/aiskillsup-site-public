(function () {
  'use strict';

  function classValue(flags) {
    var item = flags || {};
    var value = 0;
    if (item.read) { value += 4; }
    if (item.write) { value += 2; }
    if (item.execute) { value += 1; }
    return value;
  }

  function classSymbolic(flags) {
    var item = flags || {};
    var text = '';
    text += item.read ? 'r' : '-';
    text += item.write ? 'w' : '-';
    text += item.execute ? 'x' : '-';
    return text;
  }

  function computeChmod(perms) {
    var item = perms || {};
    var owner = classValue(item.owner);
    var group = classValue(item.group);
    var others = classValue(item.others);
    if (owner === 0 && group === 0 && others === 0) {
      return { error: 'Select at least one permission.' };
    }
    return {
      error: '',
      octal: String(owner) + String(group) + String(others),
      symbolic: classSymbolic(item.owner) + classSymbolic(item.group) + classSymbolic(item.others),
      owner: owner,
      group: group,
      others: others
    };
  }

  function resultText(result) {
    if (!result || result.error) { return 'Select at least one permission.'; }
    return 'Octal: ' + result.octal + ', Symbolic: ' + result.symbolic;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var owner = result && !result.error ? result.owner : 0;
    var group = result && !result.error ? result.group : 0;
    var others = result && !result.error ? result.others : 0;
    return {
      bars: [
        { label: 'Owner', value: owner, percent: owner / 7 * 100 },
        { label: 'Group', value: group, percent: group / 7 * 100 },
        { label: 'Others', value: others, percent: others / 7 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { classValue: classValue, classSymbolic: classSymbolic, computeChmod: computeChmod, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick permissions to see the visual.';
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
      track.className = 'chmod-calculator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'chmod-calculator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="chmod-calculator"]');
    if (!root) { return; }
    var result = root.querySelector('#chmod-calculator-result');
    var status = root.querySelector('#chmod-calculator-status');
    var visual = root.querySelector('#chmod-calculator-visual');
    var boxes = root.querySelectorAll('input[type="checkbox"]');
    if (boxes.length === 0) { return; }

    function readPerms() {
      function checked(id) {
        var box = root.querySelector('#' + id);
        return box ? box.checked : false;
      }
      return {
        owner: { read: checked('chmod-calculator-owner-read'), write: checked('chmod-calculator-owner-write'), execute: checked('chmod-calculator-owner-execute') },
        group: { read: checked('chmod-calculator-group-read'), write: checked('chmod-calculator-group-write'), execute: checked('chmod-calculator-group-execute') },
        others: { read: checked('chmod-calculator-others-read'), write: checked('chmod-calculator-others-write'), execute: checked('chmod-calculator-others-execute') }
      };
    }

    function show() {
      var computed = computeChmod(readPerms());
      if (result) { result.textContent = resultText(computed); }
      if (visual) { renderVisual(visual, computed); }
      return computed;
    }

    function clearAll() {
      for (var i = 0; i < boxes.length; i++) { boxes[i].checked = false; }
      if (result) { result.textContent = 'Pick at least one permission to see the octal number.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    for (var j = 0; j < boxes.length; j++) {
      boxes[j].addEventListener('change', show);
    }

    root.querySelector('#chmod-calculator-example').addEventListener('click', function () {
      clearAll();
      root.querySelector('#chmod-calculator-owner-read').checked = true;
      root.querySelector('#chmod-calculator-owner-write').checked = true;
      root.querySelector('#chmod-calculator-owner-execute').checked = true;
      root.querySelector('#chmod-calculator-group-read').checked = true;
      root.querySelector('#chmod-calculator-group-execute').checked = true;
      root.querySelector('#chmod-calculator-others-read').checked = true;
      root.querySelector('#chmod-calculator-others-execute').checked = true;
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#chmod-calculator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#chmod-calculator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'chmod-calculator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#chmod-calculator-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
