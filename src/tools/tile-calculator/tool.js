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

  function calcTile(floorLengthText, floorWidthText, floorAreaText, tileLengthText, tileWidthText, tileAreaText) {
    var floorArea = parseOptional(floorAreaText, 'Floor area in square metres');
    var floorLength = null;
    var floorWidth = null;
    if (floorArea === null) {
      floorLength = parseNum(floorLengthText, 'Floor length in metres');
      floorWidth = parseNum(floorWidthText, 'Floor width in metres');
      floorArea = floorLength * floorWidth;
    }
    var tileArea = parseOptional(tileAreaText, 'Tile area in square metres');
    var tileLength = null;
    var tileWidth = null;
    if (tileArea === null) {
      tileLength = parseNum(tileLengthText, 'Tile length in millimetres');
      tileWidth = parseNum(tileWidthText, 'Tile width in millimetres');
      tileArea = tileLength * tileWidth / 1000000;
    }
    var exact = floorArea / tileArea;
    var tiles = Math.ceil(exact);
    return { floorLength: floorLength, floorWidth: floorWidth, floorArea: floorArea, tileLength: tileLength, tileWidth: tileWidth, tileArea: tileArea, exact: exact, tiles: tiles };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Tile calculator results (tiles equals floor area divided by tile area, rounded up)');
    if (outcome.floorLength !== null) {
      lines.push('Floor length: ' + outcome.floorLength.toFixed(2) + ' metres');
      lines.push('Floor width: ' + outcome.floorWidth.toFixed(2) + ' metres');
    }
    lines.push('Floor area: ' + outcome.floorArea.toFixed(2) + ' square metres');
    if (outcome.tileLength !== null) {
      lines.push('Tile length: ' + outcome.tileLength.toFixed(2) + ' millimetres');
      lines.push('Tile width: ' + outcome.tileWidth.toFixed(2) + ' millimetres');
    }
    lines.push('Tile area: ' + outcome.tileArea.toFixed(4) + ' square metres');
    lines.push('Exact tiles: ' + outcome.exact.toFixed(2));
    lines.push('Tiles needed: ' + outcome.tiles);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Tiles needed', num: outcome.tiles },
      { label: 'Floor area in square metres', num: Math.round(outcome.floorArea * 100) / 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcTile: calcTile, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'tc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="tile-calculator"]');
    if (!root) { return; }
    var floorLengthInput = root.querySelector('#tc-flength');
    var floorWidthInput = root.querySelector('#tc-fwidth');
    var floorAreaInput = root.querySelector('#tc-farea');
    var tileLengthInput = root.querySelector('#tc-tlength');
    var tileWidthInput = root.querySelector('#tc-twidth');
    var tileAreaInput = root.querySelector('#tc-tarea');
    var result = root.querySelector('#tc-result');
    var error = root.querySelector('#tc-error');
    var status = root.querySelector('#tc-status');
    var chart = root.querySelector('#tc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcTile(floorLengthInput.value, floorWidthInput.value, floorAreaInput.value, tileLengthInput.value, tileWidthInput.value, tileAreaInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Tiles worked out.';
    }

    function clearAll() {
      floorLengthInput.value = '';
      floorWidthInput.value = '';
      floorAreaInput.value = '';
      tileLengthInput.value = '';
      tileWidthInput.value = '';
      tileAreaInput.value = '';
      floorLengthInput.focus();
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

    root.querySelector('#tc-calc').addEventListener('click', calcNow);
    root.querySelector('#tc-clear').addEventListener('click', clearAll);
    root.querySelector('#tc-example').addEventListener('click', function () {
      floorLengthInput.value = '5';
      floorWidthInput.value = '2';
      floorAreaInput.value = '';
      tileLengthInput.value = '300';
      tileWidthInput.value = '300';
      tileAreaInput.value = '';
      calcNow();
    });
    root.querySelector('#tc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'tile-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
