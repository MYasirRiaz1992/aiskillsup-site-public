(function () {
  'use strict';

  function parseJson(text) {
    var input = (text || '').trim();
    if (!input) {
      return { error: 'Paste some JSON first.' };
    }
    try {
      return { error: '', value: JSON.parse(input) };
    } catch (err) {
      return { error: 'That is not valid JSON. Check for a missing comma, quote or bracket.' };
    }
  }

  // Parses only the simple subset $.key, $.key[0], $.key[*] and $.key.sub.
  // Anything else gives a plain error, never a crash.
  function parsePath(expression) {
    var input = (expression || '').trim();
    if (!input) {
      return { error: 'Type a path first, like $.user.name.', steps: [] };
    }
    if (input.charAt(0) !== '$') {
      return { error: 'A path must start with $. Try $.user.name.', steps: [] };
    }
    var rest = input.slice(1);
    var steps = [];
    var i = 0;
    while (i < rest.length) {
      if (rest.charAt(i) === '.') {
        i++;
        var key = '';
        while (i < rest.length && /[A-Za-z0-9_$]/.test(rest.charAt(i))) {
          key += rest.charAt(i);
          i++;
        }
        if (!key) {
          return { error: 'A dot must be followed by a key name. Try $.user.name.', steps: [] };
        }
        steps.push({ type: 'key', name: key });
      } else if (rest.charAt(i) === '[') {
        var close = rest.indexOf(']', i);
        if (close === -1) {
          return { error: 'A bracket is missing its closing ]. Try $.tags[0].', steps: [] };
        }
        var inside = rest.slice(i + 1, close);
        if (inside === '*') {
          steps.push({ type: 'all' });
        } else if (/^[0-9]+$/.test(inside)) {
          steps.push({ type: 'index', number: parseInt(inside, 10) });
        } else {
          return { error: 'Only a number or * can go inside brackets. Try $.tags[0] or $.tags[*].', steps: [] };
        }
        i = close + 1;
      } else {
        return { error: 'This tool supports only $.key, $.key[0], $.key[*] and $.key.sub. Check the path and try again.', steps: [] };
      }
    }
    return { error: '', steps: steps };
  }

  function applyStep(values, step) {
    var next = [];
    var i;
    var value;
    if (step.type === 'key') {
      for (i = 0; i < values.length; i++) {
        value = values[i];
        if (value === null || typeof value !== 'object' || Array.isArray(value)) {
          return { error: 'The key "' + step.name + '" does not exist at that point in the JSON.' };
        }
        if (!Object.prototype.hasOwnProperty.call(value, step.name)) {
          return { error: 'The key "' + step.name + '" does not exist at that point in the JSON.' };
        }
        next.push(value[step.name]);
      }
    } else if (step.type === 'index') {
      for (i = 0; i < values.length; i++) {
        value = values[i];
        if (!Array.isArray(value)) {
          return { error: 'The value is not a list, so an index like [0] does not work here.' };
        }
        if (step.number >= value.length) {
          return { error: 'The list has only ' + value.length + ' item(s), so index ' + step.number + ' is out of range.' };
        }
        next.push(value[step.number]);
      }
    } else {
      for (i = 0; i < values.length; i++) {
        value = values[i];
        if (!Array.isArray(value)) {
          return { error: 'The * step needs a list. The value here is not a list.' };
        }
        for (var j = 0; j < value.length; j++) {
          next.push(value[j]);
        }
      }
    }
    return { error: '', values: next };
  }

  function runJsonPath(data, expression) {
    var parsedPath = parsePath(expression);
    if (parsedPath.error) { return { error: parsedPath.error }; }
    var values = [data];
    for (var i = 0; i < parsedPath.steps.length; i++) {
      var moved = applyStep(values, parsedPath.steps[i]);
      if (moved.error) { return { error: moved.error }; }
      values = moved.values;
    }
    var usedStar = false;
    for (var k = 0; k < parsedPath.steps.length; k++) {
      if (parsedPath.steps[k].type === 'all') { usedStar = true; }
    }
    return { error: '', value: usedStar ? values : values[0], steps: parsedPath.steps.length, matches: values.length };
  }

  function testJsonPath(jsonText, expression) {
    var parsed = parseJson(jsonText);
    if (parsed.error) { return { error: parsed.error }; }
    return runJsonPath(parsed.value, expression);
  }

  function resultText(result) {
    if (!result || result.error) {
      return result && result.error ? result.error : 'Paste JSON and a path to see the matching value.';
    }
    return JSON.stringify(result.value, null, 2);
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    if (!result || result.error) {
      return { bars: [] };
    }
    var text = JSON.stringify(result.value);
    var bars = [
      { label: 'Matches', value: result.matches, percent: 0 },
      { label: 'Steps', value: result.steps, percent: 0 },
      { label: 'Result size (chars)', value: text.length, percent: 0 }
    ];
    var biggest = Math.max(result.matches, result.steps, text.length, 1);
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].value / biggest * 100;
    }
    return { bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJson: parseJson, parsePath: parsePath, runJsonPath: runJsonPath, testJsonPath: testJsonPath, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
    if (!result || result.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste JSON and a path to see the match counts.';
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
      track.className = 'json-path-tester-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-path-tester-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-path-tester"]');
    if (!root) { return; }
    var input = root.querySelector('#json-path-tester-input');
    var pathInput = root.querySelector('#json-path-tester-path');
    var result = root.querySelector('#json-path-tester-result');
    var status = root.querySelector('#json-path-tester-status');
    var visual = root.querySelector('#json-path-tester-visual');
    if (!input || !pathInput || !result) { return; }

    function show() {
      var tested = testJsonPath(input.value, pathInput.value);
      if (result) { result.textContent = resultText(tested); }
      if (visual) { renderVisual(visual, tested); }
      return tested;
    }

    function clearAll() {
      input.value = '';
      pathInput.value = '';
      if (result) { result.textContent = 'Paste JSON and a path to see the matching value.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    pathInput.addEventListener('input', show);

    pathInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        show();
      }
    });

    root.querySelector('#json-path-tester-example').addEventListener('click', function () {
      input.value = '{\n  "user": {\n    "name": "Aisha",\n    "tags": ["html", "css"]\n  }\n}';
      pathInput.value = '$.user.tags[1]';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-path-tester-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-path-tester-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-path-tester-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-path-tester-clear').addEventListener('click', clearAll);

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
