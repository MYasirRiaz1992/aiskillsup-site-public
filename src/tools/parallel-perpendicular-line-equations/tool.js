(function () {
  'use strict';

  function fmt(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function fmtText(num) {
    return String(fmt(num));
  }

  function formatLine(slope, intercept) {
    if (slope === null || slope === undefined) {
      return 'x = ' + fmtText(intercept);
    }
    var m = fmt(slope);
    var b = fmt(intercept);
    var slopePart = '';
    if (m === 1) { slopePart = 'x'; }
    else if (m === -1) { slopePart = '-x'; }
    else if (m === 0) { slopePart = ''; }
    else { slopePart = fmtText(m) + 'x'; }
    if (m === 0) { return 'y = ' + fmtText(b); }
    if (b === 0) { return 'y = ' + slopePart; }
    if (b > 0) { return 'y = ' + slopePart + ' + ' + fmtText(b); }
    return 'y = ' + slopePart + ' - ' + fmtText(Math.abs(b));
  }

  function readNumber(value, message) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error(message);
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(message);
    }
    return num;
  }

  function parallelLine(slope, intercept, px, py) {
    return { slope: slope, intercept: fmt(py - slope * px) };
  }

  function perpendicularLine(slope, intercept, px, py) {
    if (slope === 0) {
      return { slope: null, intercept: px, vertical: true };
    }
    var perpSlope = -1 / slope;
    return { slope: fmt(perpSlope), intercept: fmt(py - perpSlope * px), vertical: false };
  }

  function lineEquationsText(slopeText, interceptText, pxText, pyText) {
    var m = readNumber(slopeText, 'Enter a number for the slope m.');
    var b = readNumber(interceptText, 'Enter a number for the intercept b.');
    var px = readNumber(pxText, 'Enter a number for the point x value.');
    var py = readNumber(pyText, 'Enter a number for the point y value.');
    var par = parallelLine(m, b, px, py);
    var per = perpendicularLine(m, b, px, py);
    var parText = formatLine(par.slope, par.intercept);
    var perText;
    if (per.vertical) {
      perText = 'x = ' + fmtText(per.intercept);
    } else {
      perText = formatLine(per.slope, per.intercept);
    }
    return 'Parallel line: ' + parText + '. Perpendicular line: ' + perText + '.';
  }

  function lineVisual(slopeText, interceptText, pxText, pyText) {
    var m;
    var b;
    var px;
    var py;
    try {
      m = readNumber(slopeText, 'Enter numbers first.');
      b = readNumber(interceptText, 'Enter numbers first.');
      px = readNumber(pxText, 'Enter numbers first.');
      py = readNumber(pyText, 'Enter numbers first.');
    } catch (e) { return null; }
    var par = parallelLine(m, b, px, py);
    var per = perpendicularLine(m, b, px, py);
    var parText = formatLine(par.slope, par.intercept);
    var perText = per.vertical ? 'x = ' + fmtText(per.intercept) : formatLine(per.slope, per.intercept);
    var bars = [
      { label: 'Given line slope: ' + fmtText(m), value: m, width: 50 },
      { label: 'Parallel line slope: ' + fmtText(par.slope), value: par.slope, width: 50 },
      { label: 'Perpendicular line slope: ' + (per.vertical ? 'vertical' : fmtText(per.slope)), value: per.vertical ? 0 : per.slope, width: 50 }
    ];
    return { bars: bars, text: 'Given line: ' + formatLine(m, b) + '. Parallel line: ' + parText + '. Perpendicular line: ' + perText + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatLine: formatLine, parallelLine: parallelLine, perpendicularLine: perpendicularLine, lineEquationsText: lineEquationsText, lineVisual: lineVisual };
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
    var root = document.querySelector('[data-tool-shell="parallel-perpendicular-line-equations"]');
    if (!root) { return; }
    var slopeInput = root.querySelector('#pp-slope');
    var interceptInput = root.querySelector('#pp-intercept');
    var pxInput = root.querySelector('#pp-px');
    var pyInput = root.querySelector('#pp-py');
    var result = root.querySelector('#pp-result');
    var error = root.querySelector('#pp-error');
    var status = root.querySelector('#pp-status');
    var visualEmpty = root.querySelector('#pp-visual-empty');
    var visualContent = root.querySelector('#pp-visual-content');
    var visualText = root.querySelector('#pp-visual-text');
    var visualBars = root.querySelector('#pp-visual-bars');
    if (!slopeInput || !interceptInput || !pxInput || !pyInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'pp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'pp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = lineEquationsText(slopeInput.value, interceptInput.value, pxInput.value, pyInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(lineVisual(slopeInput.value, interceptInput.value, pxInput.value, pyInput.value));
    }

    function clearAll() {
      slopeInput.value = '';
      interceptInput.value = '';
      pxInput.value = '';
      pyInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      slopeInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [slopeInput, interceptInput, pxInput, pyInput].forEach(bindKeys);

    root.querySelector('#pp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pp-clear').addEventListener('click', clearAll);
    root.querySelector('#pp-example').addEventListener('click', function () {
      slopeInput.value = '2';
      interceptInput.value = '1';
      pxInput.value = '0';
      pyInput.value = '3';
      calculateNow();
    });
    root.querySelector('#pp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'parallel-perpendicular-line-equations-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
