(function () {
  'use strict';

  var PLATFORMS = {
    instagram: { label: 'Instagram', limit: 2200 },
    facebook: { label: 'Facebook', limit: 63206 },
    x: { label: 'X', limit: 280 },
    linkedin: { label: 'LinkedIn', limit: 3000 }
  };

  var TONE_LINES = {
    friendly: 'Here is a simple way to start.',
    professional: 'A clear plan makes the difference.',
    fun: 'Small steps, big smiles.'
  };

  function hashtagsFor(topic) {
    var words = topic.toLowerCase().split(/[^a-z0-9]+/);
    var tags = [];
    words.forEach(function (w) {
      if (w !== '') { tags.push('#' + w); }
    });
    return tags.join(' ');
  }

  function buildCaption(topic, platform, tone) {
    var t = topic.trim();
    if (t === '') {
      throw new Error('Type a topic first.');
    }
    var info = PLATFORMS[platform] || PLATFORMS.instagram;
    var toneLine = TONE_LINES[tone] || TONE_LINES.friendly;
    var tags = hashtagsFor(t);
    var text;
    if (platform === 'x') {
      text = t + ': ' + toneLine + ' ' + tags;
    } else if (platform === 'linkedin') {
      text = t + '.\n' + toneLine + ' Share your experience in the comments.\n' + tags;
    } else if (platform === 'facebook') {
      text = t + ' made simple. ' + toneLine + ' Tell us what you think in the comments. ' + tags;
    } else {
      text = t + ' made simple. ' + toneLine + ' Follow for more tips like this. ' + tags;
    }
    if (text.length > info.limit) {
      text = text.slice(0, info.limit - 3) + '...';
    }
    return { text: text, platform: info.label, limit: info.limit, length: text.length };
  }

  function resultText(built) {
    var lines = [];
    lines.push('Caption for ' + built.platform + ' (' + built.length + ' of ' + built.limit + ' characters):');
    lines.push(built.text);
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildCaption: buildCaption, hashtagsFor: hashtagsFor, resultText: resultText, platforms: PLATFORMS };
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

  function renderChart(chartEl, built) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var row = document.createElement('div');
    row.setAttribute('class', 'chart-row');
    var label = document.createElement('span');
    label.setAttribute('class', 'chart-label');
    label.textContent = 'Length: ' + built.length + ' of ' + built.limit + ' characters on ' + built.platform;
    var bar = document.createElement('div');
    bar.setAttribute('class', 'chart-bar');
    var fill = document.createElement('div');
    fill.setAttribute('class', 'chart-fill');
    fill.style.width = Math.max(1, Math.min(100, Math.round((built.length / built.limit) * 100))) + '%';
    bar.appendChild(fill);
    row.appendChild(label);
    row.appendChild(bar);
    chartEl.appendChild(row);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="social-media-caption-generator"]');
    if (!root) { return; }
    var topic = root.querySelector('#smc-topic');
    var platform = root.querySelector('#smc-platform');
    var tone = root.querySelector('#smc-tone');
    var chart = root.querySelector('#smc-chart');
    var result = root.querySelector('#smc-result');
    var error = root.querySelector('#smc-error');
    var status = root.querySelector('#smc-status');
    if (!topic || !platform || !tone || !chart || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var built;
      try {
        built = buildCaption(topic.value, platform.value, tone.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = resultText(built);
      renderChart(chart, built);
      status.textContent = 'Caption built.';
    }

    function clearAll() {
      topic.value = '';
      platform.selectedIndex = 0;
      tone.selectedIndex = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      topic.focus();
    }

    topic.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#smc-build').addEventListener('click', buildNow);
    root.querySelector('#smc-clear').addEventListener('click', clearAll);
    root.querySelector('#smc-example').addEventListener('click', function () {
      topic.value = 'morning runs';
      platform.selectedIndex = 0;
      tone.selectedIndex = 0;
      buildNow();
    });
    root.querySelector('#smc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#smc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'social-media-caption-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
