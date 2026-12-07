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

  function calcQTc(qtText, hrText) {
    var qt = parseNum(qtText, 'QT interval in ms');
    var hr = parseNum(hrText, 'Heart rate in beats per minute');
    var rr = 60 / hr;
    var qtc = qt / Math.sqrt(rr);
    var band;
    if (qtc < 450) { band = 'Usual range'; }
    else if (qtc <= 500) { band = 'Borderline long'; }
    else { band = 'Long'; }
    return { qt: qt, hr: hr, rr: rr, qtc: qtc, band: band };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('QTc with Bazett\'s formula');
    lines.push('QT interval: ' + outcome.qt + ' ms');
    lines.push('Heart rate: ' + outcome.hr + ' beats per minute');
    lines.push('RR interval: ' + outcome.rr.toFixed(2) + ' seconds');
    lines.push('QTc: ' + Math.round(outcome.qtc) + ' ms');
    lines.push('Band: ' + outcome.band);
    lines.push('A long QTc needs a doctor\'s review.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'QTc in ms', num: Math.round(outcome.qtc) },
      { label: 'QT in ms', num: outcome.qt }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcQTc: calcQTc, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'qt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'qt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'qt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="qtc-calculator"]');
    if (!root) { return; }
    var qtInput = root.querySelector('#qt-qt');
    var hrInput = root.querySelector('#qt-hr');
    var result = root.querySelector('#qt-result');
    var error = root.querySelector('#qt-error');
    var status = root.querySelector('#qt-status');
    var chart = root.querySelector('#qt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcQTc(qtInput.value, hrInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'QTc calculated.';
    }

    function clearAll() {
      qtInput.value = '';
      hrInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      qtInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#qt-calc').addEventListener('click', calcNow);
    root.querySelector('#qt-clear').addEventListener('click', clearAll);
    root.querySelector('#qt-example').addEventListener('click', function () {
      qtInput.value = '400';
      hrInput.value = '75';
      calcNow();
    });
    root.querySelector('#qt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#qt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'qtc-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
