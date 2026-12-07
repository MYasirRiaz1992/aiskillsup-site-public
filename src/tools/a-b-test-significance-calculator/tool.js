(function () {
  'use strict';

  function parseNum(raw, label) {
    var text = String(raw === undefined || raw === null ? '' : raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' cannot be negative. Type zero or more.');
    }
    return num;
  }

  function erfApprox(x) {
    var sign = x < 0 ? -1 : 1;
    var absX = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * absX);
    var poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
    return sign * (1 - poly * Math.exp(-absX * absX));
  }

  function normalCdf(x) {
    return 0.5 * (1 + erfApprox(x / Math.sqrt(2)));
  }

  function calcAbTest(convA, visitorsA, convB, visitorsB) {
    var aConv = parseNum(convA, 'Conversions for version A');
    var aVisit = parseNum(visitorsA, 'Visitors for version A');
    var bConv = parseNum(convB, 'Conversions for version B');
    var bVisit = parseNum(visitorsB, 'Visitors for version B');
    if (aVisit === 0) {
      throw new Error('Visitors for version A cannot be zero. Type a number above zero.');
    }
    if (bVisit === 0) {
      throw new Error('Visitors for version B cannot be zero. Type a number above zero.');
    }
    if (aConv > aVisit) {
      throw new Error('Conversions for version A cannot be more than visitors for version A.');
    }
    if (bConv > bVisit) {
      throw new Error('Conversions for version B cannot be more than visitors for version B.');
    }
    var rateA = aConv / aVisit * 100;
    var rateB = bConv / bVisit * 100;
    var pooled = (aConv + bConv) / (aVisit + bVisit);
    var se = Math.sqrt(pooled * (1 - pooled) * (1 / aVisit + 1 / bVisit));
    if (se === 0) {
      throw new Error('The test cannot be worked out because both versions had no conversions or every visitor converted.');
    }
    var zScore = (bConv / bVisit - aConv / aVisit) / se;
    var pNum = 2 * (1 - normalCdf(Math.abs(zScore)));
    var significant = Math.abs(zScore) >= 1.96;
    return { convA: aConv, visitorsA: aVisit, convB: bConv, visitorsB: bVisit, rateA: rateA, rateB: rateB, zScore: zScore, pNum: pNum, significant: significant };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('A/B test significance');
    lines.push('This is a simple two-proportion z-test.');
    lines.push('Version A rate: ' + outcome.rateA.toFixed(2) + '%');
    lines.push('Version B rate: ' + outcome.rateB.toFixed(2) + '%');
    lines.push('Z-score: ' + outcome.zScore.toFixed(2));
    lines.push('P-value: ' + outcome.pNum.toFixed(4));
    lines.push(outcome.significant ? 'Result: significant at 95 percent confidence.' : 'Result: not significant at 95 percent confidence.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Version A rate', num: outcome.rateA },
      { label: 'Version B rate', num: outcome.rateB }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAbTest: calcAbTest, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'at-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(2) + '%';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'at-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'at-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num.toFixed(2));
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="a-b-test-significance-calculator"]');
    if (!root) { return; }
    var convA = root.querySelector('#at-conv-a');
    var visitorsA = root.querySelector('#at-visitors-a');
    var convB = root.querySelector('#at-conv-b');
    var visitorsB = root.querySelector('#at-visitors-b');
    var result = root.querySelector('#at-result');
    var error = root.querySelector('#at-error');
    var status = root.querySelector('#at-status');
    var chart = root.querySelector('#at-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcAbTest(convA.value, visitorsA.value, convB.value, visitorsB.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'A/B test checked.';
    }

    function clearAll() {
      convA.value = '';
      visitorsA.value = '';
      convB.value = '';
      visitorsB.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      convA.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#at-calc').addEventListener('click', calcNow);
    root.querySelector('#at-clear').addEventListener('click', clearAll);
    root.querySelector('#at-example').addEventListener('click', function () {
      convA.value = '100';
      visitorsA.value = '1000';
      convB.value = '120';
      visitorsB.value = '1000';
      calcNow();
    });
    root.querySelector('#at-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#at-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'a-b-test-significance-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
