(function () {
  'use strict';

  function parseIpv4(text) {
    var clean = String(text || '').trim();
    var parts = clean.split('.');
    var i;
    var num;
    if (parts.length !== 4) {
      throw new Error('Type a valid IPv4 address, for example 192.168.1.1.');
    }
    for (i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) {
        throw new Error('Type a valid IPv4 address, for example 192.168.1.1.');
      }
      num = parseInt(parts[i], 10);
      if (num < 0 || num > 255) {
        throw new Error('Type a valid IPv4 address, for example 192.168.1.1.');
      }
      parts[i] = num;
    }
    return parts;
  }

  function ipToInt(octets) {
    return ((octets[0] * 256 + octets[1]) * 256 + octets[2]) * 256 + octets[3];
  }

  function intToIpv4(num) {
    var a = Math.floor(num / 16777216) % 256;
    var b = Math.floor(num / 65536) % 256;
    var c = Math.floor(num / 256) % 256;
    var d = num % 256;
    return a + '.' + b + '.' + c + '.' + d;
  }

  function rangeInfo(startText, endText) {
    var startOctets = parseIpv4(startText);
    var endOctets = parseIpv4(endText);
    var startNum = ipToInt(startOctets);
    var endNum = ipToInt(endOctets);
    if (startNum > endNum) {
      throw new Error('The start address must not come after the end address. Type a start address that is the same as or before the end address.');
    }
    return {
      start: intToIpv4(startNum),
      end: intToIpv4(endNum),
      total: endNum - startNum + 1
    };
  }

  function rangeText(startText, endText) {
    var info = rangeInfo(startText, endText);
    var lines = [];
    lines.push('Start address: ' + info.start);
    lines.push('End address: ' + info.end);
    lines.push('Total addresses: ' + info.total);
    if (info.total === 1) {
      lines.push('The range holds a single address.');
    } else {
      lines.push('The range holds ' + info.total + ' addresses, from the start address to the end address.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseIpv4: parseIpv4, ipToInt: ipToInt, intToIpv4: intToIpv4, rangeInfo: rangeInfo, rangeText: rangeText };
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

  function renderChart(chartEl, info) {
    var rows = [
      { label: 'Total addresses', num: info.total, max: info.total },
      { label: 'Start address', num: 1, max: info.total },
      { label: 'End address', num: 1, max: info.total }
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
      row.setAttribute('class', 'rg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="ip-range-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#rg-start');
    var endInput = root.querySelector('#rg-end');
    var result = root.querySelector('#rg-result');
    var error = root.querySelector('#rg-error');
    var status = root.querySelector('#rg-status');
    var chart = root.querySelector('#rg-chart');
    if (!startInput || !endInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var info;
      try {
        info = rangeInfo(startInput.value, endInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = rangeText(startInput.value, endInput.value);
      renderChart(chart, info);
      status.textContent = 'Range counted.';
    }

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      startInput.focus();
    }

    startInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    endInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rg-calc').addEventListener('click', calcNow);
    root.querySelector('#rg-clear').addEventListener('click', clearAll);
    root.querySelector('#rg-example').addEventListener('click', function () {
      startInput.value = '192.168.1.1';
      endInput.value = '192.168.1.10';
      calcNow();
    });
    root.querySelector('#rg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ip-range-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
