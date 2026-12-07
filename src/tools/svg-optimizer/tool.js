(function () {
  'use strict';

  function optimizeSvg(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      return { svg: '', savedBytes: 0, savedPercent: 0, error: 'Paste some SVG code first.' };
    }
    if (text.indexOf('<') === -1) {
      return { svg: '', savedBytes: 0, savedPercent: 0, error: 'That text does not look like SVG code. Paste SVG code that starts with an opening tag.' };
    }
    var cleaned = text.replace(/<!--[\s\S]*?-->/g, '');
    cleaned = cleaned.replace(/>\s+</g, '><');
    cleaned = cleaned.replace(/\s{2,}/g, ' ');
    cleaned = cleaned.trim();
    if (cleaned === '') {
      return { svg: '', savedBytes: 0, savedPercent: 0, error: 'That text does not look like SVG code. Paste SVG code that starts with an opening tag.' };
    }
    var savedBytes = text.length - cleaned.length;
    if (savedBytes < 0) { savedBytes = 0; }
    var savedPercent = text.length > 0 ? Math.round(savedBytes * 100 / text.length) : 0;
    return { svg: cleaned, savedBytes: savedBytes, savedPercent: savedPercent, error: '' };
  }

  function outputFileName() {
    return 'optimized.svg';
  }

  function resultSummary(inputText, optimized) {
    return 'Optimized SVG code. Original size: ' + inputText.length + ' characters. New size: ' + optimized.svg.length + ' characters. Saved: ' + optimized.savedBytes + ' characters (' + optimized.savedPercent + ' percent).';
  }

  function visualData(inputText, optimized) {
    var biggest = Math.max(inputText.length, optimized.svg.length, optimized.savedBytes, 1);
    return {
      bars: [
        { label: 'Original size in characters', value: inputText.length, percent: inputText.length / biggest * 100 },
        { label: 'New size in characters', value: optimized.svg.length, percent: optimized.svg.length / biggest * 100 },
        { label: 'Characters saved', value: optimized.savedBytes, percent: optimized.savedBytes / biggest * 100 },
        { label: 'Percent saved', value: optimized.savedPercent, percent: optimized.savedPercent }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { optimizeSvg: optimizeSvg, outputFileName: outputFileName, resultSummary: resultSummary, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="svg-optimizer"]');
    if (!root) { return; }
    var inputField = root.querySelector('#svg-optimizer-input');
    var result = root.querySelector('#svg-optimizer-result');
    var status = root.querySelector('#svg-optimizer-status');
    var visual = root.querySelector('#svg-optimizer-visual');
    if (!inputField || !result) { return; }

    var lastOptimized = null;
    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!lastOptimized || lastOptimized.error) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Paste SVG code to see how much smaller it gets.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(inputField.value, lastOptimized);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'svg-optimizer-visual-track';
        var fill = document.createElement('div');
        fill.className = 'svg-optimizer-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processInput() {
      var text = inputField.value;
      var optimized = optimizeSvg(text);
      lastOptimized = optimized;
      if (optimized.error) {
        result.textContent = optimized.error;
        lastSummary = '';
        renderVisual();
        return;
      }
      lastSummary = resultSummary(text, optimized) + ' Optimized code: ' + optimized.svg;
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadSample() {
      inputField.value = '<svg><!-- note --><rect  x="1"   y="2" /></svg>';
      processInput();
      if (status) { status.textContent = 'Sample SVG code loaded.'; }
    }

    function clearAll() {
      inputField.value = '';
      lastOptimized = null;
      lastSummary = '';
      result.textContent = 'Paste SVG code to make it smaller.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    inputField.addEventListener('input', processInput);

    root.querySelector('#svg-optimizer-example').addEventListener('click', loadSample);

    root.querySelector('#svg-optimizer-copy').addEventListener('click', function () {
      var line = lastOptimized && !lastOptimized.error ? lastOptimized.svg : (lastSummary || result.textContent);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#svg-optimizer-download').addEventListener('click', function () {
      if (!lastOptimized || lastOptimized.error) {
        if (status) { status.textContent = 'Paste SVG code first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastOptimized.svg], { type: 'image/svg+xml' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName());
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#svg-optimizer-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
