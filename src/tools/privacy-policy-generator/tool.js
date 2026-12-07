(function () {
  'use strict';

  var SECTION_TITLES = ['What we collect', 'How we use it', 'Cookies', 'Your rights', 'Contact'];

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

  function collectListText(collected) {
    if (!collected || collected.length === 0) {
      return 'We do not collect personal information from our visitors.';
    }
    var parts = [];
    var i;
    for (i = 0; i < collected.length; i++) {
      if (collected[i] === 'name') { parts.push('your name'); }
      if (collected[i] === 'email') { parts.push('your email address'); }
      if (collected[i] === 'cookies') { parts.push('cookie data'); }
      if (collected[i] === 'analytics') { parts.push('anonymous analytics data about how you use the site'); }
    }
    if (parts.length === 0) {
      return 'We do not collect personal information from our visitors.';
    }
    if (parts.length === 1) { return 'We collect ' + parts[0] + '.'; }
    var last = parts.pop();
    return 'We collect ' + parts.join(', ') + ' and ' + last + '.';
  }

  function buildPrivacyPolicy(data) {
    if (!data || !isNonEmptyString(data.name)) { return null; }
    if (isNonEmptyString(data.email) && !looksLikeEmail(data.email)) { return null; }
    var name = data.name.trim();
    var url = isNonEmptyString(data.url) ? data.url.trim() : name;
    var email = isNonEmptyString(data.email) ? data.email.trim() : 'the contact address shown on our website';
    var date = isNonEmptyString(data.date) ? data.date.trim() : 'today';
    var collected = data.collected || [];
    var usesCookies = collected.indexOf('cookies') !== -1;
    var usesAnalytics = collected.indexOf('analytics') !== -1;

    var lines = [];
    lines.push('Privacy Policy for ' + name);
    lines.push('Website: ' + url);
    lines.push('Effective date: ' + date);
    lines.push('');
    lines.push('1. What we collect');
    lines.push(collectListText(collected));
    lines.push('We only collect what we need to run the service and answer your messages.');
    lines.push('');
    lines.push('2. How we use it');
    lines.push('We use the information we collect to run ' + name + ', improve it, and reply to you when you contact us.');
    lines.push('We do not sell your personal information to anyone.');
    lines.push('');
    lines.push('3. Cookies');
    if (usesCookies) {
      lines.push('We use cookies to remember your choices and to keep the site working well. You can turn cookies off in your browser settings, but some parts of the site may not work as well.');
    } else {
      lines.push('We do not use cookies that track you. If that changes, we will update this policy.');
    }
    if (usesAnalytics) {
      lines.push('We use analytics to see which pages people visit, so we can make the site better. Analytics data does not identify you by name.');
    }
    lines.push('');
    lines.push('4. Your rights');
    lines.push('You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. To do that, contact us at ' + email + '.');
    lines.push('We will answer your request as soon as we can.');
    lines.push('');
    lines.push('5. Contact');
    lines.push('If you have a question about this policy, contact us at ' + email + '.');
    return { text: lines.join('\n'), sectionCount: SECTION_TITLES.length, sections: SECTION_TITLES.slice() };
  }

  function privacyVisual(policy) {
    if (!policy || !isNonEmptyString(policy.text)) { return null; }
    var firstLines = policy.text.split('\n').slice(0, 6).join('\n');
    return {
      preview: firstLines,
      text: policy.sectionCount + ' sections generated'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildPrivacyPolicy: buildPrivacyPolicy, privacyVisual: privacyVisual, collectListText: collectListText };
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
    var root = document.querySelector('[data-tool-shell="privacy-policy-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#pp-name');
    var urlInput = root.querySelector('#pp-url');
    var emailInput = root.querySelector('#pp-email');
    var collectName = root.querySelector('#pp-collect-name');
    var collectEmail = root.querySelector('#pp-collect-email');
    var collectCookies = root.querySelector('#pp-collect-cookies');
    var collectAnalytics = root.querySelector('#pp-collect-analytics');
    var dateInput = root.querySelector('#pp-date');
    var result = root.querySelector('#pp-result');
    var error = root.querySelector('#pp-error');
    var status = root.querySelector('#pp-status');
    var visualEmpty = root.querySelector('#pp-visual-empty');
    var visualContent = root.querySelector('#pp-visual-content');
    var visualText = root.querySelector('#pp-visual-text');
    var visualPreview = root.querySelector('#pp-visual-preview');
    if (!nameInput || !urlInput || !emailInput || !collectName || !collectEmail || !collectCookies || !collectAnalytics || !dateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualPreview) { return; }
    var lastPolicy = null;

    function renderVisual(policy) {
      if (!policy) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        visualPreview.textContent = '';
        return;
      }
      var visual = privacyVisual(policy);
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
      var collected = [];
      if (collectName.checked) { collected.push('name'); }
      if (collectEmail.checked) { collected.push('email'); }
      if (collectCookies.checked) { collected.push('cookies'); }
      if (collectAnalytics.checked) { collected.push('analytics'); }
      var policy = buildPrivacyPolicy({
        name: nameInput.value,
        url: urlInput.value,
        email: emailInput.value,
        collected: collected,
        date: dateInput.value
      });
      if (!policy) {
        if (nameInput.value.trim() === '') {
          error.textContent = 'Enter your website or app name first.';
        } else {
          error.textContent = 'Check your contact email. It should look like name@example.com.';
        }
        result.textContent = '';
        lastPolicy = null;
        renderVisual(null);
        return;
      }
      lastPolicy = policy;
      result.textContent = 'Your privacy policy is ready. It has ' + policy.sectionCount + ' sections: ' + policy.sections.join(', ') + '.';
      renderVisual(policy);
    }
    root.querySelector('#pp-generate').addEventListener('click', generate);

    function clearAll() {
      nameInput.value = '';
      urlInput.value = '';
      emailInput.value = '';
      collectName.checked = false;
      collectEmail.checked = false;
      collectCookies.checked = false;
      collectAnalytics.checked = false;
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastPolicy = null;
      renderVisual(null);
      nameInput.focus();
    }
    root.querySelector('#pp-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    nameInput.addEventListener('keydown', onKey);
    urlInput.addEventListener('keydown', onKey);
    emailInput.addEventListener('keydown', onKey);
    dateInput.addEventListener('keydown', onKey);

    root.querySelector('#pp-example').addEventListener('click', function () {
      nameInput.value = 'My Example Blog';
      urlInput.value = 'https://example.com';
      emailInput.value = 'hello@example.com';
      collectName.checked = true;
      collectEmail.checked = true;
      collectCookies.checked = true;
      collectAnalytics.checked = true;
      dateInput.value = '2026-12-06';
      generate();
    });
    root.querySelector('#pp-copy').addEventListener('click', function () {
      if (!lastPolicy) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastPolicy.text, status, 'Policy copied.');
    });
    root.querySelector('#pp-download').addEventListener('click', function () {
      if (!lastPolicy) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastPolicy.text + '\n', 'privacy-policy.txt');
      status.textContent = 'Policy downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
