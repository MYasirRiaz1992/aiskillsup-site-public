(function () {
  'use strict';

  function parseNumbers(raw) {
    var out = [];
    var bits = String(raw || '').split(',');
    for (var i = 0; i < bits.length; i++) {
      var bit = bits[i].trim();
      if (bit === '') { continue; }
      var num = Number(bit);
      if (!isFinite(num)) {
        throw new Error('Each entry must be a number. Check the entry: ' + bit + '.');
      }
      out.push(num);
    }
    return out;
  }

  function tTest(numbers, mu) {
    if (!numbers || numbers.length < 2) {
      throw new Error('Enter at least two numbers.');
    }
    var popMean = Number(mu);
    if (!isFinite(popMean)) {
      throw new Error('Enter the population mean as a number.');
    }
    var n = numbers.length;
    var sum = 0;
    for (var i = 0; i < n; i++) { sum = sum + numbers[i]; }
    var mean = sum / n;
    var sqSum = 0;
    for (var j = 0; j < n; j++) {
      var gap = numbers[j] - mean;
      sqSum = sqSum + gap * gap;
    }
    var variance = sqSum / (n - 1);
    var sd = Math.sqrt(variance);
    var se = sd / Math.sqrt(n);
    var t = (mean - popMean) / se;
    return {
      n: n,
      mean: mean,
      variance: variance,
      sd: sd,
      se: se,
      t: t,
      popMean: popMean
    };
  }

  function formatTTest(out) {
    var lines = [];
    lines.push('Sample size: ' + out.n + '.');
    lines.push('Sample mean: ' + out.mean.toFixed(4) + '.');
    lines.push('Sample variance: ' + out.variance.toFixed(4) + '.');
    lines.push('Sample standard deviation: ' + out.sd.toFixed(4) + '.');
    lines.push('Standard error: ' + out.se.toFixed(4) + '.');
    lines.push('Population mean tested: ' + out.popMean + '.');
    lines.push('t value: ' + out.t.toFixed(4) + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tTest: tTest, parseNumbers: parseNumbers, formatTTest: formatTTest };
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

  function drawChart(chartEl, numbers, mean) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var max = 1;
    for (var i = 0; i < numbers.length; i++) {
      if (Math.abs(numbers[i]) > max) { max = Math.abs(numbers[i]); }
    }
    for (var j = 0; j < numbers.length; j++) {
      var row = document.createElement('div');
      row.setAttribute('class', 'tool-bar-row');
      var label = document.createElement('span');
      label.textContent = 'Number ' + (j + 1) + ': ' + numbers[j] + ' (mean: ' + mean.toFixed(2) + ')';
      var bar = document.createElement('div');
      bar.setAttribute('class', 'tool-bar');
      bar.style.width = Math.max(2, Math.round(Math.abs(numbers[j]) / max * 100)) + '%';
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="t-test-calculator"]');
    if (!root) { return; }
    var dataInput = root.querySelector('#tc-data');
    var muInput = root.querySelector('#tc-mu');
    var result = root.querySelector('#tc-result');
    var error = root.querySelector('#tc-error');
    var status = root.querySelector('#tc-status');
    var chart = root.querySelector('#tc-chart');
    if (!dataInput || !muInput || !result || !error || !status || !chart) { return; }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      var numbers;
      try {
        numbers = parseNumbers(dataInput.value);
        out = tTest(numbers, muInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (chart.firstChild) { chart.removeChild(chart.firstChild); }
        return;
      }
      result.textContent = formatTTest(out);
      drawChart(chart, numbers, out.mean);
      status.textContent = 't test done. t value: ' + out.t.toFixed(4) + '.';
    }

    function clearAll() {
      dataInput.value = '';
      muInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      dataInput.focus();
    }

    dataInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tc-run').addEventListener('click', runNow);
    root.querySelector('#tc-clear').addEventListener('click', clearAll);
    root.querySelector('#tc-example').addEventListener('click', function () {
      dataInput.value = '2, 4, 6, 8, 10';
      muInput.value = '5';
      runNow();
    });
    root.querySelector('#tc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 't-test-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
