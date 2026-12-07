(function () {
  'use strict';

  function trimText(value) {
    if (typeof value !== 'string') { return ''; }
    return value.replace(/^\s+|\s+$/g, '');
  }

  function contactLine(phone, email) {
    var parts = [];
    var cleanPhone = trimText(phone);
    var cleanEmail = trimText(email);
    if (cleanPhone) { parts.push('Phone: ' + cleanPhone); }
    if (cleanEmail) { parts.push('Email: ' + cleanEmail); }
    return parts.join(' | ');
  }

  function letterheadValid(details) {
    if (!details) { return false; }
    return trimText(details.name) !== '';
  }

  function buildLetterhead(details) {
    if (!details) { return ''; }
    var name = trimText(details.name);
    if (!name) { return ''; }
    var lines = [name.toUpperCase()];
    var address = trimText(details.address);
    if (address) { lines.push(address); }
    var contact = contactLine(details.phone, details.email);
    if (contact) { lines.push(contact); }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trimText: trimText, contactLine: contactLine, letterheadValid: letterheadValid, buildLetterhead: buildLetterhead };
  }

  if (typeof document === 'undefined') { return; }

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

  function init() {
    var root = document.querySelector('[data-tool-shell="letterhead-generator"]');
    if (!root) { return; }
    var nameField = root.querySelector('#letterhead-generator-name');
    var addressField = root.querySelector('#letterhead-generator-address');
    var phoneField = root.querySelector('#letterhead-generator-phone');
    var emailField = root.querySelector('#letterhead-generator-email');
    var result = root.querySelector('#letterhead-generator-result');
    var status = root.querySelector('#letterhead-generator-status');
    var visual = root.querySelector('#letterhead-generator-visual');
    if (!nameField || !result) { return; }

    var lastText = '';

    function readDetails() {
      return {
        name: nameField.value,
        address: addressField.value,
        phone: phoneField.value,
        email: emailField.value
      };
    }

    function renderVisual(details) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!letterheadValid(details)) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type your details to see the letterhead preview.';
        visual.appendChild(emptyLine);
        return;
      }
      var nameLine = document.createElement('p');
      nameLine.className = 'letterhead-generator-preview-name';
      nameLine.textContent = trimText(details.name).toUpperCase();
      visual.appendChild(nameLine);
      var address = trimText(details.address);
      if (address) {
        var addressLine = document.createElement('p');
        addressLine.className = 'letterhead-generator-preview-line';
        addressLine.textContent = address;
        visual.appendChild(addressLine);
      }
      var contact = contactLine(details.phone, details.email);
      if (contact) {
        var contactLineEl = document.createElement('p');
        contactLineEl.className = 'letterhead-generator-preview-line';
        contactLineEl.textContent = contact;
        visual.appendChild(contactLineEl);
      }
      var note = document.createElement('p');
      note.className = 'letterhead-generator-preview-note';
      note.textContent = 'Your details are used only in this browser and never sent anywhere.';
      visual.appendChild(note);
    }

    function compute() {
      var details = readDetails();
      if (!letterheadValid(details)) {
        result.textContent = 'Type a name or company first, for example Aisha Khan. The address, phone and email are optional.';
        lastText = '';
        renderVisual(details);
        return;
      }
      lastText = buildLetterhead(details);
      result.textContent = lastText;
      renderVisual(details);
    }

    function loadExample() {
      nameField.value = 'Aisha Khan';
      addressField.value = '12 Garden Road, Lahore';
      phoneField.value = '0300 1234567';
      emailField.value = 'aisha@example.com';
      compute();
      if (status) { status.textContent = 'Example loaded. Aisha Khan letterhead is ready.'; }
    }

    function clearAll() {
      nameField.value = '';
      addressField.value = '';
      phoneField.value = '';
      emailField.value = '';
      lastText = '';
      result.textContent = 'Type a name or company to build a letterhead header.';
      if (status) { status.textContent = ''; }
      renderVisual({ name: '', address: '', phone: '', email: '' });
    }

    nameField.addEventListener('input', compute);
    addressField.addEventListener('input', compute);
    phoneField.addEventListener('input', compute);
    emailField.addEventListener('input', compute);

    root.querySelector('#letterhead-generator-example').addEventListener('click', loadExample);

    root.querySelector('#letterhead-generator-copy').addEventListener('click', function () {
      var line = lastText || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#letterhead-generator-download').addEventListener('click', function () {
      var line = lastText || result.textContent;
      downloadFile(line + '\n', 'letterhead-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#letterhead-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    compute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
