(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function calcAnionGap(sodiumText, chlorideText, bicarbonateText) {
    var sodium = parseNum(sodiumText, 'Sodium in mEq per L');
    var chloride = parseNum(chlorideText, 'Chloride in mEq per L');
    var bicarbonate = parseNum(bicarbonateText, 'Bicarbonate in mEq per L');
    var gap = sodium - (chloride + bicarbonate);
    return { sodium: sodium, chloride: chloride, bicarbonate: bicarbonate, gap: gap };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Anion gap');
    lines.push('Sodium: ' + outcome.sodium + ' mEq per L');
    lines.push('Chloride: ' + outcome.chloride + ' mEq per L');
    lines.push('Bicarbonate: ' + outcome.bicarbonate + ' mEq per L');
    lines.push('Anion gap: ' + outcome.gap.toFixed(1) + ' mEq per L');
    lines.push('The anion gap helps show the balance of acids and bases in the body. It is for general information and education only, is not medical advice, and does not replace a doctor or other health professional.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Anion gap in mEq per L', num: outcome.gap },
      { label: 'Sodium in mEq per L', num: outcome.sodium },
      { label: 'Chloride in mEq per L', num: outcome.chloride }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAnionGap: calcAnionGap, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'ag-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ag-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ag-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="anion-gap-calculator"]');
    if (!root) { return; }
    var sodiumInput = root.querySelector('#ag-sodium');
    var chlorideInput = root.querySelector('#ag-chloride');
    var bicarbonateInput = root.querySelector('#ag-bicarbonate');
    var result = root.querySelector('#ag-result');
    var error = root.querySelector('#ag-error');
    var status = root.querySelector('#ag-status');
    var chart = root.querySelector('#ag-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcAnionGap(sodiumInput.value, chlorideInput.value, bicarbonateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Anion gap calculated.';
    }

    function clearAll() {
      sodiumInput.value = '';
      chlorideInput.value = '';
      bicarbonateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      sodiumInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ag-calc').addEventListener('click', calcNow);
    root.querySelector('#ag-clear').addEventListener('click', clearAll);
    root.querySelector('#ag-example').addEventListener('click', function () {
      sodiumInput.value = '140';
      chlorideInput.value = '100';
      bicarbonateInput.value = '24';
      calcNow();
    });
    root.querySelector('#ag-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ag-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'anion-gap-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
