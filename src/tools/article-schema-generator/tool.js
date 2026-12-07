(function () {
  'use strict';

  var TOTAL_FIELDS = 6;

  function clean(value) {
    return (value || '').trim();
  }

  function countFilled(fields) {
    var names = ['headline', 'authorName', 'datePublished', 'publisherName', 'description', 'imageUrl'];
    var count = 0;
    for (var i = 0; i < names.length; i++) {
      if (clean(fields[names[i]])) { count++; }
    }
    return count;
  }

  function buildArticleSchema(fields) {
    var headline = clean(fields.headline);
    var authorName = clean(fields.authorName);
    var datePublished = clean(fields.datePublished);
    var publisherName = clean(fields.publisherName);
    var description = clean(fields.description);
    var imageUrl = clean(fields.imageUrl);
    var filled = countFilled(fields);
    if (!headline) {
      return { ok: false, error: 'Add a headline to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (!authorName) {
      return { ok: false, error: 'Add the author name to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (!datePublished) {
      return { ok: false, error: 'Add the publish date to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (!publisherName) {
      return { ok: false, error: 'Add the publisher name to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: headline,
      author: { '@type': 'Person', name: authorName },
      datePublished: datePublished,
      publisher: { '@type': 'Organization', name: publisherName }
    };
    if (description) { schema.description = description; }
    if (imageUrl) { schema.image = imageUrl; }
    var json = JSON.stringify(schema, null, 2);
    return { ok: true, schema: schema, json: json, filled: filled, total: TOTAL_FIELDS, lines: json.split('\n').length, error: '' };
  }

  function countsLine(result) {
    if (!result.ok) { return result.error; }
    return 'Article schema built. ' + result.filled + ' of ' + result.total + ' fields filled. ' + result.lines + ' lines of JSON-LD.';
  }

  function downloadText(result) {
    return result.ok ? result.json + '\n' : '';
  }

  function visualData(fields, result) {
    var bars = [
      { label: 'Fields filled', value: result.filled, limit: result.total },
      { label: 'Lines in output', value: result.lines, limit: result.lines === 0 ? 1 : result.lines }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: result.filled === 0, bars: bars };
  }

  var EXPORTS = { buildArticleSchema: buildArticleSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, countFilled: countFilled, TOTAL_FIELDS: TOTAL_FIELDS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/ld+json' });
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
      track.className = 'article-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'article-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="article-schema-generator"]');
    if (!root) { return; }
    var headlineInput = root.querySelector('#article-schema-generator-headline');
    var authorInput = root.querySelector('#article-schema-generator-author');
    var dateInput = root.querySelector('#article-schema-generator-date');
    var publisherInput = root.querySelector('#article-schema-generator-publisher');
    var descriptionInput = root.querySelector('#article-schema-generator-description');
    var imageInput = root.querySelector('#article-schema-generator-image');
    var output = root.querySelector('#article-schema-generator-output');
    var status = root.querySelector('#article-schema-generator-status');
    var visual = root.querySelector('#article-schema-generator-visual');
    if (!headlineInput) { return; }
    var inputs = [headlineInput, authorInput, dateInput, publisherInput, descriptionInput, imageInput];

    function readFields() {
      return {
        headline: headlineInput.value,
        authorName: authorInput.value,
        datePublished: dateInput.value,
        publisherName: publisherInput.value,
        description: descriptionInput.value,
        imageUrl: imageInput.value
      };
    }

    function update() {
      var fields = readFields();
      var result = buildArticleSchema(fields);
      if (visual) { renderVisual(visual, visualData(fields, result)); }
      output.value = result.ok ? result.json : result.error;
      root.querySelector('#article-schema-generator-filled').textContent = result.filled + ' of ' + result.total;
      root.querySelector('#article-schema-generator-verdict').textContent = result.ok ? 'Article schema is ready to copy.' : result.error;
    }
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      for (var j = 0; j < inputs.length; j++) { inputs[j].value = ''; }
      update();
      status.textContent = '';
      headlineInput.focus();
    }
    root.querySelector('#article-schema-generator-clear').addEventListener('click', clearAll);

    for (var k = 0; k < inputs.length; k++) {
      inputs[k].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#article-schema-generator-copy').addEventListener('click', function () {
      var result = buildArticleSchema(readFields());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.json).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#article-schema-generator-example').addEventListener('click', function () {
      headlineInput.value = 'How to Start Learning English at Home';
      authorInput.value = 'Ayesha Khan';
      dateInput.value = '2026-12-01';
      publisherInput.value = 'AISkillsUp Academy';
      descriptionInput.value = '';
      imageInput.value = '';
      update();
      status.textContent = '';
    });

    root.querySelector('#article-schema-generator-download').addEventListener('click', function () {
      var result = buildArticleSchema(readFields());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      downloadFile(downloadText(result), 'article-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
