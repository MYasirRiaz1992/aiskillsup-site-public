(function () {
  'use strict';

  var POINT_LINES = [
    'The first key idea about the topic',
    'The next step or fact the reader needs',
    'A common question or problem and how to handle it',
    'An example that shows the idea in practice',
    'What to do next after reading'
  ];

  function cleanTopic(topic) {
    if (typeof topic !== 'string') { return ''; }
    return topic.trim().replace(/\s+/g, ' ');
  }

  function generateOutline(topic, pointCount) {
    var clean = cleanTopic(topic);
    if (clean === '') { throw new Error('Enter an article topic first.'); }
    var count = Number(pointCount);
    if (isNaN(count) || count < 3 || count > 5 || count !== Math.floor(count)) {
      throw new Error('Choose 3, 4 or 5 main points.');
    }
    var lines = [];
    lines.push('Outline for ' + clean);
    lines.push('Introduction: What ' + clean + ' is about and why it matters');
    var i;
    for (i = 0; i < count; i = i + 1) {
      lines.push('Main point ' + (i + 1) + ': ' + POINT_LINES[i] + ' for ' + clean);
    }
    lines.push('Conclusion: What the reader should remember about ' + clean);
    return lines;
  }

  function outlineText(topic, pointCount) {
    return generateOutline(topic, pointCount).join('\n');
  }

  function outlineSummary(topic, pointCount) {
    var lines = generateOutline(topic, pointCount);
    var clean = cleanTopic(topic);
    return 'Your outline for "' + clean + '" has an introduction, ' + pointCount + ' main points and a conclusion. That is ' + lines.length + ' lines in total.';
  }

  function outlineVisual(topic, pointCount) {
    var lines;
    try { lines = generateOutline(topic, pointCount); } catch (e) { return null; }
    var clean = cleanTopic(topic);
    var bars = [];
    bars.push({ label: 'Introduction', value: 1, width: 100 });
    var i;
    for (i = 0; i < Number(pointCount); i = i + 1) {
      bars.push({ label: 'Main point ' + (i + 1), value: 1, width: 100 });
    }
    bars.push({ label: 'Conclusion', value: 1, width: 100 });
    return {
      bars: bars,
      lines: lines,
      text: 'Your outline for "' + clean + '" has an introduction, ' + pointCount + ' main points and a conclusion.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateOutline: generateOutline, outlineText: outlineText, outlineSummary: outlineSummary, outlineVisual: outlineVisual };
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
    var root = document.querySelector('[data-tool-shell="article-outline-generator"]');
    if (!root) { return; }
    var topicInput = root.querySelector('#aog-topic');
    var pointsInput = root.querySelector('#aog-points');
    var result = root.querySelector('#aog-result');
    var error = root.querySelector('#aog-error');
    var status = root.querySelector('#aog-status');
    var visualEmpty = root.querySelector('#aog-visual-empty');
    var visualContent = root.querySelector('#aog-visual-content');
    var visualText = root.querySelector('#aog-visual-text');
    var visualBars = root.querySelector('#aog-visual-bars');
    if (!topicInput || !pointsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
      data.lines.forEach(function (line) {
        var row = document.createElement('p');
        row.textContent = line;
        visualBars.appendChild(row);
      });
      data.bars.forEach(function (bar) {
        var track = document.createElement('div');
        track.setAttribute('class', 'aog-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'aog-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        visualBars.appendChild(track);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (topicInput.value.trim() === '') {
        error.textContent = 'Enter an article topic first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = outlineSummary(topicInput.value, pointsInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(outlineVisual(topicInput.value, pointsInput.value));
    }

    function clearAll() {
      topicInput.value = '';
      pointsInput.value = '3';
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
    bindKeys(pointsInput);

    root.querySelector('#aog-calculate').addEventListener('click', calculateNow);
    root.querySelector('#aog-clear').addEventListener('click', clearAll);
    root.querySelector('#aog-example').addEventListener('click', function () {
      topicInput.value = 'How to start a garden';
      pointsInput.value = '3';
      calculateNow();
    });
    root.querySelector('#aog-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(outlineText(topicInput.value, pointsInput.value), status, 'Result copied.');
    });
    root.querySelector('#aog-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(outlineText(topicInput.value, pointsInput.value) + '\n', 'article-outline-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
