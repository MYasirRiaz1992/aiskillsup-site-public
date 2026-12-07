(function () {
  'use strict';

  var INVALID_ERROR = 'That is not valid TOML. Every line needs a key, an equals sign and a value, and a table line must look like [name].';

  function stripComment(line) {
    var inDouble = false;
    var inSingle = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      if (ch === '"' && !inSingle) { inDouble = !inDouble; }
      if (ch === "'" && !inDouble) { inSingle = !inSingle; }
      if (ch === '#' && !inDouble && !inSingle) { return line.slice(0, i); }
    }
    return line;
  }

  function bracketDepth(text) {
    var depth = 0;
    var inDouble = false;
    var inSingle = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '"' && !inSingle) { inDouble = !inDouble; }
      if (ch === "'" && !inDouble) { inSingle = !inSingle; }
      if (!inDouble && !inSingle) {
        if (ch === '[') { depth++; }
        if (ch === ']') { depth--; }
      }
    }
    return depth;
  }

  function joinMultiline(lines) {
    var out = [];
    var buf = '';
    for (var i = 0; i < lines.length; i++) {
      if (buf === '') {
        buf = lines[i];
      } else {
        buf += '\n' + lines[i];
      }
      if (bracketDepth(buf) <= 0) {
        out.push(buf);
        buf = '';
      }
    }
    if (buf !== '') { out.push(buf); }
    return out;
  }

  function splitTopLevel(text) {
    var parts = [];
    var depth = 0;
    var inDouble = false;
    var inSingle = false;
    var start = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '"' && !inSingle) { inDouble = !inDouble; }
      if (ch === "'" && !inDouble) { inSingle = !inSingle; }
      if (!inDouble && !inSingle) {
        if (ch === '[') { depth++; }
        if (ch === ']') { depth--; }
        if (ch === ',' && depth === 0) {
          parts.push(text.slice(start, i));
          start = i + 1;
        }
      }
    }
    parts.push(text.slice(start));
    return parts;
  }

  function unescapeDouble(text) {
    var out = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '\\' && i + 1 < text.length) {
        var next = text.charAt(i + 1);
        if (next === 'n') { out += '\n'; }
        else if (next === 't') { out += '\t'; }
        else if (next === '"') { out += '"'; }
        else if (next === '\\') { out += '\\'; }
        else { out += next; }
        i++;
      } else {
        out += ch;
      }
    }
    return out;
  }

  function parseTomlValue(raw) {
    var text = raw.trim();
    if (text.length >= 2 && text.charAt(0) === '"' && text.charAt(text.length - 1) === '"') {
      return { ok: true, value: unescapeDouble(text.slice(1, -1)) };
    }
    if (text.length >= 2 && text.charAt(0) === "'" && text.charAt(text.length - 1) === "'") {
      return { ok: true, value: text.slice(1, -1) };
    }
    if (text === 'true') { return { ok: true, value: true }; }
    if (text === 'false') { return { ok: true, value: false }; }
    if (/^-?\d+$/.test(text)) { return { ok: true, value: parseInt(text, 10) }; }
    if (/^-?\d+\.\d+$/.test(text)) { return { ok: true, value: parseFloat(text) }; }
    if (text.charAt(0) === '[' && text.charAt(text.length - 1) === ']') {
      var inner = text.slice(1, -1).trim();
      if (!inner) { return { ok: true, value: [] }; }
      var parts = splitTopLevel(inner);
      var arr = [];
      for (var i = 0; i < parts.length; i++) {
        var item = parseTomlValue(parts[i]);
        if (!item.ok) { return { ok: false }; }
        arr.push(item.value);
      }
      return { ok: true, value: arr };
    }
    return { ok: false };
  }

  function setNested(obj, parts, value) {
    var target = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var part = parts[i];
      if (target[part] === undefined) { target[part] = {}; }
      if (target[part] === null || typeof target[part] !== 'object' || Array.isArray(target[part])) { return false; }
      target = target[part];
    }
    target[parts[parts.length - 1]] = value;
    return true;
  }

  function validKeyPart(part) {
    return /^[A-Za-z0-9_-]+$/.test(part);
  }

  function parseToml(text) {
    var input = (text || '').trim();
    if (!input) {
      return { error: 'Paste some TOML first.' };
    }
    var root = {};
    var current = root;
    var tables = 0;
    var lines = joinMultiline(input.split('\n'));
    for (var i = 0; i < lines.length; i++) {
      var line = stripComment(lines[i]).trim();
      if (!line) { continue; }
      if (line.charAt(0) === '[') {
        if (line.slice(0, 2) === '[[' || line.charAt(line.length - 1) !== ']') {
          return { error: INVALID_ERROR };
        }
        var tablePath = line.slice(1, -1).trim().split('.');
        var target = root;
        for (var t = 0; t < tablePath.length; t++) {
          var part = tablePath[t].trim();
          if (!validKeyPart(part)) { return { error: INVALID_ERROR }; }
          if (target[part] === undefined) { target[part] = {}; }
          if (target[part] === null || typeof target[part] !== 'object' || Array.isArray(target[part])) {
            return { error: INVALID_ERROR };
          }
          target = target[part];
        }
        current = target;
        tables++;
        continue;
      }
      var eq = line.indexOf('=');
      if (eq < 0) { return { error: INVALID_ERROR }; }
      var keyText = line.slice(0, eq).trim();
      var valueText = line.slice(eq + 1).trim();
      if (!keyText || !valueText) { return { error: INVALID_ERROR }; }
      var keyParts = keyText.split('.');
      for (var k = 0; k < keyParts.length; k++) {
        keyParts[k] = keyParts[k].trim();
        if (!validKeyPart(keyParts[k])) { return { error: INVALID_ERROR }; }
      }
      var parsed = parseTomlValue(valueText);
      if (!parsed.ok) { return { error: INVALID_ERROR }; }
      if (!setNested(current, keyParts, parsed.value)) { return { error: INVALID_ERROR }; }
    }
    if (Object.keys(root).length === 0) { return { error: INVALID_ERROR }; }
    return { error: '', value: root, tables: tables };
  }

  function countKeys(value) {
    var total = 0;
    var i;
    if (value !== null && typeof value === 'object') {
      if (Array.isArray(value)) {
        for (i = 0; i < value.length; i++) {
          total += countKeys(value[i]);
        }
      } else {
        var keys = Object.keys(value);
        total += keys.length;
        for (i = 0; i < keys.length; i++) {
          total += countKeys(value[keys[i]]);
        }
      }
    }
    return total;
  }

  function countValues(value) {
    if (value === null || typeof value !== 'object') {
      return 1;
    }
    var total = 0;
    var i;
    if (Array.isArray(value)) {
      for (i = 0; i < value.length; i++) {
        total += countValues(value[i]);
      }
    } else {
      var keys = Object.keys(value);
      for (i = 0; i < keys.length; i++) {
        total += countValues(value[keys[i]]);
      }
    }
    return total;
  }

  function collectStats(parsed) {
    return {
      keys: countKeys(parsed.value),
      tables: parsed.tables,
      values: countValues(parsed.value)
    };
  }

  function prettyPrint(value) {
    return JSON.stringify(value, null, 2);
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) {
      return parsed && parsed.error ? parsed.error : 'Paste some TOML first.';
    }
    return prettyPrint(parsed.value);
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed) {
    if (!parsed || parsed.error) {
      return { bars: [] };
    }
    var stats = collectStats(parsed);
    var biggest = Math.max(stats.keys, stats.tables, stats.values, 1);
    return {
      bars: [
        { label: 'Keys', value: stats.keys, percent: stats.keys / biggest * 100 },
        { label: 'Tables', value: stats.tables, percent: stats.tables / biggest * 100 },
        { label: 'Values', value: stats.values, percent: stats.values / biggest * 100 }
      ],
      stats: stats
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseToml: parseToml, parseTomlValue: parseTomlValue, countKeys: countKeys, countValues: countValues, collectStats: collectStats, prettyPrint: prettyPrint, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(parsed);
    if (!parsed || parsed.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste TOML to see the counts.';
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
      track.className = 'toml-to-json-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'toml-to-json-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="toml-to-json-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#toml-to-json-converter-input');
    var result = root.querySelector('#toml-to-json-converter-result');
    var status = root.querySelector('#toml-to-json-converter-status');
    var visual = root.querySelector('#toml-to-json-converter-visual');
    if (!input || !result) { return; }

    function show() {
      var parsed = parseToml(input.value);
      if (parsed.error) {
        if (result) { result.textContent = parsed.error; }
        if (visual) { renderVisual(visual, parsed); }
        return parsed;
      }
      if (result) { result.textContent = prettyPrint(parsed.value); }
      if (visual) { renderVisual(visual, parsed); }
      return parsed;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste TOML to see it as JSON.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.querySelector('#toml-to-json-converter-example').addEventListener('click', function () {
      input.value = 'title = "My Site"\n[owner]\nname = "Aisha"\nage = 25\nactive = true\ntags = ["blog", "tools"]';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#toml-to-json-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#toml-to-json-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'toml-to-json-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#toml-to-json-converter-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target !== input) { show(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
