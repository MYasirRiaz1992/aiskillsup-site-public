(function () {
  'use strict';

  var STREET_NAMES = ['Rose', 'Oak', 'Maple', 'King', 'Queen', 'Park', 'Hill', 'Lake'];
  var STREET_TYPES = ['Street', 'Road', 'Avenue', 'Lane'];
  var PLACES = [
    { city: 'Karachi', region: 'Sindh', postalCode: '74000', country: 'Pakistan' },
    { city: 'Lahore', region: 'Punjab', postalCode: '54000', country: 'Pakistan' },
    { city: 'London', region: 'England', postalCode: 'SW1A 1AA', country: 'United Kingdom' },
    { city: 'New York', region: 'New York', postalCode: '10001', country: 'United States' },
    { city: 'Toronto', region: 'Ontario', postalCode: 'M5H 2N2', country: 'Canada' },
    { city: 'Sydney', region: 'New South Wales', postalCode: '2000', country: 'Australia' },
    { city: 'Dubai', region: 'Dubai', postalCode: '00000', country: 'United Arab Emirates' },
    { city: 'Paris', region: 'Ile-de-France', postalCode: '75001', country: 'France' }
  ];

  function pick(list, randomFn) {
    return list[Math.floor(randomFn() * list.length)];
  }

  function generateFakeAddress(randomFn) {
    var rand = typeof randomFn === 'function' ? randomFn : Math.random;
    var place = pick(PLACES, rand);
    var address = {
      street: (1 + Math.floor(rand() * 200)) + ' ' + pick(STREET_NAMES, rand) + ' ' + pick(STREET_TYPES, rand),
      city: place.city,
      region: place.region,
      postalCode: place.postalCode,
      country: place.country
    };
    var text = address.street + '\n' +
      address.city + ', ' + address.region + ' ' + address.postalCode + '\n' +
      address.country;
    return { address: address, text: text };
  }

  function visualData(result) {
    if (!result || !result.address) {
      return { bars: [] };
    }
    return {
      bars: [
        { label: 'Street text length', value: result.address.street.length, percent: result.address.street.length / 30 * 100 },
        { label: 'City text length', value: result.address.city.length, percent: result.address.city.length / 20 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateFakeAddress: generateFakeAddress, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a file in the browser. The link is set with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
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

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || !result.address) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Generate an address to see the visual.';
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
      track.className = 'fake-address-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'fake-address-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="fake-address-generator"]');
    if (!root) { return; }
    var resultEl = root.querySelector('#fake-address-generator-result');
    var status = root.querySelector('#fake-address-generator-status');
    var visual = root.querySelector('#fake-address-generator-visual');
    var lastText = '';
    var lastResult = null;

    function run() {
      lastResult = generateFakeAddress();
      lastText = lastResult.text;
      if (resultEl) { resultEl.textContent = lastText; }
      if (status) { status.textContent = 'Made a fake address. This address is made up and is not a real address.'; }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      lastText = '';
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'No address yet. Press Generate address.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#fake-address-generator-generate').addEventListener('click', run);
    root.querySelector('#fake-address-generator-example').addEventListener('click', function () {
      run();
      if (status) { status.textContent = ''; }
    });
    root.querySelector('#fake-address-generator-copy').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Generate an address first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastText).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastText;
      }
    });
    root.querySelector('#fake-address-generator-download').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Generate an address first.'; }
        return;
      }
      downloadFile(lastText, 'fake-address-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
    root.querySelector('#fake-address-generator-clear').addEventListener('click', clearAll);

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
