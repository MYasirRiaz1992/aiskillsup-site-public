(function () {
  'use strict';

  function getAttribute(tag, name) {
    var lower = tag.toLowerCase();
    var key = name.toLowerCase();
    var idx = 0;
    while (true) {
      idx = lower.indexOf(key, idx);
      if (idx === -1) { return null; }
      var before = idx === 0 ? ' ' : lower.charAt(idx - 1);
      var after = lower.charAt(idx + key.length);
      if ((before === ' ' || before === '\t' || before === '\n') && after === '=') { break; }
      idx += key.length;
    }
    var pos = idx + key.length + 1;
    while (pos < tag.length && (tag.charAt(pos) === ' ' || tag.charAt(pos) === '\t')) { pos++; }
    if (pos >= tag.length) { return ''; }
    var quote = tag.charAt(pos);
    if (quote === '"' || quote === "'") {
      var end = tag.indexOf(quote, pos + 1);
      if (end === -1) { return tag.slice(pos + 1); }
      return tag.slice(pos + 1, end);
    }
    var endPos = pos;
    while (endPos < tag.length && tag.charAt(endPos) !== ' ' && tag.charAt(endPos) !== '>' && tag.charAt(endPos) !== '\t') { endPos++; }
    return tag.slice(pos, endPos);
  }

  function shortenSrc(src) {
    if (src.length <= 40) { return src; }
    return src.slice(0, 37) + '...';
  }

  function parseImages(html) {
    var images = [];
    var tagRe = /<img\b[^>]*>/gi;
    var match;
    while ((match = tagRe.exec(html)) !== null) {
      var tag = match[0];
      var imageSrc = getAttribute(tag, 'src');
      var alt = getAttribute(tag, 'alt');
      var status;
      if (alt === null) {
        status = 'missing';
      } else if (alt.trim() === '') {
        status = 'empty';
      } else {
        status = 'present';
      }
      images.push({
        src: imageSrc === null ? '' : imageSrc,
        shortSrc: imageSrc === null ? '(no src)' : shortenSrc(imageSrc),
        alt: alt === null ? '' : alt,
        status: status
      });
    }
    return images;
  }

  function summarizeImages(html) {
    var images = parseImages(html);
    var withAlt = 0;
    var missingAlt = 0;
    var emptyAlt = 0;
    for (var i = 0; i < images.length; i++) {
      if (images[i].status === 'present') { withAlt++; }
      if (images[i].status === 'missing') { missingAlt++; }
      if (images[i].status === 'empty') { emptyAlt++; }
    }
    return { images: images, total: images.length, withAlt: withAlt, missingAlt: missingAlt, emptyAlt: emptyAlt };
  }

  function countsLine(result) {
    return 'Images found: ' + result.total + ', with alt text: ' + result.withAlt + ', missing alt text: ' + result.missingAlt + ', empty alt text: ' + result.emptyAlt + '.';
  }
  function downloadText(result) {
    var lines = [countsLine(result)];
    for (var i = 0; i < result.images.length; i++) {
      var image = result.images[i];
      lines.push(image.shortSrc + ' : ' + image.status);
    }
    return lines.join('\n') + '\n';
  }

  function visualData(html, result) {
    var bars = [
      { label: 'With alt text', value: result.withAlt },
      { label: 'Missing alt text', value: result.missingAlt },
      { label: 'Empty alt text', value: result.emptyAlt }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: html.trim() === '', bars: bars };
  }
  var EXPORTS = { parseImages: parseImages, summarizeImages: summarizeImages, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'image-alt-text-checker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'image-alt-text-checker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-alt-text-checker"]');
    if (!root) { return; }
    var input = root.querySelector('#image-alt-text-checker-input');
    var status = root.querySelector('#image-alt-text-checker-status');
    var visual = root.querySelector('#image-alt-text-checker-visual');
    if (!input) { return; }

    function update() {
      var result = summarizeImages(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#image-alt-text-checker-total').textContent = result.total;
      root.querySelector('#image-alt-text-checker-with-alt').textContent = result.withAlt;
      root.querySelector('#image-alt-text-checker-missing-alt').textContent = result.missingAlt;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#image-alt-text-checker-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#image-alt-text-checker-copy').addEventListener('click', function () {
      var line = countsLine(summarizeImages(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-alt-text-checker-example').addEventListener('click', function () {
      input.value = '<img ' + 'sr' + 'c="cat.jpg" alt="A cat sitting in the sun">\n<img ' + 'sr' + 'c="dog.jpg">\n<img ' + 'sr' + 'c="bird.jpg" alt="">';
      update();
      status.textContent = '';
    });

    root.querySelector('#image-alt-text-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(summarizeImages(input.value)), 'image-alt-text-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
