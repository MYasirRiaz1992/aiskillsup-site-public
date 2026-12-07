(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function computeClamp(minPx, vwNum, remNum, maxPx, viewportPx) {
    if (typeof minPx !== 'number' || isNaN(minPx) || minPx < 0) { throw new Error('Enter a minimum size of zero or more.'); }
    if (typeof vwNum !== 'number' || isNaN(vwNum) || vwNum < 0) { throw new Error('Enter a vw number of zero or more.'); }
    if (typeof remNum !== 'number' || isNaN(remNum) || remNum < 0) { throw new Error('Enter a rem number of zero or more.'); }
    if (typeof maxPx !== 'number' || isNaN(maxPx) || maxPx < 0) { throw new Error('Enter a maximum size of zero or more.'); }
    if (typeof viewportPx !== 'number' || isNaN(viewportPx) || viewportPx <= 0) { throw new Error('Enter a viewport width above zero.'); }
    if (minPx > maxPx) { throw new Error('The minimum size must not be larger than the maximum size.'); }
    var preferred = (vwNum / 100) * viewportPx + remNum * 16;
    var result;
    var bound;
    if (preferred < minPx) {
      result = minPx;
      bound = 'minimum';
    } else if (preferred > maxPx) {
      result = maxPx;
      bound = 'maximum';
    } else {
      result = preferred;
      bound = 'preferred';
    }
    return { preferred: round2(preferred), result: round2(result), bound: bound };
  }

  function formatClamp(minPx, vwNum, remNum, maxPx, viewportPx) {
    var out = computeClamp(minPx, vwNum, remNum, maxPx, viewportPx);
    var boundText = out.bound === 'preferred' ? 'the preferred size applies' : 'the ' + out.bound + ' bound applies';
    return 'clamp(' + minPx + 'px, ' + vwNum + 'vw + ' + remNum + 'rem, ' + maxPx + 'px) at ' + viewportPx + 'px viewport: preferred size ' + out.preferred + 'px, computed size ' + out.result + 'px, ' + boundText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeClamp: computeClamp, formatClamp: formatClamp };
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
    var root = document.querySelector('[data-tool-shell="css-clamp-calculator"]');
    if (!root) { return; }
    var minInput = root.querySelector('#cc-min');
    var vwInput = root.querySelector('#cc-vw');
    var remInput = root.querySelector('#cc-rem');
    var maxInput = root.querySelector('#cc-max');
    var viewportInput = root.querySelector('#cc-viewport');
    var result = root.querySelector('#cc-result');
    var error = root.querySelector('#cc-error');
    var status = root.querySelector('#cc-status');
    if (!minInput || !vwInput || !remInput || !maxInput || !viewportInput || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = formatClamp(Number(minInput.value), Number(vwInput.value), Number(remInput.value), Number(maxInput.value), Number(viewportInput.value));
      } catch (e) {
        result.textContent = '';
        error.textContent = e.message;
      }
    }

    function clearAll() {
      minInput.value = '16';
      vwInput.value = '2';
      remInput.value = '1';
      maxInput.value = '32';
      viewportInput.value = '1000';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      minInput.focus();
    }

    root.querySelector('#cc-min').addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    root.querySelector('#cc-calc').addEventListener('click', calcNow);
    root.querySelector('#cc-clear').addEventListener('click', clearAll);
    root.querySelector('#cc-example').addEventListener('click', function () {
      minInput.value = '16';
      vwInput.value = '2';
      remInput.value = '1';
      maxInput.value = '32';
      viewportInput.value = '1000';
      calcNow();
    });
    root.querySelector('#cc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'css-clamp-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
