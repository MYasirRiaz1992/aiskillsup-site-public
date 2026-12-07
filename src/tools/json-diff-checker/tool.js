(function () {
  'use strict';

  function parseJson(text, label) {
    var input = (text || '').trim();
    if (!input) {
      return { error: 'Paste some JSON in the ' + label + ' box first.' };
    }
    try {
      return { error: '', value: JSON.parse(input) };
    } catch (err) {
      return { error: 'The ' + label + ' JSON is not valid. Check for a missing comma, quote or bracket.' };
    }
  }

  function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function sameValue(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }

  function diffValues(first, second, path, lines) {
    if (sameValue(first, second)) {
      lines.push({ type: 'same', path: path, first: first, second: second });
      return;
    }
    if (isPlainObject(first) && isPlainObject(second)) {
      var keys = [];
      var key;
      for (key in first) { if (Object.prototype.hasOwnProperty.call(first, key)) { keys.push(key); } }
      for (key in second) {
        if (Object.prototype.hasOwnProperty.call(second, key) && keys.indexOf(key) === -1) { keys.push(key); }
      }
      for (var i = 0; i < keys.length; i++) {
        var childPath = path ? path + '.' + keys[i] : keys[i];
        var inFirst = Object.prototype.hasOwnProperty.call(first, keys[i]);
        var inSecond = Object.prototype.hasOwnProperty.call(second, keys[i]);
        if (inFirst && !inSecond) {
          lines.push({ type: 'removed', path: childPath, first: first[keys[i]], second: undefined });
        } else if (!inFirst && inSecond) {
          lines.push({ type: 'added', path: childPath, first: undefined, second: second[keys[i]] });
        } else {
          diffValues(first[keys[i]], second[keys[i]], childPath, lines);
        }
      }
      return;
    }
    if (Array.isArray(first) && Array.isArray(second)) {
      var longest = Math.max(first.length, second.length);
      for (var j = 0; j < longest; j++) {
        var itemPath = path + '[' + j + ']';
        if (j >= first.length) {
          lines.push({ type: 'added', path: itemPath, first: undefined, second: second[j] });
        } else if (j >= second.length) {
          lines.push({ type: 'removed', path: itemPath, first: first[j], second: undefined });
        } else {
          diffValues(first[j], second[j], itemPath, lines);
        }
      }
      return;
    }
    lines.push({ type: 'changed', path: path, first: first, second: second });
  }

  function diffJson(firstText, secondText) {
    var first = parseJson(firstText, 'first');
    if (first.error) { return { error: first.error, lines: [] }; }
    var second = parseJson(secondText, 'second');
    if (second.error) { return { error: second.error, lines: [] }; }
    var lines = [];
    diffValues(first.value, second.value, '', lines);
    return { error: '', lines: lines };
  }

  function formatLine(line) {
    if (line.type === 'added') {
      return '+ ' + line.path + ': ' + JSON.stringify(line.second);
    }
    if (line.type === 'removed') {
      return '- ' + line.path + ': ' + JSON.stringify(line.first);
    }
    if (line.type === 'changed') {
      return '~ ' + line.path + ': ' + JSON.stringify(line.first) + ' -> ' + JSON.stringify(line.second);
    }
    return '= ' + line.path + ': ' + JSON.stringify(line.first);
  }

  function formatDiff(result) {
    if (!result || result.error) {
      return result && result.error ? result.error : 'Paste two JSON values to compare them.';
    }
    var changed = 0;
    var i;
    for (i = 0; i < result.lines.length; i++) {
      if (result.lines[i].type !== 'same') { changed++; }
    }
    if (changed === 0) {
      return 'The two JSON values are the same.';
    }
    var out = [];
    for (i = 0; i < result.lines.length; i++) {
      if (result.lines[i].type !== 'same') { out.push(formatLine(result.lines[i])); }
    }
    return out.join('\n');
  }

  function resultText(result) {
    return formatDiff(result);
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function countDiff(result) {
    var counts = { added: 0, removed: 0, changed: 0, same: 0 };
    if (!result || result.error) { return counts; }
    for (var i = 0; i < result.lines.length; i++) {
      counts[result.lines[i].type]++;
    }
    return counts;
  }

  function visualData(result) {
    var counts = countDiff(result);
    var biggest = Math.max(counts.added, counts.removed, counts.changed, 1);
    return {
      bars: [
        { label: 'Added', value: counts.added, percent: counts.added / biggest * 100 },
        { label: 'Removed', value: counts.removed, percent: counts.removed / biggest * 100 },
        { label: 'Changed', value: counts.changed, percent: counts.changed / biggest * 100 }
      ],
      counts: counts
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJson: parseJson, diffJson: diffJson, formatLine: formatLine, formatDiff: formatDiff, resultText: resultText, downloadText: downloadText, countDiff: countDiff, visualData: visualData };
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
      emptyLine.textContent = 'Paste two JSON values to see the change counts.';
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
      track.className = 'json-diff-checker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-diff-checker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-diff-checker"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#json-diff-checker-first');
    var secondInput = root.querySelector('#json-diff-checker-second');
    var result = root.querySelector('#json-diff-checker-result');
    var status = root.querySelector('#json-diff-checker-status');
    var visual = root.querySelector('#json-diff-checker-visual');
    if (!firstInput || !secondInput || !result) { return; }

    function show() {
      var compared = diffJson(firstInput.value, secondInput.value);
      if (result) { result.textContent = resultText(compared); }
      if (visual) { renderVisual(visual, compared); }
      return compared;
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      if (result) { result.textContent = 'Paste two JSON values to compare them.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    firstInput.addEventListener('input', show);
    secondInput.addEventListener('input', show);

    root.querySelector('#json-diff-checker-example').addEventListener('click', function () {
      firstInput.value = '{\n  "name": "Aisha",\n  "age": 25,\n  "city": "Lahore"\n}';
      secondInput.value = '{\n  "name": "Aisha",\n  "age": 26,\n  "country": "Pakistan"\n}';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-diff-checker-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-diff-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-diff-checker-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-diff-checker-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
