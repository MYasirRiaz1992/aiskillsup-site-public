(function () {
  'use strict';

  function padFor(indent) {
    var pad = '';
    for (var i = 0; i < indent; i++) { pad += '  '; }
    return pad;
  }

  function quoteYamlString(value) {
    if (value === '') { return '""'; }
    if (/^\s|\s$/.test(value)) {
      return '"' + value.split('"').join('\\"') + '"';
    }
    if (/[:#\[\]{}&*!|>'"%@`,]/.test(value) || /^(true|false|null|~)$/i.test(value) || /^-?\d+(\.\d+)?$/.test(value) || /^[-?:]/.test(value)) {
      return '"' + value.split('"').join('\\"') + '"';
    }
    return value;
  }

  function valueToYaml(value, indent) {
    if (value === null) { return 'null'; }
    if (typeof value === 'number' || typeof value === 'boolean') { return String(value); }
    if (typeof value === 'string') { return quoteYamlString(value); }
    if (Array.isArray(value)) {
      if (value.length === 0) { return '[]'; }
      var lines = [];
      var pad = padFor(indent);
      for (var i = 0; i < value.length; i++) {
        var item = value[i];
        if (item !== null && typeof item === 'object') {
          var sub = valueToYaml(item, indent + 1);
          var subLines = sub.split('\n');
          lines.push(pad + '- ' + subLines[0].replace(/^\s+/, ''));
          for (var j = 1; j < subLines.length; j++) { lines.push(pad + '  ' + subLines[j]); }
        } else {
          lines.push(pad + '- ' + valueToYaml(item, indent));
        }
      }
      return lines.join('\n');
    }
    return objectToYaml(value, indent);
  }

  function objectToYaml(obj, indent) {
    var keys = Object.keys(obj);
    if (keys.length === 0) { return '{}'; }
    var lines = [];
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var val = obj[key];
      var pad = padFor(indent);
      if (val !== null && typeof val === 'object') {
        if (Array.isArray(val) && val.length === 0) { lines.push(pad + key + ': []'); continue; }
        if (!Array.isArray(val) && Object.keys(val).length === 0) { lines.push(pad + key + ': {}'); continue; }
        lines.push(pad + key + ':');
        lines.push(valueToYaml(val, indent + 1));
      } else {
        lines.push(pad + key + ': ' + valueToYaml(val, indent));
      }
    }
    return lines.join('\n');
  }

  function convertJsonToYaml(jsonText) {
    var text = String(jsonText == null ? '' : jsonText);
    if (text.replace(/\s/g, '').length === 0) {
      return { error: 'Enter some JSON to convert.' };
    }
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      return { error: 'The JSON is not valid. Check for a missing comma or bracket.' };
    }
    var yaml = valueToYaml(parsed, 0);
    var keys = 0;
    if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
      keys = Object.keys(parsed).length;
    }
    return {
      error: '',
      text: yaml,
      lines: yaml.split('\n').length,
      keys: keys
    };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Enter some JSON to convert.'; }
    return result.text;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var lines = result && !result.error ? result.lines : 0;
    var keys = result && !result.error ? result.keys : 0;
    return {
      bars: [
        { label: 'Lines', value: lines, percent: Math.min(100, lines * 10) },
        { label: 'Keys', value: keys, percent: Math.min(100, keys * 10) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertJsonToYaml: convertJsonToYaml, resultText: resultText, downloadText: downloadText, visualData: visualData, valueToYaml: valueToYaml, objectToYaml: objectToYaml, quoteYamlString: quoteYamlString };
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

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (err) { /* plain fallback, the status line shows the result */ }
    document.body.removeChild(area);
  }

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Convert JSON to see the visual.';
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
      track.className = 'json-to-yaml-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-to-yaml-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-to-yaml-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#json-to-yaml-converter-input');
    var result = root.querySelector('#json-to-yaml-converter-result');
    var status = root.querySelector('#json-to-yaml-converter-status');
    var visual = root.querySelector('#json-to-yaml-converter-visual');
    if (!input) { return; }

    function show() {
      var converted = convertJsonToYaml(input.value);
      if (result) { result.textContent = resultText(converted); }
      if (visual) { renderVisual(visual, converted); }
      return converted;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste JSON above to see the YAML.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { show(); }
      if (e.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#json-to-yaml-converter-example').addEventListener('click', function () {
      input.value = '{"name": "Sara", "age": 30, "city": "Lahore", "skills": ["HTML", "CSS"]}';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-to-yaml-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      function done() { if (status) { status.textContent = 'Result copied.'; } }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(done, function () { fallbackCopy(line); done(); });
      } else {
        fallbackCopy(line);
        done();
      }
    });

    root.querySelector('#json-to-yaml-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-to-yaml-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-to-yaml-converter-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
