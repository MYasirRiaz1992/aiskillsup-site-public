(function () {
  'use strict';

  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function expandField(field, min, max) {
    var values = {};
    var parts = String(field).split(',');
    var i, j, part, stepParts, rangeParts, start, end, step;
    for (i = 0; i < parts.length; i++) {
      part = parts[i].trim();
      if (part === '') { throw new Error('A field is empty.'); }
      stepParts = part.split('/');
      if (stepParts.length > 2) { throw new Error('A field has too many slashes.'); }
      step = 1;
      if (stepParts.length === 2) {
        step = Number(stepParts[1]);
        if (isNaN(step) || step < 1 || Math.floor(step) !== step) { throw new Error('A step must be a whole number of 1 or more.'); }
      }
      if (stepParts[0] === '*') {
        start = min;
        end = max;
      } else {
        rangeParts = stepParts[0].split('-');
        if (rangeParts.length === 1) {
          start = Number(rangeParts[0]);
          end = start;
        } else if (rangeParts.length === 2) {
          start = Number(rangeParts[0]);
          end = Number(rangeParts[1]);
        } else {
          throw new Error('A range is not written correctly.');
        }
        if (isNaN(start) || isNaN(end) || Math.floor(start) !== start || Math.floor(end) !== end) {
          throw new Error('A field must hold whole numbers.');
        }
        if (start < min || end > max || start > end) {
          throw new Error('A number is outside the allowed range for its field.');
        }
      }
      for (j = start; j <= end; j += step) {
        values[j] = true;
      }
    }
    return values;
  }

  function parseCron(expression) {
    var fields = String(expression).trim().split(/\s+/);
    if (fields.length !== 5) {
      throw new Error('A cron expression needs exactly five fields: minute, hour, day of month, month, day of week.');
    }
    var domStar = fields[2] === '*';
    var dowStar = fields[4] === '*';
    var dow = expandField(fields[4], 0, 7);
    if (dow[7]) { dow[0] = true; }
    return {
      minute: expandField(fields[0], 0, 59),
      hour: expandField(fields[1], 0, 23),
      dom: expandField(fields[2], 1, 31),
      month: expandField(fields[3], 1, 12),
      dow: dow,
      domStar: domStar,
      dowStar: dowStar
    };
  }

  function matches(parsed, date) {
    if (!parsed.minute[date.getMinutes()]) { return false; }
    if (!parsed.hour[date.getHours()]) { return false; }
    if (!parsed.month[date.getMonth() + 1]) { return false; }
    var domOk = !!parsed.dom[date.getDate()];
    var dowOk = !!parsed.dow[date.getDay()];
    if (parsed.domStar && parsed.dowStar) { return true; }
    if (parsed.domStar) { return dowOk; }
    if (parsed.dowStar) { return domOk; }
    return domOk || dowOk;
  }

  function nextRuns(expression, from, count) {
    var parsed = parseCron(expression);
    var want = count || 3;
    var start = new Date(from || new Date());
    start.setSeconds(0, 0);
    start.setMinutes(start.getMinutes() + 1);
    var limit = 366 * 24 * 60;
    var runs = [];
    var cursor = new Date(start);
    var i;
    for (i = 0; i < limit && runs.length < want; i++) {
      if (matches(parsed, cursor)) {
        runs.push(new Date(cursor));
      }
      cursor.setMinutes(cursor.getMinutes() + 1);
    }
    return runs;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function formatRun(date) {
    return WEEKDAYS[date.getDay()] + ', ' + date.getDate() + ' ' + MONTHS[date.getMonth()] + ' ' + date.getFullYear() + ' at ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function cronVisual(expression, from) {
    if (!expression || String(expression).trim() === '') { return null; }
    var runs;
    try {
      runs = nextRuns(expression, from, 3);
    } catch (e) {
      return null;
    }
    if (runs.length === 0) { return null; }
    return {
      expression: String(expression).trim(),
      runs: runs.map(formatRun)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { expandField: expandField, parseCron: parseCron, matches: matches, nextRuns: nextRuns, formatRun: formatRun, cronVisual: cronVisual };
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
    var root = document.querySelector('[data-tool-shell="cron-expression-generator"]');
    if (!root) { return; }
    var minute = root.querySelector('#cron-minute');
    var hour = root.querySelector('#cron-hour');
    var dom = root.querySelector('#cron-dom');
    var month = root.querySelector('#cron-month');
    var dow = root.querySelector('#cron-dow');
    var result = root.querySelector('#cron-result');
    var error = root.querySelector('#cron-error');
    var status = root.querySelector('#cron-status');
    var visualEmpty = root.querySelector('#cron-visual-empty');
    var visualCard = root.querySelector('#cron-visual-card');
    var visualList = root.querySelector('#cron-visual-list');
    var lastText = '';
    if (!minute || !hour || !dom || !month || !dow || !result || !error || !status || !visualEmpty || !visualCard || !visualList) { return; }

    function expression() {
      return [minute.value, hour.value, dom.value, month.value, dow.value].join(' ').trim();
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualCard.hidden = true;
        visualList.textContent = '';
        return;
      }
      visualEmpty.hidden = true;
      visualCard.hidden = false;
      visualList.textContent = '';
      data.runs.forEach(function (run) {
        var item = document.createElement('li');
        item.textContent = run;
        visualList.appendChild(item);
      });
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      var expr = expression();
      if (minute.value.trim() === '' || hour.value.trim() === '' || dom.value.trim() === '' || month.value.trim() === '' || dow.value.trim() === '') {
        error.textContent = 'Fill in all five fields. Use * for any field that means every value.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var data;
      try {
        data = cronVisual(expr, new Date());
      } catch (e) {
        data = null;
      }
      if (!data) {
        error.textContent = 'That expression is not valid. Check each field is in its allowed range.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = expr;
      lastText = expr + '\nNext runs:\n' + data.runs.join('\n');
      renderVisual(data);
    }
    root.querySelector('#cron-generate').addEventListener('click', generate);

    function clearAll() {
      minute.value = '';
      hour.value = '';
      dom.value = '';
      month.value = '';
      dow.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      minute.focus();
    }
    root.querySelector('#cron-clear').addEventListener('click', clearAll);

    [minute, hour, dom, month, dow].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); generate(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#cron-example').addEventListener('click', function () {
      minute.value = '0';
      hour.value = '9';
      dom.value = '*';
      month.value = '*';
      dow.value = '1-5';
      generate();
    });
    root.querySelector('#cron-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastText, status, 'Result copied.');
    });
    root.querySelector('#cron-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastText + '\n', 'cron-expression-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
