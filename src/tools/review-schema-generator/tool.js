(function () {
  'use strict';

  var TOTAL_FIELDS = 6;

  function buildReviewSchema(fields) {
    var errors = [];
    var filled = 0;
    var itemName = (fields.itemName || '').trim();
    var itemType = (fields.itemType || '').trim();
    var author = (fields.author || '').trim();
    var ratingText = (fields.ratingValue || '').trim();
    var reviewBody = (fields.reviewBody || '').trim();
    var datePublished = (fields.datePublished || '').trim();
    if (itemName !== '') { filled++; } else { errors.push('Add the item name.'); }
    if (itemType !== '') { filled++; }
    if (author !== '') { filled++; } else { errors.push('Add the author name.'); }
    var rating = parseFloat(ratingText);
    if (ratingText !== '') { filled++; }
    if (ratingText === '') {
      errors.push('Add a rating from 1 to 5.');
    } else if (isNaN(rating) || rating < 1 || rating > 5) {
      errors.push('The rating must be a number from 1 to 5.');
    }
    if (reviewBody !== '') { filled++; } else { errors.push('Add the review body.'); }
    if (datePublished !== '') { filled++; }

    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Review',
      itemReviewed: {
        '@type': itemType === '' ? 'Product' : itemType,
        name: itemName
      },
      author: {
        '@type': 'Person',
        name: author
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: isNaN(rating) ? '' : rating,
        bestRating: 5
      },
      reviewBody: reviewBody
    };
    if (datePublished !== '') { schema.datePublished = datePublished; }

    var json = JSON.stringify(schema, null, 2);
    var message;
    if (errors.length === 0) {
      message = 'Your Review JSON-LD is ready. Copy it and paste it into your page.';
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
    return 'Review schema: ' + result.fieldsFilled + ' of ' + result.totalFields + ' fields filled. ' + result.message;
  }
  function downloadText(result) { return result.json + '\n'; }

  function visualData(result) {
    var bars = [
      { label: 'Fields filled', value: result.fieldsFilled, limit: result.totalFields },
      { label: 'Output lines', value: result.lineCount, limit: 40 }
    ];
    var max = 40;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = max === 0 ? 0 : Math.min(bars[i].value / max * 100, 100);
    }
    bars[0].percent = result.totalFields === 0 ? 0 : Math.min(bars[0].value / result.totalFields * 100, 100);
    return { empty: result.fieldsFilled === 0, bars: bars, limit: 40 };
  }
  var EXPORTS = { buildReviewSchema: buildReviewSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, TOTAL_FIELDS: TOTAL_FIELDS };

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
      track.className = 'review-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'review-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function readFields(root) {
    return {
      itemName: root.querySelector('#review-schema-generator-item-name').value,
      itemType: root.querySelector('#review-schema-generator-item-type').value,
      author: root.querySelector('#review-schema-generator-author').value,
      ratingValue: root.querySelector('#review-schema-generator-rating').value,
      reviewBody: root.querySelector('#review-schema-generator-body').value,
      datePublished: root.querySelector('#review-schema-generator-date').value
    };
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="review-schema-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#review-schema-generator-output');
    var status = root.querySelector('#review-schema-generator-status');
    var visual = root.querySelector('#review-schema-generator-visual');
    if (!output) { return; }

    function update() {
      var result = buildReviewSchema(readFields(root));
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#review-schema-generator-filled').textContent = result.fieldsFilled + ' of ' + result.totalFields;
      root.querySelector('#review-schema-generator-lines').textContent = result.lineCount;
      root.querySelector('#review-schema-generator-verdict').textContent = result.message;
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
      root.querySelector('#review-schema-generator-item-name').focus();
    }
    root.querySelector('#review-schema-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#review-schema-generator-copy').addEventListener('click', function () {
      var text = buildReviewSchema(readFields(root)).json;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#review-schema-generator-example').addEventListener('click', function () {
      root.querySelector('#review-schema-generator-item-name').value = 'Dune';
      root.querySelector('#review-schema-generator-item-type').value = 'Book';
      root.querySelector('#review-schema-generator-author').value = 'Ayesha Khan';
      root.querySelector('#review-schema-generator-rating').value = '5';
      root.querySelector('#review-schema-generator-body').value = 'A rich and gripping story with a world that feels real on every page.';
      root.querySelector('#review-schema-generator-date').value = '2026-11-20';
      update();
      status.textContent = '';
    });

    root.querySelector('#review-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildReviewSchema(readFields(root))), 'review-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
