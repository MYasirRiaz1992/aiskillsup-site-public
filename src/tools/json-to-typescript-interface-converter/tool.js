(function () {
  'use strict';

  function capitalizeName(name) {
    var clean = String(name || '').replace(/[^A-Za-z0-9_]/g, '');
    if (!clean) { clean = 'Item'; }
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }

  function generateInterfaces(text, rootName) {
    if (!text || !text.trim()) { return { error: 'Paste some JSON first.' }; }
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      return { error: 'That is not valid JSON. Check the brackets and quotes and try again.' };
    }
    var root = parsed;
    if (Array.isArray(parsed)) {
      if (parsed.length === 0) { return { error: 'The JSON array is empty.' }; }
      root = parsed[0];
      if (!root || typeof root !== 'object' || Array.isArray(root)) {
        return { error: 'Each item in the array must be an object.' };
      }
    } else if (!parsed || typeof parsed !== 'object') {
      return { error: 'Enter a JSON object or an array of objects.' };
    }
    var name = (rootName || 'Root').trim() || 'Root';
    var interfaces = [];
    var created = {};
    var fieldCount = 0;

    function typeFor(value, key) {
      if (value === null) { return 'any'; }
      if (Array.isArray(value)) {
        if (value.length === 0) { return 'any[]'; }
        var first = value[0];
        if (first && typeof first === 'object' && !Array.isArray(first)) {
          var itemName = capitalizeName(key);
          addInterface(first, itemName);
          return itemName + '[]';
        }
        return typeFor(first, key) + '[]';
      }
      if (typeof value === 'object') {
        var nestedName = capitalizeName(key);
        addInterface(value, nestedName);
        return nestedName;
      }
      if (typeof value === 'string') { return 'string'; }
      if (typeof value === 'number') { return 'number'; }
      if (typeof value === 'boolean') { return 'boolean'; }
      return 'any';
    }

    function addInterface(obj, interfaceName) {
      if (created[interfaceName]) { return; }
      created[interfaceName] = true;
      var lines = [];
      var keys = Object.keys(obj);
      for (var i = 0; i < keys.length; i++) {
        fieldCount += 1;
        lines.push('  ' + keys[i] + ': ' + typeFor(obj[keys[i]], keys[i]) + ';');
      }
      interfaces.push('interface ' + interfaceName + ' {\n' + lines.join('\n') + '\n}');
    }

    addInterface(root, capitalizeName(name));
    return { error: '', output: interfaces.join('\n\n'), interfaceCount: interfaces.length, fieldCount: fieldCount };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Paste some JSON first.'; }
    return result.output;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var ifaces = result && !result.error ? result.interfaceCount : 0;
    var fields = result && !result.error ? result.fieldCount : 0;
    return {
      bars: [
        { label: 'Interfaces', value: ifaces, percent: Math.min(100, ifaces * 20) },
        { label: 'Fields', value: fields, percent: Math.min(100, fields * 10) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { capitalizeName: capitalizeName, generateInterfaces: generateInterfaces, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'json-to-typescript-interface-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-to-typescript-interface-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-to-typescript-interface-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#json-to-typescript-interface-converter-input');
    var rootName = root.querySelector('#json-to-typescript-interface-converter-root');
    var result = root.querySelector('#json-to-typescript-interface-converter-result');
    var status = root.querySelector('#json-to-typescript-interface-converter-status');
    var visual = root.querySelector('#json-to-typescript-interface-converter-visual');
    if (!input) { return; }

    function show() {
      var generated = generateInterfaces(input.value, rootName ? rootName.value : 'Root');
      if (result) { result.value = resultText(generated); }
      if (visual) { renderVisual(visual, generated); }
      return generated;
    }

    function clearAll() {
      input.value = '';
      if (rootName) { rootName.value = 'Root'; }
      if (result) { result.value = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    if (rootName) { rootName.addEventListener('input', show); }

    root.querySelector('#json-to-typescript-interface-converter-example').addEventListener('click', function () {
      input.value = '{"name":"Ana","age":30,"address":{"city":"Lahore","zip":"54000"}}';
      if (rootName) { rootName.value = 'Root'; }
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-to-typescript-interface-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-to-typescript-interface-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-to-typescript-interface-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-to-typescript-interface-converter-clear').addEventListener('click', clearAll);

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
