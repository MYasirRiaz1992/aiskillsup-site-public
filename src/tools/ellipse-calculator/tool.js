(function () {
  'use strict';

  function ellipseResults(a, b) {
    var first = Number(a);
    var second = Number(b);
    if (!isFinite(first) || !isFinite(second)) {
      throw new Error('Enter both semi axes as numbers.');
    }
    if (first <= 0 || second <= 0) {
      throw new Error('Both semi axes must be greater than zero.');
    }
    var major = Math.max(first, second);
    var minor = Math.min(first, second);
    var area = Math.PI * major * minor;
    var h = Math.pow((major - minor) / (major + minor), 2);
    var perimeter = Math.PI * (major + minor) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
    var eccentricity = Math.sqrt(1 - (minor * minor) / (major * major));
    var focal = 2 * Math.sqrt(major * major - minor * minor);
    return {
      major: major,
      minor: minor,
      area: area,
      perimeter: perimeter,
      eccentricity: eccentricity,
      focal: focal
    };
  }

  function formatEllipse(out) {
    var lines = [];
    lines.push('Semi major axis: ' + out.major.toFixed(2) + '.');
    lines.push('Semi minor axis: ' + out.minor.toFixed(2) + '.');
    lines.push('Area: ' + out.area.toFixed(2) + ' square units.');
    lines.push('Perimeter (Ramanujan): ' + out.perimeter.toFixed(2) + ' units.');
    lines.push('Eccentricity: ' + out.eccentricity.toFixed(4) + '.');
    lines.push('Distance between foci: ' + out.focal.toFixed(2) + ' units.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ellipseResults: ellipseResults, formatEllipse: formatEllipse };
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

  function drawChart(chartEl, out) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var rows = [
      { label: 'Area', num: out.area },
      { label: 'Perimeter', num: out.perimeter },
      { label: 'Semi major axis', num: out.major },
      { label: 'Semi minor axis', num: out.minor }
    ];
    var max = 1;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].num > max) { max = rows[i].num; }
    }
    for (var j = 0; j < rows.length; j++) {
      var row = document.createElement('div');
      row.setAttribute('class', 'tool-bar-row');
      var label = document.createElement('span');
      label.textContent = rows[j].label + ': ' + rows[j].num.toFixed(2);
      var bar = document.createElement('div');
      bar.setAttribute('class', 'tool-bar');
      bar.style.width = Math.max(2, Math.round(rows[j].num / max * 100)) + '%';
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ellipse-calculator"]');
    if (!root) { return; }
    var inputA = root.querySelector('#el-a');
    var inputB = root.querySelector('#el-b');
    var result = root.querySelector('#el-result');
    var error = root.querySelector('#el-error');
    var status = root.querySelector('#el-status');
    var chart = root.querySelector('#el-chart');
    var shape = root.querySelector('#el-shape');
    if (!inputA || !inputB || !result || !error || !status || !chart || !shape) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = ellipseResults(inputA.value, inputB.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (chart.firstChild) { chart.removeChild(chart.firstChild); }
        return;
      }
      result.textContent = formatEllipse(out);
      var scale = 120 / out.major;
      shape.setAttribute('rx', String(Math.round(120)));
      shape.setAttribute('ry', String(Math.max(8, Math.round(out.minor * scale))));
      drawChart(chart, out);
      status.textContent = 'Ellipse calculated.';
    }

    function clearAll() {
      inputA.value = '';
      inputB.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      shape.setAttribute('rx', '120');
      shape.setAttribute('ry', '70');
      inputA.focus();
    }

    inputA.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#el-calc').addEventListener('click', calcNow);
    root.querySelector('#el-clear').addEventListener('click', clearAll);
    root.querySelector('#el-example').addEventListener('click', function () {
      inputA.value = '5';
      inputB.value = '3';
      calcNow();
    });
    root.querySelector('#el-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#el-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ellipse-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
