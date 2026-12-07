(function () {
  'use strict';

  function cleanTopic(topic) {
    if (topic === null || topic === undefined) {
      throw new Error('Enter a topic first.');
    }
    var cleaned = String(topic).trim();
    if (cleaned === '') {
      throw new Error('Enter a topic first.');
    }
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  function styleLabel(style) {
    if (style === 'list') { return 'list'; }
    if (style === 'howto') { return 'how to'; }
    if (style === 'question') { return 'question'; }
    return 'list';
  }

  // Build original title ideas from templates. The titles are fresh
  // templates built from the topic, not copied headlines.
  function generateBlogTitles(topic, style) {
    var t = cleanTopic(topic);
    var s = styleLabel(style);
    var titles;
    if (s === 'how to') {
      titles = [
        'How to Start With ' + t + ' in Simple Steps',
        'How to Learn ' + t + ' Without Feeling Lost',
        'How to Use ' + t + ' in Your Daily Work',
        'How to Get Better at ' + t + ' Step by Step',
        'How to Explain ' + t + ' to a Complete Beginner'
      ];
    } else if (s === 'question') {
      titles = [
        'What Is ' + t + ' and Why Does It Matter?',
        'Is ' + t + ' Worth Your Time in 2026?',
        'How Does ' + t + ' Work in Real Life?',
        'What Should You Know Before You Try ' + t + '?',
        'Why Is Everyone Talking About ' + t + '?'
      ];
    } else {
      titles = [
        '7 ' + t + ' Ideas That Actually Work',
        '10 ' + t + ' Tips for Beginners',
        '5 ' + t + ' Mistakes to Avoid',
        '12 ' + t + ' Examples Worth Trying',
        '9 ' + t + ' Lessons You Can Use Today'
      ];
    }
    return titles;
  }

  function blogTitleResultText(topic, style) {
    var titles = generateBlogTitles(topic, style);
    var s = styleLabel(style);
    var text = 'Here are 5 ' + s + ' title ideas for ' + cleanTopic(topic) + ': ';
    for (var i = 0; i < titles.length; i++) {
      text = text + (i + 1) + '. ' + titles[i];
      if (i < titles.length - 1) { text = text + ' '; }
    }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateBlogTitles: generateBlogTitles, blogTitleResultText: blogTitleResultText, cleanTopic: cleanTopic };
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
    var root = document.querySelector('[data-tool-shell="blog-title-generator"]');
    if (!root) { return; }
    var topicInput = root.querySelector('#bt-topic');
    var styleInput = root.querySelector('#bt-style');
    var result = root.querySelector('#bt-result');
    var error = root.querySelector('#bt-error');
    var status = root.querySelector('#bt-status');
    var visualEmpty = root.querySelector('#bt-visual-empty');
    var visualContent = root.querySelector('#bt-visual-content');
    var visualText = root.querySelector('#bt-visual-text');
    if (!topicInput || !styleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var titles;
      try {
        text = blogTitleResultText(topicInput.value, styleInput.value);
        titles = generateBlogTitles(topicInput.value, styleInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('You got 5 ' + styleLabel(styleInput.value) + ' title ideas for ' + cleanTopic(topicInput.value) + '. The first one is ' + titles[0] + '. Pick the one that fits your post best, then shape it in your own words.');
    }

    function clearAll() {
      topicInput.value = '';
      styleInput.value = 'list';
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
    [topicInput, styleInput].forEach(bindKeys);

    root.querySelector('#bt-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bt-clear').addEventListener('click', clearAll);
    root.querySelector('#bt-example').addEventListener('click', function () {
      topicInput.value = 'Python';
      styleInput.value = 'list';
      calculateNow();
    });
    root.querySelector('#bt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'blog-title-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
