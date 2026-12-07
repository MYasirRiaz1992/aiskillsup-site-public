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

  function angleLabel(angle) {
    if (angle === 'beginner') { return 'beginner'; }
    if (angle === 'comparison') { return 'comparison'; }
    if (angle === 'tips') { return 'tips'; }
    if (angle === 'mistakes') { return 'mistakes'; }
    return 'beginner';
  }

  // Build original blog post ideas from templates. The ideas are fresh
  // templates built from the topic, not copied headlines.
  function generateBlogIdeas(topic, angle) {
    var t = cleanTopic(topic);
    var a = angleLabel(angle);
    var ideas;
    if (a === 'comparison') {
      ideas = [
        t + ' Compared With the Alternatives: What to Choose',
        t + ' or the Old Way: Which One Saves More Time',
        'The Honest Comparison of ' + t + ' Tools for Beginners',
        t + ' Free or Paid: What You Get at Each Level',
        'Two Ways to Use ' + t + ': Which One Fits Your Goal'
      ];
    } else if (a === 'tips') {
      ideas = [
        '7 Practical Tips to Get More From ' + t,
        'How to Use ' + t + ' Every Day Without Wasting Time',
        'The Simple ' + t + ' Routine That Works for Busy People',
        '10 Small ' + t + ' Habits That Add Up Over Time',
        'What Skilled People Do Differently With ' + t
      ];
    } else if (a === 'mistakes') {
      ideas = [
        '5 Common ' + t + ' Mistakes and How to Fix Them',
        'Why Your First ' + t + ' Project Fails and What to Do Next',
        'The ' + t + ' Mistake Most Beginners Make in Week One',
        '7 ' + t + ' Errors That Cost Time and How to Avoid Them',
        'What Not to Do When You Start With ' + t
      ];
    } else {
      ideas = [
        'A Beginner Guide to ' + t + ' That Starts From Zero',
        t + ' Explained in Simple Words for New Readers',
        'Your First Week With ' + t + ': A Plain Starting Plan',
        'The Basics of ' + t + ' Every Beginner Should Know',
        'How to Learn ' + t + ' From Scratch in 30 Days'
      ];
    }
    return ideas;
  }

  function blogIdeasResultText(topic, angle) {
    var ideas = generateBlogIdeas(topic, angle);
    var a = angleLabel(angle);
    var text = 'Here are 5 ' + a + ' blog post ideas for ' + cleanTopic(topic) + ': ';
    for (var i = 0; i < ideas.length; i++) {
      text = text + (i + 1) + '. ' + ideas[i];
      if (i < ideas.length - 1) { text = text + ' '; }
    }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateBlogIdeas: generateBlogIdeas, blogIdeasResultText: blogIdeasResultText, cleanTopic: cleanTopic };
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
    var root = document.querySelector('[data-tool-shell="blog-ideas-generator"]');
    if (!root) { return; }
    var topicInput = root.querySelector('#bi-topic');
    var angleInput = root.querySelector('#bi-angle');
    var result = root.querySelector('#bi-result');
    var error = root.querySelector('#bi-error');
    var status = root.querySelector('#bi-status');
    var visualEmpty = root.querySelector('#bi-visual-empty');
    var visualContent = root.querySelector('#bi-visual-content');
    var visualText = root.querySelector('#bi-visual-text');
    if (!topicInput || !angleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      var ideas;
      try {
        text = blogIdeasResultText(topicInput.value, angleInput.value);
        ideas = generateBlogIdeas(topicInput.value, angleInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('You got 5 ' + angleLabel(angleInput.value) + ' post ideas for ' + cleanTopic(topicInput.value) + '. The first one is ' + ideas[0] + '. Pick one idea, then write the post in your own words.');
    }

    function clearAll() {
      topicInput.value = '';
      angleInput.value = 'beginner';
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
    [topicInput, angleInput].forEach(bindKeys);

    root.querySelector('#bi-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bi-clear').addEventListener('click', clearAll);
    root.querySelector('#bi-example').addEventListener('click', function () {
      topicInput.value = 'Python';
      angleInput.value = 'beginner';
      calculateNow();
    });
    root.querySelector('#bi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'blog-ideas-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
