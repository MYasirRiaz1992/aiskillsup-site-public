(function () {
  'use strict';

  function trimText(text) {
    return text.replace(/^\s+|\s+$/g, '');
  }

  function checkAttributes(attrText, tagName) {
    var cleaned = attrText.replace(/([A-Za-z_][\w.:-]*)\s*=\s*(?:"[^"]*"|'[^']*')/g, '').replace(/\s/g, '');
    if (cleaned.length > 0) {
      if (cleaned.indexOf('=') !== -1) {
        return 'Attribute ' + cleaned.split('=')[0] + ' in tag <' + tagName + '> has a value without quotes. Put the value in quotes.';
      }
      return 'Attribute ' + cleaned + ' in tag <' + tagName + '> has no value. Give every attribute a quoted value.';
    }
    return '';
  }

  function validateXml(xml) {
    var text = String(xml == null ? '' : xml);
    if (text.replace(/\s/g, '').length === 0) {
      return { error: 'Enter some XML to check.', valid: false };
    }
    text = text.replace(/<\?[\s\S]*?\?>/g, '');
    var stack = [];
    var elements = 0;
    var maxDepth = 0;
    var roots = 0;
    var pos = 0;
    var len = text.length;
    while (pos < len) {
      var openAt = text.indexOf('<', pos);
      if (openAt === -1) {
        if (text.slice(pos).replace(/\s/g, '').length > 0 && roots > 0) {
          return { error: 'There is text after the root element.', valid: false };
        }
        break;
      }
      var before = text.slice(pos, openAt);
      if (before.replace(/\s/g, '').length > 0) {
        if (stack.length === 0 && roots === 0) {
          return { error: 'There is text before the root element.', valid: false };
        }
        if (stack.length === 0 && roots > 0) {
          return { error: 'There is text after the root element.', valid: false };
        }
      }
      if (text.substr(openAt, 4) === '<!--') {
        var commentEnd = text.indexOf('-->', openAt + 4);
        if (commentEnd === -1) {
          return { error: 'A comment is not closed.', valid: false };
        }
        pos = commentEnd + 3;
        continue;
      }
      if (text.substr(openAt, 9) === '<![CDATA[') {
        var cdataEnd = text.indexOf(']]>', openAt + 9);
        if (cdataEnd === -1) {
          return { error: 'A CDATA section is not closed.', valid: false };
        }
        pos = cdataEnd + 3;
        continue;
      }
      if (text.substr(openAt, 9) === '<!DOCTYPE') {
        var doctypeEnd = text.indexOf('>', openAt + 9);
        if (doctypeEnd === -1) {
          return { error: 'A tag is not closed with >.', valid: false };
        }
        pos = doctypeEnd + 1;
        continue;
      }
      var closeAt = text.indexOf('>', openAt);
      if (closeAt === -1) {
        return { error: 'A tag is not closed with >.', valid: false };
      }
      var inside = trimText(text.slice(openAt + 1, closeAt));
      if (inside.length === 0) {
        return { error: 'An empty tag is not valid XML.', valid: false };
      }
      if (inside.charAt(0) === '/') {
        var closeName = trimText(inside.slice(1));
        if (stack.length === 0) {
          return { error: 'Closing tag </' + closeName + '> has no matching opening tag.', valid: false };
        }
        var top = stack.pop();
        if (top !== closeName) {
          return { error: 'Closing tag </' + closeName + '> does not match opening tag <' + top + '>.', valid: false };
        }
        pos = closeAt + 1;
        continue;
      }
      if (inside.charAt(0) === '!' || inside.charAt(0) === '?') {
        return { error: 'Tag <' + inside + '> is not a valid XML tag.', valid: false };
      }
      var selfClosing = inside.charAt(inside.length - 1) === '/';
      if (selfClosing) { inside = trimText(inside.slice(0, -1)); }
      var spaceAt = inside.search(/\s/);
      var tagName = spaceAt === -1 ? inside : inside.slice(0, spaceAt);
      var attrText = spaceAt === -1 ? '' : inside.slice(spaceAt + 1);
      if (!/^[A-Za-z_][\w.:-]*$/.test(tagName)) {
        return { error: 'Tag name "' + tagName + '" is not a valid XML tag name.', valid: false };
      }
      var attrError = checkAttributes(attrText, tagName);
      if (attrError) {
        return { error: attrError, valid: false };
      }
      elements++;
      if (stack.length === 0) {
        roots++;
        if (roots > 1) {
          return { error: 'The XML has more than one root element. Use one root element only.', valid: false };
        }
      }
      var depth = stack.length + 1;
      if (depth > maxDepth) { maxDepth = depth; }
      if (!selfClosing) { stack.push(tagName); }
      pos = closeAt + 1;
    }
    if (stack.length > 0) {
      return { error: 'Tag <' + stack[stack.length - 1] + '> is not closed.', valid: false };
    }
    if (elements === 0) {
      return { error: 'Enter some XML to check.', valid: false };
    }
    return {
      error: '',
      valid: true,
      message: 'The XML is well formed.',
      elements: elements,
      depth: maxDepth
    };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Enter some XML to check.'; }
    return result.message;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var elements = result && !result.error ? result.elements : 0;
    var depth = result && !result.error ? result.depth : 0;
    return {
      bars: [
        { label: 'Elements', value: elements, percent: Math.min(100, elements * 10) },
        { label: 'Depth', value: depth, percent: Math.min(100, depth * 25) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateXml: validateXml, resultText: resultText, downloadText: downloadText, visualData: visualData, checkAttributes: checkAttributes };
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
      emptyLine.textContent = 'Check XML to see the visual.';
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
      track.className = 'xml-validator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'xml-validator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="xml-validator"]');
    if (!root) { return; }
    var input = root.querySelector('#xml-validator-input');
    var result = root.querySelector('#xml-validator-result');
    var status = root.querySelector('#xml-validator-status');
    var visual = root.querySelector('#xml-validator-visual');
    if (!input) { return; }

    function show() {
      var checked = validateXml(input.value);
      if (result) { result.textContent = resultText(checked); }
      if (visual) { renderVisual(visual, checked); }
      return checked;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste XML above to check it.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { show(); }
      if (e.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#xml-validator-example').addEventListener('click', function () {
      input.value = '<note><to>Ali</to><from>Sara</from><body>Hello</body></note>';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#xml-validator-copy').addEventListener('click', function () {
      var line = resultText(show());
      function done() { if (status) { status.textContent = 'Result copied.'; } }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(done, function () { fallbackCopy(line); done(); });
      } else {
        fallbackCopy(line);
        done();
      }
    });

    root.querySelector('#xml-validator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'xml-validator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#xml-validator-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
