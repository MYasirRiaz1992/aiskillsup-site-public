(function () {
  'use strict';

  function gradeLetter(average) {
    if (average >= 90) { return 'A'; }
    if (average >= 80) { return 'B'; }
    if (average >= 70) { return 'C'; }
    if (average >= 60) { return 'D'; }
    return 'F';
  }

  function parseScores(text) {
    var clean = String(text).trim();
    if (clean === '') { throw new Error('Enter at least one score first.'); }
    var rawParts = clean.split(',');
    var scores = [];
    var i;
    for (i = 0; i < rawParts.length; i++) {
      var part = rawParts[i].trim();
      if (part === '') { continue; }
      var num = Number(part);
      if (isNaN(num) || !isFinite(num)) { throw new Error('"' + part + '" is not a number. Enter scores as numbers separated by commas.'); }
      if (num < 0 || num > 100) { throw new Error('Scores must be between 0 and 100.'); }
      scores.push(num);
    }
    if (scores.length === 0) { throw new Error('Enter at least one score first.'); }
    return scores;
  }

  function gradeAverage(text) {
    var scores = parseScores(text);
    var total = 0;
    var i;
    for (i = 0; i < scores.length; i++) { total = total + scores[i]; }
    var average = total / scores.length;
    return { scores: scores, count: scores.length, total: total, average: average, letter: gradeLetter(average) };
  }

  function gradeResultText(text) {
    var out = gradeAverage(text);
    var shown = out.scores.join(', ');
    var rounded = Math.round(out.average * 100) / 100;
    return 'Scores ' + shown + ' add up to ' + out.total + '. The average is ' + rounded + ', which is a grade ' + out.letter + '.';
  }

  function gradeVisual(text) {
    var out;
    try { out = gradeAverage(text); } catch (e) { return null; }
    var bars = [];
    var i;
    for (i = 0; i < out.scores.length; i++) {
      bars.push({ label: 'Score ' + (i + 1) + ': ' + out.scores[i], amount: out.scores[i], width: out.scores[i] });
    }
    var rounded = Math.round(out.average * 100) / 100;
    bars.push({ label: 'Average: ' + rounded + ' (grade ' + out.letter + ')', amount: rounded, width: rounded });
    return { bars: bars, text: 'Average ' + rounded + ' across ' + out.count + ' scores, grade ' + out.letter + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gradeLetter: gradeLetter, parseScores: parseScores, gradeAverage: gradeAverage, gradeResultText: gradeResultText, gradeVisual: gradeVisual };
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
    var root = document.querySelector('[data-tool-shell="assignment-grade-calculator"]');
    if (!root) { return; }
    var input = root.querySelector('#ag-input');
    var result = root.querySelector('#ag-result');
    var error = root.querySelector('#ag-error');
    var status = root.querySelector('#ag-status');
    var visualEmpty = root.querySelector('#ag-visual-empty');
    var visualContent = root.querySelector('#ag-visual-content');
    var visualText = root.querySelector('#ag-visual-text');
    var visualBars = root.querySelector('#ag-visual-bars');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'ag-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ag-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Enter at least one score first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = gradeResultText(input.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(gradeVisual(input.value));
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ag-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ag-clear').addEventListener('click', clearAll);
    root.querySelector('#ag-example').addEventListener('click', function () {
      input.value = '80, 90, 70';
      calculateNow();
    });
    root.querySelector('#ag-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ag-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'assignment-grade-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
