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

  var RPS_CHOICES = ['Rock', 'Paper', 'Scissors'];

  function computerChoice(seedText) {
    var rnd = randomFromSeed(seedText, 'Seed');
    return RPS_CHOICES[Math.floor(rnd() * 3)];
  }

  function rpsResult(userText, computerText) {
    var user = requireText(userText, 'Your choice');
    var computer = requireText(computerText, 'Computer choice');
    var result;
    if (user === computer) { result = 'Draw'; }
    else if ((user === 'Rock' && computer === 'Scissors') || (user === 'Paper' && computer === 'Rock') || (user === 'Scissors' && computer === 'Paper')) { result = 'You win'; }
    else { result = 'Computer wins'; }
    return { user: user, computer: computer, result: result };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Rock Paper Scissors (you against the computer)');
    lines.push('You picked: ' + outcome.user);
    lines.push('Computer picked: ' + outcome.computer);
    lines.push('Result: ' + outcome.result);
    lines.push('Score: you ' + outcome.you + ', computer ' + outcome.cpu + ', draws ' + outcome.draws);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Your wins', num: outcome.you },
      { label: 'Computer wins', num: outcome.cpu },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computerChoice: computerChoice, rpsResult: rpsResult, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'rps-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rps-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rps-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="rock-paper-scissors"]');
    if (!root) { return; }
    var result = root.querySelector('#rps-result');
    var error = root.querySelector('#rps-error');
    var status = root.querySelector('#rps-status');
    var chart = root.querySelector('#rps-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Round played.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var seedInput = root.querySelector('#rps-seed');
    var choicesBox = root.querySelector('#rps-choices');
    var scoreText = root.querySelector('#rps-score');
    var lastChoice = 'Rock';
    var you = 0;
    var cpu = 0;
    var draws = 0;

    function playRound(choice) {
      lastChoice = choice;
      var computer;
      try {
        computer = computerChoice(seedInput.value);
      } catch (e) {
        showErrorText(e.message);
        return;
      }
      var outcome = rpsResult(choice, computer);
      if (outcome.result === 'You win') { you++; }
      else if (outcome.result === 'Computer wins') { cpu++; }
      else { draws++; }
      outcome.you = you;
      outcome.cpu = cpu;
      outcome.draws = draws;
      scoreText.textContent = 'You: ' + you + '. Computer: ' + cpu + '. Draws: ' + draws + '.';
      showOutcome(outcome);
    }

    var ci;
    for (ci = 0; ci < RPS_CHOICES.length; ci++) {
      (function (choice) {
        var btn = document.createElement('button');
        btn.setAttribute('type', 'button');
        btn.textContent = choice;
        btn.addEventListener('click', function () { playRound(choice); });
        choicesBox.appendChild(btn);
      })(RPS_CHOICES[ci]);
    }

    function doMain() {
      playRound(lastChoice);
    }

    function clearAll() {
      you = 0;
      cpu = 0;
      draws = 0;
      lastChoice = 'Rock';
      seedInput.value = '';
      scoreText.textContent = 'You: 0. Computer: 0. Draws: 0.';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#rps-calc').addEventListener('click', doMain);
    root.querySelector('#rps-clear').addEventListener('click', clearAll);
    root.querySelector('#rps-example').addEventListener('click', function () {
  seedInput.value = '42';
      playRound('Rock');
    });
    root.querySelector('#rps-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rps-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'rock-paper-scissors-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
