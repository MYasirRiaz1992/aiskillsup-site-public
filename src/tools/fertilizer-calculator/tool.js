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

  function parsePercentNum(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (String(text || '').trim() === '' || isNaN(num) || num < 0 || num > 100) {
      throw new Error('Type a number from 0 to 100 for ' + label + '.');
    }
    return num;
  }

  function calculateFertilizer(areaText, nitrogenText, phosphorusText, potassiumText, targetText) {
    var area = parsePositiveNum(areaText, 'lawn area in square feet');
    var nitrogenPct = parsePercentNum(nitrogenText, 'the nitrogen number on the bag');
    var phosphorusPct = parsePercentNum(phosphorusText, 'the phosphorus number on the bag');
    var potassiumPct = parsePercentNum(potassiumText, 'the potassium number on the bag');
    var target = parsePositiveNum(targetText, 'target nitrogen in pounds per 1000 square feet');
    if (nitrogenPct === 0) {
      throw new Error('The nitrogen number on your bag is zero, so this fertilizer cannot meet a nitrogen target. Check the bag, or use a fertilizer that contains nitrogen.');
    }
    var productPerThousand = target / (nitrogenPct / 100);
    var totalProduct = productPerThousand * area / 1000;
    return {
      area: area,
      nitrogenPct: nitrogenPct,
      phosphorusPct: phosphorusPct,
      potassiumPct: potassiumPct,
      target: target,
      productPerThousand: round2(productPerThousand),
      totalProduct: round2(totalProduct),
      nitrogenDelivered: round2(totalProduct * nitrogenPct / 100),
      phosphorusDelivered: round2(totalProduct * phosphorusPct / 100),
      potassiumDelivered: round2(totalProduct * potassiumPct / 100)
    };
  }

  function fertilizerText(areaText, nitrogenText, phosphorusText, potassiumText, targetText) {
    var outcome = calculateFertilizer(areaText, nitrogenText, phosphorusText, potassiumText, targetText);
    var lines = [];
    lines.push('Lawn area: ' + outcome.area + ' square feet. Bag numbers: ' + outcome.nitrogenPct + ' ' + outcome.phosphorusPct + ' ' + outcome.potassiumPct + '.');
    lines.push('Fertilizer to spread: ' + outcome.totalProduct + ' pounds in total.');
    lines.push('That is ' + outcome.productPerThousand + ' pounds per 1000 square feet.');
    lines.push('Nitrogen delivered: ' + outcome.nitrogenDelivered + ' pounds. Phosphorus delivered: ' + outcome.phosphorusDelivered + ' pounds. Potassium delivered: ' + outcome.potassiumDelivered + ' pounds.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateFertilizer: calculateFertilizer, fertilizerText: fertilizerText };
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
      row.setAttribute('class', 'fc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="fertilizer-calculator"]');
    if (!root) { return; }
    var areaInput = root.querySelector('#fc-area');
    var nitrogenInput = root.querySelector('#fc-nitrogen');
    var phosphorusInput = root.querySelector('#fc-phosphorus');
    var potassiumInput = root.querySelector('#fc-potassium');
    var targetInput = root.querySelector('#fc-target');
    var result = root.querySelector('#fc-result');
    var error = root.querySelector('#fc-error');
    var status = root.querySelector('#fc-status');
    var chart = root.querySelector('#fc-chart');
    if (!areaInput || !nitrogenInput || !phosphorusInput || !potassiumInput || !targetInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculateFertilizer(areaInput.value, nitrogenInput.value, phosphorusInput.value, potassiumInput.value, targetInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = fertilizerText(areaInput.value, nitrogenInput.value, phosphorusInput.value, potassiumInput.value, targetInput.value);
      renderChart(chart, [
        { label: 'Product (lb)', num: outcome.totalProduct, max: 100 },
        { label: 'Nitrogen (lb)', num: outcome.nitrogenDelivered, max: 100 },
        { label: 'Phosphorus (lb)', num: outcome.phosphorusDelivered, max: 100 },
        { label: 'Potassium (lb)', num: outcome.potassiumDelivered, max: 100 }
      ]);
      status.textContent = 'Fertilizer amount ready.';
    }

    function clearAll() {
      areaInput.value = '';
      nitrogenInput.value = '';
      phosphorusInput.value = '';
      potassiumInput.value = '';
      targetInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      areaInput.focus();
    }

    areaInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fc-calc').addEventListener('click', calcNow);
    root.querySelector('#fc-clear').addEventListener('click', clearAll);
    root.querySelector('#fc-example').addEventListener('click', function () {
      areaInput.value = '5000';
      nitrogenInput.value = '10';
      phosphorusInput.value = '10';
      potassiumInput.value = '10';
      targetInput.value = '1';
      calcNow();
    });
    root.querySelector('#fc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fertilizer-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
