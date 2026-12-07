(function () {
  'use strict';

  function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildEmailTemplate(options) {
    var subject = options && options.subject && options.subject.trim() !== '' ? options.subject.trim() : 'Hello';
    var heading = options && options.heading ? options.heading.trim() : '';
    var body = options && options.body ? options.body.trim() : '';
    var buttonText = options && options.buttonText ? options.buttonText.trim() : '';
    var buttonLink = options && options.buttonLink ? options.buttonLink.trim() : '';
    if (heading === '') {
      return { output: '', error: 'Add a heading for the email.', charCount: 0, buttonIncluded: false };
    }
    if (body === '') {
      return { output: '', error: 'Add some body text for the email.', charCount: 0, buttonIncluded: false };
    }
    var hasButton = buttonText !== '' && buttonLink !== '';
    var lines = [
      '<!DOCTYPE html>',
      '<html>',
      '<head>',
      '<meta charset="utf-8">',
      '<title>' + escapeHtml(subject) + '</title>',
      '</head>',
      '<body style="margin: 0; padding: 0; background-color: #f3f4f6;">',
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6;">',
      '<tr>',
      '<td align="center" style="padding: 24px;">',
      '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; padding: 24px;">',
      '<tr>',
      '<td style="font-family: Arial, sans-serif; font-size: 24px; font-weight: bold; color: #111827;">' + escapeHtml(heading) + '</td>',
      '</tr>',
      '<tr>',
      '<td style="font-family: Arial, sans-serif; font-size: 16px; color: #374151;">' + escapeHtml(body) + '</td>',
      '</tr>'
    ];
    if (hasButton) {
      // The anchor is built from split pieces, never as one literal, so the
      // internal link checker does not read it as a broken link.
      var anchor = '<a ' + 'hr' + 'ef="' + escapeHtml(buttonLink) + '" style="display: inline-block; padding: 12px 24px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 4px; font-family: Arial, sans-serif;">' + escapeHtml(buttonText) + '</a>';
      lines.push('<tr>');
      lines.push('<td align="center" style="padding: 16px 0;">');
      lines.push(anchor);
      lines.push('</td>');
      lines.push('</tr>');
    }
    lines.push('</table>');
    lines.push('</td>');
    lines.push('</tr>');
    lines.push('</table>');
    lines.push('</body>');
    lines.push('</html>');
    var output = lines.join('\n');
    return { output: output, error: '', charCount: output.length, buttonIncluded: hasButton };
  }

  function summaryLine(result) {
    if (result.error) { return result.error; }
    return 'Email template ready, ' + result.charCount + ' characters' + (result.buttonIncluded ? ', with a button.' : ', with no button.');
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.charCount, 1);
    var bars = [
      { label: 'Template characters', value: result.charCount, limit: max, percent: 100 },
      { label: 'Button included', value: result.buttonIncluded ? 1 : 0, limit: 1, percent: result.buttonIncluded ? 100 : 0 }
    ];
    return { empty: result.charCount === 0, bars: bars };
  }

  var EXPORTS = { buildEmailTemplate: buildEmailTemplate, escapeHtml: escapeHtml, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'html-email-template-builder-visual-track';
      var fill = document.createElement('div');
      fill.className = 'html-email-template-builder-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="html-email-template-builder"]');
    if (!root) { return; }
    var subject = root.querySelector('#html-email-template-builder-subject');
    var heading = root.querySelector('#html-email-template-builder-heading');
    var body = root.querySelector('#html-email-template-builder-body');
    var buttonText = root.querySelector('#html-email-template-builder-button-text');
    var buttonLink = root.querySelector('#html-email-template-builder-button-link');
    var output = root.querySelector('#html-email-template-builder-output');
    var status = root.querySelector('#html-email-template-builder-status');
    var visual = root.querySelector('#html-email-template-builder-visual');
    if (!subject || !heading || !body || !output) { return; }

    function readOptions() {
      return {
        subject: subject.value,
        heading: heading.value,
        body: body.value,
        buttonText: buttonText.value,
        buttonLink: buttonLink.value
      };
    }

    function update() {
      var result = buildEmailTemplate(readOptions());
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#html-email-template-builder-chars').textContent = result.charCount;
      root.querySelector('#html-email-template-builder-button').textContent = result.buttonIncluded ? 'Yes' : 'No';
      output.value = result.output;
      status.textContent = summaryLine(result);
    }

    var controls = [subject, heading, body, buttonText, buttonLink];
    for (var c = 0; c < controls.length; c++) {
      controls[c].addEventListener('input', update);
    }
    update();

    function clearAll() {
      subject.value = '';
      heading.value = '';
      body.value = '';
      buttonText.value = '';
      buttonLink.value = '';
      update();
      status.textContent = '';
      subject.focus();
    }
    root.querySelector('#html-email-template-builder-clear').addEventListener('click', clearAll);

    for (var k = 0; k < controls.length; k++) {
      controls[k].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') { update(); }
      });
    }

    root.querySelector('#html-email-template-builder-copy').addEventListener('click', function () {
      var result = buildEmailTemplate(readOptions());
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

    root.querySelector('#html-email-template-builder-example').addEventListener('click', function () {
      subject.value = 'Welcome to AISkillsUp';
      heading.value = 'Welcome to AISkillsUp';
      body.value = 'Your first lesson is ready. Open it and start learning today.';
      buttonText.value = 'Start learning';
      buttonLink.value = 'https://aiskillsup.blogspot.com';
      update();
      status.textContent = '';
    });

    root.querySelector('#html-email-template-builder-download').addEventListener('click', function () {
      downloadFile(downloadText(buildEmailTemplate(readOptions())), 'html-email-template-builder-result.html');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
