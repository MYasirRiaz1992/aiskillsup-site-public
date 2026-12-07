(function () {
  'use strict';

  function escapeAttr(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function generateMeta(fields) {
    var lines = [];
    if (fields.title) { lines.push('<title>' + escapeAttr(fields.title) + '</title>'); }
    if (fields.description) { lines.push('<meta name="description" content="' + escapeAttr(fields.description) + '">'); }
    if (fields.keywords) { lines.push('<meta name="keywords" content="' + escapeAttr(fields.keywords) + '">'); }
    if (fields.author) { lines.push('<meta name="author" content="' + escapeAttr(fields.author) + '">'); }
    if (fields.robots) { lines.push('<meta name="robots" content="' + escapeAttr(fields.robots) + '">'); }
    lines.push('<meta charset="UTF-8">');
    lines.push('<meta name="viewport" content="width=device-width, initial-scale=1.0">');
    return lines.join('\n');
  }

  function metaTagVisual(title, description) {
    var t = (title || '').length;
    var d = (description || '').length;
    return {
      titleLen: t,
      titlePct: Math.min(100, Math.round(t / 60 * 100)),
      titleOver: t > 60,
      descLen: d,
      descPct: Math.min(100, Math.round(d / 155 * 100)),
      descOver: d > 155,
      empty: t === 0 && d === 0
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateMeta: generateMeta, escapeAttr: escapeAttr, metaTagVisual: metaTagVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="meta-tag-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#mtg-output');
    var status = root.querySelector('#mtg-status');
    if (!output) { return; }

    function renderVisual(data) {
      var empty = root.querySelector('#mtg-visual-empty');
      var bars = root.querySelector('#mtg-visual-bars');
      if (data.empty) { empty.hidden = false; bars.hidden = true; return; }
      empty.hidden = true; bars.hidden = false;
      root.querySelector('#mtg-visual-title-label').textContent = 'Title: ' + data.titleLen + ' of 60';
      root.querySelector('#mtg-visual-title-bar').style.width = data.titlePct + '%';
      root.querySelector('#mtg-visual-title-note').textContent = data.titleOver ? 'Title is longer than the usual 60 characters' : '';
      root.querySelector('#mtg-visual-desc-label').textContent = 'Description: ' + data.descLen + ' of 155';
      root.querySelector('#mtg-visual-desc-bar').style.width = data.descPct + '%';
      root.querySelector('#mtg-visual-desc-note').textContent = data.descOver ? 'Description is longer than the usual 155 characters' : '';
    }

    root.querySelector('#mtg-generate').addEventListener('click', function () {
      var fields = {
        title: root.querySelector('#mtg-title').value.trim(),
        description: root.querySelector('#mtg-desc').value.trim(),
        keywords: root.querySelector('#mtg-keywords').value.trim(),
        author: root.querySelector('#mtg-author').value.trim(),
        robots: root.querySelector('#mtg-robots').value
      };
      output.value = generateMeta(fields);
      renderVisual(metaTagVisual(fields.title, fields.description));
      status.textContent = 'Meta tags generated. Paste them inside the head of your page.';
    });

    root.querySelector('#mtg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the tags first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Meta tags copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();