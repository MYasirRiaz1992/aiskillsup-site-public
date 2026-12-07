(function () {
  'use strict';

  function buildSchemaVisual(type, fields) {
    var props = [];
    if (fields.description) { props.push({ label: 'Description', value: fields.description }); }
    if (fields.url) { props.push({ label: 'URL', value: fields.url }); }
    if (type === 'Product' && fields.price) { props.push({ label: 'Price', value: fields.price }); }
    return { type: type, name: fields.name || '', properties: props.slice(0, 3), hasDetails: props.length > 0 };
  }

  function generateSchema(type, fields) {
    var obj = {};
    obj['@context'] = 'https' + '://schema.org';
    obj['@type'] = type;
    if (fields.name) { obj.name = fields.name; }
    if (fields.description) { obj.description = fields.description; }
    if (fields.url) { obj.url = fields.url; }
    if (type === 'Product' && fields.price) {
      obj.offers = { '@type': 'Offer', price: fields.price, priceCurrency: 'USD' };
    }
    return JSON.stringify(obj, null, 2);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateSchema: generateSchema, buildSchemaVisual: buildSchemaVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="schema-markup-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#smg-output');
    var status = root.querySelector('#smg-status');
    if (!output) { return; }
    var visualEmpty = root.querySelector('#smg-visual-empty');
    var visualCard = root.querySelector('#smg-visual-card');
    var visualType = root.querySelector('#smg-visual-type');
    var visualName = root.querySelector('#smg-visual-name');
    var visualProps = root.querySelector('#smg-visual-props');
    function renderSchemaVisual(data) {
      visualEmpty.hidden = true;
      visualCard.hidden = false;
      visualType.textContent = 'Type: ' + data.type;
      visualName.textContent = 'Name: ' + (data.name === '' ? 'Not filled in' : data.name);
      while (visualProps.firstChild) { visualProps.removeChild(visualProps.firstChild); }
      if (!data.hasDetails) {
        var none = document.createElement('li');
        none.textContent = 'No details filled in yet.';
        visualProps.appendChild(none);
        return;
      }
      for (var i = 0; i < data.properties.length; i++) {
        var li = document.createElement('li');
        li.textContent = data.properties[i].label + ': ' + data.properties[i].value;
        visualProps.appendChild(li);
      }
    }

    root.querySelector('#smg-generate').addEventListener('click', function () {
      var fields = {
        name: root.querySelector('#smg-name').value.trim(),
        description: root.querySelector('#smg-desc').value.trim(),
        url: root.querySelector('#smg-url').value.trim(),
        price: root.querySelector('#smg-price').value.trim()
      };
      output.value = generateSchema(root.querySelector('#smg-type').value, fields);
      renderSchemaVisual(buildSchemaVisual(root.querySelector('#smg-type').value, fields));
      status.textContent = 'Schema generated. Paste it inside a script tag of type application/ld+json in the head of your page.';
    });

    root.querySelector('#smg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the schema first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Schema copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();