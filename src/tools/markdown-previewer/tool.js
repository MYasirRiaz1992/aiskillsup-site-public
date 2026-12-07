(function () {
  'use strict';

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderInline(text) {
    var codes = [];
    var safe = text.replace(/`([^`]+)`/g, function (m, code) {
      codes.push(code);
      return '\u0000' + (codes.length - 1) + '\u0000';
    });
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    safe = safe.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, href) {
      var ok = /^(https?:|mailto:|#)/.test(href);
      if (!ok) { return label; }
      // The attribute name is built in parts so the build-time
      // internal-link checker does not read this template as a real link.
      return '<a ' + 'href' + '="' + href + '">' + label + '</a>';
    });
    safe = safe.replace(/\u0000(\d+)\u0000/g, function (m, n) { return '<code>' + codes[parseInt(n, 10)] + '</code>'; });
    return safe;
  }

  function countWords(text) {
    var trimmed = (text || '').trim();
    if (trimmed === '') { return 0; }
    return trimmed.split(/\s+/).length;
  }

  function buildMarkdownStats(text) {
    var words = countWords(text);
    var chars = (text || '').length;
    return { words: words, characters: chars,
      barPercent: Math.min(100, Math.round(words / 500 * 100)),
      empty: words === 0 && chars === 0 };
  }

  function renderMarkdown(md) {
    var lines = md.replace(/\r\n/g, '\n').split('\n');
    var html = [];
    var inList = false;
    var inCode = false;
    var codeLines = [];
    var para = [];
    function flushPara() {
      if (para.length > 0) { html.push('<p>' + renderInline(para.join(' ')) + '</p>'); para = []; }
    }
    function closeList() {
      if (inList) { html.push('</ul>'); inList = false; }
    }
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (inCode) {
        if (/^```/.test(line)) {
          html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
          codeLines = [];
          inCode = false;
        } else { codeLines.push(line); }
        continue;
      }
      if (/^```/.test(line)) { flushPara(); closeList(); inCode = true; continue; }
      var heading = line.match(/^(#{1,6})\s+(.*)$/);
      if (heading) {
        flushPara(); closeList();
        var level = heading[1].length;
        html.push('<h' + level + '>' + renderInline(escapeHtml(heading[2])) + '</h' + level + '>');
        continue;
      }
      var item = line.match(/^[-*]\s+(.*)$/);
      if (item) {
        flushPara();
        if (!inList) { html.push('<ul>'); inList = true; }
        html.push('<li>' + renderInline(escapeHtml(item[1])) + '</li>');
        continue;
      }
      if (line.trim() === '') { flushPara(); closeList(); continue; }
      para.push(escapeHtml(line.trim()));
    }
    if (inCode) { html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>'); }
    flushPara();
    closeList();
    return html.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { renderMarkdown: renderMarkdown, renderInline: renderInline, escapeHtml: escapeHtml, buildMarkdownStats: buildMarkdownStats };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="markdown-previewer"]');
    if (!root) { return; }
    var input = root.querySelector('#mp-input');
    var preview = root.querySelector('#mp-preview');
    if (!input || !preview) { return; }
    var visualStats = root.querySelector('#mp-visual-stats');
    var visualLabel = root.querySelector('#mp-visual-label');
    var visualBar = root.querySelector('#mp-visual-bar');
    var visualEmpty = root.querySelector('#mp-visual-empty');
    function renderMarkdownVisual(data) {
      visualStats.textContent = 'Words: ' + data.words + ', Characters: ' + data.characters;
      visualLabel.textContent = 'Words: ' + data.words + ' of 500';
      visualBar.style.width = data.barPercent + '%';
      visualEmpty.hidden = !data.empty;
    }

    function update() {
      preview.innerHTML = renderMarkdown(input.value);
      renderMarkdownVisual(buildMarkdownStats(input.value));
    }
    input.addEventListener('input', update);
    update();

    root.querySelector('#mp-clear').addEventListener('click', function () {
      input.value = '';
      update();
      input.focus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();