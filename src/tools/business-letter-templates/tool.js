(function () {
  'use strict';

  function wordCount(text) {
    var trimmed = String(text || '').trim();
    if (trimmed === '') { return 0; }
    return trimmed.split(/\s+/).length;
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something for it.');
    }
    return raw;
  }

  function buildBusinessLetter(senderText, recipientText, dateText, subjectText, bodyText) {
    var sender = readText(senderText, 'Sender');
    var recipient = readText(recipientText, 'Recipient');
    var date = readText(dateText, 'Date');
    var subject = readText(subjectText, 'Subject');
    var body = readText(bodyText, 'Body');
    var counts = [
      { label: 'Sender', num: wordCount(sender) },
      { label: 'Recipient', num: wordCount(recipient) },
      { label: 'Subject', num: wordCount(subject) },
      { label: 'Body', num: wordCount(body) }
    ];
    return { sender: sender, recipient: recipient, date: date, subject: subject, body: body, wordCounts: counts };
  }

  function businessLetterText(outcome) {
    var lines = [];
    lines.push('Business Letter');
    lines.push('From: ' + outcome.sender);
    lines.push('To: ' + outcome.recipient);
    lines.push('Date: ' + outcome.date);
    lines.push('Subject: ' + outcome.subject);
    lines.push('');
    lines.push(outcome.body);
    lines.push('');
    lines.push('Yours faithfully,');
    lines.push(outcome.sender);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return outcome.wordCounts;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBusinessLetter: buildBusinessLetter, businessLetterText: businessLetterText, chartRows: chartRows, wordCount: wordCount };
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
      row.setAttribute('class', 'bl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' words';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="business-letter-templates"]');
    if (!root) { return; }
    var sender = root.querySelector('#bl-sender');
    var recipient = root.querySelector('#bl-recipient');
    var date = root.querySelector('#bl-date');
    var subject = root.querySelector('#bl-subject');
    var body = root.querySelector('#bl-body');
    var result = root.querySelector('#bl-result');
    var error = root.querySelector('#bl-error');
    var status = root.querySelector('#bl-status');
    var chart = root.querySelector('#bl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildBusinessLetter(sender.value, recipient.value, date.value, subject.value, body.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = businessLetterText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Business letter generated.';
    }

    function clearAll() {
      sender.value = '';
      recipient.value = '';
      date.value = '';
      subject.value = '';
      body.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      sender.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bl-calc').addEventListener('click', calcNow);
    root.querySelector('#bl-clear').addEventListener('click', clearAll);
    root.querySelector('#bl-example').addEventListener('click', function () {
      sender.value = 'Ali Khan, Manager, ABC Trading';
      recipient.value = 'Sara Ahmed, ABC Supplies';
      date.value = '2026-12-06';
      subject.value = 'Order of office supplies';
      body.value = 'Dear Sara, Please send us 20 boxes of A4 paper and 10 pens. We need them by next week. Thank you.';
      calcNow();
    });
    root.querySelector('#bl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'business-letter-templates-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
