(function () {
  'use strict';

  function parsePositiveNum(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (String(text || '').trim() === '' || isNaN(num) || num <= 0) {
      throw new Error('Type a number above zero for ' + label + '.');
    }
    return num;
  }

  function calculateSeeds(rowText, spacingText) {
    var rowLength = parsePositiveNum(rowText, 'row length in cm');
    var spacing = parsePositiveNum(spacingText, 'spacing in cm');
    var seeds = Math.floor(rowLength / spacing);
    return { rowLength: rowLength, spacing: spacing, seeds: seeds };
  }

  function seedText(rowText, spacingText) {
    var outcome = calculateSeeds(rowText, spacingText);
    var lines = [];
    lines.push('Row length: ' + outcome.rowLength + ' cm. Spacing: ' + outcome.spacing + ' cm.');
    lines.push('Seeds that fit in the row: ' + outcome.seeds + '.');
    lines.push('Sow one seed at each spacing mark, starting at the first mark.');
    return lines.join('\n');
  }


  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateSeeds: calculateSeeds, seedText: seedText };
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

  function renderChart(chartEl, rows) {
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ss-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ss-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ss-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="seed-spacing-calculator"]');
    if (!root) { return; }
    var rowInput = root.querySelector('#ss-row');
    var spacingInput = root.querySelector('#ss-spacing');
    var result = root.querySelector('#ss-result');
    var error = root.querySelector('#ss-error');
    var status = root.querySelector('#ss-status');
    var chart = root.querySelector('#ss-chart');
    if (!rowInput || !spacingInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculateSeeds(rowInput.value, spacingInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = seedText(rowInput.value, spacingInput.value);
      renderChart(chart, [
        { label: 'Row length (cm)', num: outcome.rowLength, max: 500 },
        { label: 'Spacing (cm)', num: outcome.spacing, max: 100 },
        { label: 'Seeds that fit', num: outcome.seeds, max: 50 }
      ]);
      status.textContent = 'Seed count ready.';
    }

    function clearAll() {
      rowInput.value = '';
      spacingInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      rowInput.focus();
    }

    rowInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ss-calc').addEventListener('click', calcNow);
    root.querySelector('#ss-clear').addEventListener('click', clearAll);
    root.querySelector('#ss-example').addEventListener('click', function () {
      rowInput.value = '100';
      spacingInput.value = '25';
      calcNow();
    });
    root.querySelector('#ss-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ss-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'seed-spacing-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
