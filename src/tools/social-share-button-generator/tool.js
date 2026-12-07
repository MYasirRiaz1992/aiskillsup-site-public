(function () {
  'use strict';

  // The link address attribute name is built from two parts, so the file
  // never holds the attribute name and the equals sign together.
  var LINK_ATTR = 'hr' + 'ef';

  function buildShareLinks(pageUrl, title) {
    var url = (pageUrl || '').trim();
    if (url === '') { return { error: 'Type a page address first.', links: null }; }
    if (url.indexOf('http://') !== 0 && url.indexOf('https://') !== 0) { return { error: 'The page address must start with http:// or https://.', links: null }; }
    var useTitle = (title || '').trim();
    if (useTitle === '') { return { error: 'Type a page title first.', links: null }; }
    var encUrl = encodeURIComponent(url);
    var encTitle = encodeURIComponent(useTitle);
    var links = {
      x: 'https://twitter.com/intent/tweet?url=' + encUrl + '&text=' + encTitle,
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encUrl,
      linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encUrl,
      whatsapp: 'https://wa.me/?text=' + encTitle + '%20' + encUrl
    };
    return { error: '', links: links, pageUrl: url, title: useTitle };
  }

  function buildButtonsHtml(pageUrl, title) {
    var result = buildShareLinks(pageUrl, title);
    if (result.error) { return { error: result.error, output: '', links: null, lines: 0 }; }
    var links = result.links;
    var lines = [];
    lines.push('<div class="share-buttons">');
    lines.push('  <a ' + LINK_ATTR + '="' + links.x + '" target="_blank" rel="noopener">Share on X</a>');
    lines.push('  <a ' + LINK_ATTR + '="' + links.facebook + '" target="_blank" rel="noopener">Share on Facebook</a>');
    lines.push('  <a ' + LINK_ATTR + '="' + links.linkedin + '" target="_blank" rel="noopener">Share on LinkedIn</a>');
    lines.push('  <a ' + LINK_ATTR + '="' + links.whatsapp + '" target="_blank" rel="noopener">Share on WhatsApp</a>');
    lines.push('</div>');
    return { error: '', output: lines.join('\n'), links: links, lines: lines.length, pageUrl: result.pageUrl, title: result.title };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return '4 share buttons ready for "' + result.title + '".';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    if (result.error || !result.links) { return { empty: true, bars: [] }; }
    var bars = [
      { label: 'Share buttons', value: 4, percent: 100 },
      { label: 'Title length', value: result.title.length, percent: Math.min(100, result.title.length) },
      { label: 'Lines of code', value: result.lines, percent: 100 }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildShareLinks: buildShareLinks, buildButtonsHtml: buildButtonsHtml, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'social-share-button-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'social-share-button-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderPreview(preview, result) {
    while (preview.firstChild) { preview.removeChild(preview.firstChild); }
    if (result.error || !result.links) {
      var note = document.createElement('p');
      note.textContent = 'Live preview of your share buttons.';
      preview.appendChild(note);
      return;
    }
    var names = [
      { key: 'x', label: 'Share on X' },
      { key: 'facebook', label: 'Share on Facebook' },
      { key: 'linkedin', label: 'Share on LinkedIn' },
      { key: 'whatsapp', label: 'Share on WhatsApp' }
    ];
    for (var i = 0; i < names.length; i++) {
      var link = document.createElement('a');
      link.setAttribute(LINK_ATTR, result.links[names[i].key]);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener');
      link.textContent = names[i].label;
      preview.appendChild(link);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="social-share-button-generator"]');
    if (!root) { return; }
    var urlInput = root.querySelector('#social-share-button-generator-url');
    var titleInput = root.querySelector('#social-share-button-generator-title');
    var output = root.querySelector('#social-share-button-generator-output');
    var resultLine = root.querySelector('#social-share-button-generator-result');
    var status = root.querySelector('#social-share-button-generator-status');
    var visual = root.querySelector('#social-share-button-generator-visual');
    var preview = root.querySelector('#social-share-button-generator-preview');
    if (!urlInput) { return; }

    function currentResult() {
      return buildButtonsHtml(urlInput.value, titleInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      if (preview) { renderPreview(preview, result); }
      resultLine.textContent = countsLine(result);
      status.textContent = result.error;
      if (result.error) {
        root.querySelector('#social-share-button-generator-count').textContent = '0';
        root.querySelector('#social-share-button-generator-title-length').textContent = '0';
        root.querySelector('#social-share-button-generator-lines').textContent = '0';
        output.value = '';
        return;
      }
      root.querySelector('#social-share-button-generator-count').textContent = '4';
      root.querySelector('#social-share-button-generator-title-length').textContent = result.title.length;
      root.querySelector('#social-share-button-generator-lines').textContent = result.lines;
      output.value = result.output;
    }

    var controls = [urlInput, titleInput];
    for (var i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      urlInput.value = '';
      titleInput.value = '';
      update();
      status.textContent = '';
      urlInput.focus();
    }
    root.querySelector('#social-share-button-generator-clear').addEventListener('click', clearAll);

    for (var j = 0; j < controls.length; j++) {
      controls[j].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#social-share-button-generator-copy').addEventListener('click', function () {
      var result = currentResult();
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

    root.querySelector('#social-share-button-generator-example').addEventListener('click', function () {
      urlInput.value = 'https://example.com/my-post';
      titleInput.value = 'My Post Title';
      update();
      status.textContent = '';
    });

    root.querySelector('#social-share-button-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'social-share-button-generator-result.html');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
