(function () {
  'use strict';

  function saveNote(text) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error('The note is empty. Type a note first.');
    }
    return { text: raw };
  }

  function listNotes(notes) {
    return notes.slice();
  }

  function notesText(notes) {
    var lines = [];
    var i;
    lines.push('My notes');
    for (i = 0; i < notes.length; i++) {
      lines.push(String(i + 1) + '. ' + notes[i].text);
    }
    return lines.join('\n');
  }

  function chartRows(notes) {
    var rows = [];
    var i;
    for (i = 0; i < notes.length; i++) {
      rows.push({ label: 'Note ' + String(i + 1), num: notes[i].text.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { saveNote: saveNote, listNotes: listNotes, notesText: notesText, chartRows: chartRows };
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

  function renderChart(chartEl, notes) {
    var rows = chartRows(notes);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'np-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' characters';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'np-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'np-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num) + ' characters';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="notes-pad"]');
    if (!root) { return; }
    var noteInput = root.querySelector('#np-note');
    var result = root.querySelector('#np-result');
    var error = root.querySelector('#np-error');
    var status = root.querySelector('#np-status');
    var chart = root.querySelector('#np-chart');
    if (!result || !error || !status || !chart) { return; }
    var notes = [];

    function showNotes() {
      if (notes.length === 0) {
        result.textContent = '';
      } else {
        result.textContent = notesText(notes);
      }
      renderChart(chart, notes);
    }

    function saveNow() {
      error.textContent = '';
      status.textContent = '';
      var note;
      try {
        note = saveNote(noteInput.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      notes.push(note);
      noteInput.value = '';
      showNotes();
      status.textContent = 'Note saved. You have ' + String(notes.length) + ' note' + (notes.length === 1 ? '' : 's') + '.';
      noteInput.focus();
    }

    function clearAll() {
      notes = [];
      noteInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      noteInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#np-calc').addEventListener('click', saveNow);
    root.querySelector('#np-clear').addEventListener('click', clearAll);
    root.querySelector('#np-example').addEventListener('click', function () {
      noteInput.value = 'Buy milk';
      saveNow();
    });
    root.querySelector('#np-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#np-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'notes-pad-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
