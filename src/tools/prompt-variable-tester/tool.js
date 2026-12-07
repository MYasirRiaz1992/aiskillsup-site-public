(function () {
  'use strict';

  function findPlaceholders(template) {
    var found = [];
    var re = /\{([A-Za-z0-9_]+)\}/g;
    var m;
    while ((m = re.exec(template)) !== null) {
      if (found.indexOf(m[1]) === -1) { found.push(m[1]); }
    }
    return found;
  }

  function parseVariables(text) {
    var vars = {};
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var val;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each variable line needs the form name=value, for example hero=Ali.');
      }
      name = line.slice(0, pos).trim();
      val = line.slice(pos + 1).trim();
      if (name === '') {
        throw new Error('Each variable line needs a name before the equals sign.');
      }
      vars[name] = val;
    }
    return vars;
  }

  function fillTemplate(template, vars) {
    var clean = String(template || '');
    if (clean.trim() === '') {
      throw new Error('Type your prompt template first.');
    }
    var missing = [];
    var placeholders = findPlaceholders(clean);
    var out = clean.replace(/\{([A-Za-z0-9_]+)\}/g, function (match, key) {
      if (Object.prototype.hasOwnProperty.call(vars, key)) {
        return vars[key];
      }
      if (missing.indexOf(key) === -1) { missing.push(key); }
      return match;
    });
    return { text: out, missing: missing, total: placeholders.length, filled: placeholders.length - missing.length };
  }

  function testText(template, vars) {
    var outcome = fillTemplate(template, vars);
    var lines = [];
    lines.push('Filled prompt: ' + outcome.text);
    lines.push('Placeholders found: ' + outcome.total + '. Filled: ' + outcome.filled + '. Missing: ' + outcome.missing.length + '.');
    if (outcome.missing.length > 0) {
      lines.push('Missing values for: ' + outcome.missing.join(', ') + '. Add a line like ' + outcome.missing[0] + '=your value.');
    } else {
      lines.push('All placeholders have a value. The template is ready to use.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { findPlaceholders: findPlaceholders, parseVariables: parseVariables, fillTemplate: fillTemplate, testText: testText };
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
    var rows = [
      { label: 'Placeholders found', num: outcome.total, max: 10 },
      { label: 'Placeholders filled', num: outcome.filled, max: 10 },
      { label: 'Missing values', num: outcome.missing.length, max: 10 }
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
      row.setAttribute('class', 'pv-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pv-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pv-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="prompt-variable-tester"]');
    if (!root) { return; }
    var template = root.querySelector('#pv-template');
    var varsInput = root.querySelector('#pv-vars');
    var result = root.querySelector('#pv-result');
    var error = root.querySelector('#pv-error');
    var status = root.querySelector('#pv-status');
    var chart = root.querySelector('#pv-chart');
    if (!template || !varsInput || !result || !error || !status || !chart) { return; }

    function testNow() {
      error.textContent = '';
      status.textContent = '';
      var vars;
      var outcome;
      try {
        vars = parseVariables(varsInput.value);
        outcome = fillTemplate(template.value, vars);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = testText(template.value, vars);
      renderChart(chart, outcome);
      status.textContent = outcome.missing.length === 0 ? 'All values filled.' : 'Some values are missing. See the result.';
    }

    function clearAll() {
      template.value = '';
      varsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      template.focus();
    }

    template.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pv-test').addEventListener('click', testNow);
    root.querySelector('#pv-clear').addEventListener('click', clearAll);
    root.querySelector('#pv-example').addEventListener('click', function () {
      template.value = 'Write a story about {hero} in {place}';
      varsInput.value = 'hero=Ali\nplace=Lahore';
      testNow();
    });
    root.querySelector('#pv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-variable-tester-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
