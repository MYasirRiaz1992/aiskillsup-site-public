(function () {
  'use strict';

  function splitThread(text, limit) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (clean === '') {
      throw new Error('Type some text first.');
    }
    var max = Number(limit);
    if (!isFinite(max) || max < 10 || max > 280) {
      throw new Error('Enter a limit from 10 to 280 characters.');
    }
    var parts = [];
    var words = clean.split(' ');
    var current = '';
    function pushCurrent() {
      if (current !== '') { parts.push(current); current = ''; }
    }
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      while (word.length > max) {
        pushCurrent();
        parts.push(word.slice(0, max));
        word = word.slice(max);
      }
      if (current === '') {
        current = word;
      } else if (current.length + 1 + word.length <= max) {
        current = current + ' ' + word;
      } else {
        pushCurrent();
        current = word;
      }
    }
    pushCurrent();
    return parts;
  }

  function formatThread(parts) {
    var lines = [];
    lines.push('Total tweets: ' + parts.length + '.');
    for (var i = 0; i < parts.length; i++) {
      lines.push('Tweet ' + (i + 1) + ' of ' + parts.length + ' (' + parts[i].length + ' characters):');
      lines.push(parts[i]);
    }
    return lines.join('\n');
  }

  function tweetLengths(parts) {
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      out.push({ label: 'Tweet ' + (i + 1), chars: parts[i].length });
    }
    return out;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { splitThread: splitThread, formatThread: formatThread, tweetLengths: tweetLengths };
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

  function drawChart(chartEl, rows, limit) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    for (var i = 0; i < rows.length; i++) {
      var row = document.createElement('div');
      row.setAttribute('class', 'tool-bar-row');
      var label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].chars + ' of ' + limit;
      var bar = document.createElement('div');
      bar.setAttribute('class', 'tool-bar');
      bar.style.width = Math.max(2, Math.round(rows[i].chars / limit * 100)) + '%';
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="twitter-thread-maker"]');
    if (!root) { return; }
    var textInput = root.querySelector('#tt-text');
    var limitInput = root.querySelector('#tt-limit');
    var result = root.querySelector('#tt-result');
    var error = root.querySelector('#tt-error');
    var status = root.querySelector('#tt-status');
    var chart = root.querySelector('#tt-chart');
    if (!textInput || !limitInput || !result || !error || !status || !chart) { return; }

    function splitNow() {
      error.textContent = '';
      status.textContent = '';
      var parts;
      try {
        parts = splitThread(textInput.value, limitInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (chart.firstChild) { chart.removeChild(chart.firstChild); }
        return;
      }
      result.textContent = formatThread(parts);
      drawChart(chart, tweetLengths(parts), Number(limitInput.value));
      status.textContent = 'Split into ' + parts.length + ' tweet' + (parts.length === 1 ? '' : 's') + '.';
    }

    function clearAll() {
      textInput.value = '';
      limitInput.value = '280';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      textInput.focus();
    }

    textInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tt-split').addEventListener('click', splitNow);
    root.querySelector('#tt-clear').addEventListener('click', clearAll);
    root.querySelector('#tt-example').addEventListener('click', function () {
      var sample = 'Learning in public is one of the best ways to grow. When you share what you learn, you help others and you learn it twice. Start small, post often, and keep going even when few people reply. Your future self will thank you for the notes you leave behind.';
      textInput.value = sample;
      limitInput.value = '280';
      splitNow();
    });
    root.querySelector('#tt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'twitter-thread-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
