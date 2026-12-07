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

  function calcBodyFat(sexText, waistText, neckText, hipText, heightText) {
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    if (sex !== 'male' && sex !== 'female') {
      throw new Error('Unknown sex. Pick male or female.');
    }
    var waist = parseNum(waistText, 'Waist in cm');
    var neck = parseNum(neckText, 'Neck in cm');
    var height = parseNum(heightText, 'Height in cm');
    var waistIn = waist / 2.54;
    var neckIn = neck / 2.54;
    var heightIn = height / 2.54;
    var hipIn = 0;
    var hip = 0;
    var bodyFat;
    if (sex === 'male') {
      if (waistIn <= neckIn) {
        throw new Error('Waist must be larger than neck. Check the two numbers.');
      }
      bodyFat = 86.010 * Math.log10(waistIn - neckIn) - 70.041 * Math.log10(heightIn) + 36.76;
    } else {
      hip = parseNum(hipText, 'Hip in cm');
      hipIn = hip / 2.54;
      if (waistIn + hipIn <= neckIn) {
        throw new Error('Waist plus hip must be larger than neck. Check the numbers.');
      }
      bodyFat = 163.205 * Math.log10(waistIn + hipIn - neckIn) - 97.684 * Math.log10(heightIn) - 78.387;
    }
    return { sex: sex, waist: waist, neck: neck, hip: hip, height: height, bodyFat: bodyFat };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Body fat percentage (US Navy formula)');
    lines.push('Sex: ' + outcome.sex);
    lines.push('Waist: ' + outcome.waist + ' cm');
    lines.push('Neck: ' + outcome.neck + ' cm');
    if (outcome.sex === 'female') {
      lines.push('Hip: ' + outcome.hip + ' cm');
    }
    lines.push('Height: ' + outcome.height + ' cm');
    lines.push('Body fat: ' + outcome.bodyFat.toFixed(1) + ' percent');
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Body fat percent', num: outcome.bodyFat },
      { label: 'Lean body percent', num: 100 - outcome.bodyFat }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBodyFat: calcBodyFat, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'bf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="body-fat-calculator"]');
    if (!root) { return; }
    var sexInput = root.querySelector('#bf-sex');
    var waistInput = root.querySelector('#bf-waist');
    var neckInput = root.querySelector('#bf-neck');
    var hipInput = root.querySelector('#bf-hip');
    var heightInput = root.querySelector('#bf-height');
    var result = root.querySelector('#bf-result');
    var error = root.querySelector('#bf-error');
    var status = root.querySelector('#bf-status');
    var chart = root.querySelector('#bf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBodyFat(sexInput.value, waistInput.value, neckInput.value, hipInput.value, heightInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Body fat calculated.';
    }

    function clearAll() {
      sexInput.value = 'male';
      waistInput.value = '';
      neckInput.value = '';
      hipInput.value = '';
      heightInput.value = '';
      waistInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter' || (event.key === 'Enter' && event.ctrlKey)) { calcNow(); }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#bf-calc').addEventListener('click', calcNow);
    root.querySelector('#bf-clear').addEventListener('click', clearAll);
    root.querySelector('#bf-example').addEventListener('click', function () {
      sexInput.value = 'male';
      waistInput.value = '90';
      neckInput.value = '40';
      hipInput.value = '';
      heightInput.value = '175';
      calcNow();
    });
    root.querySelector('#bf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'body-fat-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
