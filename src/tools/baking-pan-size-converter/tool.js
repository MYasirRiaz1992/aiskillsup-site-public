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

  function panArea(shapeText, sizeText) {
    if (shapeText === undefined || shapeText === null || String(shapeText).trim() === '') {
      throw new Error('Pan shape is empty. Pick round or square.');
    }
    var shape = String(shapeText).trim().toLowerCase();
    if (shape !== 'round' && shape !== 'square') {
      throw new Error('Unknown pan shape. Pick round or square.');
    }
    var size = parseNum(sizeText, 'Pan size in inches');
    var area;
    if (shape === 'round') {
      area = Math.PI * (size / 2) * (size / 2);
    } else {
      area = size * size;
    }
    return { shape: shape, size: size, area: area };
  }

  function calcPanScale(fromShapeText, fromSizeText, toShapeText, toSizeText) {
    var fromPan = panArea(fromShapeText, fromSizeText);
    var toPan = panArea(toShapeText, toSizeText);
    var scale = toPan.area / fromPan.area;
    return { fromShape: fromPan.shape, fromSize: fromPan.size, fromArea: fromPan.area, toShape: toPan.shape, toSize: toPan.size, toArea: toPan.area, scale: scale };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Baking pan size change (scale factor from pan areas)');
    lines.push('From: ' + outcome.fromSize + ' inch ' + outcome.fromShape + ' pan, area ' + outcome.fromArea.toFixed(1) + ' square inches');
    lines.push('To: ' + outcome.toSize + ' inch ' + outcome.toShape + ' pan, area ' + outcome.toArea.toFixed(1) + ' square inches');
    lines.push('Scale factor: ' + outcome.scale.toFixed(2));
    lines.push('Multiply every ingredient amount by ' + outcome.scale.toFixed(2) + '. A bigger pan needs more batter, a smaller pan needs less.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'New pan area in square inches', num: outcome.toArea },
      { label: 'Old pan area in square inches', num: outcome.fromArea }
    ];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcPanScale: calcPanScale, panArea: panArea, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'bp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="SLUG"]');
    if (!root) { return; }
    var fromShapeInput = root.querySelector('#bp-from-shape');
    var fromSizeInput = root.querySelector('#bp-from-size');
    var toShapeInput = root.querySelector('#bp-to-shape');
    var toSizeInput = root.querySelector('#bp-to-size');
    var result = root.querySelector('#bp-result');
    var error = root.querySelector('#bp-error');
    var status = root.querySelector('#bp-status');
    var chart = root.querySelector('#bp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcPanScale(fromShapeInput.value, fromSizeInput.value, toShapeInput.value, toSizeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Pan scale worked out.';
    }

    function clearAll() {
      fromShapeInput.value = 'round';
      fromSizeInput.value = '';
      toShapeInput.value = 'round';
      toSizeInput.value = '';
      fromSizeInput.focus();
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

    root.querySelector('#bp-calc').addEventListener('click', calcNow);
    root.querySelector('#bp-clear').addEventListener('click', clearAll);
    root.querySelector('#bp-example').addEventListener('click', function () {
      fromShapeInput.value = 'round';
      fromSizeInput.value = '8';
      toShapeInput.value = 'round';
      toSizeInput.value = '9';
      calcNow();
    });
    root.querySelector('#bp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'baking-pan-size-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
