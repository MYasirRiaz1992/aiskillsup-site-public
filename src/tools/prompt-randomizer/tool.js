(function () {
  'use strict';

  var PROMPTS = [
    'Write a story about a baker who finds a letter hidden inside a loaf of bread.',
    'Describe a city where every street changes its name at midnight.',
    'Write a dialogue between a lighthouse keeper and a sailor who never arrives.',
    'Invent a small shop that sells only lost things and describe its best customer.',
    'Write a story about a garden that grows one new plant each time someone tells the truth.',
    'Describe a train journey where the passengers slowly forget where they started.',
    'Write about a clockmaker who builds a clock that counts kindness instead of hours.',
    'Invent a village where rain falls upward once a year and describe that day.',
    'Write a letter from a robot who has just learned to dream.',
    'Describe a library where each book changes its ending for every reader.'
  ];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickPrompt(seed) {
    var index;
    if (seed === null || seed === undefined || seed === '') {
      index = Math.floor(Math.random() * PROMPTS.length);
    } else {
      var num = Number(seed);
      if (isNaN(num)) {
        throw new Error('The seed must be a number, for example 42.');
      }
      index = Math.floor(mulberry32(num)() * PROMPTS.length);
    }
    return { index: index, prompt: PROMPTS[index], total: PROMPTS.length };
  }

  function pickText(seed) {
    var outcome = pickPrompt(seed);
    var lines = [];
    lines.push('Prompt ' + (outcome.index + 1) + ' of ' + outcome.total + ': ' + outcome.prompt);
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mulberry32: mulberry32, pickPrompt: pickPrompt, pickText: pickText };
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
      row.setAttribute('class', 'pr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="prompt-randomizer"]');
    if (!root) { return; }
    var seedInput = root.querySelector('#pr-seed');
    var result = root.querySelector('#pr-result');
    var error = root.querySelector('#pr-error');
    var status = root.querySelector('#pr-status');
    var chart = root.querySelector('#pr-chart');
    if (!seedInput || !result || !error || !status || !chart) { return; }

    function pickNow(seed) {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = pickPrompt(seed);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = pickText(seed);
      renderChart(chart, [
        { label: 'Prompt picked', num: outcome.index + 1 },
        { label: 'Total prompts', num: outcome.total }
      ]);
      status.textContent = 'Prompt picked.';
    }

    function clearAll() {
      seedInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      seedInput.focus();
    }

    seedInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pr-pick').addEventListener('click', function () { pickNow(seedInput.value); });
    root.querySelector('#pr-clear').addEventListener('click', clearAll);
    root.querySelector('#pr-example').addEventListener('click', function () {
      seedInput.value = '42';
      pickNow(42);
    });
    root.querySelector('#pr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-randomizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
