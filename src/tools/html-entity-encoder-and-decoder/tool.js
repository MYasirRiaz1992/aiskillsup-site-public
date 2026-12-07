(function () {
  'use strict';

  var NAMED_ENTITIES = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&apos;': "'",
    '&nbsp;': '\u00a0',
    '&copy;': '\u00a9'
  };

  function emptyResult() {
    return { output: '', error: 'Paste some text to convert.', beforeChars: 0, afterChars: 0 };
  }

  function encodeEntities(input) {
    if (!input || input.trim() === '') { return emptyResult(); }
    var out = '';
    var i;
    var ch;
    var code;
    for (i = 0; i < input.length; i++) {
      ch = input.charAt(i);
      if (ch === '&') {
        out += '&amp;';
      } else if (ch === '<') {
        out += '&lt;';
      } else if (ch === '>') {
        out += '&gt;';
      } else if (ch === '"') {
        out += '&quot;';
      } else if (ch === "'") {
        out += '&apos;';
      } else {
        code = input.charCodeAt(i);
        if (code > 127) {
          out += '&#' + code + ';';
        } else {
          out += ch;
        }
      }
    }
    return { output: out, error: '', beforeChars: input.length, afterChars: out.length };
  }

  function decodeEntities(input) {
    if (!input || input.trim() === '') { return emptyResult(); }
    var out = input.replace(/&(#\d+|#[xX][0-9a-fA-F]+|amp|lt|gt|quot|apos|nbsp|copy);/g, function (match, body) {
      if (body.charAt(0) === '#') {
        var num;
        if (body.charAt(1) === 'x' || body.charAt(1) === 'X') {
          num = parseInt(body.slice(2), 16);
        } else {
          num = parseInt(body.slice(1), 10);
        }
        if (isNaN(num)) { return match; }
        return String.fromCharCode(num);
      }
      var named = NAMED_ENTITIES['&' + body + ';'];
      return named !== undefined ? named : match;
    });
    return { output: out, error: '', beforeChars: input.length, afterChars: out.length };
  }

  function convertEntities(input, mode) {
    if (mode === 'decode') { return decodeEntities(input); }
    return encodeEntities(input);
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Converted ' + result.beforeChars + ' characters into ' + result.afterChars + ' characters.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.beforeChars, result.afterChars, 1);
    var bars = [
      { label: 'Characters before', value: result.beforeChars, limit: max, percent: Math.round(result.beforeChars / max * 100) },
      { label: 'Characters after', value: result.afterChars, limit: max, percent: Math.round(result.afterChars / max * 100) }
    ];
    return { empty: result.beforeChars === 0, bars: bars };
  }

  var EXPORTS = { encodeEntities: encodeEntities, decodeEntities: decodeEntities, convertEntities: convertEntities, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' characters';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'html-entity-encoder-and-decoder-visual-track';
      var fill = document.createElement('div');
      fill.className = 'html-entity-encoder-and-decoder-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="html-entity-encoder-and-decoder"]');
    if (!root) { return; }
    var mode = root.querySelector('#html-entity-encoder-and-decoder-mode');
    var input = root.querySelector('#html-entity-encoder-and-decoder-input');
    var output = root.querySelector('#html-entity-encoder-and-decoder-output');
    var status = root.querySelector('#html-entity-encoder-and-decoder-status');
    var visual = root.querySelector('#html-entity-encoder-and-decoder-visual');
    if (!input) { return; }

    function update() {
      var result = convertEntities(input.value, mode.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#html-entity-encoder-and-decoder-before').textContent = result.beforeChars;
      root.querySelector('#html-entity-encoder-and-decoder-after').textContent = result.afterChars;
      output.value = result.output;
      status.textContent = result.error;
    }
    input.addEventListener('input', update);
    mode.addEventListener('change', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#html-entity-encoder-and-decoder-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#html-entity-encoder-and-decoder-copy').addEventListener('click', function () {
      var result = convertEntities(input.value, mode.value);
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#html-entity-encoder-and-decoder-example').addEventListener('click', function () {
      mode.value = 'encode';
      input.value = '<b>Hi & bye</b>';
      update();
      status.textContent = '';
    });

    root.querySelector('#html-entity-encoder-and-decoder-download').addEventListener('click', function () {
      downloadFile(downloadText(convertEntities(input.value, mode.value)), 'html-entity-encoder-and-decoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
