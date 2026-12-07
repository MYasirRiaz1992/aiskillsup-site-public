(function () {
  'use strict';

  var ORDER = ['people', 'science', 'creative', 'building'];

  var SUGGESTIONS = {
    people: { title: 'Teacher or Nurse', text: 'You like helping people and explaining things in simple words. A career as a teacher or a nurse could suit you. Explore both, talk to people who do these jobs, and see what a normal day looks like.' },
    science: { title: 'Scientist or Data Analyst', text: 'You like puzzles, numbers, and facts. A career as a scientist or a data analyst could suit you. Explore science subjects, try small data projects, and see what a normal day looks like.' },
    creative: { title: 'Designer or Writer', text: 'You like making new ideas, stories, and designs. A career as a designer or a writer could suit you. Explore art and writing, build a small set of your best work, and see what a normal day looks like.' },
    building: { title: 'Engineer or Technician', text: 'You like building and fixing things with tools. A career as an engineer or a technician could suit you. Explore how machines work, try safe hands on projects, and see what a normal day looks like.' }
  };

  function scoreQuiz(answers) {
    if (!answers || answers.length !== 4) { throw new Error('Answer all four questions first.'); }
    var counts = { people: 0, science: 0, creative: 0, building: 0 };
    var i;
    for (i = 0; i < answers.length; i = i + 1) {
      var a = answers[i];
      if (a !== 'people' && a !== 'science' && a !== 'creative' && a !== 'building') {
        throw new Error('Answer all four questions first.');
      }
      counts[a] = counts[a] + 1;
    }
    var best = ORDER[0];
    var bestCount = counts[best];
    for (i = 1; i < ORDER.length; i = i + 1) {
      var key = ORDER[i];
      if (counts[key] > bestCount) { best = key; bestCount = counts[key]; }
    }
    return { category: best, title: SUGGESTIONS[best].title, text: SUGGESTIONS[best].text, counts: counts };
  }

  function suggestionText(answers) {
    var outcome = scoreQuiz(answers);
    return 'Your career idea is ' + outcome.title + '. ' + outcome.text + ' This quiz is for fun and exploration, not a professional assessment.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ORDER: ORDER, SUGGESTIONS: SUGGESTIONS, scoreQuiz: scoreQuiz, suggestionText: suggestionText };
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
    var root = document.querySelector('[data-tool-shell="student-career-quiz"]');
    if (!root) { return; }
    var q1 = root.querySelector('#scq-q1');
    var q2 = root.querySelector('#scq-q2');
    var q3 = root.querySelector('#scq-q3');
    var q4 = root.querySelector('#scq-q4');
    var result = root.querySelector('#scq-result');
    var error = root.querySelector('#scq-error');
    var status = root.querySelector('#scq-status');
    if (!q1 || !q2 || !q3 || !q4 || !result || !error || !status) { return; }

    function quizNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = suggestionText([q1.value, q2.value, q3.value, q4.value]);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
      status.textContent = 'Career idea ready.';
    }

    function clearAll() {
      q1.value = '';
      q2.value = '';
      q3.value = '';
      q4.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      q1.focus();
    }

    root.querySelector('#scq-quiz').addEventListener('click', quizNow);
    root.querySelector('#scq-clear').addEventListener('click', clearAll);
    root.querySelector('#scq-example').addEventListener('click', function () {
      q1.value = 'people';
      q2.value = 'people';
      q3.value = 'people';
      q4.value = 'people';
      quizNow();
    });
    root.querySelector('#scq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#scq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-career-quiz-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
