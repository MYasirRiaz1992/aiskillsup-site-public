(function () {
  'use strict';

  var LEVELS = ['beginner', 'intermediate', 'advanced'];

  function validateTopic(topic) {
    if (typeof topic !== 'string' || topic.trim() === '') {
      throw new Error('Enter a topic first.');
    }
  }

  function frameFor(topic, level) {
    if (level === 'beginner') {
      return 'In simple words, ' + topic + ' is an idea you can learn step by step. Start with the main idea, then look at one small part at a time.';
    }
    if (level === 'intermediate') {
      return topic + ' has a few linked ideas. Once you see how the parts fit together, the whole topic makes more sense.';
    }
    return topic + ' builds on several linked ideas. A clear grasp of each part, and how the parts connect, gives you a full picture of the topic.';
  }

  function exampleFor(topic) {
    return 'For example, think about ' + topic + ' in everyday life. A real example makes the main idea easy to remember.';
  }

  function collectPoints(factsText) {
    var points = [];
    if (typeof factsText !== 'string') { return points; }
    var lines = factsText.split('\n');
    lines.forEach(function (line) {
      var clean = line.trim();
      if (clean !== '' && points.length < 3) { points.push(clean); }
    });
    return points;
  }

  function buildExplanation(topic, level, factsText) {
    validateTopic(topic);
    if (LEVELS.indexOf(level) === -1) {
      throw new Error('Pick a level first.');
    }
    var cleanTopic = topic.trim();
    return {
      topic: cleanTopic,
      level: level,
      frame: frameFor(cleanTopic, level),
      example: exampleFor(cleanTopic),
      points: collectPoints(factsText)
    };
  }

  function resultText(topic, level, factsText) {
    var built = buildExplanation(topic, level, factsText);
    var text = built.frame + ' ' + built.example;
    if (built.points.length > 0) {
      text += ' Key points to remember: ' + built.points.join('; ') + '.';
    } else {
      text += ' Type up to three short facts above to add key points to remember.';
    }
    return text;
  }

  function explanationVisual(topic, level, factsText) {
    var built;
    try { built = buildExplanation(topic, level, factsText); } catch (e) { return null; }
    var depth = built.level === 'beginner' ? 33 : built.level === 'intermediate' ? 66 : 100;
    var bars = [];
    bars.push({ label: 'Level depth: ' + built.level, value: depth, width: depth });
    bars.push({ label: 'Key points: ' + built.points.length + ' of 3', value: built.points.length, width: built.points.length / 3 * 100 });
    return {
      bars: bars,
      text: 'Level: ' + built.level + '. Key points: ' + built.points.length + ' of 3.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { frameFor: frameFor, exampleFor: exampleFor, collectPoints: collectPoints, buildExplanation: buildExplanation, resultText: resultText, explanationVisual: explanationVisual };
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
    var root = document.querySelector('[data-tool-shell="ai-explanation-generator"]');
    if (!root) { return; }
    var topicInput = root.querySelector('#ae-topic');
    var levelInput = root.querySelector('#ae-level');
    var factsInput = root.querySelector('#ae-facts');
    var result = root.querySelector('#ae-result');
    var error = root.querySelector('#ae-error');
    var status = root.querySelector('#ae-status');
    var visualEmpty = root.querySelector('#ae-visual-empty');
    var visualContent = root.querySelector('#ae-visual-content');
    var visualText = root.querySelector('#ae-visual-text');
    var visualBars = root.querySelector('#ae-visual-bars');
    if (!topicInput || !levelInput || !factsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ae-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ae-visual-fill');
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
      try { text = resultText(topicInput.value, levelInput.value, factsInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(explanationVisual(topicInput.value, levelInput.value, factsInput.value));
    }

    function clearAll() {
      topicInput.value = '';
      levelInput.selectedIndex = 0;
      factsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      topicInput.focus();
    }

    function bindKeys(el, isTextArea) {
      el.addEventListener('keydown', function (event) {
        if (isTextArea) {
          if (event.key === 'Enter' && event.ctrlKey) { event.preventDefault(); calculateNow(); }
          if (event.key === 'Escape') { clearAll(); }
        } else {
          if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
          if (event.key === 'Escape') { clearAll(); }
        }
      });
    }
    bindKeys(topicInput, false);
    bindKeys(levelInput, false);
    bindKeys(factsInput, true);

    root.querySelector('#ae-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ae-clear').addEventListener('click', clearAll);
    root.querySelector('#ae-example').addEventListener('click', function () {
      topicInput.value = 'Photosynthesis';
      levelInput.value = 'beginner';
      factsInput.value = 'Plants use sunlight\nIt makes food for the plant\nIt gives out oxygen';
      calculateNow();
    });
    root.querySelector('#ae-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ae-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ai-explanation-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
