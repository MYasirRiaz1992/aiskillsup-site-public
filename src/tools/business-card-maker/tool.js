(function () {
  'use strict';

  var CARD_WIDTH = 1050;
  var CARD_HEIGHT = 600;

  function trimText(input) {
    if (typeof input !== 'string') { return ''; }
    return input.replace(/^\s+|\s+$/g, '');
  }

  // Checks the card details. Returns an error message, or '' when all is fine.
  function validateBusinessCard(name, job, phone, email) {
    if (!trimText(name)) { return 'Enter your name first.'; }
    if (!trimText(job)) { return 'Enter your job title first.'; }
    if (!trimText(phone)) { return 'Enter your phone number first.'; }
    if (!trimText(email)) { return 'Enter your email first.'; }
    if (email.indexOf('@') < 1 || email.indexOf('.') < 0) { return 'Enter a valid email, for example name@example.com.'; }
    return '';
  }

  // Works out the text lines for the card: each line has its text, size, position and colour.
  function cardLines(name, job, phone, email) {
    var error = validateBusinessCard(name, job, phone, email);
    if (error) { throw new Error(error); }
    return [
      { text: trimText(name), size: 64, x: 60, y: 250, color: '#111827' },
      { text: trimText(job), size: 36, x: 60, y: 310, color: '#2563eb' },
      { text: 'Phone: ' + trimText(phone), size: 30, x: 60, y: 420, color: '#374151' },
      { text: 'Email: ' + trimText(email), size: 30, x: 60, y: 470, color: '#374151' }
    ];
  }

  function cardSummary(name, job, phone, email) {
    var lines = cardLines(name, job, phone, email);
    return 'Business card for ' + lines[0].text + ', ' + lines[1].text + '. ' + lines[2].text + '. ' + lines[3].text + '. Card size ' + CARD_WIDTH + ' by ' + CARD_HEIGHT + ' pixels.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trimText: trimText, validateBusinessCard: validateBusinessCard, cardLines: cardLines, cardSummary: cardSummary, CARD_WIDTH: CARD_WIDTH, CARD_HEIGHT: CARD_HEIGHT };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="business-card-maker"]');
    if (!root) { return; }
    var nameField = root.querySelector('#business-card-maker-name');
    var jobField = root.querySelector('#business-card-maker-job');
    var phoneField = root.querySelector('#business-card-maker-phone');
    var emailField = root.querySelector('#business-card-maker-email');
    var result = root.querySelector('#business-card-maker-result');
    var status = root.querySelector('#business-card-maker-status');
    var canvas = root.querySelector('#business-card-maker-canvas');
    if (!nameField || !jobField || !phoneField || !emailField || !result || !canvas) { return; }

    var lastSummary = '';

    function drawCard() {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(0, 0, CARD_WIDTH, 120);
      ctx.fillStyle = '#7c3aed';
      ctx.fillRect(0, 120, CARD_WIDTH, 12);
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, CARD_WIDTH - 2, CARD_HEIGHT - 2);
      var error = validateBusinessCard(nameField.value, jobField.value, phoneField.value, emailField.value);
      if (error) { return; }
      var lines = cardLines(nameField.value, jobField.value, phoneField.value, emailField.value);
      for (var i = 0; i < lines.length; i++) {
        ctx.fillStyle = lines[i].color;
        ctx.font = 'bold ' + lines[i].size + 'px Arial, sans-serif';
        if (i === 1) { ctx.font = lines[i].size + 'px Arial, sans-serif'; }
        ctx.fillText(lines[i].text, lines[i].x, lines[i].y);
      }
    }

    function build() {
      var error = validateBusinessCard(nameField.value, jobField.value, phoneField.value, emailField.value);
      drawCard();
      if (error) {
        result.textContent = error;
        lastSummary = '';
        return;
      }
      lastSummary = cardSummary(nameField.value, jobField.value, phoneField.value, emailField.value);
      result.textContent = lastSummary + ' Your details were used only in the browser and never sent anywhere.';
    }

    nameField.addEventListener('input', build);
    jobField.addEventListener('input', build);
    phoneField.addEventListener('input', build);
    emailField.addEventListener('input', build);

    root.querySelector('#business-card-maker-example').addEventListener('click', function () {
      nameField.value = 'Ayesha Khan';
      jobField.value = 'Customer Support Assistant';
      phoneField.value = '+92 300 1234567';
      emailField.value = 'ayesha@example.com';
      build();
      if (status) { status.textContent = 'Example loaded. A business card for Ayesha Khan is ready.'; }
    });

    root.querySelector('#business-card-maker-copy').addEventListener('click', function () {
      if (!lastSummary) { if (status) { status.textContent = 'Nothing to copy yet. Enter your name, job title, phone and email first.'; } return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummary).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastSummary;
      }
    });

    root.querySelector('#business-card-maker-download').addEventListener('click', function () {
      var error = validateBusinessCard(nameField.value, jobField.value, phoneField.value, emailField.value);
      if (error) { if (status) { status.textContent = error; } return; }
      drawCard();
      var pngDataUrl = canvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.setAttribute('href', pngDataUrl);
      link.setAttribute('download', 'business-card-maker-result.png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (status) { status.textContent = 'Business card downloaded as PNG.'; }
    });

    function clearAll() {
      nameField.value = '';
      jobField.value = '';
      phoneField.value = '';
      emailField.value = '';
      lastSummary = '';
      result.textContent = 'Enter your name, job title, phone and email to draw your business card.';
      if (status) { status.textContent = ''; }
      drawCard();
    }

    root.querySelector('#business-card-maker-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    build();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
