(function () {
  'use strict';

  function stringHash(seedText) {
    var text = String(seedText || '');
    var h = 2166136261;
    var i;
    for (i = 0; i < text.length; i++) {
      h = h ^ text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function generateCode(prefixText, totalLengthText, seedText) {
    var prefix = String(prefixText || '').trim();
    if (prefix === '') {
      throw new Error('Prefix is empty. Type a prefix.');
    }
    var totalLength = parseInt(String(totalLengthText), 10);
    if (isNaN(totalLength)) {
      throw new Error('Total length is not a number. Type a whole number.');
    }
    if (totalLength <= prefix.length) {
      throw new Error('Total length must be longer than the prefix.');
    }
    var seed = String(seedText || '').trim();
    if (seed === '') { seed = '1'; }
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var state = stringHash(seed);
    function nextRandom() {
      state = (state + 0x6D2B79F5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var code = prefix;
    var i;
    for (i = prefix.length; i < totalLength; i++) {
      code = code + chars.charAt(Math.floor(nextRandom() * chars.length));
    }
    return { code: code, prefix: prefix, totalLength: totalLength, seedText: seed };
  }

  function codeText(outcome) {
    var lines = [];
    lines.push('Coupon code');
    lines.push('Prefix: ' + outcome.prefix);
    lines.push('Total length: ' + outcome.totalLength);
    lines.push('Seed: ' + outcome.seedText);
    lines.push('Code: ' + outcome.code);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Prefix length', num: outcome.prefix.length },
      { label: 'Total length', num: outcome.totalLength }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateCode: generateCode, stringHash: stringHash, codeText: codeText, chartRows: chartRows };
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
      row.setAttribute('class', 'cp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="coupon-code-generator"]');
    if (!root) { return; }
    var prefixInput = root.querySelector('#cp-prefix');
    var lengthInput = root.querySelector('#cp-length');
    var seedInput = root.querySelector('#cp-seed');
    var result = root.querySelector('#cp-result');
    var error = root.querySelector('#cp-error');
    var status = root.querySelector('#cp-status');
    var chart = root.querySelector('#cp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = generateCode(prefixInput.value, lengthInput.value, seedInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = codeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Code generated.';
    }

    function clearAll() {
      prefixInput.value = '';
      lengthInput.value = '';
      seedInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      prefixInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cp-calc').addEventListener('click', calcNow);
    root.querySelector('#cp-clear').addEventListener('click', clearAll);
    root.querySelector('#cp-example').addEventListener('click', function () {
      prefixInput.value = 'SAVE';
      lengthInput.value = '12';
      seedInput.value = '42';
      calcNow();
    });
    root.querySelector('#cp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'coupon-code-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
