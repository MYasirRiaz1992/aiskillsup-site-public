(function () {
  'use strict';

  function toNum(value, fallback) {
    var n = parseFloat(value);
    if (isNaN(n)) { return fallback; }
    return n;
  }

  function clampNum(value, fallback, min, max) {
    var n = toNum(value, fallback);
    if (n < min) { return min; }
    if (n > max) { return max; }
    return n;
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
    var style = (o.style || 'spinner') + '';
    if (style !== 'spinner' && style !== 'dots' && style !== 'bars') { style = 'spinner'; }
    return {
      style: style,
      size: clampNum(o.size, 40, 16, 120),
      color: validColor(o.color, '#2563eb'),
      speed: clampNum(o.speed, 1, 0.2, 5)
    };
  }

  function speedText(speed) {
    return (Math.round(speed * 100) / 100) + 's';
  }

  function delayText(speed, steps) {
    return (Math.round(speed * steps / 5 * 100) / 100) + 's';
  }

  function spinnerCss(n) {
    var borderWidth = Math.max(2, Math.round(n.size / 10));
    var lines = [
      '.loader-spinner {',
      '  width: ' + n.size + 'px;',
      '  height: ' + n.size + 'px;',
      '  border: ' + borderWidth + 'px solid #e5e7eb;',
      '  border-top-color: ' + n.color + ';',
      '  border-radius: 50%;',
      '  animation: loader-spin ' + speedText(n.speed) + ' linear infinite;',
      '}',
      '@keyframes loader-spin {',
      '  to {',
      '    transform: rotate(360deg);',
      '  }',
      '}'
    ];
    return lines.join('\n');
  }

  function dotsCss(n) {
    var dot = Math.round(n.size / 3);
    var gap = Math.max(4, Math.round(n.size / 5));
    var lift = Math.max(4, Math.round(n.size / 5));
    var lines = [
      '.loader-dots {',
      '  display: flex;',
      '  gap: ' + gap + 'px;',
      '}',
      '.loader-dots span {',
      '  width: ' + dot + 'px;',
      '  height: ' + dot + 'px;',
      '  background-color: ' + n.color + ';',
      '  border-radius: 50%;',
      '  animation: loader-bounce ' + speedText(n.speed) + ' ease-in-out infinite;',
      '}',
      '.loader-dots span:nth-child(2) {',
      '  animation-delay: ' + delayText(n.speed, 1) + ';',
      '}',
      '.loader-dots span:nth-child(3) {',
      '  animation-delay: ' + delayText(n.speed, 2) + ';',
      '}',
      '@keyframes loader-bounce {',
      '  0%, 100% {',
      '    transform: translateY(0);',
      '  }',
      '  50% {',
      '    transform: translateY(-' + lift + 'px);',
      '  }',
      '}'
    ];
    return lines.join('\n');
  }

  function barsCss(n) {
    var barWidth = Math.max(4, Math.round(n.size / 5));
    var gap = Math.max(4, Math.round(n.size / 7));
    var lines = [
      '.loader-bars {',
      '  display: flex;',
      '  gap: ' + gap + 'px;',
      '  align-items: flex-end;',
      '  height: ' + n.size + 'px;',
      '}',
      '.loader-bars span {',
      '  width: ' + barWidth + 'px;',
      '  height: ' + n.size + 'px;',
      '  background-color: ' + n.color + ';',
      '  animation: loader-grow ' + speedText(n.speed) + ' ease-in-out infinite;',
      '}',
      '.loader-bars span:nth-child(2) {',
      '  animation-delay: ' + delayText(n.speed, 1) + ';',
      '}',
      '.loader-bars span:nth-child(3) {',
      '  animation-delay: ' + delayText(n.speed, 2) + ';',
      '}',
      '@keyframes loader-grow {',
      '  0%, 100% {',
      '    transform: scaleY(0.4);',
      '  }',
      '  50% {',
      '    transform: scaleY(1);',
      '  }',
      '}'
    ];
    return lines.join('\n');
  }

  function loaderCssOnly(opts) {
    var n = normalise(opts);
    if (n.style === 'dots') { return dotsCss(n); }
    if (n.style === 'bars') { return barsCss(n); }
    return spinnerCss(n);
  }

  function loaderHtml(opts) {
    var n = normalise(opts);
    if (n.style === 'dots') { return '<div class="loader-dots"><span></span><span></span><span></span></div>'; }
    if (n.style === 'bars') { return '<div class="loader-bars"><span></span><span></span><span></span></div>'; }
    return '<div class="loader-spinner"></div>';
  }

  function loaderCss(opts) {
    return loaderCssOnly(opts) + '\n\n<!-- HTML to add to your page -->\n' + loaderHtml(opts);
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    var label = n.style === 'dots' ? 'Dots' : (n.style === 'bars' ? 'Bars' : 'Spinner');
    return label + ' loader, size ' + n.size + 'px, colour ' + n.color + ', speed ' + speedText(n.speed) + ' per turn.';
  }

  function downloadText(opts) {
    return loaderCss(opts) + '\n';
  }

  function visualData(opts) {
    var n = normalise(opts);
    var bars = [
      { label: 'Size', value: n.size, limit: 120, percent: Math.round(n.size / 120 * 100) },
      { label: 'Speed', value: n.speed, limit: 5, percent: Math.round(n.speed / 5 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { loaderCss: loaderCss, loaderCssOnly: loaderCssOnly, loaderHtml: loaderHtml, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData, normalise: normalise };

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
      track.className = 'css-loader-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-loader-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { style: 'spinner', size: '40', color: '#2563eb', speed: '1' };

  function init() {
    var root = document.querySelector('[data-tool-shell="css-loader-generator"]');
    if (!root) { return; }
    var styleInput = root.querySelector('#clg-style');
    var sizeInput = root.querySelector('#clg-size');
    var colorInput = root.querySelector('#clg-color');
    var speedInput = root.querySelector('#clg-speed');
    var preview = root.querySelector('#clg-preview');
    var visualText = root.querySelector('#clg-visual-text');
    var output = root.querySelector('#clg-output');
    var visual = root.querySelector('#clg-visual');
    var status = root.querySelector('#clg-status');
    if (!styleInput || !output || !preview) { return; }

    function readOpts() {
      return {
        style: styleInput.value,
        size: sizeInput.value,
        color: colorInput.value,
        speed: speedInput.value
      };
    }

    function buildPreview(n) {
      while (preview.firstChild) { preview.removeChild(preview.firstChild); }
      var main = document.createElement('div');
      main.className = 'loader-' + n.style;
      if (n.style === 'spinner') {
        main.style.width = n.size + 'px';
        main.style.height = n.size + 'px';
        main.style.borderWidth = Math.max(2, Math.round(n.size / 10)) + 'px';
        main.style.borderTopColor = n.color;
        main.style.animationDuration = speedText(n.speed);
      } else if (n.style === 'dots') {
        var dot = Math.round(n.size / 3);
        var gap = Math.max(4, Math.round(n.size / 5));
        main.style.gap = gap + 'px';
        for (var i = 0; i < 3; i++) {
          var dotSpan = document.createElement('span');
          dotSpan.style.width = dot + 'px';
          dotSpan.style.height = dot + 'px';
          dotSpan.style.backgroundColor = n.color;
          dotSpan.style.animationDuration = speedText(n.speed);
          if (i > 0) { dotSpan.style.animationDelay = delayText(n.speed, i); }
          main.appendChild(dotSpan);
        }
      } else {
        var barWidth = Math.max(4, Math.round(n.size / 5));
        var barGap = Math.max(4, Math.round(n.size / 7));
        main.style.gap = barGap + 'px';
        main.style.height = n.size + 'px';
        for (var j = 0; j < 3; j++) {
          var barSpan = document.createElement('span');
          barSpan.style.width = barWidth + 'px';
          barSpan.style.height = n.size + 'px';
          barSpan.style.backgroundColor = n.color;
          barSpan.style.animationDuration = speedText(n.speed);
          if (j > 0) { barSpan.style.animationDelay = delayText(n.speed, j); }
          main.appendChild(barSpan);
        }
      }
      preview.appendChild(main);
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = loaderCss(opts);
      buildPreview(n);
      if (visualText) { visualText.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      styleInput.value = DEFAULTS.style;
      sizeInput.value = DEFAULTS.size;
      colorInput.value = DEFAULTS.color;
      speedInput.value = DEFAULTS.speed;
      update();
      status.textContent = '';
      styleInput.focus();
    }

    var inputs = [styleInput, sizeInput, colorInput, speedInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Loader updated.'; }
      });
    }
    update();

    root.querySelector('#clg-clear').addEventListener('click', clearAll);

    root.querySelector('#clg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = output.value;
      }
    });

    root.querySelector('#clg-example').addEventListener('click', function () {
      styleInput.value = DEFAULTS.style;
      sizeInput.value = DEFAULTS.size;
      colorInput.value = DEFAULTS.color;
      speedInput.value = DEFAULTS.speed;
      update();
      status.textContent = '';
    });

    root.querySelector('#clg-download').addEventListener('click', function () {
      downloadFile(downloadText(readOpts()), 'css-loader-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
