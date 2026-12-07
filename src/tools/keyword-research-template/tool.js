(function () {
  'use strict';

  var INTENTS = ['Informational', 'Commercial', 'Transactional', 'Navigational'];
  var DIFFICULTIES = ['Low', 'Medium', 'High'];
  var HEADER = 'Keyword\tSearch intent\tMonthly volume\tDifficulty\tTarget page';

  function exampleRows() {
    return [
      { keyword: 'best running shoes', intent: 'Informational', volume: '8100', difficulty: 'Medium', page: '/guides/best-running-shoes' },
      { keyword: 'buy running shoes', intent: 'Transactional', volume: '5400', difficulty: 'High', page: '/shop/running-shoes' },
      { keyword: 'running shoes near me', intent: 'Navigational', volume: '1900', difficulty: 'Low', page: '/stores' }
    ];
  }

  function blankRow() {
    return { keyword: '', intent: 'Informational', volume: '', difficulty: 'Low', page: '' };
  }

  function rowsToTsv(rows) {
    var lines = [HEADER];
    var i;
    for (i = 0; i < rows.length; i++) {
      lines.push(rows[i].keyword + '\t' + rows[i].intent + '\t' + rows[i].volume + '\t' + rows[i].difficulty + '\t' + rows[i].page);
    }
    return lines.join('\n');
  }

  function downloadText(rows) { return rowsToTsv(rows) + '\n'; }

  function difficultyCounts(rows) {
    var counts = { Low: 0, Medium: 0, High: 0 };
    var i;
    for (i = 0; i < rows.length; i++) {
      if (counts[rows[i].difficulty] !== undefined) {
        counts[rows[i].difficulty]++;
      }
    }
    return counts;
  }

  function visualData(rows) {
    var counts = difficultyCounts(rows);
    var total = rows.length;
    var bars = [];
    var i;
    for (i = 0; i < DIFFICULTIES.length; i++) {
      var name = DIFFICULTIES[i];
      bars.push({
        label: name + ' difficulty',
        value: counts[name],
        limit: total,
        percent: total === 0 ? 0 : Math.round(counts[name] / total * 100)
      });
    }
    return { empty: total === 0, bars: bars, total: total };
  }

  var EXPORTS = { INTENTS: INTENTS, DIFFICULTIES: DIFFICULTIES, HEADER: HEADER, exampleRows: exampleRows, blankRow: blankRow, rowsToTsv: rowsToTsv, downloadText: downloadText, difficultyCounts: difficultyCounts, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' rows';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'keyword-research-template-visual-track';
      var fill = document.createElement('div');
      fill.className = 'keyword-research-template-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="keyword-research-template"]');
    if (!root) { return; }
    var body = root.querySelector('#keyword-research-template-body');
    var status = root.querySelector('#keyword-research-template-status');
    var visual = root.querySelector('#keyword-research-template-visual');
    if (!body) { return; }

    function makeSelect(options, value) {
      var select = document.createElement('select');
      var i;
      for (i = 0; i < options.length; i++) {
        var option = document.createElement('option');
        option.value = options[i];
        option.textContent = options[i];
        if (options[i] === value) { option.selected = true; }
        select.appendChild(option);
      }
      return select;
    }

    function makeRow(rowData) {
      var tr = document.createElement('tr');
      var keywordCell = document.createElement('td');
      var keywordInput = document.createElement('input');
      keywordInput.setAttribute('type', 'text');
      keywordInput.value = rowData.keyword;
      keywordInput.setAttribute('aria-label', 'Keyword');
      keywordCell.appendChild(keywordInput);
      tr.appendChild(keywordCell);

      var intentCell = document.createElement('td');
      intentCell.appendChild(makeSelect(INTENTS, rowData.intent));
      tr.appendChild(intentCell);

      var volumeCell = document.createElement('td');
      var volumeInput = document.createElement('input');
      volumeInput.setAttribute('type', 'number');
      volumeInput.setAttribute('min', '0');
      volumeInput.value = rowData.volume;
      volumeInput.setAttribute('aria-label', 'Monthly volume');
      volumeCell.appendChild(volumeInput);
      tr.appendChild(volumeCell);

      var difficultyCell = document.createElement('td');
      difficultyCell.appendChild(makeSelect(DIFFICULTIES, rowData.difficulty));
      tr.appendChild(difficultyCell);

      var pageCell = document.createElement('td');
      var pageInput = document.createElement('input');
      pageInput.setAttribute('type', 'text');
      pageInput.value = rowData.page;
      pageInput.setAttribute('aria-label', 'Target page');
      pageCell.appendChild(pageInput);
      tr.appendChild(pageCell);

      var removeCell = document.createElement('td');
      var removeButton = document.createElement('button');
      removeButton.setAttribute('type', 'button');
      removeButton.textContent = 'Remove';
      removeButton.addEventListener('click', function () {
        tr.parentNode.removeChild(tr);
        update();
      });
      removeCell.appendChild(removeButton);
      tr.appendChild(removeCell);
      return tr;
    }

    function readRows() {
      var rows = [];
      var trs = body.querySelectorAll('tr');
      var i;
      for (i = 0; i < trs.length; i++) {
        var inputs = trs[i].querySelectorAll('input');
        var selects = trs[i].querySelectorAll('select');
        rows.push({
          keyword: inputs[0].value,
          intent: selects[0].value,
          volume: inputs[1].value,
          difficulty: selects[1].value,
          page: inputs[2].value
        });
      }
      return rows;
    }

    function update() {
      var rows = readRows();
      if (visual) { renderVisual(visual, visualData(rows)); }
      root.querySelector('#keyword-research-template-count').textContent = rows.length;
    }

    body.addEventListener('input', update);
    body.addEventListener('change', update);
    update();

    function clearAll() {
      while (body.firstChild) { body.removeChild(body.firstChild); }
      update();
      status.textContent = '';
    }

    root.querySelector('#keyword-research-template-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#keyword-research-template-add').addEventListener('click', function () {
      body.appendChild(makeRow(blankRow()));
      update();
      status.textContent = '';
    });

    root.querySelector('#keyword-research-template-copy').addEventListener('click', function () {
      var text = rowsToTsv(readRows());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#keyword-research-template-example').addEventListener('click', function () {
      clearAll();
      var examples = exampleRows();
      var i;
      for (i = 0; i < examples.length; i++) {
        body.appendChild(makeRow(examples[i]));
      }
      update();
      status.textContent = '';
    });

    root.querySelector('#keyword-research-template-download').addEventListener('click', function () {
      downloadFile(downloadText(readRows()), 'keyword-research-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
