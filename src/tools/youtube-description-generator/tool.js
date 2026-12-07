(function () {
  'use strict';

  function cleanKeywords(raw) {
    var out = [];
    var bits = String(raw || '').split(',');
    for (var i = 0; i < bits.length; i++) {
      var bit = bits[i].trim();
      if (bit !== '') { out.push(bit); }
    }
    return out;
  }

  function makeHashtags(keywords) {
    var tags = [];
    for (var i = 0; i < keywords.length; i++) {
      var tag = keywords[i].replace(/[^a-zA-Z0-9 ]/g, '').replace(/\s+/g, '');
      if (tag !== '') { tags.push('#' + tag); }
    }
    return tags;
  }

  function buildDescription(input) {
    var title = String(input.title || '').trim();
    var topic = String(input.topic || '').trim();
    var channel = String(input.channel || '').trim();
    if (title === '') { throw new Error('Type a video title first.'); }
    if (topic === '') { throw new Error('Type a topic first.'); }
    var keywords = cleanKeywords(input.keywords);
    var tags = makeHashtags(keywords);
    var intro = title + ' is all about ' + topic + '. In this video you will learn what ' + topic + ' means, how it works, and how you can use it in your own work.';
    var points = 'What you will learn:\n- What ' + topic + ' is and why it matters\n- Simple steps to get started with ' + topic + '\n- Common mistakes to avoid with ' + topic;
    var tagLine = tags.length > 0 ? tags.join(' ') : '';
    var closing = channel !== ''
      ? 'Subscribe to ' + channel + ' for more videos about ' + topic + '.'
      : 'Subscribe for more videos about ' + topic + '.';
    var parts = [title, '', intro, '', points];
    if (tagLine !== '') { parts.push('', tagLine); }
    parts.push('', closing);
    var text = parts.join('\n');
    var sections = [
      { label: 'Title', chars: title.length },
      { label: 'Intro', chars: intro.length },
      { label: 'Main points', chars: points.length },
      { label: 'Hashtags', chars: tagLine.length },
      { label: 'Closing', chars: closing.length }
    ];
    var wordCount = text.split(/\s+/).filter(function (w) { return w !== ''; }).length;
    return { text: text, hashtags: tags, wordCount: wordCount, sections: sections };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildDescription: buildDescription, cleanKeywords: cleanKeywords, makeHashtags: makeHashtags };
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

  function drawChart(chartEl, sections) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var max = 1;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].chars > max) { max = sections[i].chars; }
    }
    for (var j = 0; j < sections.length; j++) {
      var row = document.createElement('div');
      row.setAttribute('class', 'tool-bar-row');
      var label = document.createElement('span');
      label.textContent = sections[j].label + ': ' + sections[j].chars + ' characters';
      var bar = document.createElement('div');
      bar.setAttribute('class', 'tool-bar');
      bar.style.width = Math.max(2, Math.round(sections[j].chars / max * 100)) + '%';
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="youtube-description-generator"]');
    if (!root) { return; }
    var titleInput = root.querySelector('#yd-title');
    var topicInput = root.querySelector('#yd-topic');
    var keywordInput = root.querySelector('#yd-keywords');
    var channelInput = root.querySelector('#yd-channel');
    var result = root.querySelector('#yd-result');
    var error = root.querySelector('#yd-error');
    var status = root.querySelector('#yd-status');
    var chart = root.querySelector('#yd-chart');
    if (!titleInput || !topicInput || !keywordInput || !channelInput || !result || !error || !status || !chart) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var built;
      try {
        built = buildDescription({
          title: titleInput.value,
          topic: topicInput.value,
          keywords: keywordInput.value,
          channel: channelInput.value
        });
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (chart.firstChild) { chart.removeChild(chart.firstChild); }
        return;
      }
      result.textContent = built.text + '\n\nWord count: ' + built.wordCount + '.';
      drawChart(chart, built.sections);
      status.textContent = 'Description built with ' + built.hashtags.length + ' hashtag' + (built.hashtags.length === 1 ? '' : 's') + '.';
    }

    function clearAll() {
      titleInput.value = '';
      topicInput.value = '';
      keywordInput.value = '';
      channelInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      titleInput.focus();
    }

    titleInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#yd-build').addEventListener('click', buildNow);
    root.querySelector('#yd-clear').addEventListener('click', clearAll);
    root.querySelector('#yd-example').addEventListener('click', function () {
      titleInput.value = 'How to Start Learning Python';
      topicInput.value = 'Python for beginners';
      keywordInput.value = 'python, coding, beginners';
      channelInput.value = 'AISkillsUp Academy';
      buildNow();
    });
    root.querySelector('#yd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#yd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'youtube-description-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
