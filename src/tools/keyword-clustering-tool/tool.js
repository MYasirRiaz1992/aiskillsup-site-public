(function () {
  'use strict';

  var STOPWORDS = {
    best: 1, cheap: 1, top: 1, free: 1, how: 1, to: 1, for: 1, the: 1,
    a: 1, an: 1, in: 1, of: 1, and: 1, buy: 1, near: 1, me: 1, online: 1,
    review: 1, reviews: 1, vs: 1, with: 1, without: 1, new: 1, good: 1, easy: 1
  };

  function contentWords(keyword) {
    var parts = keyword.split(/[^a-z0-9]+/);
    var words = [];
    parts.forEach(function (part) {
      if (part !== '' && !STOPWORDS[part]) { words.push(part); }
    });
    return words;
  }

  function clusterKeywords(raw) {
    var lines = raw.split('\n');
    var keywords = [];
    lines.forEach(function (line) {
      var k = line.trim().toLowerCase();
      if (k !== '' && keywords.indexOf(k) === -1) { keywords.push(k); }
    });
    if (keywords.length === 0) {
      throw new Error('Type at least one keyword first.');
    }
    var counts = {};
    keywords.forEach(function (k) {
      contentWords(k).forEach(function (w) {
        if (!counts[w]) { counts[w] = 0; }
        counts[w] += 1;
      });
    });
    var clusters = {};
    var order = [];
    keywords.forEach(function (k) {
      var words = contentWords(k);
      var key = words.length ? words[0] : k;
      var bestCount = -1;
      words.forEach(function (w) {
        if (counts[w] > bestCount) { bestCount = counts[w]; key = w; }
      });
      if (!clusters[key]) { clusters[key] = []; order.push(key); }
      clusters[key].push(k);
    });
    order.sort(function (a, b) { return clusters[b].length - clusters[a].length; });
    return { keywords: keywords, clusters: clusters, order: order };
  }

  function resultText(grouped) {
    var lines = [];
    lines.push('Found ' + grouped.keywords.length + ' keywords in ' + grouped.order.length + ' clusters.');
    grouped.order.forEach(function (key) {
      lines.push('Cluster "' + key + '" (' + grouped.clusters[key].length + '): ' + grouped.clusters[key].join(', ') + '.');
    });
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clusterKeywords: clusterKeywords, resultText: resultText, contentWords: contentWords };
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

  function renderChart(chartEl, grouped) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var maxCount = 0;
    grouped.order.forEach(function (key) {
      if (grouped.clusters[key].length > maxCount) { maxCount = grouped.clusters[key].length; }
    });
    grouped.order.forEach(function (key) {
      var row = document.createElement('div');
      row.setAttribute('class', 'chart-row');
      var label = document.createElement('span');
      label.setAttribute('class', 'chart-label');
      label.textContent = 'Cluster "' + key + '": ' + grouped.clusters[key].length + ' keyword' + (grouped.clusters[key].length === 1 ? '' : 's');
      var bar = document.createElement('div');
      bar.setAttribute('class', 'chart-bar');
      var fill = document.createElement('div');
      fill.setAttribute('class', 'chart-fill');
      fill.style.width = Math.round((grouped.clusters[key].length / maxCount) * 100) + '%';
      bar.appendChild(fill);
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    });
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="keyword-clustering-tool"]');
    if (!root) { return; }
    var list = root.querySelector('#kct-list');
    var chart = root.querySelector('#kct-chart');
    var result = root.querySelector('#kct-result');
    var error = root.querySelector('#kct-error');
    var status = root.querySelector('#kct-status');
    if (!list || !chart || !result || !error || !status) { return; }

    function clusterNow() {
      error.textContent = '';
      status.textContent = '';
      var grouped;
      try {
        grouped = clusterKeywords(list.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = resultText(grouped);
      renderChart(chart, grouped);
      status.textContent = 'Keywords grouped.';
    }

    function clearAll() {
      list.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      list.focus();
    }

    list.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#kct-cluster').addEventListener('click', clusterNow);
    root.querySelector('#kct-clear').addEventListener('click', clearAll);
    root.querySelector('#kct-example').addEventListener('click', function () {
      list.value = 'best shoes\nbest running shoes\ncheap shoes\nrunning shoes for women\nshoes for flat feet\nbest laptop\ncheap laptop for students';
      clusterNow();
    });
    root.querySelector('#kct-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#kct-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'keyword-clustering-tool-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
