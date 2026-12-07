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

  function calcOpAmpGain(rfText, r1Text) {
    var rf = parseNum(rfText, 'Feedback resistor in ohms');
    var r1 = parseNum(r1Text, 'Input resistor in ohms');
    var gain = 1 + rf / r1;
    var invGain = rf / r1;
    return { rf: rf, r1: r1, gain: gain, invGain: invGain };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Op amp gain results (gain equals 1 plus Rf divided by R1)');
    lines.push('Feedback resistor: ' + outcome.rf.toFixed(2) + ' ohms');
    lines.push('Input resistor: ' + outcome.r1.toFixed(2) + ' ohms');
    lines.push('Non inverting gain: ' + outcome.gain.toFixed(2));
    lines.push('Inverting gain magnitude: ' + outcome.invGain.toFixed(2));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Non inverting gain', num: outcome.gain },
      { label: 'Inverting gain magnitude', num: outcome.invGain }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcOpAmpGain: calcOpAmpGain, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'oa-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'oa-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'oa-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num.toFixed(2));
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="op-amp-gain-calculator"]');
    if (!root) { return; }
    var rfInput = root.querySelector('#oa-rf');
    var r1Input = root.querySelector('#oa-r1');
    var result = root.querySelector('#oa-result');
    var error = root.querySelector('#oa-error');
    var status = root.querySelector('#oa-status');
    var chart = root.querySelector('#oa-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcOpAmpGain(rfInput.value, r1Input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Op amp gain worked out.';
    }

    function clearAll() {
      rfInput.value = '';
      r1Input.value = '';
      rfInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#oa-calc').addEventListener('click', calcNow);
    root.querySelector('#oa-clear').addEventListener('click', clearAll);
    root.querySelector('#oa-example').addEventListener('click', function () {
      rfInput.value = '10000';
      r1Input.value = '1000';
      calcNow();
    });
    root.querySelector('#oa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#oa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'op-amp-gain-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
