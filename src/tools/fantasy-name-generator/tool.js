(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseNumZero(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function parseAnyNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    return num;
  }

  function requireText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type something.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type something.');
    }
    return text;
  }

  function splitList(raw, label) {
    var text = requireText(raw, label);
    var parts = text.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item !== '') { out.push(item); }
    }
    if (out.length === 0) { throw new Error(label + ' is empty. Type at least one item.'); }
    return out;
  }

  function parseOptional(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function seeded(seed) {
    var s = seed >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function parseSeed(raw, label) {
    if (raw === undefined || raw === null) { return null; }
    var text = String(raw).trim();
    if (text === '') { return null; }
    var num = Number(text);
    if (isNaN(num)) { throw new Error(label + ' is not a number. Type a number.'); }
    if (num < 0 || Math.floor(num) !== num) { throw new Error(label + ' must be a whole number 0 or above.'); }
    return num;
  }

  function randomFromSeed(seedText, label) {
    var seedNum = parseSeed(seedText, label);
    if (seedNum === null) { return Math.random; }
    return seeded(seedNum);
  }

  function pickFrom(list, rnd) {
    return list[Math.floor(rnd() * list.length)];
  }
  var FANTASY_LIST = ['Aelarion', 'Thorne', 'Lyra', 'Kael', 'Seraphina', 'Draven', 'Elowen', 'Rurik'];
  function calcFantasyName(countText, seedText) {
    var count = parseNum(countText, 'How many names');
    if (count > FANTASY_LIST.length) { throw new Error('Use 8 names or fewer.'); }
    var rnd = randomFromSeed(seedText, 'Seed');
    var pool = FANTASY_LIST.slice();
    var picked = [];
    var i;
    for (i = 0; i < count; i++) {
      var idx = Math.floor(rnd() * pool.length);
      picked.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return { name: picked[0], count: count, namesText: picked.join(', ') };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Fantasy name results (your fantasy name)');
    lines.push('Name: ' + outcome.name);
    lines.push('How many names: ' + outcome.count);
    lines.push('Names: ' + outcome.namesText);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'How many names', num: outcome.count },
      { label: 'Sections', num: 3 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcFantasyName: calcFantasyName, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'fn-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fn-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fn-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="fantasy-name-generator"]');
    if (!root) { return; }
    var countInput = root.querySelector('#fn-count');
    var seedInput = root.querySelector('#fn-seed');
    var result = root.querySelector('#fn-result');
    var error = root.querySelector('#fn-error');
    var status = root.querySelector('#fn-status');
    var chart = root.querySelector('#fn-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcFantasyName(countInput.value, seedInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Fantasy name picked.';
    }

    function clearAll() {
      countInput.value = '';
      seedInput.value = '';
      countInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#fn-calc').addEventListener('click', calcNow);
    root.querySelector('#fn-clear').addEventListener('click', clearAll);
    root.querySelector('#fn-example').addEventListener('click', function () {
      countInput.value = '1';
      seedInput.value = '42';
      calcNow();
    });
    root.querySelector('#fn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fantasy-name-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
