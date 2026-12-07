(function () {
  'use strict';

  function parseFacts(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter at least 2 facts, one per line, in the form Term: definition.');
    }
    var lines = text.split(/\r?\n/);
    var facts = [];
    var i;
    for (i = 0; i < lines.length; i = i + 1) {
      var line = lines[i].trim();
      if (line === '') { continue; }
      var colonAt = line.indexOf(':');
      if (colonAt === -1) {
        throw new Error('Each line needs a colon, in the form Term: definition. This line has none: ' + line);
      }
      var term = line.slice(0, colonAt).trim();
      var definition = line.slice(colonAt + 1).trim();
      if (term === '' || definition === '') {
        throw new Error('Each line needs both a term and a definition. Check this line: ' + line);
      }
      facts.push({ term: term, definition: definition });
    }
    if (facts.length < 2) {
      throw new Error('Enter at least 2 facts so each question has wrong options to choose from.');
    }
    return facts;
  }

  function buildQuiz(text) {
    var facts = parseFacts(text);
    var questions = [];
    var i;
    var j;
    for (i = 0; i < facts.length; i = i + 1) {
      var correct = facts[i].definition;
      var wrong = [];
      for (j = 0; j < facts.length; j = j + 1) {
        if (j !== i && wrong.length < 3) { wrong.push(facts[j].definition); }
      }
      var options = [correct].concat(wrong);
      var shift = i % options.length;
      var ordered = [];
      var k;
      for (k = 0; k < options.length; k = k + 1) {
        ordered.push(options[(k + shift) % options.length]);
      }
      var answerIndex = ordered.indexOf(correct);
      questions.push({
        term: facts[i].term,
        question: 'What is ' + facts[i].term + '?',
        options: ordered,
        answerIndex: answerIndex,
        answer: correct
      });
    }
    return { facts: facts, questions: questions };
  }

  function resultText(text) {
    var quiz = buildQuiz(text);
    var letters = ['A', 'B', 'C', 'D'];
    var lines = [];
    lines.push('Quiz with ' + quiz.questions.length + ' questions:');
    var i;
    var j;
    for (i = 0; i < quiz.questions.length; i = i + 1) {
      var q = quiz.questions[i];
      lines.push('Question ' + (i + 1) + ': ' + q.question);
      for (j = 0; j < q.options.length; j = j + 1) {
        lines.push(letters[j] + '. ' + q.options[j]);
      }
      lines.push('Answer: ' + letters[q.answerIndex] + '. ' + q.answer);
    }
    return lines.join('\n');
  }

  function quizVisual(text) {
    var quiz;
    try { quiz = buildQuiz(text); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Facts entered: ' + quiz.facts.length, value: quiz.facts.length, width: 100 });
    bars.push({ label: 'Questions made: ' + quiz.questions.length, value: quiz.questions.length, width: 100 });
    bars.push({ label: 'Options per question: 4', value: 4, width: 100 });
    return {
      bars: bars,
      text: 'Made ' + quiz.questions.length + ' multiple choice questions from ' + quiz.facts.length + ' facts, each with 4 options.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseFacts: parseFacts, buildQuiz: buildQuiz, resultText: resultText, quizVisual: quizVisual };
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

  var EXAMPLE_FACTS = 'Photosynthesis: plants make food using sunlight\nMitochondria: the powerhouse of the cell\nChlorophyll: the green pigment in leaves that traps sunlight\nGlucose: the sugar plants make for energy';

  function init() {
    var root = document.querySelector('[data-tool-shell="ai-quiz-generator"]');
    if (!root) { return; }
    var factsInput = root.querySelector('#aq-facts');
    var result = root.querySelector('#aq-result');
    var error = root.querySelector('#aq-error');
    var status = root.querySelector('#aq-status');
    var visualEmpty = root.querySelector('#aq-visual-empty');
    var visualContent = root.querySelector('#aq-visual-content');
    var visualText = root.querySelector('#aq-visual-text');
    var visualBars = root.querySelector('#aq-visual-bars');
    if (!factsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'aq-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'aq-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (factsInput.value.trim() === '') {
        error.textContent = 'Enter at least 2 facts, one per line, in the form Term: definition.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(factsInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(quizVisual(factsInput.value));
    }

    function clearAll() {
      factsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      factsInput.focus();
    }

    factsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && event.ctrlKey) { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#aq-calculate').addEventListener('click', calculateNow);
    root.querySelector('#aq-clear').addEventListener('click', clearAll);
    root.querySelector('#aq-example').addEventListener('click', function () {
      factsInput.value = EXAMPLE_FACTS;
      calculateNow();
    });
    root.querySelector('#aq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#aq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ai-quiz-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
