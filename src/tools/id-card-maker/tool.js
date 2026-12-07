(function () {
  'use strict';

  var CARD_WIDTH = 1000;
  var CARD_HEIGHT = 640;

  function trimText(value) {
    if (typeof value !== 'string') { return ''; }
    return value.replace(/^\s+|\s+$/g, '');
  }

  function cardValid(details) {
    if (!details) { return false; }
    return trimText(details.name) !== '' && trimText(details.role) !== '' && trimText(details.number) !== '' && trimText(details.organisation) !== '';
  }

  function cardLines(details) {
    var clean = {
      name: trimText(details.name),
      role: trimText(details.role),
      number: trimText(details.number),
      organisation: trimText(details.organisation)
    };
    return [
      { text: clean.organisation, size: 44, x: 48, y: 78, color: '#ffffff', weight: 'bold' },
      { text: clean.name, size: 64, x: 48, y: 240, color: '#1f2937', weight: 'bold' },
      { text: clean.role, size: 40, x: 48, y: 310, color: '#4b5563', weight: 'normal' },
      { text: 'ID NUMBER', size: 28, x: 48, y: 420, color: '#6b7280', weight: 'bold' },
      { text: clean.number, size: 48, x: 48, y: 480, color: '#1f2937', weight: 'bold' },
      { text: 'Made in your browser. Details never sent anywhere.', size: 24, x: 48, y: 600, color: '#6b7280', weight: 'normal' }
    ];
  }

  function cardText(details) {
    if (!details) { return ''; }
    var lines = [];
    var organisation = trimText(details.organisation);
    var name = trimText(details.name);
    var role = trimText(details.role);
    var number = trimText(details.number);
    if (organisation) { lines.push(organisation); }
    if (name) { lines.push(name); }
    if (role) { lines.push(role); }
    if (number) { lines.push('ID: ' + number); }
    return lines.join('\n');
  }

  function drawIdCard(canvas, details) {
    if (!canvas || !details) { return false; }
    var ctx = canvas.getContext('2d');
    if (!ctx) { return false; }
    canvas.width = CARD_WIDTH;
    canvas.height = CARD_HEIGHT;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, 0, CARD_WIDTH, 120);
    ctx.fillStyle = '#7c3aed';
    ctx.fillRect(0, 120, CARD_WIDTH, 8);
    var lines = cardLines(details);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      ctx.font = line.weight + ' ' + line.size + 'px sans-serif';
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, line.x, line.y);
    }
    ctx.fillStyle = '#d1d5db';
    ctx.fillRect(48, 350, CARD_WIDTH - 96, 2);
    return true;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trimText: trimText, cardValid: cardValid, cardLines: cardLines, cardText: cardText, drawIdCard: drawIdCard, cardWidth: CARD_WIDTH, cardHeight: CARD_HEIGHT };
  }

  if (typeof document === 'undefined') { return; }

  function downloadPng(canvas, filename) {
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) { return; }
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 'image/png');
    } else {
      var dataUrl = canvas.toDataURL('image/png');
      var link2 = document.createElement('a');
      link2.setAttribute('href', dataUrl);
      link2.setAttribute('download', filename);
      document.body.appendChild(link2);
      link2.click();
      document.body.removeChild(link2);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="id-card-maker"]');
    if (!root) { return; }
    var nameField = root.querySelector('#id-card-maker-name');
    var roleField = root.querySelector('#id-card-maker-role');
    var numberField = root.querySelector('#id-card-maker-number');
    var organisationField = root.querySelector('#id-card-maker-organisation');
    var canvas = root.querySelector('#id-card-maker-canvas');
    var result = root.querySelector('#id-card-maker-result');
    var status = root.querySelector('#id-card-maker-status');
    if (!nameField || !canvas || !result) { return; }

    var lastText = '';

    function readDetails() {
      return {
        name: nameField.value,
        role: roleField.value,
        number: numberField.value,
        organisation: organisationField.value
      };
    }

    function compute() {
      var details = readDetails();
      if (!cardValid(details)) {
        result.textContent = 'Type all four details first: name, role, ID number and organisation. The card draws when every box has something in it.';
        lastText = '';
        var ctx = canvas.getContext('2d');
        if (ctx) { ctx.clearRect(0, 0, canvas.width, canvas.height); }
        return;
      }
      drawIdCard(canvas, details);
      lastText = cardText(details);
      result.textContent = lastText;
    }

    function loadExample() {
      nameField.value = 'Aisha Khan';
      roleField.value = 'Teacher';
      numberField.value = 'EMP-1024';
      organisationField.value = 'AISkillsUp Academy';
      compute();
      if (status) { status.textContent = 'Example loaded. ID card for Aisha Khan is drawn.'; }
    }

    function clearAll() {
      nameField.value = '';
      roleField.value = '';
      numberField.value = '';
      organisationField.value = '';
      lastText = '';
      result.textContent = 'Type the card details to draw an ID card.';
      if (status) { status.textContent = ''; }
      var ctx = canvas.getContext('2d');
      if (ctx) { ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }

    nameField.addEventListener('input', compute);
    roleField.addEventListener('input', compute);
    numberField.addEventListener('input', compute);
    organisationField.addEventListener('input', compute);

    root.querySelector('#id-card-maker-example').addEventListener('click', loadExample);

    root.querySelector('#id-card-maker-copy').addEventListener('click', function () {
      var line = lastText || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#id-card-maker-download').addEventListener('click', function () {
      if (!cardValid(readDetails())) {
        if (status) { status.textContent = 'Type all four details first, then download the card.'; }
        return;
      }
      downloadPng(canvas, 'id-card-maker-card.png');
      if (status) { status.textContent = 'Card downloaded as a PNG image.'; }
    });

    root.querySelector('#id-card-maker-clear').addEventListener('click', clearAll);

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
