(function () {
  'use strict';

  function digitsOf(text) {
    var out = [];
    var i;
    for (i = 0; i < text.length; i++) {
      out.push(text.charCodeAt(i) - 48);
    }
    return out;
  }

  function eanCheckDigit(firstTwelve) {
    var digits = digitsOf(firstTwelve);
    var total = 0;
    var i;
    for (i = 0; i < digits.length; i++) {
      if ((i + 1) % 2 === 0) {
        total = total + digits[i] * 3;
      } else {
        total = total + digits[i];
      }
    }
    return (10 - (total % 10)) % 10;
  }

  function upcCheckDigit(firstEleven) {
    var digits = digitsOf(firstEleven);
    var total = 0;
    var i;
    for (i = 0; i < digits.length; i++) {
      if ((i + 1) % 2 === 1) {
        total = total + digits[i] * 3;
      } else {
        total = total + digits[i];
      }
    }
    return (10 - (total % 10)) % 10;
  }

  function validateCode(rawCode) {
    var text = '';
    if (rawCode !== undefined && rawCode !== null) {
      text = String(rawCode).trim();
    }
    if (text === '') {
      throw new Error('Code is empty. Type a code.');
    }
    var i;
    for (i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch < '0' || ch > '9') {
        throw new Error('Code must contain digits only. Remove letters, spaces and other marks.');
      }
    }
    var kind = '';
    var expected = 0;
    if (text.length === 13) {
      kind = 'EAN-13';
      expected = eanCheckDigit(text.slice(0, 12));
    } else if (text.length === 12) {
      kind = 'UPC-A';
      expected = upcCheckDigit(text.slice(0, 11));
    } else {
      throw new Error('Code must have 12 digits for UPC-A or 13 digits for EAN-13. This code has ' + text.length + ' digits.');
    }
    var given = text.charCodeAt(text.length - 1) - 48;
    return {
      code: text,
      kind: kind,
      valid: given === expected,
      expectedDigit: expected,
      givenDigit: given
    };
  }

  function codeText(outcome) {
    var lines = [];
    lines.push('Code check');
    lines.push('Code: ' + outcome.code);
    lines.push('Kind: ' + outcome.kind);
    if (outcome.valid) {
      lines.push('Result: valid. The check digit is correct.');
    } else {
      lines.push('Result: not valid. The check digit should be ' + outcome.expectedDigit + ', not ' + outcome.givenDigit + '.');
    }
    lines.push('This checks the format and check digit only. It does not check whether the code is registered to a real product.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Given check digit', num: outcome.givenDigit },
      { label: 'Expected check digit', num: outcome.expectedDigit }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateCode: validateCode, eanCheckDigit: eanCheckDigit, upcCheckDigit: upcCheckDigit, codeText: codeText, chartRows: chartRows };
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
      row.setAttribute('class', 'vc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="ean-and-upc-validator"]');
    if (!root) { return; }
    var codeInput = root.querySelector('#vc-code');
    var result = root.querySelector('#vc-result');
    var error = root.querySelector('#vc-error');
    var status = root.querySelector('#vc-status');
    var chart = root.querySelector('#vc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = validateCode(codeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = codeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Code checked.';
    }

    function clearAll() {
      codeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      codeInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vc-calc').addEventListener('click', calcNow);
    root.querySelector('#vc-clear').addEventListener('click', clearAll);
    root.querySelector('#vc-example').addEventListener('click', function () {
      codeInput.value = '5901234123457';
      calcNow();
    });
    root.querySelector('#vc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ean-and-upc-validator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
