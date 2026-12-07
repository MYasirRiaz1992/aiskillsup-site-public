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

  function calculateGardenPlan(lengthText, widthText, spacingText) {
    var length = parsePositiveNum(lengthText, 'bed length in metres');
    var width = parsePositiveNum(widthText, 'bed width in metres');
    var spacing = parsePositiveNum(spacingText, 'plant spacing in metres');
    var area = round2(length * width);
    var alongLength = Math.floor(length / spacing);
    var alongWidth = Math.floor(width / spacing);
    var plants = alongLength * alongWidth;
    return { length: length, width: width, spacing: spacing, area: area, alongLength: alongLength, alongWidth: alongWidth, plants: plants };
  }

  function gardenPlanText(lengthText, widthText, spacingText) {
    var outcome = calculateGardenPlan(lengthText, widthText, spacingText);
    var lines = [];
    lines.push('Bed size: ' + outcome.length + ' m by ' + outcome.width + ' m.');
    lines.push('Area: ' + outcome.area + ' square metres.');
    lines.push('Plants that fit at ' + outcome.spacing + ' m spacing: ' + outcome.plants + ' (' + outcome.alongLength + ' along the length and ' + outcome.alongWidth + ' along the width).');
    return lines.join('\n');
  }


  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateGardenPlan: calculateGardenPlan, gardenPlanText: gardenPlanText };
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
      row.setAttribute('class', 'gp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="garden-planner"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#gp-length');
    var widthInput = root.querySelector('#gp-width');
    var spacingInput = root.querySelector('#gp-spacing');
    var result = root.querySelector('#gp-result');
    var error = root.querySelector('#gp-error');
    var status = root.querySelector('#gp-status');
    var chart = root.querySelector('#gp-chart');
    if (!lengthInput || !widthInput || !spacingInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculateGardenPlan(lengthInput.value, widthInput.value, spacingInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = gardenPlanText(lengthInput.value, widthInput.value, spacingInput.value);
      renderChart(chart, [
        { label: 'Length (m)', num: outcome.length, max: 10 },
        { label: 'Width (m)', num: outcome.width, max: 10 },
        { label: 'Area (square m)', num: outcome.area, max: 100 }
      ]);
      status.textContent = 'Garden plan ready.';
    }

    function clearAll() {
      lengthInput.value = '';
      widthInput.value = '';
      spacingInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      lengthInput.focus();
    }

    lengthInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gp-calc').addEventListener('click', calcNow);
    root.querySelector('#gp-clear').addEventListener('click', clearAll);
    root.querySelector('#gp-example').addEventListener('click', function () {
      lengthInput.value = '4';
      widthInput.value = '2';
      spacingInput.value = '0.5';
      calcNow();
    });
    root.querySelector('#gp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'garden-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
