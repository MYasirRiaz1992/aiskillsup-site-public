(function () {
  'use strict';

  function parseIpv4(text) {
    var clean = String(text || '').trim();
    var parts = clean.split('.');
    var i;
    var num;
    if (parts.length !== 4) {
      throw new Error('Type a valid IPv4 address, for example 192.168.1.0.');
    }
    for (i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) {
        throw new Error('Type a valid IPv4 address, for example 192.168.1.0.');
      }
      num = parseInt(parts[i], 10);
      if (num < 0 || num > 255) {
        throw new Error('Type a valid IPv4 address, for example 192.168.1.0.');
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

  function parsePrefix(raw) {
    var clean = String(raw || '').trim();
    if (!/^\d+$/.test(clean)) {
      throw new Error('Type a prefix length from 0 to 32, for example 24.');
    }
    var p = parseInt(clean, 10);
    if (p < 0 || p > 32) {
      throw new Error('Type a prefix length from 0 to 32, for example 24.');
    }
    return p;
  }

  function netmaskFromPrefix(prefix) {
    var p = parsePrefix(prefix);
    var maskNum;
    if (p === 0) { maskNum = 0; } else { maskNum = 4294967296 - Math.pow(2, 32 - p); }
    return intToIpv4(maskNum);
  }

  function subnetInfo(ipText, prefixRaw) {
    var p = parsePrefix(prefixRaw);
    var octets = parseIpv4(ipText);
    var ipNum = ipToInt(octets);
    var block = Math.pow(2, 32 - p);
    var networkNum = ipNum - (ipNum % block);
    var broadcastNum = networkNum + block - 1;
    var total = block;
    var usable = total <= 2 ? 0 : total - 2;
    var maskNum = p === 0 ? 0 : 4294967296 - block;
    return {
      network: intToIpv4(networkNum),
      broadcast: intToIpv4(broadcastNum),
      netmask: intToIpv4(maskNum),
      wildcard: intToIpv4(4294967295 - maskNum),
      total: total,
      usable: usable,
      firstUsable: usable > 0 ? intToIpv4(networkNum + 1) : 'none',
      lastUsable: usable > 0 ? intToIpv4(broadcastNum - 1) : 'none',
      prefix: p
    };
  }

  function subnetText(ipText, prefixRaw) {
    var info = subnetInfo(ipText, prefixRaw);
    var lines = [];
    lines.push('Network address: ' + info.network + '/' + info.prefix);
    lines.push('Broadcast address: ' + info.broadcast);
    lines.push('Netmask: ' + info.netmask);
    lines.push('Wildcard mask: ' + info.wildcard);
    lines.push('Total addresses: ' + info.total);
    lines.push('Usable hosts: ' + info.usable);
    if (info.usable > 0) {
      lines.push('First usable host: ' + info.firstUsable);
      lines.push('Last usable host: ' + info.lastUsable);
    } else {
      lines.push('There is no usable host address in this subnet.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseIpv4: parseIpv4, ipToInt: ipToInt, intToIpv4: intToIpv4, parsePrefix: parsePrefix, netmaskFromPrefix: netmaskFromPrefix, subnetInfo: subnetInfo, subnetText: subnetText };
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
      { label: 'Usable hosts', num: info.usable, max: info.total },
      { label: 'Reserved addresses', num: info.total - info.usable, max: info.total }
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
      row.setAttribute('class', 'sn-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sn-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sn-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="subnet-calculator"]');
    if (!root) { return; }
    var ipInput = root.querySelector('#sn-ip');
    var prefixInput = root.querySelector('#sn-prefix');
    var result = root.querySelector('#sn-result');
    var error = root.querySelector('#sn-error');
    var status = root.querySelector('#sn-status');
    var chart = root.querySelector('#sn-chart');
    if (!ipInput || !prefixInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var info;
      try {
        info = subnetInfo(ipInput.value, prefixInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = subnetText(ipInput.value, prefixInput.value);
      renderChart(chart, info);
      status.textContent = 'Subnet worked out.';
    }

    function clearAll() {
      ipInput.value = '';
      prefixInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ipInput.focus();
    }

    ipInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    prefixInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sn-calc').addEventListener('click', calcNow);
    root.querySelector('#sn-clear').addEventListener('click', clearAll);
    root.querySelector('#sn-example').addEventListener('click', function () {
      ipInput.value = '192.168.1.0';
      prefixInput.value = '24';
      calcNow();
    });
    root.querySelector('#sn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'subnet-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
