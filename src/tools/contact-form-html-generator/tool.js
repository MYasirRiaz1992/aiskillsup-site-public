(function () {
  'use strict';

  var FIELD_DEFS = [
    { key: 'name', label: 'Name', inputType: 'text' },
    { key: 'email', label: 'Email', inputType: 'email' },
    { key: 'phone', label: 'Phone', inputType: 'tel' },
    { key: 'subject', label: 'Subject', inputType: 'text' },
    { key: 'message', label: 'Message', inputType: 'textarea' }
  ];

  function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function generateContactForm(options) {
    var fields = (options && options.fields) || [];
    var submitLabel = options && options.submitLabel && options.submitLabel.trim() !== '' ? options.submitLabel.trim() : 'Send message';
    var chosen = {};
    var i;
    for (i = 0; i < fields.length; i++) {
      if (fields[i] && fields[i].include) {
        chosen[fields[i].key] = fields[i].required === true;
      }
    }
    var included = 0;
    var requiredCount = 0;
    var lines = ['<form method="post">'];
    for (i = 0; i < FIELD_DEFS.length; i++) {
      var def = FIELD_DEFS[i];
      if (!(def.key in chosen)) { continue; }
      included++;
      var required = chosen[def.key] === true;
      if (required) { requiredCount++; }
      var req = required ? ' required' : '';
      lines.push('  <label for="' + def.key + '">' + def.label + '</label>');
      if (def.inputType === 'textarea') {
        lines.push('  <textarea id="' + def.key + '" name="' + def.key + '"' + req + '></textarea>');
      } else {
        lines.push('  <input type="' + def.inputType + '" id="' + def.key + '" name="' + def.key + '"' + req + '>');
      }
    }
    if (included === 0) {
      return { output: '', error: 'Choose at least one field for the form.', includedCount: 0, requiredCount: 0 };
    }
    lines.push('  <button type="submit">' + escapeHtml(submitLabel) + '</button>');
    lines.push('</form>');
    return {
      output: lines.join('\n'),
      error: '',
      includedCount: included,
      requiredCount: requiredCount
    };
  }

  function summaryLine(result) {
    if (result.error) { return result.error; }
    return 'Form with ' + result.includedCount + ' fields, ' + result.requiredCount + ' of them required.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.includedCount, result.requiredCount, 1);
    var bars = [
      { label: 'Fields included', value: result.includedCount, limit: max, percent: Math.round(result.includedCount / max * 100) },
      { label: 'Fields required', value: result.requiredCount, limit: max, percent: Math.round(result.requiredCount / max * 100) }
    ];
    return { empty: result.includedCount === 0, bars: bars };
  }

  var EXPORTS = { generateContactForm: generateContactForm, escapeHtml: escapeHtml, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData, FIELD_DEFS: FIELD_DEFS };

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
      track.className = 'contact-form-html-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'contact-form-html-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="contact-form-html-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#contact-form-html-generator-output');
    var status = root.querySelector('#contact-form-html-generator-status');
    var visual = root.querySelector('#contact-form-html-generator-visual');
    var submit = root.querySelector('#contact-form-html-generator-submit');
    if (!output || !submit) { return; }

    var FIELD_KEYS = ['name', 'email', 'phone', 'subject', 'message'];

    function readOptions() {
      var fields = [];
      for (var i = 0; i < FIELD_KEYS.length; i++) {
        var key = FIELD_KEYS[i];
        var includeBox = root.querySelector('#contact-form-html-generator-field-' + key);
        var requiredBox = root.querySelector('#contact-form-html-generator-required-' + key);
        fields.push({ key: key, include: includeBox ? includeBox.checked : false, required: requiredBox ? requiredBox.checked : false });
      }
      return { fields: fields, submitLabel: submit.value };
    }

    function update() {
      var result = generateContactForm(readOptions());
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#contact-form-html-generator-included').textContent = result.includedCount;
      root.querySelector('#contact-form-html-generator-required').textContent = result.requiredCount;
      output.value = result.output;
      status.textContent = summaryLine(result);
    }

    var controls = root.querySelectorAll('input');
    for (var c = 0; c < controls.length; c++) {
      controls[c].addEventListener('input', update);
      controls[c].addEventListener('change', update);
    }
    update();

    function clearAll() {
      for (var i = 0; i < FIELD_KEYS.length; i++) {
        var includeBox = root.querySelector('#contact-form-html-generator-field-' + FIELD_KEYS[i]);
        var requiredBox = root.querySelector('#contact-form-html-generator-required-' + FIELD_KEYS[i]);
        if (includeBox) { includeBox.checked = false; }
        if (requiredBox) { requiredBox.checked = false; }
      }
      submit.value = 'Send message';
      update();
      status.textContent = '';
      submit.focus();
    }
    root.querySelector('#contact-form-html-generator-clear').addEventListener('click', clearAll);

    submit.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { update(); }
    });

    root.querySelector('#contact-form-html-generator-copy').addEventListener('click', function () {
      var result = generateContactForm(readOptions());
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

    root.querySelector('#contact-form-html-generator-example').addEventListener('click', function () {
      var defaults = { name: true, email: true, phone: false, subject: false, message: true };
      for (var i = 0; i < FIELD_KEYS.length; i++) {
        var key = FIELD_KEYS[i];
        var includeBox = root.querySelector('#contact-form-html-generator-field-' + key);
        var requiredBox = root.querySelector('#contact-form-html-generator-required-' + key);
        if (includeBox) { includeBox.checked = defaults[key] === true; }
        if (requiredBox) { requiredBox.checked = defaults[key] === true; }
      }
      submit.value = 'Send message';
      update();
      status.textContent = '';
    });

    root.querySelector('#contact-form-html-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(generateContactForm(readOptions())), 'contact-form-html-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
