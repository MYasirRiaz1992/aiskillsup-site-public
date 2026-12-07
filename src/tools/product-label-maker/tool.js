(function () {
  'use strict';

  function parseNonNegative(raw, label) {
    var text = raw === undefined || raw === null ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type 0 or more.');
    }
    return num;
  }

  function parseText(raw, label) {
    var text = raw === undefined || raw === null ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type some text.');
    }
    return text;
  }

  function buildLabel(nameText, priceText, weightText, notesText) {
    var name = parseText(nameText, 'Product name');
    var price = parseNonNegative(priceText, 'Price');
    var weight = parseText(weightText, 'Weight');
    var notes = notesText === undefined || notesText === null ? '' : String(notesText).trim();
    return { name: name, price: price, weight: weight, notes: notes };
  }

  function labelText(outcome) {
    var lines = [];
    lines.push('Product label');
    lines.push('Product: ' + outcome.name);
    lines.push('Price: ' + outcome.price);
    lines.push('Weight: ' + outcome.weight);
    if (outcome.notes !== '') {
      lines.push('Notes: ' + outcome.notes);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Price', num: outcome.price },
      { label: 'Name length', num: outcome.name.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildLabel: buildLabel, labelText: labelText, chartRows: chartRows };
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
      row.setAttribute('class', 'pl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="product-label-maker"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#pl-name');
    var priceInput = root.querySelector('#pl-price');
    var weightInput = root.querySelector('#pl-weight');
    var notesInput = root.querySelector('#pl-notes');
    var result = root.querySelector('#pl-result');
    var error = root.querySelector('#pl-error');
    var status = root.querySelector('#pl-status');
    var chart = root.querySelector('#pl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildLabel(nameInput.value, priceInput.value, weightInput.value, notesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = labelText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Label made.';
    }

    function clearAll() {
      nameInput.value = '';
      priceInput.value = '';
      weightInput.value = '';
      notesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      nameInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pl-calc').addEventListener('click', calcNow);
    root.querySelector('#pl-clear').addEventListener('click', clearAll);
    root.querySelector('#pl-example').addEventListener('click', function () {
      nameInput.value = 'Honey';
      priceInput.value = '12';
      weightInput.value = '500 g';
      notesInput.value = 'Raw unfiltered';
      calcNow();
    });
    root.querySelector('#pl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'product-label-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
