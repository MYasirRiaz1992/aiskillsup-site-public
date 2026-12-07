(function () {
  'use strict';

  function wordCount(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function testSubject(subjectText) {
    var text = String(subjectText || '').trim();
    if (text === '') {
      throw new Error('Subject line is empty. Type a subject line.');
    }
    var length = text.length;
    var advice;
    if (length < 30) {
      advice = 'Short. Add a few more words so readers know what the email is about.';
    } else if (length <= 60) {
      advice = 'Good length. This subject line fits well in most inboxes.';
    } else {
      advice = 'Too long. It may get cut off in the inbox, so shorten it.';
    }
    return { text: text, length: length, advice: advice, wordTotal: wordCount(text) };
  }

  function subjectText(outcome) {
    var lines = [];
    lines.push('Email subject line');
    lines.push('Subject: ' + outcome.text);
    lines.push('Length: ' + outcome.length + ' characters');
    lines.push('Words: ' + outcome.wordTotal);
    lines.push('Advice: ' + outcome.advice);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Characters', num: outcome.length },
      { label: 'Words', num: outcome.wordTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { testSubject: testSubject, wordCount: wordCount, subjectText: subjectText, chartRows: chartRows };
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
      row.setAttribute('class', 'es-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'es-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'es-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="email-subject-line-tester"]');
    if (!root) { return; }
    var subject = root.querySelector('#es-subject');
    var result = root.querySelector('#es-result');
    var error = root.querySelector('#es-error');
    var status = root.querySelector('#es-status');
    var chart = root.querySelector('#es-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = testSubject(subject.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = subjectText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Subject line tested.';
    }

    function clearAll() {
      subject.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      subject.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#es-calc').addEventListener('click', calcNow);
    root.querySelector('#es-clear').addEventListener('click', clearAll);
    root.querySelector('#es-example').addEventListener('click', function () {
      subject.value = 'How to Learn Python in 30 Days';
      calcNow();
    });
    root.querySelector('#es-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#es-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'email-subject-line-tester-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
