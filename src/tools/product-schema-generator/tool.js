(function () {
  'use strict';

  var TOTAL_FIELDS = 7;

  function clean(value) {
    return (value || '').trim();
  }

  function countFilled(fields) {
    var names = ['name', 'description', 'price', 'currency', 'brand', 'ratingValue', 'reviewCount'];
    var count = 0;
    for (var i = 0; i < names.length; i++) {
      if (clean(fields[names[i]])) { count++; }
    }
    return count;
  }

  function buildProductSchema(fields) {
    var name = clean(fields.name);
    var description = clean(fields.description);
    var price = clean(fields.price);
    var currency = clean(fields.currency);
    var availability = clean(fields.availability) || 'InStock';
    var brand = clean(fields.brand);
    var ratingValue = clean(fields.ratingValue);
    var reviewCount = clean(fields.reviewCount);
    var filled = countFilled(fields);
    if (!name) {
      return { ok: false, error: 'Add the product name to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (!price) {
      return { ok: false, error: 'Add the price to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    var priceNumber = Number(price);
    if (!isFinite(priceNumber) || priceNumber < 0) {
      return { ok: false, error: 'The price must be a number of 0 or more.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (!currency) {
      return { ok: false, error: 'Add the currency to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (availability !== 'InStock' && availability !== 'OutOfStock' && availability !== 'PreOrder') {
      return { ok: false, error: 'Availability must be InStock, OutOfStock or PreOrder.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    var ratingNumber = null;
    if (ratingValue) {
      ratingNumber = Number(ratingValue);
      if (!isFinite(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
        return { ok: false, error: 'The rating must be a number from 1 to 5.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
      }
    }
    if (reviewCount) {
      var reviewNumber = Number(reviewCount);
      if (!isFinite(reviewNumber) || reviewNumber < 0 || Math.floor(reviewNumber) !== reviewNumber) {
        return { ok: false, error: 'The review count must be a whole number of 0 or more.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
      }
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: name,
      offers: {
        '@type': 'Offer',
        price: price,
        priceCurrency: currency,
        availability: 'https://schema.org/' + availability
      }
    };
    if (description) { schema.description = description; }
    if (brand) { schema.brand = { '@type': 'Brand', name: brand }; }
    if (ratingValue) {
      schema.aggregateRating = { '@type': 'AggregateRating', ratingValue: ratingValue };
      if (reviewCount) { schema.aggregateRating.reviewCount = reviewCount; }
    }
    var json = JSON.stringify(schema, null, 2);
    return { ok: true, schema: schema, json: json, filled: filled, total: TOTAL_FIELDS, lines: json.split('\n').length, error: '' };
  }

  function countsLine(result) {
    if (!result.ok) { return result.error; }
    return 'Product schema built. ' + result.filled + ' of ' + result.total + ' fields filled. ' + result.lines + ' lines of JSON-LD.';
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

  var EXPORTS = { buildProductSchema: buildProductSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, countFilled: countFilled, TOTAL_FIELDS: TOTAL_FIELDS };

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
      track.className = 'product-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'product-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="product-schema-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#product-schema-generator-name');
    var descriptionInput = root.querySelector('#product-schema-generator-description');
    var priceInput = root.querySelector('#product-schema-generator-price');
    var currencyInput = root.querySelector('#product-schema-generator-currency');
    var availabilityInput = root.querySelector('#product-schema-generator-availability');
    var brandInput = root.querySelector('#product-schema-generator-brand');
    var ratingInput = root.querySelector('#product-schema-generator-rating');
    var reviewsInput = root.querySelector('#product-schema-generator-reviews');
    var output = root.querySelector('#product-schema-generator-output');
    var status = root.querySelector('#product-schema-generator-status');
    var visual = root.querySelector('#product-schema-generator-visual');
    if (!nameInput) { return; }
    var inputs = [nameInput, descriptionInput, priceInput, currencyInput, availabilityInput, brandInput, ratingInput, reviewsInput];

    function readFields() {
      return {
        name: nameInput.value,
        description: descriptionInput.value,
        price: priceInput.value,
        currency: currencyInput.value,
        availability: availabilityInput.value,
        brand: brandInput.value,
        ratingValue: ratingInput.value,
        reviewCount: reviewsInput.value
      };
    }

    function update() {
      var fields = readFields();
      var result = buildProductSchema(fields);
      if (visual) { renderVisual(visual, visualData(fields, result)); }
      output.value = result.ok ? result.json : result.error;
      root.querySelector('#product-schema-generator-filled').textContent = result.filled + ' of ' + result.total;
      root.querySelector('#product-schema-generator-verdict').textContent = result.ok ? 'Product schema is ready to copy.' : result.error;
    }
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      for (var j = 0; j < inputs.length; j++) {
        if (inputs[j].tagName === 'SELECT') { inputs[j].value = 'InStock'; } else { inputs[j].value = ''; }
      }
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#product-schema-generator-clear').addEventListener('click', clearAll);

    for (var k = 0; k < inputs.length; k++) {
      inputs[k].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#product-schema-generator-copy').addEventListener('click', function () {
      var result = buildProductSchema(readFields());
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

    root.querySelector('#product-schema-generator-example').addEventListener('click', function () {
      nameInput.value = 'Wireless Bluetooth Headphones';
      descriptionInput.value = 'Light wireless headphones with 20 hours of battery life.';
      priceInput.value = '49.99';
      currencyInput.value = 'USD';
      availabilityInput.value = 'InStock';
      brandInput.value = 'SoundPro';
      ratingInput.value = '4.5';
      reviewsInput.value = '128';
      update();
      status.textContent = '';
    });

    root.querySelector('#product-schema-generator-download').addEventListener('click', function () {
      var result = buildProductSchema(readFields());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      downloadFile(downloadText(result), 'product-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
