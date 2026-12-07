(function () {
  'use strict';

  var MAX_HEIGHT = 200;
  var PALETTE = ['#2563eb', '#7c3aed', '#059669', '#1d4ed8', '#3b82f6'];

  function parseNumbers(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter some numbers first.');
    }
    var parts = text.split(/[,\n]+/);
    var out = [];
    var i;
    var num;
    for (i = 0; i < parts.length; i = i + 1) {
      if (parts[i].trim() === '') { continue; }
      num = Number(parts[i].trim());
      if (!isFinite(num) || num < 0) {
        throw new Error('Enter numbers only, and use zero or more for each bar.');
      }
      out.push(num);
    }
    if (out.length === 0) { throw new Error('Enter some numbers first.'); }
    return out;
  }

  function parseLabels(text) {
    if (typeof text !== 'string' || text.trim() === '') { return []; }
    var parts = text.split(/[,\n]+/);
    var out = [];
    var i;
    for (i = 0; i < parts.length; i = i + 1) {
      if (parts[i].trim() !== '') { out.push(parts[i].trim()); }
    }
    return out;
  }

  function computeBarHeights(numbers, maxHeight) {
    if (!numbers || numbers.length === 0) {
      throw new Error('Enter some numbers first.');
    }
    var top = 0;
    var i;
    for (i = 0; i < numbers.length; i = i + 1) {
      if (numbers[i] > top) { top = numbers[i]; }
    }
    if (top === 0) {
      return numbers.map(function () { return 0; });
    }
    var limit = (typeof maxHeight === 'number' && maxHeight > 0) ? maxHeight : MAX_HEIGHT;
    return numbers.map(function (n) {
      return Math.round((n / top) * limit * 100) / 100;
    });
  }

  function escapeText(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildSvg(numbers, labels, titleText) {
    var heights = computeBarHeights(numbers, MAX_HEIGHT);
    var barWidth = 40;
    var gap = 20;
    var width = numbers.length * (barWidth + gap) + gap;
    var height = 280;
    var base = 240;
    var out = [];
    var i;
    var x;
    var label;
    out.push('<svg width="' + width + '" height="' + height + '" role="img">');
    if (titleText) {
      out.push('<text x="' + (width / 2) + '" y="20" text-anchor="middle" font-size="16">' + escapeText(titleText) + '</text>');
    }
    for (i = 0; i < numbers.length; i = i + 1) {
      x = gap + i * (barWidth + gap);
      out.push('<rect x="' + x + '" y="' + (base - heights[i]) + '" width="' + barWidth + '" height="' + heights[i] + '" fill="' + PALETTE[i % PALETTE.length] + '"></rect>');
      out.push('<text x="' + (x + barWidth / 2) + '" y="' + (base + 18) + '" text-anchor="middle" font-size="12">' + escapeText(String(numbers[i])) + '</text>');
      label = (labels && labels[i]) ? labels[i] : ('Bar ' + (i + 1));
      out.push('<text x="' + (x + barWidth / 2) + '" y="' + (base + 36) + '" text-anchor="middle" font-size="12">' + escapeText(label) + '</text>');
    }
    out.push('</svg>');
    return out.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumbers: parseNumbers, parseLabels: parseLabels, computeBarHeights: computeBarHeights, buildSvg: buildSvg };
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

  function downloadFile(text, filename, mimeType) {
    var blob = new Blob([text], { type: mimeType || 'text/plain' });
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
    var root = document.querySelector('[data-tool-shell="svg-chart-maker"]');
    if (!root) { return; }
    var dataInput = root.querySelector('#sc-data');
    var labelsInput = root.querySelector('#sc-labels');
    var titleInput = root.querySelector('#sc-title');
    var chart = root.querySelector('#sc-chart');
    var result = root.querySelector('#sc-result');
    var error = root.querySelector('#sc-error');
    var status = root.querySelector('#sc-status');
    if (!dataInput || !labelsInput || !titleInput || !chart || !result || !error || !status) { return; }

    function makeNow() {
      error.textContent = '';
      status.textContent = '';
      var svgText;
      try {
        var numbers = parseNumbers(dataInput.value);
        var labels = parseLabels(labelsInput.value);
        svgText = buildSvg(numbers, labels, titleInput.value.trim());
      } catch (e) {
        error.textContent = e.message;
        chart.innerHTML = '';
        result.textContent = '';
        return;
      }
      chart.innerHTML = svgText;
      result.textContent = svgText;
      status.textContent = 'Chart made. Copy or download the SVG code below the chart.';
    }

    function clearAll() {
      dataInput.value = '';
      labelsInput.value = '';
      titleInput.value = '';
      chart.innerHTML = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      dataInput.focus();
    }

    dataInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sc-make').addEventListener('click', makeNow);
    root.querySelector('#sc-clear').addEventListener('click', clearAll);
    root.querySelector('#sc-example').addEventListener('click', function () {
      dataInput.value = '10, 20, 30';
      labelsInput.value = 'Jan, Feb, Mar';
      titleInput.value = 'Monthly sales';
      makeNow();
    });
    root.querySelector('#sc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'svg-chart-maker-result.svg', 'image/svg+xml');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
