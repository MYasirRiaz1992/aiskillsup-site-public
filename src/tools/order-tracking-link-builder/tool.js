(function () {
  'use strict';

  var PATTERNS = {
    usps: 'https://tools.usps.com/go/TrackConfirmAction?tLabels=',
    ups: 'https://www.ups.com/track?tracknum=',
    fedex: 'https://www.fedex.com/fedextrack/?trknbr=',
    dhl: 'https://www.dhl.com/en/express/tracking.html?AWB=',
    royalmail: 'https://www.royalmail.com/portal/rm/track?trackNumber='
  };

  var NAMES = {
    usps: 'USPS',
    ups: 'UPS',
    fedex: 'FedEx',
    dhl: 'DHL',
    royalmail: 'Royal Mail'
  };

  function buildLink(carrier, trackingNumber) {
    if (carrier === undefined || carrier === null) {
      throw new Error('Carrier is empty. Pick a carrier.');
    }
    var key = String(carrier).trim().toLowerCase();
    if (key === '') {
      throw new Error('Carrier is empty. Pick a carrier.');
    }
    var base = PATTERNS[key];
    if (!base) {
      throw new Error('Unknown carrier. Pick USPS, UPS, FedEx, DHL or Royal Mail.');
    }
    if (trackingNumber === undefined || trackingNumber === null) {
      throw new Error('Tracking number is empty. Type a tracking number.');
    }
    var clean = String(trackingNumber).replace(/\s+/g, '');
    if (clean === '') {
      throw new Error('Tracking number is empty. Type a tracking number.');
    }
    var link = base + encodeURIComponent(clean);
    return { carrier: NAMES[key], trackingNumber: clean, link: link };
  }

  function linkText(outcome) {
    var lines = [];
    lines.push('Tracking link for ' + outcome.carrier);
    lines.push('Tracking number: ' + outcome.trackingNumber);
    lines.push('Link: ' + outcome.link);
    lines.push('The link opens the carrier tracking page for this number.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Tracking number length', num: outcome.trackingNumber.length },
      { label: 'Link length', num: outcome.link.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildLink: buildLink, linkText: linkText, chartRows: chartRows };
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
      row.setAttribute('class', 'ot-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ot-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ot-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="order-tracking-link-builder"]');
    if (!root) { return; }
    var carrierInput = root.querySelector('#ot-carrier');
    var numberInput = root.querySelector('#ot-number');
    var result = root.querySelector('#ot-result');
    var error = root.querySelector('#ot-error');
    var status = root.querySelector('#ot-status');
    var chart = root.querySelector('#ot-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildLink(carrierInput.value, numberInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = linkText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Tracking link built.';
    }

    function clearAll() {
      carrierInput.value = 'usps';
      numberInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      numberInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ot-calc').addEventListener('click', calcNow);
    root.querySelector('#ot-clear').addEventListener('click', clearAll);
    root.querySelector('#ot-example').addEventListener('click', function () {
      carrierInput.value = 'ups';
      numberInput.value = '1Z999AA10123456784';
      calcNow();
    });
    root.querySelector('#ot-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ot-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'order-tracking-link-builder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
