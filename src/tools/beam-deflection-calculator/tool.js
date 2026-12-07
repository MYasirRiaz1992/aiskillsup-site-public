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

  function calcBeamDeflection(loadText, spanText, elasticText, inertiaText) {
    var load = parseNum(loadText, 'Uniform load in kilonewtons per metre');
    var span = parseNum(spanText, 'Span in metres');
    var elastic = parseNum(elasticText, 'Elastic modulus in gigapascals');
    var inertia = parseNum(inertiaText, 'Moment of inertia in centimetres to the power 4');
    var loadN = load * 1000;
    var elasticPa = elastic * 1000000000;
    var inertiaM4 = inertia * 0.00000001;
    var deltaM = 5 * loadN * Math.pow(span, 4) / (384 * elasticPa * inertiaM4);
    var deltaMm = deltaM * 1000;
    return { load: load, span: span, elastic: elastic, inertia: inertia, deltaMm: deltaMm };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Beam deflection calculator results (deflection equals 5 times load times span to the power 4, divided by 384 times E times I)');
    lines.push('Uniform load: ' + outcome.load.toFixed(2) + ' kilonewtons per metre');
    lines.push('Span: ' + outcome.span.toFixed(2) + ' metres');
    lines.push('Elastic modulus: ' + outcome.elastic.toFixed(2) + ' gigapascals');
    lines.push('Moment of inertia: ' + outcome.inertia.toFixed(2) + ' centimetres to the power 4');
    lines.push('Deflection: ' + outcome.deltaMm.toFixed(2) + ' millimetres');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Deflection in millimetres', num: Math.round(outcome.deltaMm * 100) / 100 },
      { label: 'Span in metres', num: Math.round(outcome.span * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBeamDeflection: calcBeamDeflection, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'bd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="beam-deflection-calculator"]');
    if (!root) { return; }
    var loadInput = root.querySelector('#bd-load');
    var spanInput = root.querySelector('#bd-span');
    var elasticInput = root.querySelector('#bd-elastic');
    var inertiaInput = root.querySelector('#bd-inertia');
    var result = root.querySelector('#bd-result');
    var error = root.querySelector('#bd-error');
    var status = root.querySelector('#bd-status');
    var chart = root.querySelector('#bd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBeamDeflection(loadInput.value, spanInput.value, elasticInput.value, inertiaInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Beam deflection worked out.';
    }

    function clearAll() {
      loadInput.value = '';
      spanInput.value = '';
      elasticInput.value = '';
      inertiaInput.value = '';
      loadInput.focus();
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

    root.querySelector('#bd-calc').addEventListener('click', calcNow);
    root.querySelector('#bd-clear').addEventListener('click', clearAll);
    root.querySelector('#bd-example').addEventListener('click', function () {
      loadInput.value = '10';
      spanInput.value = '5';
      elasticInput.value = '200';
      inertiaInput.value = '10000';
      calcNow();
    });
    root.querySelector('#bd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'beam-deflection-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
