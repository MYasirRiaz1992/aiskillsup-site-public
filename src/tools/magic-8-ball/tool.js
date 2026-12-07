(function () {
  'use strict';

  var AFFIRMATIVE_ANSWERS = [
    'Yes, it looks good for you.',
    'Without a doubt, yes.',
    'Yes, the signs are in your favour.',
    'It is very likely to work out.',
    'Yes, go for it with confidence.',
    'All signs point to yes.',
    'Yes, you can count on it.',
    'It looks like a clear yes.',
    'Yes, and sooner than you think.',
    'Most certainly yes.'
  ];

  var NON_COMMITTAL_ANSWERS = [
    'Ask again in a little while.',
    'It is too soon to tell.',
    'The answer is not clear right now.',
    'Maybe, but keep an open mind.',
    'Try asking in a different way.'
  ];

  var NEGATIVE_ANSWERS = [
    'No, that does not look likely.',
    'I would not count on it.',
    'The signs point to no.',
    'Probably not this time.',
    'It looks unlikely right now.'
  ];

  var ANSWERS = [];
  var i;
  for (i = 0; i < AFFIRMATIVE_ANSWERS.length; i++) { ANSWERS.push({ text: AFFIRMATIVE_ANSWERS[i], kind: 'affirmative' }); }
  for (i = 0; i < NON_COMMITTAL_ANSWERS.length; i++) { ANSWERS.push({ text: NON_COMMITTAL_ANSWERS[i], kind: 'non-committal' }); }
  for (i = 0; i < NEGATIVE_ANSWERS.length; i++) { ANSWERS.push({ text: NEGATIVE_ANSWERS[i], kind: 'negative' }); }

  function answerCounts() {
    return { total: ANSWERS.length, affirmative: AFFIRMATIVE_ANSWERS.length, nonCommittal: NON_COMMITTAL_ANSWERS.length, negative: NEGATIVE_ANSWERS.length };
  }

  function pickAnswer(index) {
    if (typeof index !== 'number' || !isFinite(index)) { return ANSWERS[0]; }
    var n = Math.floor(index) % ANSWERS.length;
    if (n < 0) { n = n + ANSWERS.length; }
    return ANSWERS[n];
  }

  function randomAnswer() {
    return pickAnswer(Math.floor(Math.random() * ANSWERS.length));
  }

  function askMagic8Ball(question) {
    if (typeof question !== 'string' || question.trim() === '') {
      return { error: 'Type a question first, then ask the 8 ball.' };
    }
    return { answer: randomAnswer(), question: question.trim() };
  }

  function answerResultLine(question, answer) {
    if (!question || !answer) { return ''; }
    return 'Question: ' + question + ' Answer: ' + answer.text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ANSWERS: ANSWERS, AFFIRMATIVE_ANSWERS: AFFIRMATIVE_ANSWERS, NON_COMMITTAL_ANSWERS: NON_COMMITTAL_ANSWERS, NEGATIVE_ANSWERS: NEGATIVE_ANSWERS, answerCounts: answerCounts, pickAnswer: pickAnswer, randomAnswer: randomAnswer, askMagic8Ball: askMagic8Ball, answerResultLine: answerResultLine };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="magic-8-ball"]');
    if (!root) { return; }
    var questionInput = root.querySelector('#m8-question');
    var result = root.querySelector('#m8-result');
    var error = root.querySelector('#m8-error');
    var status = root.querySelector('#m8-status');
    var visualEmpty = root.querySelector('#m8-visual-empty');
    var visualContent = root.querySelector('#m8-visual-content');
    var visualText = root.querySelector('#m8-visual-text');
    if (!questionInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var currentLine = '';

    function showAnswer(answer) {
      error.textContent = '';
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = answer.text;
      result.textContent = answer.text;
      currentLine = answerResultLine(questionInput.value.trim(), answer);
    }

    function ask() {
      var outcome = askMagic8Ball(questionInput.value);
      if (outcome.error) {
        error.textContent = outcome.error;
        result.textContent = '';
        return;
      }
      showAnswer(outcome.answer);
    }

    root.querySelector('#m8-ask').addEventListener('click', ask);
    root.querySelector('#m8-shake').addEventListener('click', function () {
      if (questionInput.value.trim() === '') {
        error.textContent = 'Type a question first, then ask the 8 ball.';
        return;
      }
      showAnswer(randomAnswer());
    });
    root.querySelector('#m8-example').addEventListener('click', function () {
      questionInput.value = 'Will I pass my exam?';
      ask();
    });
    root.querySelector('#m8-copy').addEventListener('click', function () {
      if (currentLine === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(currentLine, status, 'Result copied.');
    });
    root.querySelector('#m8-download').addEventListener('click', function () {
      if (currentLine === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(currentLine + '\n', 'magic-8-ball-result.txt');
      status.textContent = 'Result downloaded.';
    });
    questionInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); ask(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
