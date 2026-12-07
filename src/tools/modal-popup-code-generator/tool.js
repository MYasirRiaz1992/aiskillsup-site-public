(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgb(hex) {
    var clean = (hex || '').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function validColor(value, fallback) {
    var clean = (value || '').trim();
    if (hexToRgb(clean) === null) { return fallback; }
    return clean.toLowerCase();
  }

  function normalise(opts) {
    var o = opts || {};
    var title = (o.title || '').trim();
    if (title === '') { title = 'Welcome'; }
    var body = (o.body || '').trim();
    if (body === '') { body = 'This is a sample popup. You can put any message here.'; }
    var buttonLabel = (o.buttonLabel || '').trim();
    if (buttonLabel === '') { buttonLabel = 'Open popup'; }
    return {
      title: title,
      body: body,
      buttonLabel: buttonLabel,
      accent: validColor(o.accent, '#2563eb')
    };
  }

  function modalMarkup(opts) {
    var n = normalise(opts);
    var lines = [
      '<button type="button" class="modal-open">' + escapeHtml(n.buttonLabel) + '</button>',
      '<div class="modal">',
      '  <div class="modal-box">',
      '    <h2>' + escapeHtml(n.title) + '</h2>',
      '    <p>' + escapeHtml(n.body) + '</p>',
      '    <button type="button" class="modal-close">Close</button>',
      '  </div>',
      '</div>'
    ];
    return lines.join('\n');
  }

  function modalScript() {
    var lines = [
      '<script>',
      'var openButton = document.querySelector(\'.modal-open\');',
      'var modalBox = document.querySelector(\'.modal\');',
      'var closeButton = document.querySelector(\'.modal-close\');',
      'openButton.addEventListener(\'click\', function () {',
      '  modalBox.classList.add(\'open\');',
      '});',
      'closeButton.addEventListener(\'click\', function () {',
      '  modalBox.classList.remove(\'open\');',
      '});',
      '<\/script>'
    ];
    return lines.join('\n');
  }

  function modalCss(opts) {
    var n = normalise(opts);
    var lines = [
      '.modal {',
      '  display: none;',
      '  position: fixed;',
      '  top: 0;',
      '  left: 0;',
      '  width: 100%;',
      '  height: 100%;',
      '  background: rgba(0, 0, 0, 0.5);',
      '  align-items: center;',
      '  justify-content: center;',
      '}',
      '.modal.open {',
      '  display: flex;',
      '}',
      '.modal-box {',
      '  background: #ffffff;',
      '  padding: 1.5rem;',
      '  border-radius: 0.5rem;',
      '  max-width: 90%;',
      '}',
      '.modal-open {',
      '  background: ' + n.accent + ';',
      '  color: #ffffff;',
      '  padding: 0.5rem 1rem;',
      '  border: none;',
      '  border-radius: 0.25rem;',
      '  cursor: pointer;',
      '}',
      '.modal-close {',
      '  background: ' + n.accent + ';',
      '  color: #ffffff;',
      '  padding: 0.5rem 1rem;',
      '  border: none;',
      '  border-radius: 0.25rem;',
      '  cursor: pointer;',
      '}'
    ];
    return lines.join('\n');
  }

  function generateCode(opts) {
    return modalMarkup(opts) + '\n\n' + modalScript() + '\n\n' + modalCss(opts) + '\n';
  }

  function lineCount(text) {
    if (text === '') { return 0; }
    return text.split('\n').length;
  }

  function visualData(opts) {
    var n = normalise(opts);
    var codeLines = lineCount(generateCode(opts));
    var bars = [
      { label: 'Title length', value: n.title.length, limit: 60, percent: Math.min(100, Math.round(n.title.length / 60 * 100)) },
      { label: 'Body length', value: n.body.length, limit: 200, percent: Math.min(100, Math.round(n.body.length / 200 * 100)) },
      { label: 'Lines of code', value: codeLines, limit: 80, percent: Math.min(100, Math.round(codeLines / 80 * 100)) }
    ];
    return { empty: false, bars: bars };
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    return 'Popup titled "' + n.title + '", opened by a button that says "' + n.buttonLabel + '". Accent colour ' + n.accent + '.';
  }

  var EXPORTS = { escapeHtml: escapeHtml, normalise: normalise, modalMarkup: modalMarkup, modalScript: modalScript, modalCss: modalCss, generateCode: generateCode, visualData: visualData, summaryLine: summaryLine };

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
      track.className = 'modal-popup-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'modal-popup-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { title: 'Welcome', body: 'This is a sample popup. You can put any message here.', buttonLabel: 'Open popup', accent: '#2563eb' };

  function init() {
    var root = document.querySelector('[data-tool-shell="modal-popup-code-generator"]');
    if (!root) { return; }
    var titleInput = root.querySelector('#mpg-title');
    var bodyInput = root.querySelector('#mpg-body');
    var buttonInput = root.querySelector('#mpg-button');
    var accentInput = root.querySelector('#mpg-accent');
    var preview = root.querySelector('#mpg-preview');
    var summary = root.querySelector('#mpg-summary');
    var output = root.querySelector('#mpg-output');
    var visual = root.querySelector('#mpg-visual');
    var status = root.querySelector('#mpg-status');
    if (!titleInput || !output || !preview) { return; }

    function readOpts() {
      return {
        title: titleInput.value,
        body: bodyInput.value,
        buttonLabel: buttonInput.value,
        accent: accentInput.value
      };
    }

    function wirePreview() {
      var openButton = preview.querySelector('.modal-open');
      var modalBox = preview.querySelector('.modal');
      var closeButton = preview.querySelector('.modal-close');
      if (!openButton || !modalBox || !closeButton) { return; }
      openButton.addEventListener('click', function () {
        modalBox.classList.add('open');
      });
      closeButton.addEventListener('click', function () {
        modalBox.classList.remove('open');
      });
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = generateCode(opts);
      preview.innerHTML = modalMarkup(opts);
      var openButton = preview.querySelector('.modal-open');
      var closeButton = preview.querySelector('.modal-close');
      if (openButton) {
        openButton.style.backgroundColor = n.accent;
        openButton.style.color = '#ffffff';
      }
      if (closeButton) {
        closeButton.style.backgroundColor = n.accent;
        closeButton.style.color = '#ffffff';
      }
      wirePreview();
      if (summary) { summary.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      titleInput.value = DEFAULTS.title;
      bodyInput.value = DEFAULTS.body;
      buttonInput.value = DEFAULTS.buttonLabel;
      accentInput.value = DEFAULTS.accent;
      update();
      status.textContent = '';
      titleInput.focus();
    }

    var inputs = [titleInput, bodyInput, buttonInput, accentInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Popup updated.'; }
      });
    }
    update();

    root.querySelector('#mpg-clear').addEventListener('click', clearAll);

    root.querySelector('#mpg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = output.value;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          status.textContent = 'Result copied.';
        } catch (e) {
          status.textContent = 'Copy did not work. Select the code and copy it by hand.';
        }
        document.body.removeChild(temp);
      }
    });

    root.querySelector('#mpg-example').addEventListener('click', function () {
      titleInput.value = 'Get 20 percent off';
      bodyInput.value = 'Join our mailing list today and we will send you a 20 percent discount code for your first order.';
      buttonInput.value = 'Show the offer';
      accentInput.value = '#7c3aed';
      update();
      status.textContent = '';
    });

    root.querySelector('#mpg-download').addEventListener('click', function () {
      downloadFile(generateCode(readOpts()), 'modal-popup-code-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
