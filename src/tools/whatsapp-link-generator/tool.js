(function () {
  'use strict';

  function cleanPhone(phoneText) {
    var raw = String(phoneText || '').trim();
    if (raw === '') {
      throw new Error('Phone number is empty. Type a phone number.');
    }
    var digits = raw.replace(/[^0-9]/g, '');
    if (digits.length < 7) {
      throw new Error('Phone number must have at least 7 digits.');
    }
    return digits;
  }

  function buildLink(phoneText, messageText) {
    var phone = cleanPhone(phoneText);
    var message = String(messageText || '').trim();
    var link = 'https://wa.me/' + phone;
    if (message !== '') {
      link += '?text=' + encodeURIComponent(message);
    }
    return link;
  }

  function buildOutcome(phoneText, messageText) {
    var phone = cleanPhone(phoneText);
    var message = String(messageText || '').trim();
    return { phone: phone, message: message, link: buildLink(phoneText, messageText) };
  }

  function whatsappText(outcome) {
    var lines = [];
    lines.push('WhatsApp link');
    lines.push('Phone: ' + outcome.phone);
    if (outcome.message !== '') {
      lines.push('Message: ' + outcome.message);
    }
    lines.push('Link: ' + outcome.link);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Phone digits', num: outcome.phone.length },
      { label: 'Message characters', num: outcome.message.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildLink: buildLink, buildOutcome: buildOutcome, whatsappText: whatsappText, chartRows: chartRows, cleanPhone: cleanPhone };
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
      row.setAttribute('class', 'wl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="whatsapp-link-generator"]');
    if (!root) { return; }
    var phone = root.querySelector('#wl-phone');
    var message = root.querySelector('#wl-message');
    var result = root.querySelector('#wl-result');
    var error = root.querySelector('#wl-error');
    var status = root.querySelector('#wl-status');
    var chart = root.querySelector('#wl-chart');
    var openLink = root.querySelector('#wl-open');
    if (!result || !error || !status || !chart || !openLink) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildOutcome(phone.value, message.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        openLink.removeAttribute('href');
        return;
      }
      result.textContent = whatsappText(outcome);
      openLink.setAttribute('href', outcome.link);
      renderChart(chart, outcome);
      status.textContent = 'WhatsApp link built.';
    }

    function clearAll() {
      phone.value = '';
      message.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      openLink.removeAttribute('href');
      phone.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wl-calc').addEventListener('click', calcNow);
    root.querySelector('#wl-clear').addEventListener('click', clearAll);
    root.querySelector('#wl-example').addEventListener('click', function () {
      phone.value = '923001234567';
      message.value = 'Hello';
      calcNow();
    });
    root.querySelector('#wl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'whatsapp-link-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
