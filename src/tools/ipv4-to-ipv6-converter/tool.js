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

  function hexPair(num) {
    var h = num.toString(16);
    return h.length < 2 ? '0' + h : h;
  }

  function ipv4ToIpv6(ipText) {
    var octets = parseIpv4(ipText);
    var clean = octets.join('.');
    return '::ffff:' + clean;
  }

  function ipv4ToIpv6Full(ipText) {
    var octets = parseIpv4(ipText);
    var first = hexPair(octets[0]) + hexPair(octets[1]);
    var second = hexPair(octets[2]) + hexPair(octets[3]);
    return '::ffff:' + first + ':' + second;
  }

  function convertText(ipText) {
    var mapped = ipv4ToIpv6(ipText);
    var full = ipv4ToIpv6Full(ipText);
    var lines = [];
    lines.push('IPv4 address: ' + parseIpv4(ipText).join('.'));
    lines.push('IPv6 mapped address: ' + mapped);
    lines.push('IPv6 full form: ' + full);
    lines.push('The mapped form keeps the IPv4 address at the end, so it is easy to read and to check.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseIpv4: parseIpv4, ipv4ToIpv6: ipv4ToIpv6, ipv4ToIpv6Full: ipv4ToIpv6Full, convertText: convertText };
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

  function renderChart(chartEl, octets) {
    var rows = [];
    var i;
    for (i = 0; i < 4; i++) {
      rows.push({ label: 'Octet ' + (i + 1), num: octets[i], max: 255 });
    }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ip-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ip-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ip-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="ipv4-to-ipv6-converter"]');
    if (!root) { return; }
    var ipInput = root.querySelector('#ip-ipv4');
    var result = root.querySelector('#ip-result');
    var error = root.querySelector('#ip-error');
    var status = root.querySelector('#ip-status');
    var chart = root.querySelector('#ip-chart');
    if (!ipInput || !result || !error || !status || !chart) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      var octets;
      try {
        octets = parseIpv4(ipInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = convertText(ipInput.value);
      renderChart(chart, octets);
      status.textContent = 'Address converted.';
    }

    function clearAll() {
      ipInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ipInput.focus();
    }

    ipInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ip-convert').addEventListener('click', convertNow);
    root.querySelector('#ip-clear').addEventListener('click', clearAll);
    root.querySelector('#ip-example').addEventListener('click', function () {
      ipInput.value = '192.168.1.1';
      convertNow();
    });
    root.querySelector('#ip-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ip-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ipv4-to-ipv6-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
