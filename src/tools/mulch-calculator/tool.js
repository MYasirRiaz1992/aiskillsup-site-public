(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function parsePositiveNum(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (String(text || '').trim() === '' || isNaN(num) || num <= 0) {
      throw new Error('Type a number above zero for ' + label + '.');
    }
    return num;
  }

  function calculateMulch(lengthText, widthText, depthText) {
    var length = parsePositiveNum(lengthText, 'bed length in feet');
    var width = parsePositiveNum(widthText, 'bed width in feet');
    var depthInches = parsePositiveNum(depthText, 'mulch depth in inches');
    var cubicFeet = round2(length * width * depthInches / 12);
    var cubicYards = round2(length * width * depthInches / 12 / 27);
    var bags = Math.ceil(length * width * depthInches / 12 / 2);
    return {
      length: length,
      width: width,
      depthInches: depthInches,
      cubicFeet: cubicFeet,
      cubicYards: cubicYards,
      bags: bags
    };
  }

  function mulchText(lengthText, widthText, depthText) {
    var outcome = calculateMulch(lengthText, widthText, depthText);
    var lines = [];
    lines.push('Bed size: ' + outcome.length + ' ft by ' + outcome.width + ' ft, mulch ' + outcome.depthInches + ' inches deep.');
    lines.push('Mulch needed: ' + outcome.cubicFeet + ' cubic feet.');
    lines.push('That is ' + outcome.cubicYards + ' cubic yards for a bulk order.');
    lines.push('Bags to buy: ' + outcome.bags + ' bags of 2 cubic feet each.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateMulch: calculateMulch, mulchText: mulchText };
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
      row.setAttribute('class', 'mc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="mulch-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#mc-length');
    var widthInput = root.querySelector('#mc-width');
    var depthInput = root.querySelector('#mc-depth');
    var result = root.querySelector('#mc-result');
    var error = root.querySelector('#mc-error');
    var status = root.querySelector('#mc-status');
    var chart = root.querySelector('#mc-chart');
    if (!lengthInput || !widthInput || !depthInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculateMulch(lengthInput.value, widthInput.value, depthInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = mulchText(lengthInput.value, widthInput.value, depthInput.value);
      renderChart(chart, [
        { label: 'Length (ft)', num: outcome.length, max: 50 },
        { label: 'Width (ft)', num: outcome.width, max: 50 },
        { label: 'Depth (inches)', num: outcome.depthInches, max: 6 },
        { label: 'Mulch (cubic ft)', num: outcome.cubicFeet, max: 100 }
      ]);
      status.textContent = 'Mulch amount ready.';
    }

    function clearAll() {
      lengthInput.value = '';
      widthInput.value = '';
      depthInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      lengthInput.focus();
    }

    lengthInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mc-calc').addEventListener('click', calcNow);
    root.querySelector('#mc-clear').addEventListener('click', clearAll);
    root.querySelector('#mc-example').addEventListener('click', function () {
      lengthInput.value = '20';
      widthInput.value = '10';
      depthInput.value = '3';
      calcNow();
    });
    root.querySelector('#mc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mulch-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
