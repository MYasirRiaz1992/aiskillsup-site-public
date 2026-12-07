(function () {
  'use strict';

  function stringHash(seedText) {
    var text = String(seedText || '');
    var h = 2166136261;
    var i;
    for (i = 0; i < text.length; i++) {
      h = h ^ text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededPick(items, seedText) {
    var state = stringHash(seedText);
    function nextRandom() {
      state = (state + 0x6D2B79F5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var index = Math.floor(nextRandom() * items.length);
    return items[index];
  }

  function splitLines(rawText) {
    var raw = String(rawText || '');
    var lines = raw.split(/\n/);
    var out = [];
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function pickWinner(entriesText, seedText) {
    var entries = splitLines(entriesText);
    if (entries.length === 0) {
      throw new Error('Entries are empty. Add at least one entry per line.');
    }
    var seed = String(seedText || '').trim();
    if (seed === '') { seed = '1'; }
    var winner = seededPick(entries, seed);
    return { winner: winner, total: entries.length, seedText: seed };
  }

  function winnerText(outcome) {
    var lines = [];
    lines.push('Giveaway winner');
    lines.push('Entries: ' + outcome.total);
    lines.push('Seed: ' + outcome.seedText);
    lines.push('Winner: ' + outcome.winner);
    lines.push('Note: this pick is seeded and stable for the example. A real giveaway should use a fresh random draw.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Entries', num: outcome.total },
      { label: 'Winner', num: 1 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pickWinner: pickWinner, splitLines: splitLines, stringHash: stringHash, seededPick: seededPick, winnerText: winnerText, chartRows: chartRows };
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
      row.setAttribute('class', 'gw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="giveaway-winner-picker"]');
    if (!root) { return; }
    var entriesInput = root.querySelector('#gw-entries');
    var seedInput = root.querySelector('#gw-seed');
    var result = root.querySelector('#gw-result');
    var error = root.querySelector('#gw-error');
    var status = root.querySelector('#gw-status');
    var chart = root.querySelector('#gw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = pickWinner(entriesInput.value, seedInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = winnerText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Winner picked.';
    }

    function clearAll() {
      entriesInput.value = '';
      seedInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      entriesInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gw-calc').addEventListener('click', calcNow);
    root.querySelector('#gw-clear').addEventListener('click', clearAll);
    root.querySelector('#gw-example').addEventListener('click', function () {
      entriesInput.value = 'Ali\nSara\nHassan\nBilal';
      seedInput.value = '7';
      calcNow();
    });
    root.querySelector('#gw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'giveaway-winner-picker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
