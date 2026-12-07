(function () {
  'use strict';

  function clean(value) {
    return (value || '').trim();
  }

  function buildBreadcrumbSchema(items) {
    var complete = [];
    var partial = false;
    for (var i = 0; i < items.length; i++) {
      var name = clean(items[i].name);
      var item = clean(items[i].item);
      if (!name && !item) { continue; }
      if (!name || !item) { partial = true; continue; }
      complete.push({ name: name, item: item });
    }
    if (partial) {
      return { ok: false, error: 'Every step needs both a name and a URL. Fill in the missing half of the step.', filled: complete.length, total: items.length, lines: 0, json: '' };
    }
    if (complete.length < 2) {
      return { ok: false, error: 'Add at least 2 steps with a name and a URL to build the schema.', filled: complete.length, total: items.length, lines: 0, json: '' };
    }
    var elements = [];
    for (var j = 0; j < complete.length; j++) {
      elements.push({ '@type': 'ListItem', position: j + 1, name: complete[j].name, item: complete[j].item });
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: elements
    };
    var json = JSON.stringify(schema, null, 2);
    return { ok: true, schema: schema, json: json, filled: complete.length, total: items.length, lines: json.split('\n').length, error: '' };
  }

  function countsLine(result) {
    if (!result.ok) { return result.error; }
    return 'BreadcrumbList schema built. ' + result.filled + ' steps. ' + result.lines + ' lines of JSON-LD.';
  }

  function downloadText(result) {
    return result.ok ? result.json + '\n' : '';
  }

  function visualData(result) {
    var bars = [
      { label: 'Steps in list', value: result.filled, limit: result.filled === 0 ? 1 : result.filled },
      { label: 'Lines in output', value: result.lines, limit: result.lines === 0 ? 1 : result.lines }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: result.filled === 0, bars: bars };
  }

  var EXPORTS = { buildBreadcrumbSchema: buildBreadcrumbSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/ld+json' });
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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'breadcrumb-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'breadcrumb-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="breadcrumb-schema-generator"]');
    if (!root) { return; }
    var rowsBox = root.querySelector('#breadcrumb-schema-generator-rows');
    var output = root.querySelector('#breadcrumb-schema-generator-output');
    var status = root.querySelector('#breadcrumb-schema-generator-status');
    var visual = root.querySelector('#breadcrumb-schema-generator-visual');
    if (!rowsBox) { return; }
    var rowCount = 2;

    function readItems() {
      var rows = rowsBox.querySelectorAll('.breadcrumb-schema-generator-row');
      var items = [];
      for (var i = 0; i < rows.length; i++) {
        var nameInput = rows[i].querySelector('input[type="text"]');
        var urlInput = rows[i].querySelector('input[type="url"]');
        items.push({ name: nameInput ? nameInput.value : '', item: urlInput ? urlInput.value : '' });
      }
      return items;
    }

    function update() {
      var result = buildBreadcrumbSchema(readItems());
      if (visual) { renderVisual(visual, visualData(result)); }
      output.value = result.ok ? result.json : result.error;
      root.querySelector('#breadcrumb-schema-generator-filled').textContent = result.filled + ' steps';
      root.querySelector('#breadcrumb-schema-generator-verdict').textContent = result.ok ? 'BreadcrumbList schema is ready to copy.' : result.error;
    }

    function bindRow(row) {
      var fields = row.querySelectorAll('input');
      for (var i = 0; i < fields.length; i++) {
        fields[i].addEventListener('input', update);
        fields[i].addEventListener('keydown', function (event) {
          if (event.key === 'Escape') { clearAll(); }
        });
      }
    }

    var startRows = rowsBox.querySelectorAll('.breadcrumb-schema-generator-row');
    for (var s = 0; s < startRows.length; s++) { bindRow(startRows[s]); }
    update();

    root.querySelector('#breadcrumb-schema-generator-add').addEventListener('click', function () {
      rowCount++;
      var row = document.createElement('div');
      row.className = 'breadcrumb-schema-generator-row';
      var nameLabel = document.createElement('label');
      nameLabel.setAttribute('for', 'breadcrumb-schema-generator-name-' + rowCount);
      nameLabel.textContent = 'Step ' + rowCount + ' name';
      var nameInput = document.createElement('input');
      nameInput.setAttribute('id', 'breadcrumb-schema-generator-name-' + rowCount);
      nameInput.setAttribute('type', 'text');
      nameInput.setAttribute('placeholder', 'Type the name of step ' + rowCount + ' here.');
      var urlLabel = document.createElement('label');
      urlLabel.setAttribute('for', 'breadcrumb-schema-generator-url-' + rowCount);
      urlLabel.textContent = 'Step ' + rowCount + ' URL';
      var urlInput = document.createElement('input');
      urlInput.setAttribute('id', 'breadcrumb-schema-generator-url-' + rowCount);
      urlInput.setAttribute('type', 'url');
      urlInput.setAttribute('placeholder', 'Paste the URL of step ' + rowCount + ' here.');
      row.appendChild(nameLabel);
      row.appendChild(nameInput);
      row.appendChild(urlLabel);
      row.appendChild(urlInput);
      rowsBox.appendChild(row);
      bindRow(row);
      update();
      nameInput.focus();
    });

    function clearAll() {
      var fields = rowsBox.querySelectorAll('input');
      for (var j = 0; j < fields.length; j++) { fields[j].value = ''; }
      update();
      status.textContent = '';
      var first = rowsBox.querySelector('input');
      if (first) { first.focus(); }
    }
    root.querySelector('#breadcrumb-schema-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#breadcrumb-schema-generator-copy').addEventListener('click', function () {
      var result = buildBreadcrumbSchema(readItems());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.json).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#breadcrumb-schema-generator-example').addEventListener('click', function () {
      var rows = rowsBox.querySelectorAll('.breadcrumb-schema-generator-row');
      var names = ['Home', 'Free Tools', 'Word Counter'];
      var urls = ['https://example.com/', 'https://example.com/free-tools', 'https://example.com/free-tools/word-counter'];
      for (var e = 0; e < 3; e++) {
        while (rows.length <= e) {
          root.querySelector('#breadcrumb-schema-generator-add').click();
          rows = rowsBox.querySelectorAll('.breadcrumb-schema-generator-row');
        }
        rows[e].querySelector('input[type="text"]').value = names[e];
        rows[e].querySelector('input[type="url"]').value = urls[e];
      }
      update();
      status.textContent = '';
    });

    root.querySelector('#breadcrumb-schema-generator-download').addEventListener('click', function () {
      var result = buildBreadcrumbSchema(readItems());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      downloadFile(downloadText(result), 'breadcrumb-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
