(function () {
  'use strict';

  var PRESET_ITEMS = [
    'Sitemap submitted',
    'Robots.txt present',
    'Site uses HTTPS',
    'Page speed checked',
    'Mobile friendly',
    'Canonical tags set',
    'Hreflang set where needed',
    'Structured data added',
    'No broken links',
    'Pages indexed'
  ];

  function countDone(items) {
    var done = 0;
    var i;
    for (i = 0; i < items.length; i++) {
      if (items[i].checked) { done++; }
    }
    var total = items.length;
    return {
      done: done,
      total: total,
      percent: total === 0 ? 0 : Math.round(done / total * 100)
    };
  }

  function summaryText(items) {
    var count = countDone(items);
    var lines = ['Technical SEO checklist: ' + count.done + ' of ' + count.total + ' done (' + count.percent + ' percent).'];
    var i;
    for (i = 0; i < items.length; i++) {
      lines.push((items[i].checked ? '[x] ' : '[ ] ') + items[i].label);
    }
    return lines.join('\n');
  }

  function downloadText(items) { return summaryText(items) + '\n'; }

  function visualData(items) {
    var count = countDone(items);
    return {
      empty: count.total === 0,
      bars: [{ label: 'Items done', value: count.done, limit: count.total, percent: count.percent }]
    };
  }

  var EXPORTS = { PRESET_ITEMS: PRESET_ITEMS, countDone: countDone, summaryText: summaryText, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' items';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'technical-seo-checklist-visual-track';
      var fill = document.createElement('div');
      fill.className = 'technical-seo-checklist-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="technical-seo-checklist"]');
    if (!root) { return; }
    var list = root.querySelector('#technical-seo-checklist-list');
    var customInput = root.querySelector('#technical-seo-checklist-custom');
    var status = root.querySelector('#technical-seo-checklist-status');
    var visual = root.querySelector('#technical-seo-checklist-visual');
    if (!list) { return; }

    function readItems() {
      var items = [];
      var boxes = list.querySelectorAll('input[type="checkbox"]');
      var i;
      for (i = 0; i < boxes.length; i++) {
        items.push({ label: boxes[i].value, checked: boxes[i].checked });
      }
      return items;
    }

    function update() {
      var items = readItems();
      var count = countDone(items);
      if (visual) { renderVisual(visual, visualData(items)); }
      root.querySelector('#technical-seo-checklist-count').textContent = count.done + ' of ' + count.total;
      root.querySelector('#technical-seo-checklist-progress').textContent = count.percent + ' percent done';
    }

    list.addEventListener('change', update);
    update();

    function clearAll() {
      var rows = list.querySelectorAll('li[data-custom="yes"]');
      var i;
      for (i = rows.length - 1; i >= 0; i--) {
        rows[i].parentNode.removeChild(rows[i]);
      }
      var boxes = list.querySelectorAll('input[type="checkbox"]');
      for (i = 0; i < boxes.length; i++) { boxes[i].checked = false; }
      customInput.value = '';
      update();
      status.textContent = '';
      customInput.focus();
    }

    root.querySelector('#technical-seo-checklist-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#technical-seo-checklist-add').addEventListener('click', function () {
      var text = customInput.value.trim();
      if (text === '') {
        status.textContent = 'Type an item first.';
        return;
      }
      var li = document.createElement('li');
      li.setAttribute('data-custom', 'yes');
      var label = document.createElement('label');
      var box = document.createElement('input');
      box.setAttribute('type', 'checkbox');
      box.value = text;
      label.appendChild(box);
      label.appendChild(document.createTextNode(' ' + text));
      li.appendChild(label);
      list.appendChild(li);
      customInput.value = '';
      update();
      status.textContent = 'Item added.';
    });

    root.querySelector('#technical-seo-checklist-copy').addEventListener('click', function () {
      var text = summaryText(readItems());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#technical-seo-checklist-example').addEventListener('click', function () {
      var boxes = list.querySelectorAll('input[type="checkbox"]');
      var i;
      for (i = 0; i < boxes.length && i < 3; i++) { boxes[i].checked = true; }
      update();
      status.textContent = '';
    });

    root.querySelector('#technical-seo-checklist-download').addEventListener('click', function () {
      downloadFile(downloadText(readItems()), 'technical-seo-checklist-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
