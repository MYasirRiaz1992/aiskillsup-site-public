(function () {
  'use strict';

  function cellText(value) {
    if (value === null || value === undefined) { return ''; }
    if (typeof value === 'object') { return JSON.stringify(value); }
    return String(value);
  }

  function jsonToMarkdownTable(text) {
    if (typeof text !== 'string' || text.trim() === '') { throw new Error('Paste some JSON first.'); }
    var data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      throw new Error('That JSON is not valid. Check the brackets and quotes and try again.');
    }
    var rows;
    if (Array.isArray(data)) {
      if (data.length === 0) { throw new Error('The JSON list is empty. Add at least one object.'); }
      rows = data;
    } else if (data !== null && typeof data === 'object') {
      rows = [data];
    } else {
      throw new Error('Paste a JSON object or a list of objects, for example {"name":"Ali","age":30}.');
    }
    var headers = [];
    rows.forEach(function (row) {
      if (row === null || typeof row !== 'object' || Array.isArray(row)) { throw new Error('Each item must be a JSON object with named fields.'); }
      Object.keys(row).forEach(function (key) {
        if (headers.indexOf(key) === -1) { headers.push(key); }
      });
    });
    if (headers.length === 0) { throw new Error('The JSON object has no fields. Add at least one field.'); }
    var lines = [];
    lines.push('| ' + headers.join(' | ') + ' |');
    lines.push('| ' + headers.map(function () { return '---'; }).join(' | ') + ' |');
    rows.forEach(function (row) {
      lines.push('| ' + headers.map(function (key) { return cellText(row[key]); }).join(' | ') + ' |');
    });
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { jsonToMarkdownTable: jsonToMarkdownTable };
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
    var root = document.querySelector('[data-tool-shell="json-to-markdown-table-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#jm-input');
    var result = root.querySelector('#jm-result');
    var error = root.querySelector('#jm-error');
    var status = root.querySelector('#jm-status');
    if (!input || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = jsonToMarkdownTable(input.value);
      } catch (e) {
        result.textContent = '';
        error.textContent = e.message;
      }
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#jm-convert').addEventListener('click', convertNow);
    root.querySelector('#jm-clear').addEventListener('click', clearAll);
    root.querySelector('#jm-example').addEventListener('click', function () {
      input.value = '{"name":"Ali","age":30}';
      convertNow();
    });
    root.querySelector('#jm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#jm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'json-to-markdown-table-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
