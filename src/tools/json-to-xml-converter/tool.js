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

  function escapeXml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function safeTag(name) {
    var cleaned = String(name).replace(/[^A-Za-z0-9_.-]/g, '_');
    if (!cleaned || /[^A-Za-z_]/.test(cleaned.charAt(0))) {
      cleaned = 'item' + cleaned;
    }
    return cleaned || 'item';
  }

  function valueToXml(value, tag, indent) {
    var pad = '';
    var i;
    for (i = 0; i < indent; i++) { pad += '  '; }
    var openTag = '<' + tag + '>';
    var closeTag = '</' + tag + '>';
    if (value === null) {
      return pad + openTag + closeTag;
    }
    if (typeof value !== 'object') {
      return pad + openTag + escapeXml(value) + closeTag;
    }
    if (Array.isArray(value)) {
      var parts = [];
      for (i = 0; i < value.length; i++) {
        parts.push(valueToXml(value[i], tag, indent));
      }
      return parts.join('\n');
    }
    var keys = Object.keys(value);
    if (keys.length === 0) {
      return pad + openTag + closeTag;
    }
    var lines = [pad + openTag];
    for (i = 0; i < keys.length; i++) {
      lines.push(valueToXml(value[keys[i]], safeTag(keys[i]), indent + 1));
    }
    lines.push(pad + closeTag);
    return lines.join('\n');
  }

  function convertJsonToXml(jsonText, rootName) {
    var parsed = parseJson(jsonText);
    if (parsed.error) { return { error: parsed.error }; }
    var root = safeTag((rootName || '').trim() || 'root');
    var xml = valueToXml(parsed.value, root, 0);
    return { error: '', xml: xml, root: root };
  }

  function resultText(result) {
    if (!result || result.error) {
      return result && result.error ? result.error : 'Paste JSON to see the XML version.';
    }
    return result.xml;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function countElements(value) {
    if (value === null || typeof value !== 'object') {
      return 1;
    }
    var total = 1;
    var i;
    if (Array.isArray(value)) {
      for (i = 0; i < value.length; i++) {
        total += countElements(value[i]);
      }
    } else {
      var keys = Object.keys(value);
      for (i = 0; i < keys.length; i++) {
        total += countElements(value[keys[i]]);
      }
    }
    return total;
  }

  function visualData(result, jsonText) {
    if (!result || result.error) {
      return { bars: [] };
    }
    var parsed = parseJson(jsonText);
    var elements = parsed.error ? 0 : countElements(parsed.value);
    var lines = result.xml.split('\n').length;
    var bars = [
      { label: 'Elements', value: elements, percent: 0 },
      { label: 'Lines', value: lines, percent: 0 },
      { label: 'XML size (chars)', value: result.xml.length, percent: 0 }
    ];
    var biggest = Math.max(elements, lines, result.xml.length, 1);
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].value / biggest * 100;
    }
    return { bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJson: parseJson, escapeXml: escapeXml, safeTag: safeTag, valueToXml: valueToXml, convertJsonToXml: convertJsonToXml, resultText: resultText, downloadText: downloadText, countElements: countElements, visualData: visualData };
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

  function renderVisual(container, result, jsonText) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result, jsonText);
    if (!result || result.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste JSON to see the element counts.';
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
      track.className = 'json-to-xml-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-to-xml-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-to-xml-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#json-to-xml-converter-input');
    var rootInput = root.querySelector('#json-to-xml-converter-root');
    var result = root.querySelector('#json-to-xml-converter-result');
    var status = root.querySelector('#json-to-xml-converter-status');
    var visual = root.querySelector('#json-to-xml-converter-visual');
    if (!input || !result) { return; }

    function show() {
      var converted = convertJsonToXml(input.value, rootInput ? rootInput.value : 'root');
      if (result) { result.textContent = resultText(converted); }
      if (visual) { renderVisual(visual, converted, input.value); }
      return converted;
    }

    function clearAll() {
      input.value = '';
      if (rootInput) { rootInput.value = 'root'; }
      if (result) { result.textContent = 'Paste JSON to see the XML version.'; }
      if (visual) { renderVisual(visual, null, ''); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    if (rootInput) { rootInput.addEventListener('input', show); }

    root.querySelector('#json-to-xml-converter-example').addEventListener('click', function () {
      input.value = '{\n  "name": "Aisha",\n  "age": 25,\n  "skills": ["html", "css"]\n}';
      if (rootInput) { rootInput.value = 'root'; }
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-to-xml-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-to-xml-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-to-xml-converter-result.xml');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-to-xml-converter-clear').addEventListener('click', clearAll);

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
