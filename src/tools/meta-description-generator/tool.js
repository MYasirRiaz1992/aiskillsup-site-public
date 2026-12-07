(function () {
  'use strict';

  var LIMIT = 155;

  function buildMetaDescription(title, topic, callText) {
    var t = title.trim();
    var top = topic.trim();
    var call = callText.trim();
    if (t === '' || top === '') {
      throw new Error('Type a page title and a topic first.');
    }
    var text = t + '. Learn ' + top + ' in plain language, with clear tips and examples. ' + call;
    if (text.length > LIMIT) {
      text = text.slice(0, LIMIT - 3) + '...';
    }
    return text;
  }

  function lengthInfo(text) {
    return { length: text.length, limit: LIMIT, fits: text.length <= LIMIT };
  }

  function resultText(text) {
    var info = lengthInfo(text);
    var lines = [];
    lines.push('Meta description (' + info.length + ' of ' + info.limit + ' characters):');
    lines.push(text);
    lines.push(info.fits ? 'This description fits inside the 155 character limit.' : 'This description is too long for the 155 character limit.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildMetaDescription: buildMetaDescription, lengthInfo: lengthInfo, resultText: resultText, limit: LIMIT };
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

  function renderChart(chartEl, text) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var info = lengthInfo(text);
    var row = document.createElement('div');
    row.setAttribute('class', 'chart-row');
    var label = document.createElement('span');
    label.setAttribute('class', 'chart-label');
    label.textContent = 'Length: ' + info.length + ' of ' + info.limit + ' characters';
    var bar = document.createElement('div');
    bar.setAttribute('class', 'chart-bar');
    var fill = document.createElement('div');
    fill.setAttribute('class', 'chart-fill');
    fill.style.width = Math.min(100, Math.round((info.length / info.limit) * 100)) + '%';
    bar.appendChild(fill);
    row.appendChild(label);
    row.appendChild(bar);
    chartEl.appendChild(row);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="meta-description-generator"]');
    if (!root) { return; }
    var title = root.querySelector('#mdg-title');
    var topic = root.querySelector('#mdg-topic');
    var call = root.querySelector('#mdg-call');
    var chart = root.querySelector('#mdg-chart');
    var result = root.querySelector('#mdg-result');
    var error = root.querySelector('#mdg-error');
    var status = root.querySelector('#mdg-status');
    if (!title || !topic || !call || !chart || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = buildMetaDescription(title.value, topic.value, call.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = resultText(text);
      renderChart(chart, text);
      status.textContent = 'Description built.';
    }

    function clearAll() {
      title.value = '';
      topic.value = '';
      call.selectedIndex = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      title.focus();
    }

    title.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mdg-build').addEventListener('click', buildNow);
    root.querySelector('#mdg-clear').addEventListener('click', clearAll);
    root.querySelector('#mdg-example').addEventListener('click', function () {
      title.value = 'Best Running Shoes for Beginners';
      topic.value = 'running shoes';
      call.selectedIndex = 0;
      buildNow();
    });
    root.querySelector('#mdg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mdg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'meta-description-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
