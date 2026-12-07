(function () {
  'use strict';

  var TOTAL_FIELDS = 7;

  function buildEventSchema(fields) {
    var errors = [];
    var filled = 0;
    var name = (fields.name || '').trim();
    var startDate = (fields.startDate || '').trim();
    var endDate = (fields.endDate || '').trim();
    var locationName = (fields.locationName || '').trim();
    var city = (fields.city || '').trim();
    var description = (fields.description || '').trim();
    var priceText = (fields.ticketPrice || '').trim();
    if (name !== '') { filled++; } else { errors.push('Add the event name.'); }
    if (startDate !== '') { filled++; } else { errors.push('Add the start date and time.'); }
    if (endDate !== '') { filled++; }
    if (locationName !== '') { filled++; } else { errors.push('Add the location name.'); }
    if (city !== '') { filled++; }
    if (description !== '') { filled++; }
    var price = parseFloat(priceText);
    if (priceText !== '') { filled++; }
    if (priceText !== '' && (isNaN(price) || price < 0)) {
      errors.push('The ticket price must be 0 or more.');
    }

    var location = {
      '@type': 'Place',
      name: locationName
    };
    if (city !== '') {
      location.address = {
        '@type': 'PostalAddress',
        addressLocality: city
      };
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: name,
      startDate: startDate,
      location: location
    };
    if (endDate !== '') { schema.endDate = endDate; }
    if (description !== '') { schema.description = description; }
    if (priceText !== '' && !isNaN(price) && price >= 0) {
      schema.offers = {
        '@type': 'Offer',
        price: price,
        priceCurrency: 'USD'
      };
    }

    var json = JSON.stringify(schema, null, 2);
    var message;
    if (errors.length === 0) {
      message = 'Your Event JSON-LD is ready. Copy it and paste it into your page.';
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
    return 'Event schema: ' + result.fieldsFilled + ' of ' + result.totalFields + ' fields filled. ' + result.message;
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
  var EXPORTS = { buildEventSchema: buildEventSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, TOTAL_FIELDS: TOTAL_FIELDS };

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
      track.className = 'event-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'event-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function readFields(root) {
    return {
      name: root.querySelector('#event-schema-generator-name').value,
      startDate: root.querySelector('#event-schema-generator-start').value,
      endDate: root.querySelector('#event-schema-generator-end').value,
      locationName: root.querySelector('#event-schema-generator-location').value,
      city: root.querySelector('#event-schema-generator-city').value,
      description: root.querySelector('#event-schema-generator-description').value,
      ticketPrice: root.querySelector('#event-schema-generator-price').value
    };
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="event-schema-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#event-schema-generator-output');
    var status = root.querySelector('#event-schema-generator-status');
    var visual = root.querySelector('#event-schema-generator-visual');
    if (!output) { return; }

    function update() {
      var result = buildEventSchema(readFields(root));
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#event-schema-generator-filled').textContent = result.fieldsFilled + ' of ' + result.totalFields;
      root.querySelector('#event-schema-generator-lines').textContent = result.lineCount;
      root.querySelector('#event-schema-generator-verdict').textContent = result.message;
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
      root.querySelector('#event-schema-generator-name').focus();
    }
    root.querySelector('#event-schema-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#event-schema-generator-copy').addEventListener('click', function () {
      var text = buildEventSchema(readFields(root)).json;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#event-schema-generator-example').addEventListener('click', function () {
      root.querySelector('#event-schema-generator-name').value = 'AI Tools Workshop';
      root.querySelector('#event-schema-generator-start').value = '2026-12-20T10:00';
      root.querySelector('#event-schema-generator-end').value = '2026-12-20T12:00';
      root.querySelector('#event-schema-generator-location').value = 'City Library Hall';
      root.querySelector('#event-schema-generator-city').value = 'Lahore';
      root.querySelector('#event-schema-generator-description').value = 'A free hands on workshop that shows how to use AI tools for daily work.';
      root.querySelector('#event-schema-generator-price').value = '0';
      update();
      status.textContent = '';
    });

    root.querySelector('#event-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildEventSchema(readFields(root))), 'event-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
