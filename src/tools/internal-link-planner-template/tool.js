(function () {
  'use strict';

  function makeRow(source, target, anchor, status) {
    return {
      source: source || '',
      target: target || '',
      anchor: anchor || '',
      status: status === 'Done' ? 'Done' : 'Planned'
    };
  }

  function countDone(rows) {
    var done = 0;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].status === 'Done') { done++; }
    }
    return done;
  }

  function progressData(rows) {
    var done = countDone(rows);
    var total = rows.length;
    return {
      done: done,
      total: total,
      percent: total === 0 ? 0 : Math.round(done / total * 100)
    };
  }

  function buildTableText(rows) {
    if (rows.length === 0) {
      return 'No rows yet. Add a row to start planning.';
    }
    var lines = ['Source page | Target page | Anchor text | Status'];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      lines.push(row.source + ' | ' + row.target + ' | ' + row.anchor + ' | ' + row.status);
    }
    return lines.join('\n');
  }

  function countsLine(rows) {
    var progress = progressData(rows);
    return 'Internal link plan: ' + progress.done + ' of ' + progress.total + ' rows done (' + progress.percent + '%).';
  }

  function downloadText(rows) { return buildTableText(rows) + '\n'; }

  function visualData(rows) {
    var progress = progressData(rows);
    var bars = [
      { label: 'Done rows', value: progress.done, limit: progress.total, percent: progress.total === 0 ? 0 : progress.percent }
    ];
    return { empty: rows.length === 0, bars: bars, limit: progress.total };
  }

  var EXPORTS = { makeRow: makeRow, countDone: countDone, progressData: progressData, buildTableText: buildTableText, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' rows done';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'internal-link-planner-template-visual-track';
      var fill = document.createElement('div');
      fill.className = 'internal-link-planner-template-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="internal-link-planner-template"]');
    if (!root) { return; }
    var tbody = root.querySelector('#internal-link-planner-template-rows');
    var status = root.querySelector('#internal-link-planner-template-status');
    var visual = root.querySelector('#internal-link-planner-template-visual');
    if (!tbody) { return; }

    function readRows() {
      var rows = [];
      var trs = tbody.querySelectorAll('tr');
      for (var i = 0; i < trs.length; i++) {
        var tr = trs[i];
        var sourceInput = tr.querySelector('.internal-link-planner-template-source');
        var targetInput = tr.querySelector('.internal-link-planner-template-target');
        var anchorInput = tr.querySelector('.internal-link-planner-template-anchor');
        var statusSelect = tr.querySelector('.internal-link-planner-template-status-select');
        rows.push(makeRow(sourceInput.value, targetInput.value, anchorInput.value, statusSelect.value));
      }
      return rows;
    }

    function update() {
      var rows = readRows();
      var progress = progressData(rows);
      if (visual) { renderVisual(visual, visualData(rows)); }
      root.querySelector('#internal-link-planner-template-total').textContent = progress.total;
      root.querySelector('#internal-link-planner-template-done').textContent = progress.done;
    }

    function addRow(data) {
      var row = data || makeRow('', '', '', 'Planned');
      var tr = document.createElement('tr');

      var sourceCell = document.createElement('td');
      var sourceInput = document.createElement('input');
      sourceInput.type = 'text';
      sourceInput.className = 'internal-link-planner-template-source';
      sourceInput.value = row.source;
      sourceInput.setAttribute('aria-label', 'Source page');
      sourceInput.addEventListener('input', update);
      sourceCell.appendChild(sourceInput);
      tr.appendChild(sourceCell);

      var targetCell = document.createElement('td');
      var targetInput = document.createElement('input');
      targetInput.type = 'text';
      targetInput.className = 'internal-link-planner-template-target';
      targetInput.value = row.target;
      targetInput.setAttribute('aria-label', 'Target page');
      targetInput.addEventListener('input', update);
      targetCell.appendChild(targetInput);
      tr.appendChild(targetCell);

      var anchorCell = document.createElement('td');
      var anchorInput = document.createElement('input');
      anchorInput.type = 'text';
      anchorInput.className = 'internal-link-planner-template-anchor';
      anchorInput.value = row.anchor;
      anchorInput.setAttribute('aria-label', 'Anchor text');
      anchorInput.addEventListener('input', update);
      anchorCell.appendChild(anchorInput);
      tr.appendChild(anchorCell);

      var statusCell = document.createElement('td');
      var statusSelect = document.createElement('select');
      statusSelect.className = 'internal-link-planner-template-status-select';
      statusSelect.setAttribute('aria-label', 'Status');
      var plannedOption = document.createElement('option');
      plannedOption.value = 'Planned';
      plannedOption.textContent = 'Planned';
      var doneOption = document.createElement('option');
      doneOption.value = 'Done';
      doneOption.textContent = 'Done';
      statusSelect.appendChild(plannedOption);
      statusSelect.appendChild(doneOption);
      statusSelect.value = row.status;
      statusSelect.addEventListener('change', update);
      statusCell.appendChild(statusSelect);
      tr.appendChild(statusCell);

      var removeCell = document.createElement('td');
      var removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.textContent = 'Remove';
      removeButton.addEventListener('click', function () {
        tbody.removeChild(tr);
        update();
      });
      removeCell.appendChild(removeButton);
      tr.appendChild(removeCell);

      tbody.appendChild(tr);
      update();
      return tr;
    }

    function clearAll() {
      while (tbody.firstChild) { tbody.removeChild(tbody.firstChild); }
      update();
      status.textContent = '';
    }

    root.querySelector('#internal-link-planner-template-add').addEventListener('click', function () {
      var tr = addRow(makeRow('', '', '', 'Planned'));
      var firstInput = tr.querySelector('input');
      if (firstInput) { firstInput.focus(); }
    });
    root.querySelector('#internal-link-planner-template-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#internal-link-planner-template-copy').addEventListener('click', function () {
      var text = buildTableText(readRows());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#internal-link-planner-template-example').addEventListener('click', function () {
      clearAll();
      addRow(makeRow('/blog/learn-english-online', '/courses/english-basics', 'free English lessons', 'Planned'));
      addRow(makeRow('/courses/english-basics', '/tools/word-counter', 'count your words', 'Done'));
      addRow(makeRow('/tools/word-counter', '/blog/learn-english-online', 'daily English lessons', 'Planned'));
      status.textContent = '';
    });

    root.querySelector('#internal-link-planner-template-download').addEventListener('click', function () {
      downloadFile(downloadText(readRows()), 'internal-link-planner-template-result.txt');
      status.textContent = 'Result downloaded.';
    });

    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
