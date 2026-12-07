(function () {
  'use strict';

  var CHAIN_TEMPLATES = [
    { title: 'Clarify the goal', prompt: 'Restate this goal in one clear sentence and list what a good result looks like: {goal}' },
    { title: 'Break it into steps', prompt: 'Break this goal into small steps in order, and say what each step needs: {goal}' },
    { title: 'Write a first draft', prompt: 'Write a first draft for this goal, in a {tone} tone: {goal}' },
    { title: 'Check the draft', prompt: 'Check the draft for gaps, mistakes and missing parts, and list what to fix: {goal}' },
    { title: 'Improve and finish', prompt: 'Improve the draft using the fixes, and give a final short version: {goal}' }
  ];

  function buildChain(goal, stepCount, tone) {
    var cleanGoal = String(goal || '').trim();
    if (cleanGoal === '') {
      throw new Error('Type your goal first.');
    }
    var count = Number(stepCount);
    if (!isFinite(count) || count < 3 || count > 5) {
      throw new Error('Pick 3, 4 or 5 steps.');
    }
    count = Math.floor(count);
    var cleanTone = tone || 'Friendly';
    var chain = [];
    var i;
    var item;
    for (i = 0; i < count; i++) {
      item = CHAIN_TEMPLATES[i];
      chain.push({
        step: i + 1,
        title: item.title,
        prompt: item.prompt.split('{goal}').join(cleanGoal).split('{tone}').join(cleanTone)
      });
    }
    return chain;
  }

  function chainFlow(chain) {
    var parts = [];
    var i;
    for (i = 0; i < chain.length; i++) {
      parts.push('Step ' + chain[i].step);
    }
    return parts.join(' -> ');
  }

  function chainText(chain) {
    var lines = [];
    var i;
    lines.push('Chain flow: ' + chainFlow(chain));
    lines.push('Steps: ' + chain.length);
    for (i = 0; i < chain.length; i++) {
      lines.push('');
      lines.push('Step ' + chain[i].step + ': ' + chain[i].title);
      lines.push(chain[i].prompt);
    }
    lines.push('');
    lines.push('Run the steps in order. Use each answer as the input for the next step.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CHAIN_TEMPLATES: CHAIN_TEMPLATES, buildChain: buildChain, chainFlow: chainFlow, chainText: chainText };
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

  function renderChart(chartEl, chain) {
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    chartEl.textContent = '';
    for (i = 0; i < chain.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'pb-chart-row');
      label = document.createElement('span');
      label.textContent = 'Step ' + chain[i].step + ': ' + chain[i].title;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pb-chart-bar');
      bar.style.width = Math.round((i + 1) / chain.length * 100) + '%';
      num = document.createElement('span');
      num.textContent = String(chain[i].prompt.length) + ' chars';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="prompt-chain-builder"]');
    if (!root) { return; }
    var goal = root.querySelector('#pb-goal');
    var steps = root.querySelector('#pb-steps');
    var tone = root.querySelector('#pb-tone');
    var result = root.querySelector('#pb-result');
    var error = root.querySelector('#pb-error');
    var status = root.querySelector('#pb-status');
    var chart = root.querySelector('#pb-chart');
    if (!goal || !steps || !tone || !result || !error || !status || !chart) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var chain;
      try {
        chain = buildChain(goal.value, steps.value, tone.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = chainText(chain);
      renderChart(chart, chain);
      status.textContent = 'Chain ready with ' + chain.length + ' steps.';
    }

    function clearAll() {
      goal.value = '';
      steps.value = '4';
      tone.value = 'Friendly';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      goal.focus();
    }

    goal.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pb-build').addEventListener('click', buildNow);
    root.querySelector('#pb-clear').addEventListener('click', clearAll);
    root.querySelector('#pb-example').addEventListener('click', function () {
      goal.value = 'Write a short guide about composting for beginners';
      steps.value = '4';
      tone.value = 'Friendly';
      buildNow();
    });
    root.querySelector('#pb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-chain-builder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
