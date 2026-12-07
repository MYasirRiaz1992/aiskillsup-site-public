(function () {
  'use strict';

  var CODE39 = {
    '0': 'nnnwwnwnn',
    '1': 'wnnwnnnnw',
    '2': 'nnwwnnnnw',
    '3': 'wnwwnnnnn',
    '4': 'nnnwwnnnw',
    '5': 'wnnwwnnnn',
    '6': 'nnwwwnnnn',
    '7': 'nnnwnnwnw',
    '8': 'wnnwnnwnn',
    '9': 'nnwwnnwnn',
    'A': 'wnnnnwnnw',
    'B': 'nnwnnwnnw',
    'C': 'wnwnnwnnn',
    'D': 'nnnnwwnnw',
    'E': 'wnnnwwnnn',
    'F': 'nnwnwwnnn',
    'G': 'nnnnnwwnw',
    'H': 'wnnnnwwnn',
    'I': 'nnwnnwwnn',
    'J': 'nnnnwwwnn',
    'K': 'wnnnnnnww',
    'L': 'nnwnnnnww',
    'M': 'wnwnnnnwn',
    'N': 'nnnnwnnww',
    'O': 'wnnnwnnwn',
    'P': 'nnwnwnnwn',
    'Q': 'nnnnnnwww',
    'R': 'wnnnnnwwn',
    'S': 'nnwnnnwwn',
    'T': 'nnnnwnwwn',
    'U': 'wwnnnnnnw',
    'V': 'nwwnnnnnw',
    'W': 'wwwnnnnnn',
    'X': 'nwnnwnnnw',
    'Y': 'wwnnwnnnn',
    'Z': 'nwwnwnnnn',
    '-': 'nwnnnnwnw',
    '.': 'wwnnnnwnn',
    ' ': 'nwwnnnwnn',
    '*': 'nwnnwnwnn',
    '$': 'nwnwnwnnn',
    '/': 'nwnwnnnwn',
    '+': 'nwnnnwnwn',
    '%': 'nnnwnwnwn'
  };

  function code39Pattern(ch) {
    var upper = String(ch).toUpperCase();
    var pattern = CODE39[upper];
    if (pattern === undefined) {
      throw new Error('Character ' + upper + ' is not allowed in a Code 39 barcode. Use letters, digits, space, dash, dot, dollar, slash, plus or percent only.');
    }
    return pattern;
  }

  function encodeCode39(rawCode) {
    var text = '';
    if (rawCode !== undefined && rawCode !== null) {
      text = String(rawCode).trim().toUpperCase();
    }
    if (text === '') {
      throw new Error('Code is empty. Type a code.');
    }
    var i;
    var patterns = [];
    for (i = 0; i < text.length; i++) {
      patterns.push(code39Pattern(text.charAt(i)));
    }
    var fullPatterns = [code39Pattern('*')].concat(patterns, [code39Pattern('*')]);
    return {
      code: text,
      full: '*' + text + '*',
      patterns: patterns,
      fullPatterns: fullPatterns,
      length: text.length,
      bars: fullPatterns.length * 5
    };
  }

  function barcodeText(outcome) {
    var lines = [];
    lines.push('Barcode');
    lines.push('Code: ' + outcome.code);
    lines.push('Code 39 style barcode with start and stop marks.');
    lines.push('It does not check whether the code is a valid registered barcode.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Code length', num: outcome.length },
      { label: 'Bars in barcode', num: outcome.bars }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { encodeCode39: encodeCode39, code39Pattern: code39Pattern, barcodeText: barcodeText, chartRows: chartRows, CODE39: CODE39 };
  }

  if (typeof document === 'undefined') { return; }

  function drawBarcode(canvas, outcome) {
    var ctx = canvas.getContext('2d');
    var narrow = 2;
    var wide = 6;
    var gap = 2;
    var barHeight = 100;
    var x = 10;
    var y = 10;
    var i;
    var j;
    var pattern;
    var width;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000000';
    for (i = 0; i < outcome.fullPatterns.length; i++) {
      pattern = outcome.fullPatterns[i];
      for (j = 0; j < pattern.length; j++) {
        width = pattern.charAt(j) === 'w' ? wide : narrow;
        if (j % 2 === 0) {
          ctx.fillRect(x, y, width, barHeight);
        }
        x = x + width;
      }
      x = x + gap;
    }
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(outcome.code, canvas.width / 2, 145);
  }

  function clearCanvas(canvas) {
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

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

  function downloadPng(canvas, filename, statusEl) {
    canvas.toBlob(function (blob) {
      if (!blob) {
        statusEl.textContent = 'Download did not work. Try again.';
        return;
      }
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      statusEl.textContent = 'Result downloaded.';
    }, 'image/png');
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
      row.setAttribute('class', 'bc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="barcode-generator"]');
    if (!root) { return; }
    var codeInput = root.querySelector('#bc-code');
    var canvas = root.querySelector('#bc-canvas');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    var chart = root.querySelector('#bc-chart');
    if (!result || !error || !status || !chart || !canvas) { return; }
    var currentOutcome = null;

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = encodeCode39(codeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        currentOutcome = null;
        clearCanvas(canvas);
        return;
      }
      currentOutcome = outcome;
      result.textContent = barcodeText(outcome);
      drawBarcode(canvas, outcome);
      renderChart(chart, outcome);
      status.textContent = 'Barcode generated.';
    }

    function clearAll() {
      codeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      currentOutcome = null;
      clearCanvas(canvas);
      codeInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bc-calc').addEventListener('click', calcNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      codeInput.value = 'SAVE10';
      calcNow();
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (!currentOutcome) { status.textContent = 'Nothing to download yet.'; return; }
      downloadPng(canvas, 'barcode-generator.png', status);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
