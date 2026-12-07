(function () {
  'use strict';

  var QUESTIONS = [
    { text: 'x + 5 = 12', answer: 7 },
    { text: 'x - 3 = 4', answer: 7 },
    { text: '2x = 14', answer: 7 },
    { text: 'x + 9 = 20', answer: 11 },
    { text: '3x = 21', answer: 7 },
    { text: 'x - 7 = 2', answer: 9 },
    { text: 'x / 2 = 5', answer: 10 },
    { text: '2x + 3 = 11', answer: 4 },
    { text: 'x + 4 = 15', answer: 11 },
    { text: '5x = 35', answer: 7 }
  ];

  function getQuestion(index) {
    var i = Number(index);
    if (!isFinite(i) || i < 0 || i >= QUESTIONS.length || Math.floor(i) !== i) {
      throw new Error('Question number is out of range.');
    }
    return QUESTIONS[i];
  }

  function questionText(index) {
    var q = getQuestion(index);
    return 'Question ' + (index + 1) + ' of 10: Solve for x: ' + q.text;
  }

  function solveAdd(a, b) {
    var x = Number(a);
    var y = Number(b);
    if (!isFinite(x) || !isFinite(y)) { throw new Error('Enter numbers only.'); }
    return y - x;
  }

  function solveSubtract(a, b) {
    var x = Number(a);
    var y = Number(b);
    if (!isFinite(x) || !isFinite(y)) { throw new Error('Enter numbers only.'); }
    return y + x;
  }

  function solveMultiply(a, b) {
    var x = Number(a);
    var y = Number(b);
    if (!isFinite(x) || !isFinite(y)) { throw new Error('Enter numbers only.'); }
    if (x === 0) { throw new Error('Cannot divide by zero.'); }
    return y / x;
  }

  function checkAlgebra(index, userAnswer) {
    if (userAnswer === '' || userAnswer === null || userAnswer === undefined) {
      throw new Error('Type your answer first.');
    }
    var given = Number(userAnswer);
    if (!isFinite(given)) { throw new Error('Type your answer as a number.'); }
    var q = getQuestion(index);
    return { correct: q.answer, given: given, isRight: given === q.answer };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS: QUESTIONS, getQuestion: getQuestion, questionText: questionText, solveAdd: solveAdd, solveSubtract: solveSubtract, solveMultiply: solveMultiply, checkAlgebra: checkAlgebra };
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
    var root = document.querySelector('[data-tool-shell="student-algebra-practice"]');
    if (!root) { return; }
    var questionEl = root.querySelector('#sap-question');
    var answer = root.querySelector('#sap-answer');
    var result = root.querySelector('#sap-result');
    var error = root.querySelector('#sap-error');
    var status = root.querySelector('#sap-status');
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
        outcome = checkAlgebra(current, answer.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      tried = tried + 1;
      if (outcome.isRight) {
        score = score + 1;
        result.textContent = 'Right. x = ' + outcome.given + ' is correct. Your score is ' + score + ' out of ' + tried + '.';
        status.textContent = 'Correct answer.';
      } else {
        result.textContent = 'Not right yet. You typed x = ' + outcome.given + '. The correct answer is x = ' + outcome.correct + '. Your score is ' + score + ' out of ' + tried + '.';
        status.textContent = 'Wrong answer. Try the next question.';
      }
    }

    function nextQuestion() {
      current = (current + 1) % QUESTIONS.length;
      showQuestion();
    }

    root.querySelector('#sap-check').addEventListener('click', checkNow);
    root.querySelector('#sap-next').addEventListener('click', nextQuestion);
    root.querySelector('#sap-example').addEventListener('click', function () {
      current = 0;
      showQuestion();
      answer.value = '7';
      checkNow();
    });
    root.querySelector('#sap-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sap-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-algebra-practice-result.txt');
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
