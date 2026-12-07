(function () {
  'use strict';

  function parseDateText(text) {
    var clean = String(text || '').trim();
    if (clean === '') { throw new Error('Type or pick a purchase date first.'); }
    var parts = clean.split('-');
    if (parts.length !== 3) { throw new Error('Use a valid purchase date in year month day form.'); }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isFinite(year) || !isFinite(month) || !isFinite(day)) { throw new Error('Use a valid purchase date.'); }
    var made = new Date(Date.UTC(year, month - 1, day));
    if (made.getUTCFullYear() !== year || made.getUTCMonth() !== month - 1 || made.getUTCDate() !== day) {
      throw new Error('Use a valid purchase date.');
    }
    return made;
  }

  function formatDateText(dateObj) {
    var y = dateObj.getUTCFullYear();
    var m = String(dateObj.getUTCMonth() + 1);
    var d = String(dateObj.getUTCDate());
    if (m.length < 2) { m = '0' + m; }
    if (d.length < 2) { d = '0' + d; }
    return y + '-' + m + '-' + d;
  }

  function todayText() {
    var now = new Date();
    return formatDateText(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
  }

  function daysBetween(first, second) {
    var ms = second.getTime() - first.getTime();
    return Math.round(ms / 86400000);
  }

  function calcExpiry(purchaseText, shelfLife, today) {
    var purchase = parseDateText(purchaseText);
    var shelf = Number(shelfLife);
    if (String(shelfLife || '').trim() === '' || !isFinite(shelf) || shelf <= 0 || Math.floor(shelf) !== shelf) {
      throw new Error('Type a whole number of shelf life days greater than 0.');
    }
    var expiry = new Date(purchase.getTime() + shelf * 86400000);
    var todayObj = parseDateText(today || todayText());
    var passed = daysBetween(purchase, todayObj);
    if (passed < 0) { passed = 0; }
    if (passed > shelf) { passed = shelf; }
    var left = shelf - passed;
    var untilExpiry = daysBetween(todayObj, expiry);
    var statusText;
    if (untilExpiry < 0) { statusText = 'Expired ' + Math.abs(untilExpiry) + ' days ago.'; }
    else if (untilExpiry === 0) { statusText = 'Expires today.'; }
    else if (untilExpiry === 1) { statusText = 'Expires in 1 day.'; }
    else { statusText = 'Expires in ' + untilExpiry + ' days.'; }
    return { expiry: formatDateText(expiry), shelfLife: shelf, daysPassed: passed, daysLeft: left, daysUntilExpiry: untilExpiry, status: statusText };
  }

  function expiryText(purchaseText, shelfLife, today) {
    var outcome = calcExpiry(purchaseText, shelfLife, today);
    var lines = [];
    lines.push('Purchase date: ' + String(purchaseText).trim() + '. Shelf life: ' + outcome.shelfLife + ' days.');
    lines.push('Expiry date: ' + outcome.expiry + '. ' + outcome.status);
    lines.push('Days passed: ' + outcome.daysPassed + '. Days left of shelf life: ' + outcome.daysLeft + '.');
    lines.push('This date is a guide, not a safety guarantee. Check food by look, smell and the advice on its pack before you eat it.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcExpiry: calcExpiry, expiryText: expiryText, formatDateText: formatDateText, daysBetween: daysBetween };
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
    var rows = [
      { label: 'Days passed', num: outcome.daysPassed, max: outcome.shelfLife },
      { label: 'Days left', num: outcome.daysLeft, max: outcome.shelfLife }
    ];
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'fet-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fet-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fet-chart-bar');
      pct = rows[i].max > 0 ? Math.round(rows[i].num / rows[i].max * 100) : 0;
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
    var root = document.querySelector('[data-tool-shell="food-expiry-tracker"]');
    if (!root) { return; }
    var purchase = root.querySelector('#fet-purchase');
    var shelf = root.querySelector('#fet-shelf');
    var result = root.querySelector('#fet-result');
    var error = root.querySelector('#fet-error');
    var status = root.querySelector('#fet-status');
    var chart = root.querySelector('#fet-chart');
    if (!purchase || !shelf || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcExpiry(purchase.value, shelf.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = expiryText(purchase.value, shelf.value);
      renderChart(chart, outcome);
      status.textContent = outcome.status;
    }

    function clearAll() {
      purchase.value = '';
      shelf.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      purchase.focus();
    }

    purchase.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    shelf.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fet-calc').addEventListener('click', calcNow);
    root.querySelector('#fet-clear').addEventListener('click', clearAll);
    root.querySelector('#fet-example').addEventListener('click', function () {
      purchase.value = '2026-12-01';
      shelf.value = '5';
      calcNow();
    });
    root.querySelector('#fet-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fet-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'food-expiry-tracker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
