(function () {
  'use strict';

  var ABBREVIATIONS = [
    { abbr: 'BP', full: 'blood pressure' },
    { abbr: 'HR', full: 'heart rate' },
    { abbr: 'RR', full: 'respiratory rate' },
    { abbr: 'ECG', full: 'electrocardiogram' },
    { abbr: 'MRI', full: 'magnetic resonance imaging' },
    { abbr: 'CT', full: 'computed tomography' },
    { abbr: 'IV', full: 'intravenous' },
    { abbr: 'IM', full: 'intramuscular' },
    { abbr: 'PO', full: 'by mouth' },
    { abbr: 'PRN', full: 'as needed' },
    { abbr: 'BID', full: 'twice a day' },
    { abbr: 'TID', full: 'three times a day' },
    { abbr: 'QID', full: 'four times a day' },
    { abbr: 'QD', full: 'once a day' },
    { abbr: 'SOB', full: 'shortness of breath' },
    { abbr: 'NPO', full: 'nothing by mouth' },
    { abbr: 'Dx', full: 'diagnosis' },
    { abbr: 'Rx', full: 'prescription' },
    { abbr: 'Tx', full: 'treatment' },
    { abbr: 'Sx', full: 'symptoms' },
    { abbr: 'BMI', full: 'body mass index' },
    { abbr: 'CBC', full: 'complete blood count' },
    { abbr: 'HTN', full: 'hypertension' },
    { abbr: 'DM', full: 'diabetes mellitus' },
    { abbr: 'COPD', full: 'chronic obstructive pulmonary disease' },
    { abbr: 'WBC', full: 'white blood cell count' }
  ];

  function lookupAbbreviation(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Abbreviation is empty. Type an abbreviation.');
    }
    var text = String(raw).trim().toUpperCase();
    if (text === '') {
      throw new Error('Abbreviation is empty. Type an abbreviation.');
    }
    var i;
    for (i = 0; i < ABBREVIATIONS.length; i++) {
      if (ABBREVIATIONS[i].abbr.toUpperCase() === text) {
        return { abbr: ABBREVIATIONS[i].abbr, full: ABBREVIATIONS[i].full, count: ABBREVIATIONS.length };
      }
    }
    throw new Error('"' + text + '" is not in this list. Try another abbreviation from the table below.');
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Medical abbreviation lookup');
    lines.push(outcome.abbr + ' stands for ' + outcome.full + '.');
    lines.push('This list holds ' + outcome.count + ' common abbreviations.');
    lines.push('This is for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Abbreviations in this list', num: outcome.count }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lookupAbbreviation: lookupAbbreviation, resultText: resultText, chartRows: chartRows, abbreviations: ABBREVIATIONS };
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
      row.setAttribute('class', 'ma-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ma-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ma-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="medical-abbreviations-dictionary"]');
    if (!root) { return; }
    var abbrInput = root.querySelector('#ma-abbr');
    var result = root.querySelector('#ma-result');
    var error = root.querySelector('#ma-error');
    var status = root.querySelector('#ma-status');
    var chart = root.querySelector('#ma-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = lookupAbbreviation(abbrInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Abbreviation found.';
    }

    function clearAll() {
      abbrInput.value = '';
      abbrInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#ma-calc').addEventListener('click', calcNow);
    root.querySelector('#ma-clear').addEventListener('click', clearAll);
    root.querySelector('#ma-example').addEventListener('click', function () {
      abbrInput.value = 'BP';
      calcNow();
    });
    root.querySelector('#ma-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ma-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'medical-abbreviations-dictionary-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
