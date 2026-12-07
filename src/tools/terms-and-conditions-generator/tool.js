(function () {
  'use strict';

  var SECTION_TITLES = ['Acceptance', 'Use of the service', 'Content', 'Limits', 'Changes', 'Contact'];

  function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function looksLikeEmail(value) {
    if (typeof value !== 'string') { return false; }
    var at = value.indexOf('@');
    if (at < 1) { return false; }
    var dot = value.indexOf('.', at);
    return dot > at + 1 && dot < value.length - 1;
  }

  function buildTerms(data) {
    if (!data || !isNonEmptyString(data.name)) { return null; }
    if (isNonEmptyString(data.email) && !looksLikeEmail(data.email)) { return null; }
    var name = data.name.trim();
    var url = isNonEmptyString(data.url) ? data.url.trim() : name;
    var email = isNonEmptyString(data.email) ? data.email.trim() : 'the contact address shown on our website';
    var country = isNonEmptyString(data.country) ? data.country.trim() : 'the country where we operate';
    var date = isNonEmptyString(data.date) ? data.date.trim() : 'today';

    var lines = [];
    lines.push('Terms and Conditions for ' + name);
    lines.push('Website: ' + url);
    lines.push('Effective date: ' + date);
    lines.push('Governing law: ' + country);
    lines.push('');
    lines.push('1. Acceptance');
    lines.push('By using ' + name + ', you agree to these terms. If you do not agree, please do not use the service.');
    lines.push('You must be old enough to agree to terms in your country, or have a parent or guardian agree for you.');
    lines.push('');
    lines.push('2. Use of the service');
    lines.push('You may use ' + name + ' for your own lawful purposes. You must not use it to break the law, harm others, or try to damage the service.');
    lines.push('We may change, pause, or stop parts of the service at any time if we need to.');
    lines.push('');
    lines.push('3. Content');
    lines.push('The content on ' + name + ' belongs to us or to the people who shared it, unless we say otherwise.');
    lines.push('You may not copy, sell, or republish our content without permission. If you share content with us, you confirm that you have the right to share it.');
    lines.push('');
    lines.push('4. Limits');
    lines.push('We provide ' + name + ' as it is, without a promise that it will always work without errors or interruptions.');
    lines.push('We are not responsible for losses that come from using the service, as far as the law allows.');
    lines.push('');
    lines.push('5. Changes');
    lines.push('We may update these terms from time to time. When we do, we will change the effective date above.');
    lines.push('If you keep using the service after a change, it means you accept the new terms.');
    lines.push('');
    lines.push('6. Contact');
    lines.push('If you have a question about these terms, contact us at ' + email + '.');
    lines.push('These terms are governed by the laws of ' + country + '.');
    return { text: lines.join('\n'), sectionCount: SECTION_TITLES.length, sections: SECTION_TITLES.slice() };
  }

  function termsVisual(terms) {
    if (!terms || !isNonEmptyString(terms.text)) { return null; }
    var firstLines = terms.text.split('\n').slice(0, 6).join('\n');
    return {
      preview: firstLines,
      text: terms.sectionCount + ' sections generated'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildTerms: buildTerms, termsVisual: termsVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="terms-and-conditions-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#tc-name');
    var urlInput = root.querySelector('#tc-url');
    var emailInput = root.querySelector('#tc-email');
    var countryInput = root.querySelector('#tc-country');
    var dateInput = root.querySelector('#tc-date');
    var result = root.querySelector('#tc-result');
    var error = root.querySelector('#tc-error');
    var status = root.querySelector('#tc-status');
    var visualEmpty = root.querySelector('#tc-visual-empty');
    var visualContent = root.querySelector('#tc-visual-content');
    var visualText = root.querySelector('#tc-visual-text');
    var visualPreview = root.querySelector('#tc-visual-preview');
    if (!nameInput || !urlInput || !emailInput || !countryInput || !dateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualPreview) { return; }
    var lastTerms = null;

    function renderVisual(terms) {
      if (!terms) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        visualPreview.textContent = '';
        return;
      }
      var visual = termsVisual(terms);
      if (!visual) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = visual.text;
      visualPreview.textContent = visual.preview;
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      var terms = buildTerms({
        name: nameInput.value,
        url: urlInput.value,
        email: emailInput.value,
        country: countryInput.value,
        date: dateInput.value
      });
      if (!terms) {
        if (nameInput.value.trim() === '') {
          error.textContent = 'Enter your website or app name first.';
        } else {
          error.textContent = 'Check your contact email. It should look like name@example.com.';
        }
        result.textContent = '';
        lastTerms = null;
        renderVisual(null);
        return;
      }
      lastTerms = terms;
      result.textContent = 'Your terms are ready. They have ' + terms.sectionCount + ' sections: ' + terms.sections.join(', ') + '.';
      renderVisual(terms);
    }
    root.querySelector('#tc-generate').addEventListener('click', generate);

    function clearAll() {
      nameInput.value = '';
      urlInput.value = '';
      emailInput.value = '';
      countryInput.value = '';
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastTerms = null;
      renderVisual(null);
      nameInput.focus();
    }
    root.querySelector('#tc-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    nameInput.addEventListener('keydown', onKey);
    urlInput.addEventListener('keydown', onKey);
    emailInput.addEventListener('keydown', onKey);
    countryInput.addEventListener('keydown', onKey);
    dateInput.addEventListener('keydown', onKey);

    root.querySelector('#tc-example').addEventListener('click', function () {
      nameInput.value = 'My Example Blog';
      urlInput.value = 'https://example.com';
      emailInput.value = 'hello@example.com';
      countryInput.value = 'Pakistan';
      dateInput.value = '2026-12-06';
      generate();
    });
    root.querySelector('#tc-copy').addEventListener('click', function () {
      if (!lastTerms) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastTerms.text, status, 'Terms copied.');
    });
    root.querySelector('#tc-download').addEventListener('click', function () {
      if (!lastTerms) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastTerms.text + '\n', 'terms-and-conditions.txt');
      status.textContent = 'Terms downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
