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

  var TRIVIA = [
    { q: 'What is 7 plus 8?', options: ['15', '14', '16', '13'] },
    { q: 'What colour is the sky on a clear day?', options: ['Blue', 'Green', 'Red', 'Yellow'] },
    { q: 'How many days are in a week?', options: ['7', '5', '6', '8'] },
    { q: 'What is the capital of France?', options: ['Paris', 'London', 'Rome', 'Madrid'] },
    { q: 'How many legs does a spider have?', options: ['8', '6', '10', '4'] }
  ];

  function triviaOptions(qIndex) {
    var opts = TRIVIA[qIndex].options.slice();
    var shift = qIndex % opts.length;
    var out = [];
    var i;
    for (i = 0; i < opts.length; i++) { out.push(opts[(i + shift) % opts.length]); }
    return out;
  }

  function calcTriviaScore(answersText) {
    var answers = splitList(answersText, 'Answers');
    if (answers.length !== 5) { throw new Error('Answer all 5 questions.'); }
    var correct = 0;
    var i;
    for (i = 0; i < 5; i++) {
      if (answers[i].toLowerCase() === TRIVIA[i].options[0].toLowerCase()) { correct++; }
    }
    return { correct: correct, total: 5, wrong: 5 - correct, score: Math.round(correct / 5 * 100) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Trivia quiz results (your score out of 5)');
    lines.push('Correct answers: ' + outcome.correct + ' of ' + outcome.total);
    lines.push('Wrong answers: ' + outcome.wrong);
    lines.push('Score: ' + outcome.score + ' percent');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Correct answers', num: outcome.correct },
      { label: 'Wrong answers', num: outcome.wrong },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcTriviaScore: calcTriviaScore, triviaOptions: triviaOptions, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'tq-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tq-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tq-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="trivia-quiz"]');
    if (!root) { return; }
    var result = root.querySelector('#tq-result');
    var error = root.querySelector('#tq-error');
    var status = root.querySelector('#tq-status');
    var chart = root.querySelector('#tq-chart');
    if (!result || !error || !status || !chart) { return; }

    function showOutcome(outcome) {
      error.textContent = '';
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Quiz checked.';
    }

    function showErrorText(msg) {
      error.textContent = msg;
      result.textContent = '';
      chart.textContent = '';
    }

  var questionsBox = root.querySelector('#tq-questions');
    var q;
    var qi;
    var oi;
    var opts;
    for (qi = 0; qi < 5; qi++) {
      q = document.createElement('fieldset');
      var legend = document.createElement('legend');
      legend.textContent = (qi + 1) + '. ' + TRIVIA[qi].q;
      q.appendChild(legend);
      opts = triviaOptions(qi);
      for (oi = 0; oi < opts.length; oi++) {
        var lab = document.createElement('label');
        var radio = document.createElement('input');
        radio.setAttribute('type', 'radio');
        radio.setAttribute('name', 'tq-q' + qi);
        radio.setAttribute('value', opts[oi]);
        lab.appendChild(radio);
        lab.appendChild(document.createTextNode(' ' + opts[oi]));
        q.appendChild(lab);
      }
      questionsBox.appendChild(q);
    }

    function readAnswers() {
      var answers = [];
      var i;
      for (i = 0; i < 5; i++) {
        var picked = root.querySelector('input[name="tq-q' + i + '"]:checked');
        if (!picked) { return null; }
        answers.push(picked.value);
      }
      return answers;
    }

    function doMain() {
      var answers = readAnswers();
      if (answers === null) {
        showErrorText('Answer all 5 questions first.');
        return;
      }
      var outcome;
      try {
        outcome = calcTriviaScore(answers.join(', '));
      } catch (e) {
        showErrorText(e.message);
        return;
      }
      showOutcome(outcome);
    }

    function clearAll() {
      var radios = root.querySelectorAll('input[type="radio"]');
      var i;
      for (i = 0; i < radios.length; i++) { radios[i].checked = false; }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { doMain(); return; }
    });

    root.querySelector('#tq-calc').addEventListener('click', doMain);
    root.querySelector('#tq-clear').addEventListener('click', clearAll);
    root.querySelector('#tq-example').addEventListener('click', function () {
  var picks = ['15', 'Blue', '7', 'London', '8'];
      var i;
      for (i = 0; i < 5; i++) {
        var radio = root.querySelector('input[name="tq-q' + i + '"][value="' + picks[i] + '"]');
        if (radio) { radio.checked = true; }
      }
      doMain();
    });
    root.querySelector('#tq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'trivia-quiz-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
