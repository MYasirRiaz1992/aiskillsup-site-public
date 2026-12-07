(function () {
  'use strict';

  function splitLines(text) {
    var raw = String(text || '');
    var parts = raw.split('\n');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var line = parts[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function wordCount(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function buildNewsletter(title, sectionsText) {
    var name = String(title || '').trim();
    if (name === '') {
      throw new Error('Title is empty. Type a newsletter title.');
    }
    var sections = splitLines(sectionsText);
    if (sections.length === 0) {
      throw new Error('Sections are empty. Type at least one section, one per line.');
    }
    var words = wordCount(name) + wordCount(sections.join(' '));
    return { title: name, sections: sections, sectionTotal: sections.length, wordTotal: words };
  }

  function newsletterText(outcome) {
    var lines = [];
    lines.push('Newsletter template');
    lines.push('Title: ' + outcome.title);
    lines.push('');
    lines.push('Sections:');
    var i;
    for (i = 0; i < outcome.sections.length; i++) {
      lines.push((i + 1) + '. ' + outcome.sections[i]);
    }
    lines.push('');
    lines.push('Total sections: ' + outcome.sectionTotal);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Sections', num: outcome.sectionTotal },
      { label: 'Words', num: outcome.wordTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildNewsletter: buildNewsletter, newsletterText: newsletterText, chartRows: chartRows, wordCount: wordCount };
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
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'nt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'nt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'nt-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="newsletter-template-generator"]');
    if (!root) { return; }
    var title = root.querySelector('#nt-title');
    var sections = root.querySelector('#nt-sections');
    var result = root.querySelector('#nt-result');
    var error = root.querySelector('#nt-error');
    var status = root.querySelector('#nt-status');
    var chart = root.querySelector('#nt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildNewsletter(title.value, sections.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = newsletterText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Newsletter template built.';
    }

    function clearAll() {
      title.value = '';
      sections.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      title.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#nt-calc').addEventListener('click', calcNow);
    root.querySelector('#nt-clear').addEventListener('click', clearAll);
    root.querySelector('#nt-example').addEventListener('click', function () {
      title.value = 'Python Weekly';
      sections.value = 'Welcome\nMain story\nTip of the week\nFooter';
      calcNow();
    });
    root.querySelector('#nt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#nt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'newsletter-template-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
