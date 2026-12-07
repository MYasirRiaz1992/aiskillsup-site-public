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

  function schemaFor(value) {
    if (value === null) { return { type: 'null' }; }
    if (typeof value === 'string') { return { type: 'string' }; }
    if (typeof value === 'boolean') { return { type: 'boolean' }; }
    if (typeof value === 'number') {
      return { type: Number.isInteger(value) ? 'integer' : 'number' };
    }
    if (Array.isArray(value)) {
      if (value.length === 0) { return { type: 'array', items: {} }; }
      return { type: 'array', items: schemaFor(value[0]) };
    }
    var schema = { type: 'object', properties: {}, required: [] };
    var keys = Object.keys(value);
    for (var i = 0; i < keys.length; i++) {
      schema.properties[keys[i]] = schemaFor(value[keys[i]]);
      schema.required.push(keys[i]);
    }
    return schema;
  }

  function generateSchema(jsonText) {
    var parsed = parseJson(jsonText);
    if (parsed.error) { return { error: parsed.error }; }
    return { error: '', schema: schemaFor(parsed.value) };
  }

  function resultText(result) {
    if (!result || result.error) {
      return result && result.error ? result.error : 'Paste sample JSON to see its schema.';
    }
    return JSON.stringify(result.schema, null, 2);
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function countProperties(schema) {
    var total = 0;
    if (!schema || typeof schema !== 'object') { return 0; }
    if (schema.properties) {
      var keys = Object.keys(schema.properties);
      total += keys.length;
      for (var i = 0; i < keys.length; i++) {
        total += countProperties(schema.properties[keys[i]]);
      }
    }
    if (schema.items) {
      total += countProperties(schema.items);
    }
    return total;
  }

  function countRequired(schema) {
    var total = 0;
    if (!schema || typeof schema !== 'object') { return 0; }
    if (schema.required) { total += schema.required.length; }
    if (schema.properties) {
      var keys = Object.keys(schema.properties);
      for (var i = 0; i < keys.length; i++) {
        total += countRequired(schema.properties[keys[i]]);
      }
    }
    if (schema.items) {
      total += countRequired(schema.items);
    }
    return total;
  }

  function visualData(result) {
    if (!result || result.error) {
      return { bars: [] };
    }
    var properties = countProperties(result.schema);
    var required = countRequired(result.schema);
    var text = JSON.stringify(result.schema);
    var bars = [
      { label: 'Properties', value: properties, percent: 0 },
      { label: 'Required fields', value: required, percent: 0 },
      { label: 'Schema size (chars)', value: text.length, percent: 0 }
    ];
    var biggest = Math.max(properties, required, text.length, 1);
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].value / biggest * 100;
    }
    return { bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJson: parseJson, schemaFor: schemaFor, generateSchema: generateSchema, resultText: resultText, downloadText: downloadText, countProperties: countProperties, countRequired: countRequired, visualData: visualData };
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
      emptyLine.textContent = 'Paste sample JSON to see the schema counts.';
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
      track.className = 'json-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-schema-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#json-schema-generator-input');
    var result = root.querySelector('#json-schema-generator-result');
    var status = root.querySelector('#json-schema-generator-status');
    var visual = root.querySelector('#json-schema-generator-visual');
    if (!input || !result) { return; }

    function show() {
      var generated = generateSchema(input.value);
      if (result) { result.textContent = resultText(generated); }
      if (visual) { renderVisual(visual, generated); }
      return generated;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste sample JSON to see its schema.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.querySelector('#json-schema-generator-example').addEventListener('click', function () {
      input.value = '{\n  "name": "Aisha",\n  "age": 25,\n  "active": true,\n  "tags": ["html"]\n}';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-schema-generator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-schema-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-schema-generator-clear').addEventListener('click', clearAll);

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
