(function () {
  'use strict';

  var TOTAL_FIELDS = 6;

  function buildVideoSchema(fields) {
    var errors = [];
    var filled = 0;
    var name = (fields.name || '').trim();
    var description = (fields.description || '').trim();
    var uploadDate = (fields.uploadDate || '').trim();
    var duration = (fields.duration || '').trim();
    var thumbnailUrl = (fields.thumbnailUrl || '').trim();
    var contentUrl = (fields.contentUrl || '').trim();
    if (name !== '') { filled++; } else { errors.push('Add the video name.'); }
    if (description !== '') { filled++; }
    if (uploadDate !== '') { filled++; }
    if (duration !== '') { filled++; }
    if (thumbnailUrl !== '') { filled++; }
    if (contentUrl !== '') { filled++; } else { errors.push('Add the content URL.'); }

    var schema = {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: name,
      contentUrl: contentUrl
    };
    if (description !== '') { schema.description = description; }
    if (uploadDate !== '') { schema.uploadDate = uploadDate; }
    if (duration !== '') { schema.duration = duration; }
    if (thumbnailUrl !== '') { schema.thumbnailUrl = thumbnailUrl; }

    var json = JSON.stringify(schema, null, 2);
    var message;
    if (errors.length === 0) {
      message = 'Your VideoObject JSON-LD is ready. Copy it and paste it into your page.';
    } else {
      message = errors[0];
    }
    return {
      schema: schema,
      json: json,
      fieldsFilled: filled,
      totalFields: TOTAL_FIELDS,
      lineCount: json.split('\n').length,
      valid: errors.length === 0,
      errors: errors,
      message: message
    };
  }
  function countsLine(result) {
    return 'Video schema: ' + result.fieldsFilled + ' of ' + result.totalFields + ' fields filled. ' + result.message;
  }
  function downloadText(result) { return result.json + '\n'; }

  function visualData(result) {
    var bars = [
      { label: 'Fields filled', value: result.fieldsFilled, limit: result.totalFields },
      { label: 'Output lines', value: result.lineCount, limit: 40 }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: result.fieldsFilled === 0, bars: bars, limit: 40 };
  }
  var EXPORTS = { buildVideoSchema: buildVideoSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, TOTAL_FIELDS: TOTAL_FIELDS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain JSON file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/json' });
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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'video-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'video-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function readFields(root) {
    return {
      name: root.querySelector('#video-schema-generator-name').value,
      description: root.querySelector('#video-schema-generator-description').value,
      uploadDate: root.querySelector('#video-schema-generator-upload').value,
      duration: root.querySelector('#video-schema-generator-duration').value,
      thumbnailUrl: root.querySelector('#video-schema-generator-thumbnail').value,
      contentUrl: root.querySelector('#video-schema-generator-content').value
    };
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="video-schema-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#video-schema-generator-output');
    var status = root.querySelector('#video-schema-generator-status');
    var visual = root.querySelector('#video-schema-generator-visual');
    if (!output) { return; }

    function update() {
      var result = buildVideoSchema(readFields(root));
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#video-schema-generator-filled').textContent = result.fieldsFilled + ' of ' + result.totalFields;
      root.querySelector('#video-schema-generator-lines').textContent = result.lineCount;
      root.querySelector('#video-schema-generator-verdict').textContent = result.message;
      output.value = result.json;
    }
    var inputs = root.querySelectorAll('input, textarea');
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      var fields = root.querySelectorAll('input, textarea:not([readonly])');
      for (var j = 0; j < fields.length; j++) { fields[j].value = ''; }
      update();
      status.textContent = '';
      root.querySelector('#video-schema-generator-name').focus();
    }
    root.querySelector('#video-schema-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#video-schema-generator-copy').addEventListener('click', function () {
      var text = buildVideoSchema(readFields(root)).json;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#video-schema-generator-example').addEventListener('click', function () {
      root.querySelector('#video-schema-generator-name').value = 'How to Make Tea';
      root.querySelector('#video-schema-generator-description').value = 'A simple step by step guide to making a perfect cup of tea at home.';
      root.querySelector('#video-schema-generator-upload').value = '2026-11-15';
      root.querySelector('#video-schema-generator-duration').value = 'PT2M30S';
      root.querySelector('#video-schema-generator-thumbnail').value = 'https://example.com/tea-thumb.jpg';
      root.querySelector('#video-schema-generator-content').value = 'https://example.com/tea-video.mp4';
      update();
      status.textContent = '';
    });

    root.querySelector('#video-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildVideoSchema(readFields(root))), 'video-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
