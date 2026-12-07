(function () {
  'use strict';

  function parsePrompts(text) {
    var lines = String(text || '').split('\n');
    var prompts = [];
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { prompts.push(line); }
    }
    return prompts;
  }

  function charCountOf(prompts) {
    var total = 0;
    var i;
    for (i = 0; i < prompts.length; i++) { total += prompts[i].length; }
    return total;
  }

  function buildExport(text, format) {
    var prompts = parsePrompts(text);
    if (prompts.length === 0) {
      throw new Error('Paste at least one prompt first, one per line.');
    }
    var content;
    var filename;
    if (format === 'json') {
      content = JSON.stringify(prompts, null, 2);
      filename = 'prompt-export-tool.json';
    } else {
      content = prompts.join('\n');
      filename = 'prompt-export-tool.txt';
    }
    return { content: content, filename: filename, count: prompts.length, charCount: charCountOf(prompts), prompts: prompts };
  }

  function exportText(text, format) {
    var outcome = buildExport(text, format);
    var lines = [];
    lines.push('Prompts exported: ' + outcome.count + '.');
    lines.push('Total characters: ' + outcome.charCount + '.');
    lines.push('Format: ' + (format === 'json' ? 'JSON' : 'Text') + '. File: ' + outcome.filename + '.');
    lines.push('Preview:');
    lines.push(outcome.content);
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePrompts: parsePrompts, charCountOf: charCountOf, buildExport: buildExport, exportText: exportText };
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
    var top = Math.max(outcome.count, outcome.charCount, 1);
    var rows = [
      { label: 'Prompt count', num: outcome.count, max: top },
      { label: 'Character count', num: outcome.charCount, max: top }
    ];
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'prompt-export-tool-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'prompt-export-tool-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'prompt-export-tool-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="prompt-export-tool"]');
    if (!root) { return; }
    var promptsInput = root.querySelector('#prompt-export-tool-prompts');
    var formatInput = root.querySelector('#prompt-export-tool-format');
    var result = root.querySelector('#prompt-export-tool-result');
    var error = root.querySelector('#prompt-export-tool-error');
    var status = root.querySelector('#prompt-export-tool-status');
    var chart = root.querySelector('#prompt-export-tool-chart');
    if (!promptsInput || !formatInput || !result || !error || !status || !chart) { return; }

    function exportNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildExport(promptsInput.value, formatInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = exportText(promptsInput.value, formatInput.value);
      renderChart(chart, outcome);
      status.textContent = 'Export ready. Download it below.';
    }

    function clearAll() {
      promptsInput.value = '';
      formatInput.value = 'text';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      promptsInput.focus();
    }

    promptsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#prompt-export-tool-export').addEventListener('click', exportNow);
    root.querySelector('#prompt-export-tool-clear').addEventListener('click', clearAll);
    root.querySelector('#prompt-export-tool-example').addEventListener('click', function () {
      promptsInput.value = 'Write a story about a hero\nSummarise this article in three points\nGive me five blog ideas about cooking';
      formatInput.value = 'json';
      exportNow();
    });
    root.querySelector('#prompt-export-tool-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#prompt-export-tool-download').addEventListener('click', function () {
      var outcome;
      try {
        outcome = buildExport(promptsInput.value, formatInput.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      downloadFile(outcome.content + '\n', outcome.filename);
      status.textContent = 'File downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
