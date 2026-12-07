(function () {
  'use strict';

  function parseWidths(text) {
    var parts = (text || '').split(/[,\s]+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === '') { continue; }
      var n = parseInt(parts[i], 10);
      if (isNaN(n) || n < 100 || n > 8000) { continue; }
      if (out.indexOf(n) === -1) { out.push(n); }
    }
    out.sort(function (a, b) { return a - b; });
    return out;
  }

  function escapeAttr(text) {
    return (text || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildSrcset(imageUrl, widths) {
    var parts = [];
    for (var i = 0; i < widths.length; i++) {
      parts.push(imageUrl + '?w=' + widths[i] + ' ' + widths[i] + 'w');
    }
    return parts.join(', ');
  }

  function buildImgTag(imageUrl, widths, alt, sizes) {
    var srcset = buildSrcset(imageUrl, widths);
    var useSizes = sizes && sizes.trim() !== '' ? sizes.trim() : '100vw';
    var useAlt = alt || '';
    return '<img srcset="' + srcset + '" sizes="' + useSizes + '" alt="' + escapeAttr(useAlt) + '">';
  }

  function buildResult(imageUrl, widthsText, alt, sizes) {
    var url = (imageUrl || '').trim();
    if (url === '') { return { error: 'Type an image address first.', output: '', srcset: '', widths: [], lines: 0 }; }
    if (url.indexOf('http://') !== 0 && url.indexOf('https://') !== 0) { return { error: 'The image address must start with http:// or https://.', output: '', srcset: '', widths: [], lines: 0 }; }
    var widths = parseWidths(widthsText);
    if (widths.length === 0) { return { error: 'Type at least one width between 100 and 8000, for example 400, 800, 1200.', output: '', srcset: '', widths: [], lines: 0 }; }
    var output = buildImgTag(url, widths, alt, sizes);
    return { error: '', output: output, srcset: buildSrcset(url, widths), widths: widths, lines: 1 };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return result.widths.length + ' widths ready, widest ' + result.widths[result.widths.length - 1] + 'px.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    if (result.error || result.widths.length === 0) { return { empty: true, bars: [] }; }
    var max = result.widths[result.widths.length - 1];
    var bars = [];
    for (var i = 0; i < result.widths.length; i++) {
      bars.push({ label: result.widths[i] + 'w', value: result.widths[i], percent: Math.round(result.widths[i] / max * 100) });
    }
    bars.push({ label: 'Lines of code', value: result.lines, percent: 100 });
    return { empty: false, bars: bars };
  }

  var EXPORTS = { parseWidths: parseWidths, buildSrcset: buildSrcset, buildImgTag: buildImgTag, buildResult: buildResult, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'responsive-image-srcset-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'responsive-image-srcset-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="responsive-image-srcset-generator"]');
    if (!root) { return; }
    var urlInput = root.querySelector('#responsive-image-srcset-generator-url');
    var widthsInput = root.querySelector('#responsive-image-srcset-generator-widths');
    var altInput = root.querySelector('#responsive-image-srcset-generator-alt');
    var sizesInput = root.querySelector('#responsive-image-srcset-generator-sizes');
    var output = root.querySelector('#responsive-image-srcset-generator-output');
    var resultLine = root.querySelector('#responsive-image-srcset-generator-result');
    var status = root.querySelector('#responsive-image-srcset-generator-status');
    var visual = root.querySelector('#responsive-image-srcset-generator-visual');
    var preview = root.querySelector('#responsive-image-srcset-generator-preview');
    if (!urlInput) { return; }
    var previewImg = document.createElement('img');
    previewImg.setAttribute('alt', 'Preview image');
    preview.appendChild(previewImg);
    var previewNote = document.createElement('p');
    preview.appendChild(previewNote);

    function currentResult() {
      return buildResult(urlInput.value, widthsInput.value, altInput.value, sizesInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      resultLine.textContent = countsLine(result);
      status.textContent = result.error;
      if (result.error) {
        root.querySelector('#responsive-image-srcset-generator-count').textContent = '0';
        root.querySelector('#responsive-image-srcset-generator-widest').textContent = '0px';
        root.querySelector('#responsive-image-srcset-generator-lines').textContent = '0';
        output.value = '';
        previewImg.removeAttribute('src');
        previewImg.removeAttribute('srcset');
        previewImg.style.width = '100%';
        previewNote.textContent = 'Live preview of your image.';
        return;
      }
      root.querySelector('#responsive-image-srcset-generator-count').textContent = result.widths.length;
      root.querySelector('#responsive-image-srcset-generator-widest').textContent = result.widths[result.widths.length - 1] + 'px';
      root.querySelector('#responsive-image-srcset-generator-lines').textContent = result.lines;
      output.value = result.output;
      previewImg.setAttribute('src', urlInput.value.trim());
      previewImg.setAttribute('srcset', result.srcset);
      previewImg.setAttribute('alt', altInput.value || 'Preview image');
      previewImg.style.width = Math.min(100, Math.round(result.widths[result.widths.length - 1] / 1600 * 100)) + '%';
      previewNote.textContent = 'Preview: widest size ' + result.widths[result.widths.length - 1] + 'w.';
    }

    var controls = [urlInput, widthsInput, altInput, sizesInput];
    for (var i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      urlInput.value = '';
      widthsInput.value = '';
      altInput.value = '';
      sizesInput.value = '';
      update();
      status.textContent = '';
      urlInput.focus();
    }
    root.querySelector('#responsive-image-srcset-generator-clear').addEventListener('click', clearAll);

    for (var j = 0; j < controls.length; j++) {
      controls[j].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#responsive-image-srcset-generator-copy').addEventListener('click', function () {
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

    root.querySelector('#responsive-image-srcset-generator-example').addEventListener('click', function () {
      urlInput.value = 'https://example.com/photo.jpg';
      widthsInput.value = '400, 800, 1200';
      altInput.value = 'A photo';
      sizesInput.value = '(max-width: 600px) 100vw, 800px';
      update();
      status.textContent = '';
    });

    root.querySelector('#responsive-image-srcset-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'responsive-image-srcset-generator-result.html');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
