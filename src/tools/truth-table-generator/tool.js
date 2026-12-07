(function () {
  'use strict';

  function applyOp(op, a, b) {
    if (op === 'AND') { return a && b; }
    if (op === 'OR') { return a || b; }
    if (op === 'NOT') { return !a; }
    if (op === 'XOR') { return (a && !b) || (!a && b); }
    if (op === 'IMPLIES') { return !a || b; }
    throw new Error('Choose a logical operation.');
  }

  function opLabel(op) {
    if (op === 'AND') { return 'A AND B'; }
    if (op === 'OR') { return 'A OR B'; }
    if (op === 'NOT') { return 'NOT A'; }
    if (op === 'XOR') { return 'A XOR B'; }
    return 'A implies B';
  }

  // Build the full truth table for one operation. NOT uses A only.
  function truthTable(op) {
    var rows = [];
    if (op === 'NOT') {
      rows.push({ a: true, b: null, result: applyOp(op, true, null) });
      rows.push({ a: false, b: null, result: applyOp(op, false, null) });
      return rows;
    }
    var combos = [[true, true], [true, false], [false, true], [false, false]];
    var i;
    for (i = 0; i < combos.length; i++) {
      rows.push({ a: combos[i][0], b: combos[i][1], result: applyOp(op, combos[i][0], combos[i][1]) });
    }
    return rows;
  }

  function word(v) {
    return v ? 'true' : 'false';
  }

  function truthTableText(op) {
    var rows = truthTable(op);
    var text = 'Truth table for ' + opLabel(op) + '. ';
    var i;
    for (i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.b === null) {
        text = text + 'A is ' + word(row.a) + ', so the result is ' + word(row.result) + '. ';
      } else {
        text = text + 'A is ' + word(row.a) + ' and B is ' + word(row.b) + ', so the result is ' + word(row.result) + '. ';
      }
    }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { truthTable: truthTable, truthTableText: truthTableText, applyOp: applyOp };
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
    var root = document.querySelector('[data-tool-shell="truth-table-generator"]');
    if (!root) { return; }
    var opInput = root.querySelector('#tt-op');
    var result = root.querySelector('#tt-result');
    var error = root.querySelector('#tt-error');
    var status = root.querySelector('#tt-status');
    var visualEmpty = root.querySelector('#tt-visual-empty');
    var visualContent = root.querySelector('#tt-visual-content');
    var visualText = root.querySelector('#tt-visual-text');
    var head = root.querySelector('#tt-head');
    var body = root.querySelector('#tt-body');
    if (!opInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !head || !body) { return; }

    function renderVisual(op, rows) {
      if (!rows) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      head.textContent = '';
      body.textContent = '';
      var headRow = document.createElement('tr');
      var cols = op === 'NOT' ? ['A', 'NOT A'] : ['A', 'B', opLabel(op)];
      var j;
      for (j = 0; j < cols.length; j++) {
        var th = document.createElement('th');
        th.textContent = cols[j];
        headRow.appendChild(th);
      }
      head.appendChild(headRow);
      var i;
      for (i = 0; i < rows.length; i++) {
        var tr = document.createElement('tr');
        var aCell = document.createElement('td');
        aCell.textContent = word(rows[i].a);
        tr.appendChild(aCell);
        if (rows[i].b !== null) {
          var bCell = document.createElement('td');
          bCell.textContent = word(rows[i].b);
          tr.appendChild(bCell);
        }
        var rCell = document.createElement('td');
        rCell.textContent = word(rows[i].result);
        tr.appendChild(rCell);
        body.appendChild(tr);
      }
      var trueCount = 0;
      for (i = 0; i < rows.length; i++) {
        if (rows[i].result) { trueCount = trueCount + 1; }
      }
      visualText.textContent = opLabel(op) + ' is true in ' + trueCount + ' of ' + rows.length + ' rows.';
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var rows;
      try {
        text = truthTableText(opInput.value);
        rows = truthTable(opInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(opInput.value, rows);
    }

    function clearAll() {
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      opInput.focus();
    }

    opInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tt-calculate').addEventListener('click', calculateNow);
    root.querySelector('#tt-clear').addEventListener('click', clearAll);
    root.querySelector('#tt-example').addEventListener('click', function () {
      opInput.value = 'AND';
      calculateNow();
    });
    root.querySelector('#tt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'truth-table-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
