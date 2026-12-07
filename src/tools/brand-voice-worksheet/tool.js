(function () {
  'use strict';

  function splitLines(text) {
    var raw = String(text || '');
    var parts = raw.split('\n');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var line = parts[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function buildBrandVoice(brand, tone, useWordsText, avoidWordsText) {
    var name = String(brand || '').trim();
    if (name === '') {
      throw new Error('Brand name is empty. Type a brand name.');
    }
    var voice = String(tone || '').trim();
    if (voice === '') {
      throw new Error('Tone is empty. Type a tone.');
    }
    var useWords = splitLines(useWordsText);
    if (useWords.length === 0) {
      throw new Error('Words to use are empty. Type at least one word, one per line.');
    }
    var avoidWords = splitLines(avoidWordsText);
    if (avoidWords.length === 0) {
      throw new Error('Words to avoid are empty. Type at least one word, one per line.');
    }
    return { brand: name, tone: voice, useWords: useWords, avoidWords: avoidWords, useTotal: useWords.length, avoidTotal: avoidWords.length };
  }

  function brandVoiceText(outcome) {
    var lines = [];
    lines.push('Brand voice worksheet');
    lines.push('Brand: ' + outcome.brand);
    lines.push('Tone: ' + outcome.tone);
    lines.push('');
    lines.push('Words to use:');
    var i;
    for (i = 0; i < outcome.useWords.length; i++) {
      lines.push((i + 1) + '. ' + outcome.useWords[i]);
    }
    lines.push('');
    lines.push('Words to avoid:');
    for (i = 0; i < outcome.avoidWords.length; i++) {
      lines.push((i + 1) + '. ' + outcome.avoidWords[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Words to use', num: outcome.useTotal },
      { label: 'Words to avoid', num: outcome.avoidTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBrandVoice: buildBrandVoice, brandVoiceText: brandVoiceText, chartRows: chartRows };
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
      row.setAttribute('class', 'bv-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bv-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bv-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="brand-voice-worksheet"]');
    if (!root) { return; }
    var brand = root.querySelector('#bv-brand');
    var tone = root.querySelector('#bv-tone');
    var useWords = root.querySelector('#bv-use');
    var avoidWords = root.querySelector('#bv-avoid');
    var result = root.querySelector('#bv-result');
    var error = root.querySelector('#bv-error');
    var status = root.querySelector('#bv-status');
    var chart = root.querySelector('#bv-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildBrandVoice(brand.value, tone.value, useWords.value, avoidWords.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = brandVoiceText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Brand voice worksheet built.';
    }

    function clearAll() {
      brand.value = '';
      tone.value = '';
      useWords.value = '';
      avoidWords.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      brand.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bv-calc').addEventListener('click', calcNow);
    root.querySelector('#bv-clear').addEventListener('click', clearAll);
    root.querySelector('#bv-example').addEventListener('click', function () {
      brand.value = 'AISkillsUp';
      tone.value = 'Friendly and clear';
      useWords.value = 'learn\nbuild\npractice';
      avoidWords.value = 'complex\njargon';
      calcNow();
    });
    root.querySelector('#bv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'brand-voice-worksheet-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
