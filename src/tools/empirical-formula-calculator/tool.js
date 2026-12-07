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

  function parseNumZero(raw, label) {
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

  function parseAnyNum(raw, label) {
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

  function calcEmpirical(carbonText, hydrogenText, oxygenText) {
    var carbon = parseNum(carbonText, 'Carbon in percent');
    var hydrogen = parseNum(hydrogenText, 'Hydrogen in percent');
    var oxygen = parseNum(oxygenText, 'Oxygen in percent');
    var molesC = carbon / 12.011;
    var molesH = hydrogen / 1.008;
    var molesO = oxygen / 15.999;
    var smallest = Math.min(molesC, molesH, molesO);
    var rC = molesC / smallest;
    var rH = molesH / smallest;
    var rO = molesO / smallest;
    var best = null;
    var mult;
    for (mult = 1; mult <= 6; mult++) {
      var cI = Math.round(rC * mult);
      var hI = Math.round(rH * mult);
      var oI = Math.round(rO * mult);
      if (Math.abs(rC * mult - cI) < 0.05 && Math.abs(rH * mult - hI) < 0.05 && Math.abs(rO * mult - oI) < 0.05) {
        best = [cI, hI, oI];
        break;
      }
    }
    if (!best) { best = [Math.round(rC), Math.round(rH), Math.round(rO)]; }
    var formula = 'C' + (best[0] === 1 ? '' : String(best[0])) + 'H' + (best[1] === 1 ? '' : String(best[1])) + 'O' + (best[2] === 1 ? '' : String(best[2]));
    return { carbon: carbon, hydrogen: hydrogen, oxygen: oxygen, carbonRatio: best[0], hydrogenRatio: best[1], oxygenRatio: best[2], formula: formula };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Empirical formula calculator results (the simplest whole number ratio of the elements)');
    lines.push('Carbon: ' + outcome.carbon.toFixed(2) + ' percent');
    lines.push('Hydrogen: ' + outcome.hydrogen.toFixed(2) + ' percent');
    lines.push('Oxygen: ' + outcome.oxygen.toFixed(2) + ' percent');
    lines.push('Ratios: C ' + outcome.carbonRatio + ', H ' + outcome.hydrogenRatio + ', O ' + outcome.oxygenRatio);
    lines.push('Empirical formula: ' + outcome.formula);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Carbon ratio', num: Math.round(outcome.carbonRatio * 100) / 100 },
      { label: 'Hydrogen ratio', num: Math.round(outcome.hydrogenRatio * 100) / 100 },
      { label: 'Oxygen ratio', num: Math.round(outcome.oxygenRatio * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcEmpirical: calcEmpirical, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'ef-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ef-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ef-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="empirical-formula-calculator"]');
    if (!root) { return; }
    var carbonInput = root.querySelector('#ef-carbon');
    var hydrogenInput = root.querySelector('#ef-hydrogen');
    var oxygenInput = root.querySelector('#ef-oxygen');
    var result = root.querySelector('#ef-result');
    var error = root.querySelector('#ef-error');
    var status = root.querySelector('#ef-status');
    var chart = root.querySelector('#ef-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcEmpirical(carbonInput.value, hydrogenInput.value, oxygenInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Empirical formula worked out.';
    }

    function clearAll() {
      carbonInput.value = '';
      hydrogenInput.value = '';
      oxygenInput.value = '';
      carbonInput.focus();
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

    root.querySelector('#ef-calc').addEventListener('click', calcNow);
    root.querySelector('#ef-clear').addEventListener('click', clearAll);
    root.querySelector('#ef-example').addEventListener('click', function () {
      carbonInput.value = '40';
      hydrogenInput.value = '6.7';
      oxygenInput.value = '53.3';
      calcNow();
    });
    root.querySelector('#ef-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ef-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'empirical-formula-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
