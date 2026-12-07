(function () {
  'use strict';

  var QUESTIONS = [
    { n1: 1, d1: 2, n2: 1, d2: 4, op: '+', num: 3, den: 4 },
    { n1: 1, d1: 2, n2: 1, d2: 2, op: '+', num: 1, den: 1 },
    { n1: 1, d1: 3, n2: 1, d2: 3, op: '+', num: 2, den: 3 },
    { n1: 1, d1: 4, n2: 1, d2: 4, op: '+', num: 1, den: 2 },
    { n1: 2, d1: 3, n2: 1, d2: 3, op: '+', num: 1, den: 1 },
    { n1: 3, d1: 4, n2: 1, d2: 4, op: '-', num: 1, den: 2 },
    { n1: 1, d1: 2, n2: 1, d2: 4, op: '-', num: 1, den: 4 },
    { n1: 2, d1: 5, n2: 1, d2: 5, op: '+', num: 3, den: 5 },
    { n1: 3, d1: 5, n2: 1, d2: 5, op: '-', num: 2, den: 5 },
    { n1: 1, d1: 6, n2: 1, d2: 3, op: '+', num: 1, den: 2 }
  ];

  function gcd(a, b) {
    var x = Math.abs(Number(a));
    var y = Math.abs(Number(b));
    if (!isFinite(x) || !isFinite(y)) { throw new Error('Enter numbers only.'); }
    while (y !== 0) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  function reduceFraction(num, den) {
    var n = Number(num);
    var d = Number(den);
    if (!isFinite(n) || !isFinite(d)) { throw new Error('Enter numbers only.'); }
    if (d === 0) { throw new Error('A denominator cannot be zero.'); }
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d);
    if (g === 0) { return { num: 0, den: 1, text: '0' }; }
    var rn = n / g;
    var rd = d / g;
    return { num: rn, den: rd, text: rd === 1 ? String(rn) : rn + '/' + rd };
  }

  function addFractions(n1, d1, n2, d2) {
    if (Number(d1) === 0 || Number(d2) === 0) { throw new Error('A denominator cannot be zero.'); }
    return reduceFraction(n1 * d2 + n2 * d1, d1 * d2);
  }

  function subtractFractions(n1, d1, n2, d2) {
    if (Number(d1) === 0 || Number(d2) === 0) { throw new Error('A denominator cannot be zero.'); }
    return reduceFraction(n1 * d2 - n2 * d1, d1 * d2);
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
    var word = q.op === '+' ? 'plus' : 'minus';
    return 'Question ' + (index + 1) + ' of 10: What is ' + q.n1 + '/' + q.d1 + ' ' + word + ' ' + q.n2 + '/' + q.d2 + '?';
  }

  function correctAnswer(index) {
    var q = getQuestion(index);
    if (q.op === '+') { return addFractions(q.n1, q.d1, q.n2, q.d2); }
    return subtractFractions(q.n1, q.d1, q.n2, q.d2);
  }

  function checkFraction(index, userNum, userDen) {
    if (userNum === '' || userNum === null || userNum === undefined || userDen === '' || userDen === null || userDen === undefined) {
      throw new Error('Type both parts of your answer first.');
    }
    var given = reduceFraction(userNum, userDen);
    var correct = correctAnswer(index);
    return { correct: correct, given: given, isRight: given.num === correct.num && given.den === correct.den };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS: QUESTIONS, gcd: gcd, reduceFraction: reduceFraction, addFractions: addFractions, subtractFractions: subtractFractions, getQuestion: getQuestion, questionText: questionText, correctAnswer: correctAnswer, checkFraction: checkFraction };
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
    var root = document.querySelector('[data-tool-shell="student-fractions-practice"]');
    if (!root) { return; }
    var questionEl = root.querySelector('#sfp-question');
    var numInput = root.querySelector('#sfp-num');
    var denInput = root.querySelector('#sfp-den');
    var result = root.querySelector('#sfp-result');
    var error = root.querySelector('#sfp-error');
    var status = root.querySelector('#sfp-status');
    if (!questionEl || !numInput || !denInput || !result || !error || !status) { return; }
    var current = 0;
    var score = 0;
    var tried = 0;

    function showQuestion() {
      questionEl.textContent = questionText(current);
      numInput.value = '';
      denInput.value = '';
      result.textContent = '';
      error.textContent = '';
      numInput.focus();
    }

    function checkNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = checkFraction(current, numInput.value, denInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      tried = tried + 1;
      if (outcome.isRight) {
        score = score + 1;
        result.textContent = 'Right. ' + outcome.given.text + ' is correct. Your score is ' + score + ' out of ' + tried + '.';
        status.textContent = 'Correct answer.';
      } else {
        result.textContent = 'Not right yet. You typed ' + outcome.given.text + '. The correct answer is ' + outcome.correct.text + '. Your score is ' + score + ' out of ' + tried + '.';
        status.textContent = 'Wrong answer. Try the next question.';
      }
    }

    function nextQuestion() {
      current = (current + 1) % QUESTIONS.length;
      showQuestion();
    }

    root.querySelector('#sfp-check').addEventListener('click', checkNow);
    root.querySelector('#sfp-next').addEventListener('click', nextQuestion);
    root.querySelector('#sfp-example').addEventListener('click', function () {
      current = 0;
      showQuestion();
      numInput.value = '3';
      denInput.value = '4';
      checkNow();
    });
    root.querySelector('#sfp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sfp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-fractions-practice-result.txt');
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
