(function () {
  'use strict';

  function addEntry(entries, entry) {
    if (!entry || typeof entry.company !== 'string' || entry.company.trim() === '') {
      throw new Error('Type a company name first.');
    }
    if (typeof entry.role !== 'string' || entry.role.trim() === '') {
      throw new Error('Type a role first.');
    }
    var next = entries.slice();
    next.push({
      company: entry.company.trim(),
      role: entry.role.trim(),
      status: entry.status ? String(entry.status) : 'Applied',
      date: entry.date ? String(entry.date) : ''
    });
    return next;
  }

  function countEntries(entries) {
    return entries.length;
  }

  function formatEntry(entry) {
    var line = entry.company + ', ' + entry.role + ', ' + entry.status;
    if (entry.date) { line = line + ', applied ' + entry.date; }
    return line;
  }

  function listText(entries) {
    var lines = [];
    var i;
    for (i = 0; i < entries.length; i++) {
      lines.push((i + 1) + '. ' + formatEntry(entries[i]));
    }
    lines.push('Total internships tracked: ' + entries.length + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addEntry: addEntry, countEntries: countEntries, formatEntry: formatEntry, listText: listText };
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
    var root = document.querySelector('[data-tool-shell="student-internship-tracker"]');
    if (!root) { return; }
    var company = root.querySelector('#it-company');
    var role = root.querySelector('#it-role');
    var statusSel = root.querySelector('#it-status');
    var dateInput = root.querySelector('#it-date');
    var list = root.querySelector('#it-list');
    var result = root.querySelector('#it-result');
    var error = root.querySelector('#it-error');
    var status = root.querySelector('#it-status-text');
    if (!company || !role || !statusSel || !dateInput || !list || !result || !error || !status) { return; }
    var entries = [];

    function render() {
      var i;
      list.textContent = '';
      for (i = 0; i < entries.length; i++) {
        var item = document.createElement('li');
        item.textContent = formatEntry(entries[i]);
        list.appendChild(item);
      }
      result.textContent = listText(entries);
    }

    function addNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        entries = addEntry(entries, {
          company: company.value,
          role: role.value,
          status: statusSel.value,
          date: dateInput.value
        });
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      render();
      status.textContent = 'Internship added. Total tracked: ' + countEntries(entries) + '.';
      company.value = '';
      role.value = '';
      dateInput.value = '';
      company.focus();
    }

    function clearAll() {
      entries = [];
      company.value = '';
      role.value = '';
      dateInput.value = '';
      statusSel.value = 'Applied';
      list.textContent = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      company.focus();
    }

    company.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#it-add').addEventListener('click', addNow);
    root.querySelector('#it-clear').addEventListener('click', clearAll);
    root.querySelector('#it-example').addEventListener('click', function () {
      company.value = 'Bright Labs';
      role.value = 'Marketing Intern';
      statusSel.value = 'Applied';
      dateInput.value = '2026-12-06';
      addNow();
    });
    root.querySelector('#it-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#it-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-internship-tracker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
