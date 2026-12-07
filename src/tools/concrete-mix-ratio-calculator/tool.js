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

  function parseZeroOk(raw, label) {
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

  function roundThree(num) {
    return Math.round(num * 1000) / 1000;
  }

  function calcConcreteMixRatio(volumeText, cementText, sandText, aggregateText) {
    var volume = parseNum(volumeText, 'Total volume in cubic metres');
    var cementParts = parseNum(cementText, 'Cement parts');
    var sandParts = parseNum(sandText, 'Sand parts');
    var aggregateParts = parseNum(aggregateText, 'Aggregate parts');
    var totalParts = cementParts + sandParts + aggregateParts;
    var cement = volume * cementParts / totalParts;
    var sand = volume * sandParts / totalParts;
    var aggregate = volume * aggregateParts / totalParts;
    return { volume: volume, cementParts: cementParts, sandParts: sandParts, aggregateParts: aggregateParts, totalParts: totalParts, cement: cement, sand: sand, aggregate: aggregate };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Concrete mix ratio results (each part gets its share of the total volume)');
    lines.push('Total volume: ' + outcome.volume.toFixed(2) + ' cubic metres');
    lines.push('Mix ratio: ' + outcome.cementParts + ' : ' + outcome.sandParts + ' : ' + outcome.aggregateParts);
    lines.push('Cement: ' + outcome.cement.toFixed(3) + ' cubic metres');
    lines.push('Sand: ' + outcome.sand.toFixed(3) + ' cubic metres');
    lines.push('Aggregate: ' + outcome.aggregate.toFixed(3) + ' cubic metres');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Cement in cubic metres', num: roundThree(outcome.cement) },
      { label: 'Sand in cubic metres', num: roundThree(outcome.sand) },
      { label: 'Aggregate in cubic metres', num: roundThree(outcome.aggregate) }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcConcreteMixRatio: calcConcreteMixRatio, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseZeroOk: parseZeroOk };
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
      row.setAttribute('class', 'cm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="concrete-mix-ratio-calculator"]');
    if (!root) { return; }
    var volumeInput = root.querySelector('#cm-volume');
    var cementInput = root.querySelector('#cm-cement');
    var sandInput = root.querySelector('#cm-sand');
    var aggregateInput = root.querySelector('#cm-aggregate');
    var result = root.querySelector('#cm-result');
    var error = root.querySelector('#cm-error');
    var status = root.querySelector('#cm-status');
    var chart = root.querySelector('#cm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcConcreteMixRatio(volumeInput.value, cementInput.value, sandInput.value, aggregateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Concrete mix ratio worked out.';
    }

    function clearAll() {
      volumeInput.value = '';
      cementInput.value = '';
      sandInput.value = '';
      aggregateInput.value = '';
      volumeInput.focus();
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

    root.querySelector('#cm-calc').addEventListener('click', calcNow);
    root.querySelector('#cm-clear').addEventListener('click', clearAll);
    root.querySelector('#cm-example').addEventListener('click', function () {
      volumeInput.value = '1';
      cementInput.value = '1';
      sandInput.value = '2';
      aggregateInput.value = '4';
      calcNow();
    });
    root.querySelector('#cm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'concrete-mix-ratio-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
