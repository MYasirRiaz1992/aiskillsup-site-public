(function () {
  'use strict';

  function buildBrief(topic, audience, keyword, targetWords) {
    var t = topic.trim();
    var a = audience.trim();
    var k = keyword.trim();
    if (t === '' || a === '') {
      throw new Error('Type a topic and an audience first.');
    }
    var target = Number(targetWords);
    if (targetWords === '' || !isFinite(target) || target < 100) {
      throw new Error('Enter a target word count of 100 or more.');
    }
    target = Math.floor(target);
    if (k === '') { k = t; }
    var parts = [
      { heading: 'Introduction', share: 10 },
      { heading: 'What is ' + t, share: 15 },
      { heading: 'Why ' + t + ' matters for ' + a, share: 20 },
      { heading: 'How to start with ' + t, share: 25 },
      { heading: 'Common mistakes with ' + t, share: 20 },
      { heading: 'Next steps', share: 10 }
    ];
    var used = 0;
    parts.forEach(function (part, index) {
      if (index < parts.length - 1) {
        part.words = Math.round((target * part.share) / 100);
        used += part.words;
      } else {
        part.words = target - used;
      }
    });
    return {
      topic: t,
      audience: a,
      keyword: k,
      target: target,
      goal: 'Help ' + a + ' understand ' + t + ' and take the first clear steps.',
      parts: parts
    };
  }

  function resultText(brief) {
    var lines = [];
    lines.push('Content brief: ' + brief.topic + '.');
    lines.push('Goal: ' + brief.goal);
    lines.push('Audience: ' + brief.audience + '.');
    lines.push('Main keyword: ' + brief.keyword + '.');
    lines.push('Target word count: ' + brief.target + ' words.');
    lines.push('Outline:');
    brief.parts.forEach(function (part) {
      lines.push('- ' + part.heading + ' (' + part.words + ' words, ' + part.share + ' percent).');
    });
    lines.push('Notes: Use the main keyword in the title, the first paragraph, and one heading. Keep sentences short and plain.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBrief: buildBrief, resultText: resultText };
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

  function renderChart(chartEl, brief) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    brief.parts.forEach(function (part) {
      var row = document.createElement('div');
      row.setAttribute('class', 'chart-row');
      var label = document.createElement('span');
      label.setAttribute('class', 'chart-label');
      label.textContent = part.heading + ': ' + part.words + ' words';
      var bar = document.createElement('div');
      bar.setAttribute('class', 'chart-bar');
      var fill = document.createElement('div');
      fill.setAttribute('class', 'chart-fill');
      fill.style.width = part.share + '%';
      bar.appendChild(fill);
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    });
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="content-brief-generator"]');
    if (!root) { return; }
    var topic = root.querySelector('#cbg-topic');
    var audience = root.querySelector('#cbg-audience');
    var keyword = root.querySelector('#cbg-keyword');
    var words = root.querySelector('#cbg-words');
    var chart = root.querySelector('#cbg-chart');
    var result = root.querySelector('#cbg-result');
    var error = root.querySelector('#cbg-error');
    var status = root.querySelector('#cbg-status');
    if (!topic || !audience || !keyword || !words || !chart || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var brief;
      try {
        brief = buildBrief(topic.value, audience.value, keyword.value, words.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = resultText(brief);
      renderChart(chart, brief);
      status.textContent = 'Brief built.';
    }

    function clearAll() {
      topic.value = '';
      audience.value = '';
      keyword.value = '';
      words.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      topic.focus();
    }

    topic.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cbg-build').addEventListener('click', buildNow);
    root.querySelector('#cbg-clear').addEventListener('click', clearAll);
    root.querySelector('#cbg-example').addEventListener('click', function () {
      topic.value = 'morning running';
      audience.value = 'beginner runners';
      keyword.value = 'morning running tips';
      words.value = '1000';
      buildNow();
    });
    root.querySelector('#cbg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cbg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'content-brief-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
