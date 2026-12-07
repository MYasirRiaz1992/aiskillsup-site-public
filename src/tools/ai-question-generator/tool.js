(function () {
  'use strict';

  var TYPES = ['what', 'why', 'how', 'compare', 'example'];

  function questionFor(topic, type) {
    if (type === 'what') { return 'What is ' + topic + '?'; }
    if (type === 'why') { return 'Why is ' + topic + ' important for life on Earth?'; }
    if (type === 'how') { return 'How does ' + topic + ' work?'; }
    if (type === 'compare') { return 'How is ' + topic + ' different from other similar ideas?'; }
    return 'Can you give an example of ' + topic + ' in everyday life?';
  }

  function validateTopic(topic) {
    if (typeof topic !== 'string' || topic.trim() === '') {
      throw new Error('Enter a topic first.');
    }
  }

  function buildQuestions(topic, type) {
    validateTopic(topic);
    if (TYPES.indexOf(type) === -1) {
      throw new Error('Pick a question type first.');
    }
    var cleanTopic = topic.trim();
    var main = questionFor(cleanTopic, type);
    var others = [];
    TYPES.forEach(function (t) {
      if (t !== type) { others.push(questionFor(cleanTopic, t)); }
    });
    return { topic: cleanTopic, type: type, main: main, others: others };
  }

  function resultText(topic, type) {
    var built = buildQuestions(topic, type);
    return built.main + ' Here are more questions to try: ' + built.others.join(' ');
  }

  function questionsVisual(topic, type) {
    var built;
    try { built = buildQuestions(topic, type); } catch (e) { return null; }
    var bars = [];
    TYPES.forEach(function (t) {
      bars.push({ label: t + ': ' + questionFor(built.topic, t), value: 1, width: t === type ? 100 : 40 });
    });
    return {
      bars: bars,
      text: 'Main question: ' + built.main
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { questionFor: questionFor, buildQuestions: buildQuestions, resultText: resultText, questionsVisual: questionsVisual };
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
    var root = document.querySelector('[data-tool-shell="ai-question-generator"]');
    if (!root) { return; }
    var topicInput = root.querySelector('#aq-topic');
    var typeInput = root.querySelector('#aq-type');
    var result = root.querySelector('#aq-result');
    var error = root.querySelector('#aq-error');
    var status = root.querySelector('#aq-status');
    var visualEmpty = root.querySelector('#aq-visual-empty');
    var visualContent = root.querySelector('#aq-visual-content');
    var visualText = root.querySelector('#aq-visual-text');
    var visualBars = root.querySelector('#aq-visual-bars');
    if (!topicInput || !typeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
      if (topicInput.value.trim() === '') {
        error.textContent = 'Enter a topic first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(topicInput.value, typeInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(questionsVisual(topicInput.value, typeInput.value));
    }

    function clearAll() {
      topicInput.value = '';
      typeInput.selectedIndex = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      topicInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(topicInput);
    bindKeys(typeInput);

    root.querySelector('#aq-calculate').addEventListener('click', calculateNow);
    root.querySelector('#aq-clear').addEventListener('click', clearAll);
    root.querySelector('#aq-example').addEventListener('click', function () {
      topicInput.value = 'Photosynthesis';
      typeInput.value = 'why';
      calculateNow();
    });
    root.querySelector('#aq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#aq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ai-question-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
