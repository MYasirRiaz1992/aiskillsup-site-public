(function () {
  'use strict';

  var REGEX_AFTER = ['=', '(', ',', ':', '[', '!', '&', '|', '?', '{', '}', ';', 'return', 'typeof', 'case', 'delete', 'void', 'in', 'of', 'new', 'instanceof', 'throw', 'yield', 'await'];

  function minifyJs(js) {
    var out = '';
    var i = 0;
    var n = js.length;
    var quote = null;
    var templateDepth = 0;
    var lastWord = '';
    var lastSignificant = '';
    while (i < n) {
      var c = js[i];
      if (quote) {
        out += c;
        if (c === '\\' && i + 1 < n) { out += js[i + 1]; i += 2; continue; }
        if (quote === '`' && c === '$' && js[i + 1] === '{') {
          out += js[i + 1];
          templateDepth++;
          i += 2;
          continue;
        }
        if (quote === '`' && c === '}' && templateDepth > 0) { templateDepth--; }
        if (c === quote && templateDepth === 0) { quote = null; }
        i++;
        continue;
      }
      if (c === '"' || c === "'" || c === '`') { quote = c; out += c; i++; continue; }
      if (c === '/' && js[i + 1] === '/') {
        var nl = js.indexOf('\n', i + 2);
        if (nl === -1) { break; }
        i = nl;
        continue;
      }
      if (c === '/' && js[i + 1] === '*') {
        var end = js.indexOf('*/', i + 2);
        if (end === -1) { break; }
        i = end + 2;
        continue;
      }
      if (c === '/' && (lastSignificant === '' || REGEX_AFTER.indexOf(lastSignificant) !== -1 || REGEX_AFTER.indexOf(lastWord) !== -1)) {
        out += '/';
        var j = i + 1;
        var inClass = false;
        while (j < n) {
          var rc = js[j];
          if (rc === '\\' && j + 1 < n) { out += js[j] + js[j + 1]; j += 2; continue; }
          if (rc === '[') { inClass = true; }
          if (rc === ']') { inClass = false; }
          if (rc === '/' && !inClass) { break; }
          if (rc === '\n') { break; }
          out += rc;
          j++;
        }
        out += '/';
        i = j + 1;
        while (i < n && /[a-z]/i.test(js[i])) { out += js[i]; i++; }
        lastSignificant = '/';
        lastWord = '';
        continue;
      }
      out += c;
      if (/\s/.test(c)) { i++; continue; }
      lastSignificant = c;
      if (/[A-Za-z_$]/.test(c)) {
        var w = c;
        i++;
        while (i < n && /[A-Za-z0-9_$]/.test(js[i])) { w += js[i]; out += js[i]; i++; }
        lastWord = w;
        continue;
      }
      lastWord = '';
      i++;
    }
    return collapseWhitespace(out);
  }

  function collapseWhitespace(code) {
    var result = '';
    var i = 0;
    var n = code.length;
    var quote = null;
    var prev = '';
    while (i < n) {
      var c = code[i];
      if (quote) {
        result += c;
        if (c === '\\' && i + 1 < n) { result += code[i + 1]; i += 2; continue; }
        if (c === quote) { quote = null; prev = c; }
        i++;
        continue;
      }
      if (c === '"' || c === "'" || c === '`') { quote = c; result += c; prev = c; i++; continue; }
      if (/\s/.test(c)) {
        var hasNewline = false;
        var j = i;
        while (j < n && /\s/.test(code[j])) { if (code[j] === '\n') { hasNewline = true; } j++; }
        var next = j < n ? code[j] : '';
        if (prev === '' || next === '') { i = j; continue; }
        if (hasNewline) { result += '\n'; prev = '\n'; i = j; continue; }
        var drop = false;
        if ('({[;,:.'.indexOf(prev) !== -1) { drop = true; }
        else if (')]};,.'.indexOf(next) !== -1) { drop = true; }
        else if (next === ':' && /[A-Za-z0-9_$]/.test(prev)) { drop = true; }
        else if (next === '(' && /[A-Za-z0-9_$]/.test(prev)) { drop = true; }
        if (!drop) { result += ' '; }
        i = j;
        continue;
      }
      result += c;
      prev = c;
      i++;
    }
    return result.trim();
  }

  function buildMinifyVisual(before, after) {
    var b = before || 0;
    var a = after || 0;
    var saved = b - a;
    if (saved < 0) { saved = 0; }
    return { original: b, minified: a, saved: saved,
      percent: b === 0 ? 0 : Math.round(saved / b * 1000) / 10,
      originalPercent: b === 0 ? 0 : 100,
      minifiedPercent: b === 0 ? 0 : Math.round(a / b * 100),
      empty: b === 0 };
  }

  function savedPercent(before, after) {
    if (before === 0) { return 0; }
    return Math.round((before - after) / before * 1000) / 10;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { minifyJs: minifyJs, savedPercent: savedPercent, buildMinifyVisual: buildMinifyVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="javascript-minifier"]');
    if (!root) { return; }
    var input = root.querySelector('#jm-input');
    var output = root.querySelector('#jm-output');
    var status = root.querySelector('#jm-status');
    if (!input || !output) { return; }
    var visualOriginalLabel = root.querySelector('#jm-visual-original-label');
    var visualOriginalBar = root.querySelector('#jm-visual-original-bar');
    var visualMinifiedLabel = root.querySelector('#jm-visual-minified-label');
    var visualMinifiedBar = root.querySelector('#jm-visual-minified-bar');
    var visualSummary = root.querySelector('#jm-visual-summary');
    function renderMinifyVisual(data) {
      visualOriginalLabel.textContent = 'Original size: ' + data.original + ' characters';
      visualOriginalBar.style.width = data.originalPercent + '%';
      visualMinifiedLabel.textContent = 'Minified size: ' + data.minified + ' characters';
      visualMinifiedBar.style.width = data.minifiedPercent + '%';
      visualSummary.textContent = data.empty ? 'Run the tool to see the visual' : 'Saved ' + data.saved + ' characters (' + data.percent + ' percent)';
    }

    root.querySelector('#jm-minify').addEventListener('click', function () {
      if (input.value === '') { status.textContent = 'Paste some JavaScript first.'; output.value = ''; renderMinifyVisual(buildMinifyVisual(0, 0)); return; }
      var min = minifyJs(input.value);
      renderMinifyVisual(buildMinifyVisual(input.value.length, min.length));
      output.value = min;
      status.textContent = 'Minified from ' + input.value.length + ' to ' + min.length + ' characters, a saving of ' + savedPercent(input.value.length, min.length) + '%.';
    });

    root.querySelector('#jm-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Minify some JavaScript first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Minified JavaScript copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();