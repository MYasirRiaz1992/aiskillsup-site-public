(function () {
  'use strict';

  function buildSignature(nameText, titleText, companyText, phoneText, emailText, websiteText) {
    var name = String(nameText || '').trim();
    if (name === '') {
      throw new Error('Type your name first.');
    }
    var email = String(emailText || '').trim();
    if (email !== '' && email.indexOf('@') === -1) {
      throw new Error('Email must contain @, for example ayesha@example.com.');
    }
    return {
      name: name,
      title: String(titleText || '').trim(),
      company: String(companyText || '').trim(),
      phone: String(phoneText || '').trim(),
      email: email,
      website: String(websiteText || '').trim()
    };
  }

  function signatureText(outcome) {
    var lines = [];
    lines.push(outcome.name);
    if (outcome.title !== '') { lines.push(outcome.title); }
    if (outcome.company !== '') { lines.push(outcome.company); }
    if (outcome.phone !== '') { lines.push('Phone: ' + outcome.phone); }
    if (outcome.email !== '') { lines.push('Email: ' + outcome.email); }
    if (outcome.website !== '') { lines.push('Website: ' + outcome.website); }
    return lines.join('\n');
  }

  function signaturePreviewLines(outcome) {
    return signatureText(outcome).split('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildSignature: buildSignature, signatureText: signatureText, signaturePreviewLines: signaturePreviewLines };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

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

  function renderChart(chartEl, outcome) {
    var previewLines = signaturePreviewLines(outcome);
    var i;
    var preview = document.createElement('div');
    preview.setAttribute('class', 'esg-signature-preview');
    var nameLine = document.createElement('div');
    nameLine.setAttribute('class', 'esg-signature-name');
    nameLine.textContent = previewLines[0];
    preview.appendChild(nameLine);
    for (i = 1; i < previewLines.length; i++) {
      var line = document.createElement('div');
      line.textContent = previewLines[i];
      preview.appendChild(line);
    }
    chartEl.textContent = '';
    chartEl.appendChild(preview);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="email-signature-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#esg-name');
    var titleInput = root.querySelector('#esg-title');
    var companyInput = root.querySelector('#esg-company');
    var phoneInput = root.querySelector('#esg-phone');
    var emailInput = root.querySelector('#esg-email');
    var websiteInput = root.querySelector('#esg-website');
    var result = root.querySelector('#esg-result');
    var error = root.querySelector('#esg-error');
    var status = root.querySelector('#esg-status');
    var chart = root.querySelector('#esg-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildSignature(nameInput.value, titleInput.value, companyInput.value, phoneInput.value, emailInput.value, websiteInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = signatureText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Email signature built.';
    }

    function clearAll() {
      nameInput.value = '';
      titleInput.value = '';
      companyInput.value = '';
      phoneInput.value = '';
      emailInput.value = '';
      websiteInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      nameInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#esg-calc').addEventListener('click', calcNow);
    root.querySelector('#esg-clear').addEventListener('click', clearAll);
    root.querySelector('#esg-example').addEventListener('click', function () {
      nameInput.value = 'Ayesha Khan';
      titleInput.value = 'Marketing Manager';
      companyInput.value = 'AISkillsUp Academy';
      phoneInput.value = '+92 300 1234567';
      emailInput.value = 'ayesha@example.com';
      websiteInput.value = 'www.example.com';
      calcNow();
    });
    root.querySelector('#esg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#esg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'email-signature-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
