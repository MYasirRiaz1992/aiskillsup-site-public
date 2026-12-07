(function () {
  'use strict';

  var MULTI_WORD = ['GROUP BY', 'ORDER BY', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'OUTER JOIN', 'FULL JOIN', 'CROSS JOIN', 'INSERT INTO', 'DELETE FROM'];
  var KEYWORDS = ['SELECT', 'FROM', 'WHERE', 'HAVING', 'LIMIT', 'OFFSET', 'UNION', 'VALUES', 'SET', 'JOIN', 'ON', 'AND', 'OR', 'AS', 'DISTINCT', 'IN', 'IS', 'NOT', 'NULL', 'LIKE', 'BETWEEN', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'ASC', 'DESC', 'BY', 'INTO', 'ALL'];
  var CLAUSE_START = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'UNION', 'VALUES', 'SET', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'OUTER JOIN', 'FULL JOIN', 'CROSS JOIN', 'ON'];

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function formatSql(input) {
    if (typeof input !== 'string' || input.trim() === '') { return ''; }
    var strings = [];
    var protectedText = input.replace(/'([^']|'')*'/g, function (match) {
      strings.push(match);
      return '\u0000' + (strings.length - 1) + '\u0000';
    });
    var text = protectedText.replace(/\s+/g, ' ').trim();
    var i;
    var allKeywords = MULTI_WORD.concat(KEYWORDS);
    for (i = 0; i < allKeywords.length; i++) {
      var pattern = new RegExp('\\b' + escapeRegExp(allKeywords[i]) + '\\b', 'gi');
      text = text.replace(pattern, allKeywords[i]);
    }
    for (i = 0; i < CLAUSE_START.length; i++) {
      var clausePattern = new RegExp('\\s*\\b' + escapeRegExp(CLAUSE_START[i]) + '\\b', 'g');
      text = text.replace(clausePattern, '\n' + CLAUSE_START[i]);
    }
    text = text.replace(/\s+\b(AND|OR)\b/g, '\n  $1');
    var lines = text.split('\n');
    var out = [];
    for (i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '') { continue; }
      var isClause = false;
      var j;
      for (j = 0; j < CLAUSE_START.length; j++) {
        if (line === CLAUSE_START[j] || line.indexOf(CLAUSE_START[j] + ' ') === 0) { isClause = true; break; }
      }
      if (isClause) {
        out.push(line);
      } else {
        out.push('  ' + line);
      }
    }
    var formatted = out.join('\n');
    formatted = formatted.replace(/\u0000(\d+)\u0000/g, function (match, index) {
      return strings[Number(index)];
    });
    return formatted;
  }

  function sqlVisual(original, formatted) {
    if (typeof original !== 'string' || original === '') { return null; }
    var originalSize = original.length;
    var formattedSize = formatted.length;
    var formattedPct = originalSize === 0 ? 0 : Math.round((formattedSize / originalSize) * 100);
    return {
      originalSize: originalSize,
      formattedSize: formattedSize,
      originalPct: 100,
      formattedPct: formattedPct,
      lines: formatted === '' ? 0 : formatted.split('\n').length
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatSql: formatSql, sqlVisual: sqlVisual };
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
    var root = document.querySelector('[data-tool-shell="sql-formatter"]');
    if (!root) { return; }
    var input = root.querySelector('#sql-input');
    var result = root.querySelector('#sql-result');
    var error = root.querySelector('#sql-error');
    var status = root.querySelector('#sql-status');
    var visualEmpty = root.querySelector('#sql-visual-empty');
    var visualBars = root.querySelector('#sql-visual-bars');
    var originalLabel = root.querySelector('#sql-visual-original-label');
    var formattedLabel = root.querySelector('#sql-visual-formatted-label');
    var originalFill = root.querySelector('#sql-visual-original-fill');
    var formattedFill = root.querySelector('#sql-visual-formatted-fill');
    var visualText = root.querySelector('#sql-visual-text');
    if (!input || !result || !error || !status || !visualEmpty || !visualBars || !originalLabel || !formattedLabel || !originalFill || !formattedFill || !visualText) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      originalLabel.textContent = 'Original size: ' + data.originalSize + ' characters';
      formattedLabel.textContent = 'Formatted size: ' + data.formattedSize + ' characters';
      originalFill.style.width = data.originalPct + '%';
      formattedFill.style.width = data.formattedPct + '%';
      visualText.textContent = 'Formatted into ' + data.lines + ' lines.';
    }

    function format() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Paste a SQL query first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var formatted = formatSql(input.value);
      result.textContent = formatted;
      renderVisual(sqlVisual(input.value, formatted));
    }
    root.querySelector('#sql-format').addEventListener('click', format);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#sql-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sql-example').addEventListener('click', function () {
      input.value = 'select id, name, age from users where age > 18 and city = \'Lahore\' order by name';
      format();
    });
    root.querySelector('#sql-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sql-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sql-formatter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
