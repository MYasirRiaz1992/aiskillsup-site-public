(function () {
  'use strict';

  var FILLER_WORDS = ['very', 'really', 'just', 'please', 'actually', 'basically'];

  function countWords(text) {
    var clean = String(text || '').trim();
    if (clean === '') { return 0; }
    return clean.split(/\s+/).length;
  }

  function estimateTokens(text) {
    return Math.round(countWords(text) * 1.3);
  }

  function optimizePrompt(text) {
    var clean = String(text || '').trim();
    if (clean === '') {
      throw new Error('Type your prompt first.');
    }
    var out = clean.replace(/\b(?:very|really|just|please|actually|basically)\b/gi, '');
    out = out.replace(/\s+/g, ' ').trim();
    out = out.replace(/\s+([,.!?])/g, '$1');
    return out;
  }

  function optimizeResult(text) {
    var clean = String(text || '').trim();
    if (clean === '') {
      throw new Error('Type your prompt first.');
    }
    var optimized = optimizePrompt(clean);
    var originalTokens = estimateTokens(clean);
    var optimizedTokens = estimateTokens(optimized);
    return {
      originalWords: countWords(clean),
      originalTokens: originalTokens,
      optimizedText: optimized,
      optimizedWords: countWords(optimized),
      optimizedTokens: optimizedTokens,
      tokensSaved: originalTokens - optimizedTokens
    };
  }

  function optimizeText(text) {
    var outcome = optimizeResult(text);
    var lines = [];
    lines.push('Original tokens (estimate): ' + outcome.originalTokens + ' for ' + outcome.originalWords + ' words.');
    lines.push('Shorter prompt: ' + outcome.optimizedText);
    lines.push('Optimized tokens (estimate): ' + outcome.optimizedTokens + ' for ' + outcome.optimizedWords + ' words.');
    lines.push('Tokens saved (estimate): ' + outcome.tokensSaved + '.');
    lines.push('This is an estimate, not an exact count. Real token counts depend on the model that reads the prompt.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countWords: countWords, estimateTokens: estimateTokens, optimizePrompt: optimizePrompt, optimizeResult: optimizeResult, optimizeText: optimizeText };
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
      row.setAttribute('class', 'pt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="prompt-token-optimizer"]');
    if (!root) { return; }
    var promptInput = root.querySelector('#pt-prompt');
    var result = root.querySelector('#pt-result');
    var error = root.querySelector('#pt-error');
    var status = root.querySelector('#pt-status');
    var chart = root.querySelector('#pt-chart');
    if (!promptInput || !result || !error || !status || !chart) { return; }

    function optimizeNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = optimizeResult(promptInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = optimizeText(promptInput.value);
      renderChart(chart, [
        { label: 'Original tokens', num: outcome.originalTokens },
        { label: 'Optimized tokens', num: outcome.optimizedTokens }
      ]);
      status.textContent = 'Prompt optimized.';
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

    root.querySelector('#pt-optimize').addEventListener('click', optimizeNow);
    root.querySelector('#pt-clear').addEventListener('click', clearAll);
    root.querySelector('#pt-example').addEventListener('click', function () {
      promptInput.value = 'Please just write a really very good story about a brave hero';
      optimizeNow();
    });
    root.querySelector('#pt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-token-optimizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
