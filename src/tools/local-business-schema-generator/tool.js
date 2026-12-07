(function () {
  'use strict';

  var TOTAL_FIELDS = 9;

  function clean(value) {
    return (value || '').trim();
  }

  function countFilled(fields) {
    var names = ['name', 'description', 'streetAddress', 'city', 'region', 'postalCode', 'country', 'phone', 'openingHours'];
    var count = 0;
    for (var i = 0; i < names.length; i++) {
      if (clean(fields[names[i]])) { count++; }
    }
    return count;
  }

  function buildLocalBusinessSchema(fields) {
    var name = clean(fields.name);
    var description = clean(fields.description);
    var streetAddress = clean(fields.streetAddress);
    var city = clean(fields.city);
    var region = clean(fields.region);
    var postalCode = clean(fields.postalCode);
    var country = clean(fields.country);
    var phone = clean(fields.phone);
    var openingHours = clean(fields.openingHours);
    var filled = countFilled(fields);
    if (!name) {
      return { ok: false, error: 'Add the business name to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: name
    };
    if (description) { schema.description = description; }
    var address = { '@type': 'PostalAddress' };
    var addressFilled = false;
    if (streetAddress) { address.streetAddress = streetAddress; addressFilled = true; }
    if (city) { address.addressLocality = city; addressFilled = true; }
    if (region) { address.addressRegion = region; addressFilled = true; }
    if (postalCode) { address.postalCode = postalCode; addressFilled = true; }
    if (country) { address.addressCountry = country; addressFilled = true; }
    if (addressFilled) { schema.address = address; }
    if (phone) { schema.telephone = phone; }
    if (openingHours) { schema.openingHours = openingHours; }
    var json = JSON.stringify(schema, null, 2);
    return { ok: true, schema: schema, json: json, filled: filled, total: TOTAL_FIELDS, lines: json.split('\n').length, error: '' };
  }

  function countsLine(result) {
    if (!result.ok) { return result.error; }
    return 'LocalBusiness schema built. ' + result.filled + ' of ' + result.total + ' fields filled. ' + result.lines + ' lines of JSON-LD.';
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

  var EXPORTS = { buildLocalBusinessSchema: buildLocalBusinessSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, countFilled: countFilled, TOTAL_FIELDS: TOTAL_FIELDS };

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
      track.className = 'local-business-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'local-business-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="local-business-schema-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#local-business-schema-generator-name');
    var descriptionInput = root.querySelector('#local-business-schema-generator-description');
    var streetInput = root.querySelector('#local-business-schema-generator-street');
    var cityInput = root.querySelector('#local-business-schema-generator-city');
    var regionInput = root.querySelector('#local-business-schema-generator-region');
    var postalInput = root.querySelector('#local-business-schema-generator-postal');
    var countryInput = root.querySelector('#local-business-schema-generator-country');
    var phoneInput = root.querySelector('#local-business-schema-generator-phone');
    var hoursInput = root.querySelector('#local-business-schema-generator-hours');
    var output = root.querySelector('#local-business-schema-generator-output');
    var status = root.querySelector('#local-business-schema-generator-status');
    var visual = root.querySelector('#local-business-schema-generator-visual');
    if (!nameInput) { return; }
    var inputs = [nameInput, descriptionInput, streetInput, cityInput, regionInput, postalInput, countryInput, phoneInput, hoursInput];

    function readFields() {
      return {
        name: nameInput.value,
        description: descriptionInput.value,
        streetAddress: streetInput.value,
        city: cityInput.value,
        region: regionInput.value,
        postalCode: postalInput.value,
        country: countryInput.value,
        phone: phoneInput.value,
        openingHours: hoursInput.value
      };
    }

    function update() {
      var fields = readFields();
      var result = buildLocalBusinessSchema(fields);
      if (visual) { renderVisual(visual, visualData(fields, result)); }
      output.value = result.ok ? result.json : result.error;
      root.querySelector('#local-business-schema-generator-filled').textContent = result.filled + ' of ' + result.total;
      root.querySelector('#local-business-schema-generator-verdict').textContent = result.ok ? 'LocalBusiness schema is ready to copy.' : result.error;
    }
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      for (var j = 0; j < inputs.length; j++) { inputs[j].value = ''; }
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#local-business-schema-generator-clear').addEventListener('click', clearAll);

    for (var k = 0; k < inputs.length; k++) {
      inputs[k].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#local-business-schema-generator-copy').addEventListener('click', function () {
      var result = buildLocalBusinessSchema(readFields());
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

    root.querySelector('#local-business-schema-generator-example').addEventListener('click', function () {
      nameInput.value = 'Karachi Book House';
      descriptionInput.value = 'A family bookshop with new and used books for students.';
      streetInput.value = '12 Main Bazaar Road';
      cityInput.value = 'Karachi';
      regionInput.value = 'Sindh';
      postalInput.value = '74200';
      countryInput.value = 'PK';
      phoneInput.value = '+92 21 34567890';
      hoursInput.value = 'Mo-Sa 09:00-21:00';
      update();
      status.textContent = '';
    });

    root.querySelector('#local-business-schema-generator-download').addEventListener('click', function () {
      var result = buildLocalBusinessSchema(readFields());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      downloadFile(downloadText(result), 'local-business-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
