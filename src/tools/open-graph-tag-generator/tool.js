(function () {
  'use strict';

  function escapeAttr(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function generateOg(fields) {
    var lines = [];
    if (fields.title) { lines.push('<meta property="og:title" content="' + escapeAttr(fields.title) + '">'); }
    if (fields.description) { lines.push('<meta property="og:description" content="' + escapeAttr(fields.description) + '">'); }
    if (fields.type) { lines.push('<meta property="og:type" content="' + escapeAttr(fields.type) + '">'); }
    if (fields.url) { lines.push('<meta property="og:url" content="' + escapeAttr(fields.url) + '">'); }
    if (fields.image) { lines.push('<meta property="og:image" content="' + escapeAttr(fields.image) + '">'); }
    if (fields.siteName) { lines.push('<meta property="og:site_name" content="' + escapeAttr(fields.siteName) + '">'); }
    if (fields.twitterCard) { lines.push('<meta name="twitter:card" content="' + escapeAttr(fields.twitterCard) + '">'); }
    if (fields.title) { lines.push('<meta name="twitter:title" content="' + escapeAttr(fields.title) + '">'); }
    if (fields.description) { lines.push('<meta name="twitter:description" content="' + escapeAttr(fields.description) + '">'); }
    if (fields.image) { lines.push('<meta name="twitter:image" content="' + escapeAttr(fields.image) + '">'); }
    return lines.join('\n');
  }

  function ogCardVisual(fields) {
    var title = (fields.title || '').trim();
    var desc = (fields.description || '').trim();
    var site = (fields.siteName || '').trim();
    return {
      title: title,
      description: desc,
      siteName: site,
      empty: title === '' && desc === '' && site === ''
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateOg: generateOg, escapeAttr: escapeAttr, ogCardVisual: ogCardVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="open-graph-tag-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#ogt-output');
    var status = root.querySelector('#ogt-status');
    if (!output) { return; }

    function renderVisual(data) {
      var empty = root.querySelector('#ogt-visual-empty');
      var card = root.querySelector('#ogt-visual-card');
      if (data.empty) { empty.hidden = false; card.hidden = true; return; }
      empty.hidden = true; card.hidden = false;
      root.querySelector('#ogt-visual-title').textContent = data.title || 'Your title';
      root.querySelector('#ogt-visual-desc').textContent = data.description || 'Your description';
      root.querySelector('#ogt-visual-site').textContent = data.siteName || 'Your site name';
    }

    root.querySelector('#ogt-generate').addEventListener('click', function () {
      var fields = {
        title: root.querySelector('#ogt-title').value.trim(),
        description: root.querySelector('#ogt-desc').value.trim(),
        type: root.querySelector('#ogt-type').value,
        url: root.querySelector('#ogt-url').value.trim(),
        image: root.querySelector('#ogt-image').value.trim(),
        siteName: root.querySelector('#ogt-site').value.trim(),
        twitterCard: root.querySelector('#ogt-twitter').value
      };
      output.value = generateOg(fields);
      renderVisual(ogCardVisual(fields));
      status.textContent = 'Tags generated. Paste them inside the head of your page.';
    });

    root.querySelector('#ogt-copy').addEventListener('click', function () {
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
      copyText(output.value, status, 'Tags copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();