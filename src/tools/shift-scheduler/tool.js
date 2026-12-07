(function () {
  'use strict';

  function parseList(text) {
    if (typeof text !== 'string') { return []; }
    var parts = text.split(/[,\n]+/);
    var out = [];
    var i;
    for (i = 0; i < parts.length; i = i + 1) {
      if (parts[i].trim() !== '') { out.push(parts[i].trim()); }
    }
    return out;
  }

  function assignShifts(staff, shifts) {
    if (!staff || staff.length === 0) {
      throw new Error('Enter at least one staff name.');
    }
    if (!shifts || shifts.length === 0) {
      throw new Error('Enter at least one shift.');
    }
    var out = [];
    var i;
    for (i = 0; i < staff.length; i = i + 1) {
      out.push({ name: staff[i], shift: shifts[i % shifts.length] });
    }
    return out;
  }

  function formatSchedule(staff, shifts) {
    var rows = assignShifts(staff, shifts);
    var lines = [];
    var i;
    for (i = 0; i < rows.length; i = i + 1) {
      lines.push(rows[i].name + ': ' + rows[i].shift);
    }
    return lines;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseList: parseList, assignShifts: assignShifts, formatSchedule: formatSchedule };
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
    var root = document.querySelector('[data-tool-shell="shift-scheduler"]');
    if (!root) { return; }
    var staffInput = root.querySelector('#ss-staff');
    var shiftsInput = root.querySelector('#ss-shifts');
    var result = root.querySelector('#ss-result');
    var error = root.querySelector('#ss-error');
    var status = root.querySelector('#ss-status');
    if (!staffInput || !shiftsInput || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      var lines;
      try {
        var staff = parseList(staffInput.value);
        var shifts = parseList(shiftsInput.value);
        lines = formatSchedule(staff, shifts);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = lines.join('\n');
      status.textContent = 'Schedule built for ' + lines.length + ' staff members.';
    }

    function clearAll() {
      staffInput.value = '';
      shiftsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      staffInput.focus();
    }

    staffInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ss-build').addEventListener('click', buildNow);
    root.querySelector('#ss-clear').addEventListener('click', clearAll);
    root.querySelector('#ss-example').addEventListener('click', function () {
      staffInput.value = 'Ali, Sara, Omar';
      shiftsInput.value = 'Morning, Evening, Night';
      buildNow();
    });
    root.querySelector('#ss-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ss-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'shift-scheduler-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
