(function () {
  'use strict';

  var QUESTIONS = [
    { a: 7, b: 8, answer: 56 },
    { a: 6, b: 9, answer: 54 },
    { a: 3, b: 4, answer: 12 },
    { a: 9, b: 7, answer: 63 },
    { a: 5, b: 5, answer: 25 },
    { a: 0, b: 5, answer: 0 },
    { a: 8, b: 6, answer: 48 },
    { a: 4, b: 9, answer: 36 },
    { a: 2, b: 7, answer: 14 },
    { a: 10, b: 3, answer: 30 }
  ];

  function multiply(a, b) {
    var x = Number(a);
    var y = Number(b);
    if (!isFinite(x) || !isFinite(y)) { throw new Error('Enter numbers only.'); }
    return x * y;
  }

  function getQuestion(index) {
    var i = Number(index);
    if (!isFinite(i) || i < 0 || i >= QUESTIONS.length || Math.floor(i) !== i) {
      throw new Error('Question number is out of range.');
    }
    return QUESTIONS[i];
  }

  function questionText(index) {
    var q = getQuestion(index);
    return 'Question ' + (index + 1) + ' of 10: What is ' + q.a + ' times ' + q.b + '?';
  }

  function checkMultiplication(a, b, userAnswer) {
    if (userAnswer === '' || userAnswer === null || userAnswer === undefined) {
      throw new Error('Type your answer first.');
    }
    var given = Number(userAnswer);
    if (!isFinite(given)) { throw new Error('Type your answer as a number.'); }
    var correct = multiply(a, b);
    return { correct: correct, given: given, isRight: given === correct };
  }

  function checkQuestion(index, userAnswer) {
    var q = getQuestion(index);
    return checkMultiplication(q.a, q.b, userAnswer);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS: QUESTIONS, multiply: multiply, getQuestion: getQuestion, questionText: questionText, checkMultiplication: checkMultiplication, checkQuestion: checkQuestion };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="student-multiplication-practice"]');
    if (!root) { return; }
    var questionEl = root.querySelector('#smp-question');
    var answer = root.querySelector('#smp-answer');
    var result = root.querySelector('#smp-result');
    var error = root.querySelector('#smp-error');
    var status = root.querySelector('#smp-status');
    if (!questionEl || !answer || !result || !error || !status) { return; }
    var current = 0;
    var score = 0;
    var tried = 0;

    function showQuestion() {
      questionEl.textContent = questionText(current);
      answer.value = '';
      result.textContent = '';
      error.textContent = '';
      answer.focus();
    }

    function checkNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = checkQuestion(current, answer.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      tried = tried + 1;
      if (outcome.isRight) {
        score = score + 1;
        result.textContent = 'Right. ' + outcome.given + ' is correct. Your score is ' + score + ' out of ' + tried + '.';
        status.textContent = 'Correct answer.';
      } else {
        result.textContent = 'Not right yet. You typed ' + outcome.given + '. The correct answer is ' + outcome.correct + '. Your score is ' + score + ' out of ' + tried + '.';
        status.textContent = 'Wrong answer. Try the next question.';
      }
    }

    function nextQuestion() {
      current = (current + 1) % QUESTIONS.length;
      showQuestion();
    }

    root.querySelector('#smp-check').addEventListener('click', checkNow);
    root.querySelector('#smp-next').addEventListener('click', nextQuestion);
    root.querySelector('#smp-example').addEventListener('click', function () {
      current = 0;
      showQuestion();
      answer.value = '56';
      checkNow();
    });
    root.querySelector('#smp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#smp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-multiplication-practice-result.txt');
      status.textContent = 'Result downloaded.';
    });
    showQuestion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
