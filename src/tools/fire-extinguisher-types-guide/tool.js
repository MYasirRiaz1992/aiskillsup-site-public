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

  function parseNumZero(raw, label) {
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
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function parseAnyNum(raw, label) {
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
    return num;
  }

  function requireText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type something.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type something.');
    }
    return text;
  }

  function splitList(raw, label) {
    var text = requireText(raw, label);
    var parts = text.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item !== '') { out.push(item); }
    }
    if (out.length === 0) { throw new Error(label + ' is empty. Type at least one item.'); }
    return out;
  }

  function parseOptional(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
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

  var EXTINGUISHERS = {
    'Class A': { type: 'Water', use: 'Use on wood, paper and cloth. Do not use on liquid fires or electrical fires.' },
    'Class B': { type: 'Foam', use: 'Use on flammable liquids such as petrol and oil. Do not use on electrical fires.' },
    'Class C': { type: 'Dry powder', use: 'Use on gas fires. Turn off the gas supply first if it is safe to do so.' },
    'Class D': { type: 'Dry powder (special)', use: 'Use on burning metals such as magnesium. Only use a powder made for metal fires.' },
    'Class F': { type: 'Wet chemical', use: 'Use on cooking oil and fat fires. Do not use water on a cooking oil fire.' },
    'Electrical': { type: 'CO2', use: 'Use on electrical fires. Do not use water or foam on live electrical equipment.' }
  };

  function calcExtinguisher(fireClassText) {
    if (fireClassText === undefined || fireClassText === null) { throw new Error('Type a fire class.'); }
    var text = String(fireClassText).trim().toLowerCase();
    if (text === '') { throw new Error('Type a fire class.'); }
    var key = null;
    var m = /class\s*([a-f])/.exec(text);
    if (m) { key = 'Class ' + m[1].toUpperCase(); }
    else if (text === 'a' || text === 'b' || text === 'c' || text === 'd' || text === 'f') { key = 'Class ' + text.toUpperCase(); }
    else if (text.indexOf('electric') !== -1) { key = 'Electrical'; }
    else if (text.indexOf('wood') !== -1 || text.indexOf('paper') !== -1 || text.indexOf('cloth') !== -1) { key = 'Class A'; }
    else if (text.indexOf('cooking') !== -1 || text.indexOf('fat') !== -1) { key = 'Class F'; }
    else if (text.indexOf('petrol') !== -1 || text.indexOf('oil') !== -1 || text.indexOf('liquid') !== -1) { key = 'Class B'; }
    else if (text.indexOf('gas') !== -1) { key = 'Class C'; }
    else if (text.indexOf('metal') !== -1) { key = 'Class D'; }
    if (key === null || !(key in EXTINGUISHERS)) { throw new Error('The guide knows Class A, B, C, D, F and electrical fires.'); }
    var entry = EXTINGUISHERS[key];
    return { fireClass: key, extinguisher: entry.type, use: entry.use, classCount: 6 };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Fire extinguisher types guide results (each fire class needs the right extinguisher)');
    lines.push('Fire class: ' + outcome.fireClass);
    lines.push('Extinguisher: ' + outcome.extinguisher);
    lines.push('Use: ' + outcome.use);
    lines.push('Fire classes covered: ' + outcome.classCount);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Fire classes covered', num: outcome.classCount },
      { label: 'Extinguisher types covered', num: 6 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcExtinguisher: calcExtinguisher, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'fe-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fe-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fe-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="fire-extinguisher-types-guide"]');
    if (!root) { return; }
    var fireclassInput = root.querySelector('#fe-fireclass');
    var result = root.querySelector('#fe-result');
    var error = root.querySelector('#fe-error');
    var status = root.querySelector('#fe-status');
    var chart = root.querySelector('#fe-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcExtinguisher(fireclassInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Extinguisher type found.';
    }

    function clearAll() {
      fireclassInput.value = '';
      fireclassInput.focus();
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

    root.querySelector('#fe-calc').addEventListener('click', calcNow);
    root.querySelector('#fe-clear').addEventListener('click', clearAll);
    root.querySelector('#fe-example').addEventListener('click', function () {
      fireclassInput.value = 'Class A';
      calcNow();
    });
    root.querySelector('#fe-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fe-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fire-extinguisher-types-guide-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
