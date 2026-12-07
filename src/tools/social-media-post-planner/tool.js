(function () {
  'use strict';

  function planPost(platform, date, caption, link) {
    var platformText = String(platform === undefined || platform === null ? '' : platform).trim();
    if (platformText === '') {
      throw new Error('Platform is empty. Pick a platform.');
    }
    var dateText = String(date === undefined || date === null ? '' : date).trim();
    if (dateText === '') {
      throw new Error('Date is empty. Pick a date.');
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) {
      throw new Error('Date is not valid. Use the form year month day, such as 2026-12-07.');
    }
    var captionText = String(caption === undefined || caption === null ? '' : caption).trim();
    if (captionText === '') {
      throw new Error('Caption is empty. Type a caption.');
    }
    var linkText = String(link === undefined || link === null ? '' : link).trim();
    if (linkText === '') {
      throw new Error('Link is empty. Type a link.');
    }
    if (linkText.indexOf('http://') !== 0 && linkText.indexOf('https://') !== 0) {
      throw new Error('Link must start with http:// or https://.');
    }
    return { platform: platformText, date: dateText, caption: captionText, link: linkText };
  }

  function planText(outcome) {
    var lines = [];
    lines.push('Social media post plan');
    lines.push('Platform: ' + outcome.platform);
    lines.push('Date: ' + outcome.date);
    lines.push('Caption: ' + outcome.caption);
    lines.push('Link: ' + outcome.link);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Caption characters', num: outcome.caption.length },
      { label: 'Link characters', num: outcome.link.length }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { planPost: planPost, planText: planText, chartRows: chartRows };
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
      row.setAttribute('class', 'sp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="social-media-post-planner"]');
    if (!root) { return; }
    var platform = root.querySelector('#sp-platform');
    var date = root.querySelector('#sp-date');
    var caption = root.querySelector('#sp-caption');
    var link = root.querySelector('#sp-link');
    var result = root.querySelector('#sp-result');
    var error = root.querySelector('#sp-error');
    var status = root.querySelector('#sp-status');
    var chart = root.querySelector('#sp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = planPost(platform.value, date.value, caption.value, link.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = planText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Post plan ready.';
    }

    function clearAll() {
      platform.value = 'Instagram';
      date.value = '';
      caption.value = '';
      link.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      platform.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sp-calc').addEventListener('click', calcNow);
    root.querySelector('#sp-clear').addEventListener('click', clearAll);
    root.querySelector('#sp-example').addEventListener('click', function () {
      platform.value = 'Instagram';
      date.value = '2026-12-07';
      caption.value = 'New Python lesson is live';
      link.value = 'https://example.com/python';
      calcNow();
    });
    root.querySelector('#sp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'social-media-post-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
