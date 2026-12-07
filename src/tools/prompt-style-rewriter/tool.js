(function () {
  'use strict';

  function countWords(text) {
    var clean = String(text || '').trim();
    if (clean === '') { return 0; }
    return clean.split(/\s+/).length;
  }

  function cleanPrompt(text) {
    var clean = String(text || '').trim();
    if (clean === '') {
      throw new Error('Type your prompt first.');
    }
    if (clean.charAt(clean.length - 1) === '.') {
      clean = clean.slice(0, clean.length - 1);
    }
    return clean;
  }

  function lowerFirst(text) {
    if (text === '') { return text; }
    return text.charAt(0).toLowerCase() + text.slice(1);
  }

  function rewritePrompt(text, style) {
    var clean = cleanPrompt(text);
    var picked = String(style || '').trim().toLowerCase();
    if (picked === 'formal') {
      return 'Please ' + lowerFirst(clean) + ' in a formal and professional tone.';
    }
    if (picked === 'casual') {
      return lowerFirst(clean) + ', in a relaxed and friendly way.';
    }
    if (picked === 'short') {
      var words = clean.split(/\s+/).slice(0, 5);
      return words.join(' ') + '.';
    }
    if (picked === 'detailed') {
      return clean + '. Include clear details, examples, and step by step guidance.';
    }
    throw new Error('Choose a style: formal, casual, short or detailed.');
  }

  function rewriteResult(text, style) {
    var rewritten = rewritePrompt(text, style);
    return {
      original: String(text || '').trim(),
      originalWords: countWords(text),
      rewritten: rewritten,
      rewrittenWords: countWords(rewritten),
      style: String(style || '').trim().toLowerCase()
    };
  }

  function rewriteText(text, style) {
    var outcome = rewriteResult(text, style);
    var lines = [];
    lines.push('Style: ' + outcome.style + '.');
    lines.push('Rewritten prompt: ' + outcome.rewritten);
    lines.push('Original words: ' + outcome.originalWords + '. Rewritten words: ' + outcome.rewrittenWords + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countWords: countWords, rewritePrompt: rewritePrompt, rewriteResult: rewriteResult, rewriteText: rewriteText };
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
    var max = 1;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > max) { max = rows[i].num; }
    }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ps-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ps-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ps-chart-bar');
      pct = Math.round(rows[i].num / max * 100);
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
    var root = document.querySelector('[data-tool-shell="prompt-style-rewriter"]');
    if (!root) { return; }
    var promptInput = root.querySelector('#ps-prompt');
    var styleInput = root.querySelector('#ps-style');
    var result = root.querySelector('#ps-result');
    var error = root.querySelector('#ps-error');
    var status = root.querySelector('#ps-status');
    var chart = root.querySelector('#ps-chart');
    if (!promptInput || !styleInput || !result || !error || !status || !chart) { return; }

    function rewriteNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = rewriteResult(promptInput.value, styleInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = rewriteText(promptInput.value, styleInput.value);
      renderChart(chart, [
        { label: 'Original words', num: outcome.originalWords },
        { label: 'Rewritten words', num: outcome.rewrittenWords }
      ]);
      status.textContent = 'Prompt rewritten.';
    }

    function clearAll() {
      promptInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      promptInput.focus();
    }

    promptInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ps-rewrite').addEventListener('click', rewriteNow);
    root.querySelector('#ps-clear').addEventListener('click', clearAll);
    root.querySelector('#ps-example').addEventListener('click', function () {
      promptInput.value = 'Write a story';
      styleInput.value = 'formal';
      rewriteNow();
    });
    root.querySelector('#ps-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ps-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-style-rewriter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
