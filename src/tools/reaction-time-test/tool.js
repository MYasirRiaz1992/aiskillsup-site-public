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

  function parseDate(raw, label) {
    if (raw === undefined || raw === null) { throw new Error(label + ' is empty. Type a date such as 2026-12-07.'); }
    var text = String(raw).trim();
    if (text === '') { throw new Error(label + ' is empty. Type a date such as 2026-12-07.'); }
    var parts = text.split('-');
    if (parts.length !== 3) { throw new Error(label + ' must be a date such as 2026-12-07.'); }
    var y = Number(parts[0]);
    var mo = Number(parts[1]);
    var d = Number(parts[2]);
    if (isNaN(y) || isNaN(mo) || isNaN(d)) { throw new Error(label + ' must be a date such as 2026-12-07.'); }
    var ms = Date.UTC(y, mo - 1, d);
    var check = new Date(ms);
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) { throw new Error(label + ' is not a real date.'); }
    return ms;
  }

  function rateReaction(ms) {
    if (ms < 0) { throw new Error('Reaction time cannot be below 0.'); }
    if (ms < 200) { return 'Very fast'; }
    if (ms < 300) { return 'Fast'; }
    if (ms < 450) { return 'Average'; }
    return 'Slow';
  }

  function reactionMs(signalMs, clickMs) {
    var signal = parseNumZero(String(signalMs), 'Signal time');
    var click = parseNumZero(String(clickMs), 'Click time');
    if (click < signal) { throw new Error('The click came before the signal.'); }
    var ms = click - signal;
    return { ms: ms, rating: rateReaction(ms), signal: signal, click: click };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Reaction time results (how fast you clicked)');
    lines.push('Reaction time: ' + outcome.ms + ' ms');
    lines.push('Rating: ' + outcome.rating);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Reaction time in ms', num: outcome.ms },
      { label: 'Fast target in ms', num: 300 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rateReaction: rateReaction, reactionMs: reactionMs, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'rt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="reaction-time-test"]');
    if (!root) { return; }
    var result = root.querySelector('#rt-result');
    var error = root.querySelector('#rt-error');
    var status = root.querySelector('#rt-status');
    var chart = root.querySelector('#rt-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Reaction time test started.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var rtPad = root.querySelector('#rt-pad');
    var rtTimer = null;
    var rtSignalAt = null;
    var rtState = 'idle';

    function resetPad() {
      if (rtTimer !== null) { clearTimeout(rtTimer); rtTimer = null; }
      rtSignalAt = null;
      rtState = 'idle';
      rtPad.textContent = 'Reaction pad: press Start test first';
    }

    rtPad.addEventListener('click', function () {
      if (rtState === 'waiting') {
        resetPad();
        showErrorText('Too soon! Wait for the green signal, then click.');
        return;
      }
      if (rtState === 'ready') {
        var clickAt = Date.now();
        var outcome = reactionMs(rtSignalAt, clickAt);
        rtState = 'idle';
        rtPad.textContent = 'Reaction pad: press Start test to play again';
        showOutcome(outcome);
        return;
      }
    });

    function doMain() {
      resetPad();
      result.textContent = '';
      error.textContent = '';
      status.textContent = 'Wait for the green signal...';
      chart.textContent = '';
      rtState = 'waiting';
      rtPad.textContent = 'Wait... do not click yet';
      var wait = 1000 + Math.floor(Math.random() * 2000);
      rtTimer = setTimeout(function () {
        rtSignalAt = Date.now();
        rtState = 'ready';
        rtPad.textContent = 'Click now!';
        status.textContent = 'Click the pad now!';
      }, wait);
    }

    function clearAll() {
      resetPad();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#rt-calc').addEventListener('click', doMain);
    root.querySelector('#rt-clear').addEventListener('click', clearAll);
    root.querySelector('#rt-example').addEventListener('click', function () {
  var outcome = reactionMs(1000, 1250);
      showOutcome(outcome);
    });
    root.querySelector('#rt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'reaction-time-test-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
