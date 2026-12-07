(function () {
  'use strict';

  function wordCount(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function checkTitle(titleText) {
    var text = String(titleText || '').trim();
    if (text === '') {
      throw new Error('Title is empty. Type a YouTube title.');
    }
    var length = text.length;
    var advice;
    if (length > 100) {
      advice = 'Too long. YouTube titles can be up to 100 characters, so shorten this title.';
    } else if (length < 40) {
      advice = 'Short. You have room to add a few clear words about the video.';
    } else if (length <= 70) {
      advice = 'Good length. This title fits well and stays inside the 100 character limit.';
    } else {
      advice = 'Long but inside the limit. It fits, but the end may get cut off in search results.';
    }
    return { text: text, length: length, wordTotal: wordCount(text), limit: 100, advice: advice };
  }

  function titleText(outcome) {
    var lines = [];
    lines.push('YouTube title');
    lines.push('Title: ' + outcome.text);
    lines.push('Length: ' + outcome.length + ' characters');
    lines.push('Limit: 100 characters');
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
    module.exports = { checkTitle: checkTitle, wordCount: wordCount, titleText: titleText, chartRows: chartRows };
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
      row.setAttribute('class', 'yt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'yt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'yt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="youtube-title-length-checker"]');
    if (!root) { return; }
    var titleInput = root.querySelector('#yt-title');
    var result = root.querySelector('#yt-result');
    var error = root.querySelector('#yt-error');
    var status = root.querySelector('#yt-status');
    var chart = root.querySelector('#yt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = checkTitle(titleInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = titleText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Title checked.';
    }

    function clearAll() {
      titleInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      titleInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#yt-calc').addEventListener('click', calcNow);
    root.querySelector('#yt-clear').addEventListener('click', clearAll);
    root.querySelector('#yt-example').addEventListener('click', function () {
      titleInput.value = 'How to Learn Python in 30 Days';
      calcNow();
    });
    root.querySelector('#yt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#yt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'youtube-title-length-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
