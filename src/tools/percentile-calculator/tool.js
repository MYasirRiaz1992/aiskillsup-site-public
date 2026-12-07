(function () {
  'use strict';

  function parseNumbers(text) {
    var parts = String(text).split(/[\s,;]+/);
    var nums = [];
    var i;
    var n;
    for (i = 0; i < parts.length; i++) {
      if (parts[i] === '') { continue; }
      n = Number(parts[i]);
      if (!isFinite(n)) {
        throw new Error('Type only numbers, separated by commas, spaces or new lines.');
      }
      nums.push(n);
    }
    if (nums.length === 0) {
      throw new Error('Type at least one number first.');
    }
    return nums;
  }

  function sortNums(nums) {
    var copy = nums.slice();
    copy.sort(function (a, b) { return a - b; });
    return copy;
  }

  function medianOf(sorted) {
    var n = sorted.length;
    var mid = Math.floor(n / 2);
    if (n % 2 === 1) { return sorted[mid]; }
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function percentileNearestRank(sorted, p) {
    var n = sorted.length;
    var pct = Number(p);
    if (!isFinite(pct) || pct < 0 || pct > 100) {
      throw new Error('Type a percentile from 0 to 100.');
    }
    if (n === 0) {
      throw new Error('Type at least one number first.');
    }
    var rank = Math.ceil((pct / 100) * n);
    if (rank < 1) { rank = 1; }
    if (rank > n) { rank = n; }
    return { result: sorted[rank - 1], rank: rank, count: n };
  }

  function percentileDetail(nums, p) {
    var sorted = sortNums(nums);
    var found = percentileNearestRank(sorted, p);
    return {
      sorted: sorted,
      result: found.result,
      rank: found.rank,
      count: sorted.length,
      min: sorted[0],
      max: sorted[sorted.length - 1],
      median: medianOf(sorted),
      percentile: Number(p)
    };
  }

  function percentileText(detail) {
    var lines = [];
    lines.push('Sorted numbers: ' + detail.sorted.join(', ') + '.');
    lines.push('Count: ' + detail.count + '. Smallest: ' + detail.min + '. Largest: ' + detail.max + '. Median: ' + detail.median + '.');
    lines.push('The ' + detail.percentile + 'th percentile is ' + detail.result + ' (rank ' + detail.rank + ' of ' + detail.count + ' by the nearest rank method).');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumbers: parseNumbers, sortNums: sortNums, medianOf: medianOf, percentileNearestRank: percentileNearestRank, percentileDetail: percentileDetail, percentileText: percentileText };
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

  function drawVisual(visual, detail) {
    while (visual.firstChild) { visual.removeChild(visual.firstChild); }
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 600 110');
    svg.setAttribute('width', '100%');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Number line from the smallest number to the largest number, with a marker at the percentile result.');
    var min = detail.min;
    var max = detail.max;
    var span = max - min;
    if (span === 0) { span = 1; }
    function xFor(num) {
      return 40 + ((num - min) / span) * 520;
    }
    var line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', '40');
    line.setAttribute('y1', '55');
    line.setAttribute('x2', '560');
    line.setAttribute('y2', '55');
    line.setAttribute('stroke', '#64748b');
    line.setAttribute('stroke-width', '4');
    svg.appendChild(line);
    var i;
    var dot;
    var label;
    for (i = 0; i < detail.sorted.length; i++) {
      dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', String(xFor(detail.sorted[i])));
      dot.setAttribute('cy', '55');
      dot.setAttribute('r', '7');
      dot.setAttribute('fill', '#2563eb');
      svg.appendChild(dot);
    }
    var marker = document.createElementNS(ns, 'circle');
    marker.setAttribute('cx', String(xFor(detail.result)));
    marker.setAttribute('cy', '55');
    marker.setAttribute('r', '12');
    marker.setAttribute('fill', '#ea580c');
    marker.setAttribute('stroke', '#ffffff');
    marker.setAttribute('stroke-width', '3');
    svg.appendChild(marker);
    label = document.createElementNS(ns, 'text');
    label.setAttribute('x', String(xFor(detail.result)));
    label.setAttribute('y', '30');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#0f172a');
    label.textContent = 'Percentile: ' + detail.result;
    svg.appendChild(label);
    var minLabel = document.createElementNS(ns, 'text');
    minLabel.setAttribute('x', '40');
    minLabel.setAttribute('y', '95');
    minLabel.setAttribute('fill', '#0f172a');
    minLabel.textContent = 'Smallest: ' + min;
    svg.appendChild(minLabel);
    var maxLabel = document.createElementNS(ns, 'text');
    maxLabel.setAttribute('x', '560');
    maxLabel.setAttribute('y', '95');
    maxLabel.setAttribute('text-anchor', 'end');
    maxLabel.setAttribute('fill', '#0f172a');
    maxLabel.textContent = 'Largest: ' + max;
    svg.appendChild(maxLabel);
    visual.appendChild(svg);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="percentile-calculator"]');
    if (!root) { return; }
    var numbers = root.querySelector('#pc-numbers');
    var percentileInput = root.querySelector('#pc-percentile');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var visual = root.querySelector('#pc-visual');
    if (!numbers || !percentileInput || !result || !error || !status || !visual) { return; }

    function findNow() {
      error.textContent = '';
      status.textContent = '';
      var detail;
      try {
        detail = percentileDetail(parseNumbers(numbers.value), percentileInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (visual.firstChild) { visual.removeChild(visual.firstChild); }
        return;
      }
      result.textContent = percentileText(detail);
      drawVisual(visual, detail);
      status.textContent = 'Percentile found.';
    }

    function clearAll() {
      numbers.value = '';
      percentileInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      numbers.focus();
    }

    numbers.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-find').addEventListener('click', findNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      numbers.value = '10, 20, 30, 40, 50';
      percentileInput.value = '50';
      findNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'percentile-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
