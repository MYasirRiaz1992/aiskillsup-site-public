(function () {
  'use strict';

  var LAB_TESTS = [
    { key: 'fasting-glucose', name: 'Fasting glucose', low: 70, high: 99, unit: 'mg per dL', rangeText: '70 to 99 mg per dL' },
    { key: 'sodium', name: 'Sodium', low: 135, high: 145, unit: 'mEq per L', rangeText: '135 to 145 mEq per L' },
    { key: 'potassium', name: 'Potassium', low: 3.5, high: 5.0, unit: 'mEq per L', rangeText: '3.5 to 5.0 mEq per L' },
    { key: 'calcium', name: 'Calcium', low: 8.5, high: 10.5, unit: 'mg per dL', rangeText: '8.5 to 10.5 mg per dL' },
    { key: 'hemoglobin-men', name: 'Hemoglobin men', low: 13.8, high: 17.2, unit: 'g per dL', rangeText: '13.8 to 17.2 g per dL' },
    { key: 'hemoglobin-women', name: 'Hemoglobin women', low: 12.1, high: 15.1, unit: 'g per dL', rangeText: '12.1 to 15.1 g per dL' },
    { key: 'wbc', name: 'White blood cell count', low: 4500, high: 11000, unit: 'cells per microlitre', rangeText: '4500 to 11000 cells per microlitre' },
    { key: 'platelets', name: 'Platelet count', low: 150000, high: 450000, unit: 'per microlitre', rangeText: '150000 to 450000 per microlitre' },
    { key: 'creatinine', name: 'Creatinine', low: 0.6, high: 1.2, unit: 'mg per dL', rangeText: '0.6 to 1.2 mg per dL' },
    { key: 'total-cholesterol', name: 'Total cholesterol', low: 0, high: 200, unit: 'mg per dL', rangeText: 'less than 200 mg per dL' },
    { key: 'ldl', name: 'LDL cholesterol', low: 0, high: 100, unit: 'mg per dL', rangeText: 'less than 100 mg per dL' },
    { key: 'hdl', name: 'HDL cholesterol', low: 40, high: 60, unit: 'mg per dL', rangeText: '40 to 60 mg per dL' }
  ];

  function lookupLabRange(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Lab test is empty. Pick a test from the list.');
    }
    var text = String(raw).trim().toLowerCase();
    if (text === '') {
      throw new Error('Lab test is empty. Pick a test from the list.');
    }
    var i;
    for (i = 0; i < LAB_TESTS.length; i++) {
      if (LAB_TESTS[i].key === text || LAB_TESTS[i].name.toLowerCase() === text) {
        return { name: LAB_TESTS[i].name, low: LAB_TESTS[i].low, high: LAB_TESTS[i].high, unit: LAB_TESTS[i].unit, rangeText: LAB_TESTS[i].rangeText, count: LAB_TESTS.length };
      }
    }
    if (text.length >= 3) {
      for (i = 0; i < LAB_TESTS.length; i++) {
        if (LAB_TESTS[i].name.toLowerCase().indexOf(text) !== -1) {
          return { name: LAB_TESTS[i].name, low: LAB_TESTS[i].low, high: LAB_TESTS[i].high, unit: LAB_TESTS[i].unit, rangeText: LAB_TESTS[i].rangeText, count: LAB_TESTS.length };
        }
      }
    }
    throw new Error('"' + text + '" is not in this list. Pick a test from the list.');
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Lab reference range');
    lines.push('Test: ' + outcome.name);
    lines.push('Normal range: ' + outcome.rangeText);
    lines.push('Ranges can differ between labs, and your own lab report is the one that counts.');
    lines.push('This is for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Low end of the normal range', num: outcome.low },
      { label: 'High end of the normal range', num: outcome.high }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lookupLabRange: lookupLabRange, resultText: resultText, chartRows: chartRows, labTests: LAB_TESTS };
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
      row.setAttribute('class', 'lr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="lab-reference-ranges-guide"]');
    if (!root) { return; }
    var testInput = root.querySelector('#lr-test');
    var result = root.querySelector('#lr-result');
    var error = root.querySelector('#lr-error');
    var status = root.querySelector('#lr-status');
    var chart = root.querySelector('#lr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = lookupLabRange(testInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Reference range found.';
    }

    function clearAll() {
      testInput.value = 'fasting-glucose';
      testInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#lr-calc').addEventListener('click', calcNow);
    root.querySelector('#lr-clear').addEventListener('click', clearAll);
    root.querySelector('#lr-example').addEventListener('click', function () {
      testInput.value = 'fasting-glucose';
      calcNow();
    });
    root.querySelector('#lr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'lab-reference-ranges-guide-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
