(function () {
  'use strict';

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexPair(num) {
    var h = num.toString(16).toUpperCase();
    return h.length < 2 ? '0' + h : h;
  }

  function generateMac(seed, localUnicast) {
    var useSeed;
    if (seed === null || seed === undefined || seed === '') {
      useSeed = Math.floor(Math.random() * 4294967296);
    } else {
      useSeed = parseInt(seed, 10);
      if (isNaN(useSeed)) {
        throw new Error('Type a whole number for the seed, or leave it blank for a random address.');
      }
    }
    var rng = mulberry32(useSeed >>> 0);
    var bytes = [];
    var i;
    for (i = 0; i < 6; i++) {
      bytes.push(Math.floor(rng() * 256));
    }
    if (localUnicast) {
      bytes[0] = (bytes[0] & 0xFE) | 0x02;
    }
    var parts = [];
    for (i = 0; i < 6; i++) {
      parts.push(hexPair(bytes[i]));
    }
    return parts.join(':');
  }

  function isValidMac(text) {
    return /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(String(text || '').trim());
  }

  function macText(seed, localUnicast) {
    var mac = generateMac(seed, localUnicast);
    var lines = [];
    lines.push('MAC address: ' + mac);
    lines.push('Type: ' + (localUnicast ? 'Local unicast (first byte ends in 2, 6, A or E as the second digit)' : 'Random unicast'));
    lines.push('The address has 6 bytes in uppercase hex form, joined with colons.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mulberry32: mulberry32, generateMac: generateMac, isValidMac: isValidMac, macText: macText };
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

  function renderChart(chartEl, mac) {
    var parts = String(mac || '').split(':');
    var rows = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      rows.push({ label: 'Byte ' + (i + 1) + ' (' + parts[i] + ')', num: parseInt(parts[i], 16), max: 255 });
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
      row.setAttribute('class', 'mc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="mac-address-generator"]');
    if (!root) { return; }
    var seedInput = root.querySelector('#mc-seed');
    var localBox = root.querySelector('#mc-local');
    var result = root.querySelector('#mc-result');
    var error = root.querySelector('#mc-error');
    var status = root.querySelector('#mc-status');
    var chart = root.querySelector('#mc-chart');
    if (!seedInput || !localBox || !result || !error || !status || !chart) { return; }

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      var mac;
      try {
        mac = generateMac(seedInput.value.trim() === '' ? null : seedInput.value.trim(), localBox.checked);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = macText(seedInput.value.trim() === '' ? null : seedInput.value.trim(), localBox.checked);
      renderChart(chart, mac);
      status.textContent = 'MAC address made.';
    }

    function clearAll() {
      seedInput.value = '';
      localBox.checked = false;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      seedInput.focus();
    }

    seedInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mc-generate').addEventListener('click', generateNow);
    root.querySelector('#mc-clear').addEventListener('click', clearAll);
    root.querySelector('#mc-example').addEventListener('click', function () {
      seedInput.value = '42';
      localBox.checked = false;
      generateNow();
    });
    root.querySelector('#mc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mac-address-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
