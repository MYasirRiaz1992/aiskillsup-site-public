(function () {
  'use strict';

  function wordCount(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function analyzeHeadline(text) {
    var headline = String(text || '').trim();
    if (headline === '') {
      throw new Error('Headline is empty. Type a headline.');
    }
    var length = headline.length;
    var advice;
    if (length < 30) {
      advice = 'Short. Add a few more words so readers know what the page is about.';
    } else if (length <= 60) {
      advice = 'Good length. This headline fits well in search results and on the page.';
    } else {
      advice = 'Too long. It may get cut off in search results, so shorten it.';
    }
    return { text: headline, length: length, advice: advice, wordTotal: wordCount(headline) };
  }

  function headlineText(outcome) {
    var lines = [];
    lines.push('Headline');
    lines.push('Headline: ' + outcome.text);
    lines.push('Length: ' + outcome.length + ' characters');
    lines.push('Words: ' + outcome.wordTotal);
    lines.push('Advice: ' + outcome.advice);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Characters', num: outcome.length },
      { label: 'Words', num: outcome.wordTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { analyzeHeadline: analyzeHeadline, wordCount: wordCount, headlineText: headlineText, chartRows: chartRows };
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
      row.setAttribute('class', 'ha-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ha-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ha-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="headline-analyzer"]');
    if (!root) { return; }
    var headline = root.querySelector('#ha-headline');
    var result = root.querySelector('#ha-result');
    var error = root.querySelector('#ha-error');
    var status = root.querySelector('#ha-status');
    var chart = root.querySelector('#ha-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = analyzeHeadline(headline.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = headlineText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Headline tested.';
    }

    function clearAll() {
      headline.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      headline.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ha-calc').addEventListener('click', calcNow);
    root.querySelector('#ha-clear').addEventListener('click', clearAll);
    root.querySelector('#ha-example').addEventListener('click', function () {
      headline.value = 'How to Learn Python in 30 Days';
      calcNow();
    });
    root.querySelector('#ha-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ha-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'headline-analyzer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
