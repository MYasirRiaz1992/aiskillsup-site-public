(function () {
  'use strict';

  function percentDone(checked, total) {
    var c = Number(checked);
    var t = Number(total);
    if (!isFinite(c) || !isFinite(t)) {
      throw new Error('Enter numbers for checked items and total items.');
    }
    if (t <= 0) {
      throw new Error('The total number of items must be more than zero.');
    }
    if (c < 0 || c > t) {
      throw new Error('Checked items must be from 0 up to the total.');
    }
    return Math.round((c / t) * 100);
  }

  function progressText(checked, total) {
    var pct = percentDone(checked, total);
    return checked + ' of ' + total + ' items done, ' + pct + ' percent done.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { percentDone: percentDone, progressText: progressText };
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
    var root = document.querySelector('[data-tool-shell="student-dorm-checklist"]');
    if (!root) { return; }
    var boxes = [];
    var i;
    for (i = 1; i <= 10; i++) {
      boxes.push(root.querySelector('#dc-item-' + i));
    }
    var result = root.querySelector('#dc-result');
    var error = root.querySelector('#dc-error');
    var status = root.querySelector('#dc-status');
    if (!result || !error || !status) { return; }
    for (i = 0; i < boxes.length; i++) {
      if (!boxes[i]) { return; }
    }

    function countChecked() {
      var count = 0;
      var j;
      for (j = 0; j < boxes.length; j++) {
        if (boxes[j].checked) { count = count + 1; }
      }
      return count;
    }

    function showProgress() {
      error.textContent = '';
      status.textContent = '';
      var done = countChecked();
      result.textContent = progressText(done, boxes.length);
      status.textContent = done === boxes.length ? 'All packed. You are ready to move in.' : 'Keep packing.';
    }

    function clearAll() {
      var j;
      for (j = 0; j < boxes.length; j++) {
        boxes[j].checked = false;
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      boxes[0].focus();
    }

    for (i = 0; i < boxes.length; i++) {
      boxes[i].addEventListener('change', showProgress);
    }

    root.querySelector('#dc-progress').addEventListener('click', showProgress);
    root.querySelector('#dc-clear').addEventListener('click', clearAll);
    root.querySelector('#dc-example').addEventListener('click', function () {
      clearAll();
      boxes[0].checked = true;
      boxes[1].checked = true;
      showProgress();
    });
    root.querySelector('#dc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-dorm-checklist-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
