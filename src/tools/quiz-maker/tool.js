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

  function calcQuiz(questionsText, optionsText, answersText) {
    var questions = splitList(questionsText, 'Questions');
    var optionGroups = splitList(optionsText, 'Options');
    var answers = splitList(answersText, 'Correct answers');
    if (questions.length !== optionGroups.length || questions.length !== answers.length) { throw new Error('The number of questions, option groups and answers must match.'); }
    var firstOptions = 0;
    var i;
    var j;
    for (i = 0; i < questions.length; i++) {
      var choices = optionGroups[i].split(';');
      var clean = [];
      for (j = 0; j < choices.length; j++) {
        var opt = choices[j].trim();
        if (opt !== '') { clean.push(opt); }
      }
      if (clean.length < 2) { throw new Error('Each question needs at least 2 options.'); }
      if (clean.indexOf(answers[i]) === -1) { throw new Error('The correct answer must be one of the options for question ' + (i + 1) + '.'); }
      if (i === 0) { firstOptions = clean.length; }
    }
    return { questions: questions.length, answers: answers.length, firstQuestion: questions[0], firstAnswer: answers[0], firstOptions: firstOptions };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Quiz maker results (each question has options and one correct answer)');
    lines.push('Questions: ' + outcome.questions);
    lines.push('Correct answers: ' + outcome.answers);
    lines.push('First question: ' + outcome.firstQuestion);
    lines.push('First answer: ' + outcome.firstAnswer);
    lines.push('Options for the first question: ' + outcome.firstOptions);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Questions in the quiz', num: outcome.questions },
      { label: 'Options for the first question', num: outcome.firstOptions },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcQuiz: calcQuiz, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'qm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'qm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'qm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="quiz-maker"]');
    if (!root) { return; }
    var questionsInput = root.querySelector('#qm-questions');
    var optionsInput = root.querySelector('#qm-options');
    var answersInput = root.querySelector('#qm-answers');
    var result = root.querySelector('#qm-result');
    var error = root.querySelector('#qm-error');
    var status = root.querySelector('#qm-status');
    var chart = root.querySelector('#qm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcQuiz(questionsInput.value, optionsInput.value, answersInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Quiz built.';
    }

    function clearAll() {
      questionsInput.value = '';
      optionsInput.value = '';
      answersInput.value = '';
      questionsInput.focus();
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

    root.querySelector('#qm-calc').addEventListener('click', calcNow);
    root.querySelector('#qm-clear').addEventListener('click', clearAll);
    root.querySelector('#qm-example').addEventListener('click', function () {
      questionsInput.value = 'What is 2 plus 2?, What is the capital of France?, What gas do plants take in?';
      optionsInput.value = '3; 4; 5, London; Paris; Rome, Oxygen; Carbon dioxide; Nitrogen';
      answersInput.value = '4, Paris, Carbon dioxide';
      calcNow();
    });
    root.querySelector('#qm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#qm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'quiz-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
