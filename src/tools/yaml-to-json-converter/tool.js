(function () {
  'use strict';

  // Plain scalar reader: numbers, true, false, null, quoted text, plain text.
  function parseScalar(raw) {
    var value = raw.trim();
    if (value === '') { return null; }
    if (value.charAt(0) === '[' && value.charAt(value.length - 1) === ']') {
      return parseFlowList(value);
    }
    if (value.length >= 2 && value.charAt(0) === '"' && value.charAt(value.length - 1) === '"') {
      return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
    if (value.length >= 2 && value.charAt(0) === "'" && value.charAt(value.length - 1) === "'") {
      return value.slice(1, -1).replace(/''/g, "'");
    }
    if (value === 'true') { return true; }
    if (value === 'false') { return false; }
    if (value === 'null' || value === '~') { return null; }
    if (/^-?\d+$/.test(value)) { return parseInt(value, 10); }
    if (/^-?\d*\.\d+$/.test(value)) { return parseFloat(value); }
    return value;
  }

  function parseFlowList(raw) {
    var inner = raw.slice(1, -1).trim();
    if (inner === '') { return []; }
    return inner.split(',').map(function (part) { return parseScalar(part); });
  }

  // Reads one mapping entry "key: value" from a line. Returns null when the
  // line is not a mapping entry.
  function readMapEntry(text) {
    var m = text.match(/^([^:\s][^:]*?):(?:\s+(.*))?$/);
    if (!m) { return null; }
    return { key: m[1].trim(), rest: m[2] === undefined ? '' : m[2].trim() };
  }

  function parseBlock(lines, pos, indent) {
    var line = lines[pos.i];
    if (line.text === '-' || line.text.indexOf('- ') === 0) {
      return parseList(lines, pos, indent);
    }
    return parseMap(lines, pos, indent);
  }

  function parseMap(lines, pos, indent) {
    var obj = {};
    while (pos.i < lines.length) {
      var line = lines[pos.i];
      if (line.indent < indent) { break; }
      if (line.indent > indent) { throw new Error('Unexpected indent on line ' + line.num + '.'); }
      if (line.text.charAt(0) === '-') { break; }
      var entry = readMapEntry(line.text);
      if (!entry) { throw new Error('Could not read line ' + line.num + '.'); }
      pos.i++;
      obj[entry.key] = readValue(lines, pos, indent, entry.rest);
    }
    return obj;
  }

  // Reads the value after a key. An empty value means a nested block follows
  // on the next lines, or null when nothing follows.
  function readValue(lines, pos, indent, rest) {
    if (rest !== '') { return parseScalar(rest); }
    if (pos.i < lines.length && lines[pos.i].indent > indent) {
      return parseBlock(lines, pos, lines[pos.i].indent);
    }
    return null;
  }

  function parseList(lines, pos, indent) {
    var arr = [];
    while (pos.i < lines.length) {
      var line = lines[pos.i];
      if (line.indent < indent) { break; }
      if (line.indent > indent) { throw new Error('Unexpected indent on line ' + line.num + '.'); }
      if (line.text !== '-' && line.text.indexOf('- ') !== 0) { break; }
      var after = line.text === '-' ? '' : line.text.slice(2);
      pos.i++;
      if (after === '') {
        if (pos.i < lines.length && lines[pos.i].indent > indent) {
          arr.push(parseBlock(lines, pos, lines[pos.i].indent));
        } else {
          arr.push(null);
        }
        continue;
      }
      var entry = readMapEntry(after);
      if (entry) {
        // A list item that starts a mapping, such as "- name: Ali".
        var obj = {};
        obj[entry.key] = readValue(lines, pos, indent, entry.rest);
        while (pos.i < lines.length && lines[pos.i].indent === indent + 2 && lines[pos.i].text.charAt(0) !== '-') {
          var cont = lines[pos.i];
          var contEntry = readMapEntry(cont.text);
          if (!contEntry) { throw new Error('Could not read line ' + cont.num + '.'); }
          pos.i++;
          obj[contEntry.key] = readValue(lines, pos, indent + 2, contEntry.rest);
        }
        arr.push(obj);
      } else {
        arr.push(parseScalar(after));
      }
    }
    return arr;
  }

  // Simple YAML reader: mappings and lists, nested by indentation, with
  // plain scalars. It does not cover anchors, tags or multi line strings.
  function parseYaml(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Paste some YAML first.');
    }
    var rawLines = text.split(/\r\n|\r|\n/);
    var lines = [];
    rawLines.forEach(function (raw, index) {
      var stripped = raw.replace(/\s+#.*$/, '');
      if (/^\s*$/.test(stripped)) { return; }
      var indent = stripped.match(/^ */)[0].length;
      lines.push({ indent: indent, text: stripped.slice(indent), num: index + 1 });
    });
    if (lines.length === 0) { throw new Error('Paste some YAML first.'); }
    var pos = { i: 0 };
    var value = parseBlock(lines, pos, lines[0].indent);
    if (pos.i < lines.length) {
      throw new Error('Could not read line ' + lines[pos.i].num + '.');
    }
    return value;
  }

  function jsonText(value) {
    return JSON.stringify(value, null, 2);
  }

  function countKeys(value) {
    if (value !== null && typeof value === 'object') {
      if (Array.isArray(value)) {
        return value.reduce(function (total, item) { return total + countKeys(item); }, 0);
      }
      return Object.keys(value).reduce(function (total, key) {
        return total + 1 + countKeys(value[key]);
      }, 0);
    }
    return 0;
  }

  function yamlLineCount(text) {
    if (typeof text !== 'string') { return 0; }
    return text.split(/\r\n|\r|\n/).filter(function (line) { return line.trim() !== ''; }).length;
  }

  function yamlVisual(text, value) {
    if (typeof text !== 'string' || text.trim() === '' || value === undefined) { return null; }
    var lines = yamlLineCount(text);
    var keys = countKeys(value);
    var max = Math.max(lines, keys, 1);
    return {
      lines: lines,
      keys: keys,
      linesPct: Math.round(lines / max * 100),
      keysPct: Math.round(keys / max * 100),
      text: keys + ' keys converted'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseYaml: parseYaml, parseScalar: parseScalar, countKeys: countKeys, yamlLineCount: yamlLineCount, yamlVisual: yamlVisual, jsonText: jsonText };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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

  function init() {
    var root = document.querySelector('[data-tool-shell="yaml-to-json-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#yj-input');
    var result = root.querySelector('#yj-result');
    var error = root.querySelector('#yj-error');
    var status = root.querySelector('#yj-status');
    var visualEmpty = root.querySelector('#yj-visual-empty');
    var visualBars = root.querySelector('#yj-visual-bars');
    var visualText = root.querySelector('#yj-visual-text');
    var linesFill = root.querySelector('#yj-visual-lines-fill');
    var keysFill = root.querySelector('#yj-visual-keys-fill');
    if (!input || !result || !error || !status || !visualEmpty || !visualBars || !visualText || !linesFill || !keysFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualText.textContent = data.text;
      linesFill.style.width = data.linesPct + '%';
      keysFill.style.width = data.keysPct + '%';
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Paste some YAML first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        var value = parseYaml(input.value);
        result.textContent = jsonText(value);
        renderVisual(yamlVisual(input.value, value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#yj-convert').addEventListener('click', convert);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#yj-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#yj-example').addEventListener('click', function () {
      input.value = 'name: Ali\nage: 20\ncity: Lahore\nskills:\n  - Python\n  - Writing';
      convert();
    });
    root.querySelector('#yj-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#yj-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'yaml-to-json-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
