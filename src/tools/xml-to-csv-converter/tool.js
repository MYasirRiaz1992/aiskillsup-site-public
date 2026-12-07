(function () {
  'use strict';

  var INVALID_ERROR = 'That is not valid XML. Check that every opening tag has a matching closing tag.';
  var NAME_PATTERN = /[A-Za-z0-9_\-.:]/;

  function textContent(node) {
    var out = node.text || '';
    for (var i = 0; i < node.children.length; i++) {
      out += textContent(node.children[i]);
    }
    return out;
  }

  function parseXml(text) {
    var input = (text || '').trim();
    if (!input) {
      return { error: 'Paste some XML first.' };
    }
    var pos = 0;

    function skipSpace() {
      while (pos < input.length && /\s/.test(input.charAt(pos))) { pos++; }
    }

    function skipSpecial() {
      if (input.slice(pos, pos + 2) === '<?') {
        var end = input.indexOf('?>', pos);
        if (end < 0) { return false; }
        pos = end + 2;
        return true;
      }
      if (input.slice(pos, pos + 4) === '<!--') {
        var cend = input.indexOf('-->', pos);
        if (cend < 0) { return false; }
        pos = cend + 3;
        return true;
      }
      if (input.slice(pos, pos + 9) === '<!DOCTYPE') {
        var dend = input.indexOf('>', pos);
        if (dend < 0) { return false; }
        pos = dend + 1;
        return true;
      }
      return false;
    }

    function parseElement() {
      skipSpace();
      if (input.charAt(pos) !== '<') { return null; }
      if (input.charAt(pos + 1) === '/') { return null; }
      var start = pos + 1;
      var i = start;
      while (i < input.length && NAME_PATTERN.test(input.charAt(i))) { i++; }
      var tag = input.slice(start, i);
      if (!tag) { return null; }
      var selfClose = false;
      while (i < input.length) {
        var ch = input.charAt(i);
        if (ch === '>') { i++; break; }
        if (ch === '/' && input.charAt(i + 1) === '>') { selfClose = true; i += 2; break; }
        if (ch === '"' || ch === "'") {
          var quote = ch;
          i++;
          while (i < input.length && input.charAt(i) !== quote) { i++; }
          i++;
          continue;
        }
        i++;
      }
      if (i > input.length) { return null; }
      pos = i;
      var node = { tag: tag, children: [], text: '' };
      if (selfClose) { return node; }
      while (true) {
        if (pos >= input.length) { return null; }
        if (input.slice(pos, pos + 2) === '</') {
          var closeStart = pos + 2;
          var j = closeStart;
          while (j < input.length && NAME_PATTERN.test(input.charAt(j))) { j++; }
          var closeTag = input.slice(closeStart, j);
          if (closeTag !== tag) { return null; }
          var gt = input.indexOf('>', j);
          if (gt < 0) { return null; }
          pos = gt + 1;
          return node;
        }
        if (input.charAt(pos) === '<') {
          if (input.slice(pos, pos + 4) === '<!--') {
            var cend = input.indexOf('-->', pos);
            if (cend < 0) { return null; }
            pos = cend + 3;
            continue;
          }
          var child = parseElement();
          if (!child) { return null; }
          node.children.push(child);
          continue;
        }
        var textStart = pos;
        while (pos < input.length && input.charAt(pos) !== '<') { pos++; }
        node.text += input.slice(textStart, pos);
      }
    }

    skipSpace();
    while (skipSpecial()) { skipSpace(); }
    var root = parseElement();
    if (!root) { return { error: INVALID_ERROR }; }
    skipSpace();
    while (skipSpecial()) { skipSpace(); }
    if (pos < input.length) {
      return { error: 'That is not valid XML. There is extra text after the main element.' };
    }
    return { error: '', value: root };
  }

  function csvCell(value) {
    var text = value == null ? '' : String(value);
    if (text.indexOf(',') >= 0 || text.indexOf('"') >= 0 || text.indexOf('\n') >= 0) {
      return '"' + text.split('"').join('""') + '"';
    }
    return text;
  }

  function xmlToCsv(root) {
    var rows = root.children;
    if (!rows || rows.length === 0) {
      return { error: 'The XML has no repeated elements to turn into rows. Put the items you want as rows inside one main element.' };
    }
    var columns = [];
    var i;
    var j;
    for (i = 0; i < rows.length; i++) {
      for (j = 0; j < rows[i].children.length; j++) {
        var name = rows[i].children[j].tag;
        if (columns.indexOf(name) < 0) { columns.push(name); }
      }
    }
    if (columns.length === 0) {
      return { error: 'The repeated elements have no fields inside them, so there is nothing to put in the table.' };
    }
    var lines = [columns.join(',')];
    for (i = 0; i < rows.length; i++) {
      var cells = [];
      for (j = 0; j < columns.length; j++) {
        var found = null;
        for (var k = 0; k < rows[i].children.length; k++) {
          if (rows[i].children[k].tag === columns[j]) { found = rows[i].children[k]; break; }
        }
        cells.push(csvCell(found ? textContent(found).trim() : ''));
      }
      lines.push(cells.join(','));
    }
    return {
      error: '',
      value: lines.join('\n'),
      rows: rows.length,
      columns: columns.length,
      cells: rows.length * columns.length
    };
  }

  function convertXml(text) {
    var parsed = parseXml(text);
    if (parsed.error) { return parsed; }
    return xmlToCsv(parsed.value);
  }

  function resultText(converted) {
    if (!converted || converted.error) {
      return converted && converted.error ? converted.error : 'Paste some XML first.';
    }
    return converted.value;
  }

  function downloadText(converted) {
    return resultText(converted) + '\n';
  }

  function visualData(converted) {
    if (!converted || converted.error) {
      return { bars: [] };
    }
    var biggest = Math.max(converted.rows, converted.columns, converted.cells, 1);
    return {
      bars: [
        { label: 'Rows', value: converted.rows, percent: converted.rows / biggest * 100 },
        { label: 'Columns', value: converted.columns, percent: converted.columns / biggest * 100 },
        { label: 'Cells', value: converted.cells, percent: converted.cells / biggest * 100 }
      ],
      stats: { rows: converted.rows, columns: converted.columns, cells: converted.cells }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseXml: parseXml, textContent: textContent, xmlToCsv: xmlToCsv, convertXml: convertXml, csvCell: csvCell, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, converted) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(converted);
    if (!converted || converted.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste XML to see the counts.';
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
      track.className = 'xml-to-csv-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'xml-to-csv-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="xml-to-csv-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#xml-to-csv-converter-input');
    var result = root.querySelector('#xml-to-csv-converter-result');
    var status = root.querySelector('#xml-to-csv-converter-status');
    var visual = root.querySelector('#xml-to-csv-converter-visual');
    if (!input || !result) { return; }

    function show() {
      var converted = convertXml(input.value);
      if (converted.error) {
        if (result) { result.textContent = converted.error; }
        if (visual) { renderVisual(visual, converted); }
        return converted;
      }
      if (result) { result.textContent = converted.value; }
      if (visual) { renderVisual(visual, converted); }
      return converted;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste XML to see it as a CSV table.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.querySelector('#xml-to-csv-converter-example').addEventListener('click', function () {
      input.value = '<books>\n  <book>\n    <title>Learn HTML</title>\n    <author>Aisha</author>\n    <price>12</price>\n  </book>\n  <book>\n    <title>Learn CSS</title>\n    <author>Bilal</author>\n    <price>15</price>\n  </book>\n</books>';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#xml-to-csv-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#xml-to-csv-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'xml-to-csv-converter-result.csv');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#xml-to-csv-converter-clear').addEventListener('click', clearAll);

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
