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

  function parseOptionalNum(raw, label) {
    if (raw === undefined || raw === null) { return null; }
    var text = String(raw).trim();
    if (text === '') { return null; }
    return parseNum(raw, label);
  }

  function calcChol(totalText, hdlText, ldlText) {
    var total = parseNum(totalText, 'Total cholesterol in mg per dL');
    var hdl = parseNum(hdlText, 'HDL cholesterol in mg per dL');
    var ldl = parseOptionalNum(ldlText, 'LDL cholesterol in mg per dL');
    var ratio = total / hdl;
    var ldlRatio = null;
    if (ldl !== null) { ldlRatio = ldl / hdl; }
    var band;
    if (ratio < 3.5) { band = 'Ideal'; }
    else if (ratio <= 5) { band = 'Average'; }
    else { band = 'High'; }
    return { total: total, hdl: hdl, ldl: ldl, ratio: ratio, ldlRatio: ldlRatio, band: band };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Cholesterol ratio');
    lines.push('Total cholesterol: ' + outcome.total + ' mg per dL');
    lines.push('HDL cholesterol: ' + outcome.hdl + ' mg per dL');
    if (outcome.ldl !== null) {
      lines.push('LDL cholesterol: ' + outcome.ldl + ' mg per dL');
    }
    lines.push('Total to HDL ratio: ' + outcome.ratio.toFixed(1));
    if (outcome.ldlRatio !== null) {
      lines.push('LDL to HDL ratio: ' + outcome.ldlRatio.toFixed(1));
    }
    lines.push('Band: ' + outcome.band);
    lines.push('A lower ratio is better. A ratio under 3.5 is ideal, 3.5 to 5 is average, and over 5 is high.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [
      { label: 'Total cholesterol', num: outcome.total },
      { label: 'HDL cholesterol', num: outcome.hdl }
    ];
    if (outcome.ldl !== null) {
      rows.push({ label: 'LDL cholesterol', num: outcome.ldl });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcChol: calcChol, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'ch-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ch-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ch-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cholesterol-ratio-calculator"]');
    if (!root) { return; }
    var totalInput = root.querySelector('#ch-total');
    var hdlInput = root.querySelector('#ch-hdl');
    var ldlInput = root.querySelector('#ch-ldl');
    var result = root.querySelector('#ch-result');
    var error = root.querySelector('#ch-error');
    var status = root.querySelector('#ch-status');
    var chart = root.querySelector('#ch-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcChol(totalInput.value, hdlInput.value, ldlInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Cholesterol ratio calculated.';
    }

    function clearAll() {
      totalInput.value = '';
      hdlInput.value = '';
      ldlInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      totalInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ch-calc').addEventListener('click', calcNow);
    root.querySelector('#ch-clear').addEventListener('click', clearAll);
    root.querySelector('#ch-example').addEventListener('click', function () {
      totalInput.value = '200';
      hdlInput.value = '50';
      ldlInput.value = '120';
      calcNow();
    });
    root.querySelector('#ch-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ch-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cholesterol-ratio-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
