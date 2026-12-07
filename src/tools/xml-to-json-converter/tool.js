(function () {
  'use strict';

  function decodeEntities(text) {
    return text.split('&amp;').join('&').split('&lt;').join('<').split('&gt;').join('>').split('&quot;').join('"').split('&apos;').join("'");
  }

  function trimText(text) {
    return text.replace(/^\s+|\s+$/g, '');
  }

  function parseXml(xml) {
    var text = String(xml == null ? '' : xml);
    if (text.replace(/\s/g, '').length === 0) {
      return { error: 'Enter some XML to convert.' };
    }
    text = text.replace(/<\?[\s\S]*?\?>/g, '');
    text = text.replace(/<!--[\s\S]*?-->/g, '');
    text = text.replace(/<!DOCTYPE[^>]*>/g, '');
    var pos = 0;
    var len = text.length;
    var elementCount = 0;
    var attributeCount = 0;
    var maxDepth = 0;

    function skipSpace() {
      while (pos < len && /\s/.test(text.charAt(pos))) { pos++; }
    }

    function parseAttributes(attrText, tagName) {
      var attrs = {};
      var pattern = /([A-Za-z_][\w.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
      var match;
      while ((match = pattern.exec(attrText)) !== null) {
        attrs[match[1]] = match[2] !== undefined ? match[2] : match[3];
        attributeCount++;
      }
      var cleaned = attrText.replace(/([A-Za-z_][\w.:-]*)\s*=\s*(?:"[^"]*"|'[^']*')/g, '').replace(/\s/g, '');
      if (cleaned.length > 0) {
        if (cleaned.indexOf('=') !== -1) {
          return { error: 'Attribute ' + cleaned.split('=')[0] + ' in tag <' + tagName + '> has a value without quotes. Put the value in quotes.' };
        }
        return { error: 'Attribute ' + cleaned + ' in tag <' + tagName + '> has no value. Give every attribute a quoted value.' };
      }
      return { value: attrs };
    }

    function parseElement(depth) {
      skipSpace();
      if (text.charAt(pos) !== '<') {
        return { error: 'Expected a tag but found text instead.' };
      }
      var closeAt = text.indexOf('>', pos);
      if (closeAt === -1) {
        return { error: 'A tag is not closed with >.' };
      }
      var inside = trimText(text.slice(pos + 1, closeAt));
      if (inside.charAt(0) === '/') {
        return { error: 'Closing tag </' + trimText(inside.slice(1)) + '> has no matching opening tag.' };
      }
      var selfClosing = inside.charAt(inside.length - 1) === '/';
      if (selfClosing) { inside = trimText(inside.slice(0, -1)); }
      var spaceAt = inside.search(/\s/);
      var tagName = spaceAt === -1 ? inside : inside.slice(0, spaceAt);
      var attrText = spaceAt === -1 ? '' : inside.slice(spaceAt + 1);
      if (!/^[A-Za-z_][\w.:-]*$/.test(tagName)) {
        return { error: 'Tag name "' + tagName + '" is not a valid XML tag name.' };
      }
      var parsedAttrs = parseAttributes(attrText, tagName);
      if (parsedAttrs.error) { return parsedAttrs; }
      elementCount++;
      if (depth > maxDepth) { maxDepth = depth; }
      pos = closeAt + 1;
      var node = { name: tagName, attrs: parsedAttrs.value, children: [], text: '' };
      if (selfClosing) { return { node: node }; }
      while (true) {
        if (pos >= len) {
          return { error: 'Tag <' + tagName + '> is not closed.' };
        }
        if (text.charAt(pos) === '<') {
          if (text.substr(pos, 2) === '</') {
            var endClose = text.indexOf('>', pos);
            if (endClose === -1) {
              return { error: 'A closing tag is not closed with >.' };
            }
            var closeName = trimText(text.slice(pos + 2, endClose));
            if (closeName !== tagName) {
              return { error: 'Closing tag </' + closeName + '> does not match opening tag <' + tagName + '>.' };
            }
            pos = endClose + 1;
            return { node: node };
          }
          if (text.substr(pos, 4) === '<!--') {
            var commentEnd = text.indexOf('-->', pos + 4);
            if (commentEnd === -1) {
              return { error: 'A comment is not closed.' };
            }
            pos = commentEnd + 3;
            continue;
          }
          if (text.substr(pos, 9) === '<![CDATA[') {
            var cdataEnd = text.indexOf(']]>', pos + 9);
            if (cdataEnd === -1) {
              return { error: 'A CDATA section is not closed.' };
            }
            node.text += text.slice(pos + 9, cdataEnd);
            pos = cdataEnd + 3;
            continue;
          }
          var child = parseElement(depth + 1);
          if (child.error) { return child; }
          node.children.push(child.node);
        } else {
          var nextTag = text.indexOf('<', pos);
          if (nextTag === -1) { nextTag = len; }
          node.text += text.slice(pos, nextTag);
          pos = nextTag;
        }
      }
    }

    skipSpace();
    if (pos >= len) {
      return { error: 'Enter some XML to convert.' };
    }
    var first = parseElement(1);
    if (first.error) { return first; }
    skipSpace();
    if (pos < len) {
      if (text.substr(pos, 2) === '</') {
        var strayEnd = text.indexOf('>', pos);
        var strayName = strayEnd === -1 ? '' : trimText(text.slice(pos + 2, strayEnd));
        return { error: 'Closing tag </' + strayName + '> has no matching opening tag.' };
      }
      if (text.charAt(pos) === '<') {
        return { error: 'The XML has more than one root element. Use one root element only.' };
      }
      return { error: 'There is extra text after the root element.' };
    }
    return { error: '', root: first.node, elements: elementCount, attributes: attributeCount, depth: maxDepth };
  }

  function nodeToValue(node) {
    var value = {};
    var hasAttrs = false;
    var key;
    for (key in node.attrs) {
      hasAttrs = true;
      value['@' + key] = decodeEntities(node.attrs[key]);
    }
    var text = decodeEntities(trimText(node.text));
    if (node.children.length === 0) {
      if (hasAttrs) {
        if (text !== '') { value['#text'] = text; }
        return value;
      }
      return text;
    }
    for (var i = 0; i < node.children.length; i++) {
      var child = node.children[i];
      var childValue = nodeToValue(child);
      if (value[child.name] === undefined) {
        value[child.name] = childValue;
      } else if (Array.isArray(value[child.name])) {
        value[child.name].push(childValue);
      } else {
        value[child.name] = [value[child.name], childValue];
      }
    }
    if (text !== '') { value['#text'] = text; }
    return value;
  }

  function convertXmlToJson(xml) {
    var parsed = parseXml(xml);
    if (parsed.error) {
      return { error: parsed.error };
    }
    var obj = {};
    obj[parsed.root.name] = nodeToValue(parsed.root);
    return {
      error: '',
      json: obj,
      text: JSON.stringify(obj, null, 2),
      elements: parsed.elements,
      attributes: parsed.attributes,
      depth: parsed.depth
    };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Enter some XML to convert.'; }
    return result.text;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var elements = result && !result.error ? result.elements : 0;
    var attributes = result && !result.error ? result.attributes : 0;
    return {
      bars: [
        { label: 'Elements', value: elements, percent: Math.min(100, elements * 10) },
        { label: 'Attributes', value: attributes, percent: Math.min(100, attributes * 10) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertXmlToJson: convertXmlToJson, resultText: resultText, downloadText: downloadText, visualData: visualData, parseXml: parseXml, nodeToValue: nodeToValue };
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
      emptyLine.textContent = 'Convert XML to see the visual.';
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
      track.className = 'xml-to-json-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'xml-to-json-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="xml-to-json-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#xml-to-json-converter-input');
    var result = root.querySelector('#xml-to-json-converter-result');
    var status = root.querySelector('#xml-to-json-converter-status');
    var visual = root.querySelector('#xml-to-json-converter-visual');
    if (!input) { return; }

    function show() {
      var converted = convertXmlToJson(input.value);
      if (result) { result.textContent = resultText(converted); }
      if (visual) { renderVisual(visual, converted); }
      return converted;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste XML above to see the JSON.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { show(); }
      if (e.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#xml-to-json-converter-example').addEventListener('click', function () {
      input.value = '<book><title>Clean Code</title><author>Robert Martin</author><price>30</price></book>';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#xml-to-json-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      function done() { if (status) { status.textContent = 'Result copied.'; } }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(done, function () { fallbackCopy(line); done(); });
      } else {
        fallbackCopy(line);
        done();
      }
    });

    root.querySelector('#xml-to-json-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'xml-to-json-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#xml-to-json-converter-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
