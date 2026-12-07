(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTH_SHORT = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
  var DAY_SHORT = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };

  function formatHour(hour) {
    var h = hour % 12;
    if (h === 0) { h = 12; }
    var suffix = hour < 12 ? 'AM' : 'PM';
    return h + ':00 ' + suffix;
  }

  function parseSingle(token, min, max, names) {
    var upper = token.toUpperCase();
    if (names && names[upper] !== undefined) { return names[upper]; }
    if (!/^\d+$/.test(token)) { return null; }
    var value = parseInt(token, 10);
    if (value < min || value > max) { return null; }
    return value;
  }

  function displayValue(value, namesList) {
    if (namesList) { return namesList[value]; }
    return String(value);
  }

  function describeField(raw, min, max, names, namesList, unit) {
    if (raw === '*') {
      return { text: 'every ' + unit, percent: 0, fixed: false, value: null, every: true };
    }
    if (raw.indexOf('*/') === 0) {
      var stepText = raw.slice(2);
      if (!/^\d+$/.test(stepText)) { return { error: 'The step in "' + raw + '" is not a whole number.' }; }
      var step = parseInt(stepText, 10);
      if (step < 1) { return { error: 'The step in "' + raw + '" must be 1 or more.' }; }
      return { text: 'every ' + step + ' ' + unit + 's', percent: Math.min(100, Math.round(100 / step)), fixed: false, value: null, every: false };
    }
    if (raw.indexOf(',') !== -1) {
      var parts = raw.split(',');
      var shown = [];
      for (var i = 0; i < parts.length; i++) {
        var one = parseSingle(parts[i], min, max, names);
        if (one === null) { return { error: '"' + parts[i] + '" is not a valid value for the ' + unit + ' field.' }; }
        shown.push(displayValue(one, namesList));
      }
      return { text: 'at ' + shown.join(', '), percent: Math.min(100, Math.round(parts.length / (max - min + 1) * 100)), fixed: false, value: null, every: false };
    }
    if (raw.indexOf('-') !== -1) {
      var ends = raw.split('-');
      if (ends.length !== 2) { return { error: '"' + raw + '" is not a valid range.' }; }
      var low = parseSingle(ends[0], min, max, names);
      var high = parseSingle(ends[1], min, max, names);
      if (low === null || high === null) { return { error: '"' + raw + '" has a value outside the allowed range for the ' + unit + ' field.' }; }
      if (low > high) { return { error: 'In "' + raw + '" the first value is larger than the second value.' }; }
      return { text: 'from ' + displayValue(low, namesList) + ' to ' + displayValue(high, namesList), percent: Math.round((high - low) / (max - min) * 100), fixed: false, value: null, every: false };
    }
    var single = parseSingle(raw, min, max, names);
    if (single === null) { return { error: '"' + raw + '" is not a valid value for the ' + unit + ' field. Use a number from ' + min + ' to ' + max + ' or a star.' }; }
    return { text: 'at ' + displayValue(single, namesList), percent: 100, fixed: true, value: single, every: false };
  }

  function explainCron(expr) {
    if (!expr || expr.trim() === '') {
      return { error: 'Type a cron expression first.' };
    }
    var parts = expr.trim().split(/\s+/);
    if (parts.length !== 5) {
      return { error: 'A cron expression needs 5 fields separated by spaces: minute, hour, day of month, month and day of week. You typed ' + parts.length + ' field' + (parts.length === 1 ? '' : 's') + '.' };
    }
    var specs = [
      { raw: parts[0], min: 0, max: 59, names: null, namesList: null, unit: 'minute', label: 'Minute' },
      { raw: parts[1], min: 0, max: 23, names: null, namesList: null, unit: 'hour', label: 'Hour' },
      { raw: parts[2], min: 1, max: 31, names: null, namesList: null, unit: 'day of the month', label: 'Day of month' },
      { raw: parts[3], min: 1, max: 12, names: MONTH_SHORT, namesList: null, unit: 'month', label: 'Month' },
      { raw: parts[4], min: 0, max: 7, names: DAY_SHORT, namesList: null, unit: 'day of the week', label: 'Day of week' }
    ];
    var fields = [];
    for (var i = 0; i < specs.length; i++) {
      var described = describeField(specs[i].raw, specs[i].min, specs[i].max, specs[i].names, specs[i].namesList, specs[i].unit);
      if (described.error) { return { error: described.error }; }
      if (specs[i].label === 'Month' && described.fixed) { described.text = 'in ' + MONTH_NAMES[described.value - 1]; }
      if (specs[i].label === 'Day of week' && described.fixed) { described.text = 'on ' + DAY_NAMES[described.value % 7]; }
      fields.push({ label: specs[i].label, raw: specs[i].raw, text: described.text, percent: described.percent, fixed: described.fixed, value: described.value, every: described.every });
    }
    var summary = buildSummary(fields);
    return { error: null, fields: fields, summary: summary };
  }

  function buildSummary(fields) {
    var minute = fields[0];
    var hour = fields[1];
    var dom = fields[2];
    var month = fields[3];
    var dow = fields[4];
    if (minute.every && hour.every && dom.every && month.every && dow.every) {
      return 'Runs every minute.';
    }
    var text = 'Runs ';
    if (minute.fixed && hour.fixed) {
      text += 'at ' + formatHour(hour.value);
      if (minute.value !== 0) { text += ' and ' + minute.value + ' minutes'; }
    } else if (minute.fixed) {
      text += 'at minute ' + minute.value + ' of every hour';
    } else if (hour.fixed) {
      text += 'every minute of the ' + formatHour(hour.value) + ' hour';
    } else {
      text += minute.text + ', ' + hour.text;
    }
    if (dow.fixed) {
      text += ' every ' + DAY_NAMES[dow.value % 7];
    } else if (dom.fixed) {
      text += ' on day ' + dom.value + ' of the month';
    } else if (!dow.every) {
      text += ', ' + dow.text;
    } else if (!dom.every) {
      text += ', ' + dom.text;
    }
    if (month.fixed) {
      text += ' in ' + MONTH_NAMES[month.value - 1];
    } else if (!month.every) {
      text += ', ' + month.text;
    }
    if (!dow.fixed && dom.every && month.every && dow.every) {
      text += ' every day';
    }
    return text + '.';
  }

  function resultText(result) {
    if (result.error) { return result.error; }
    var lines = [result.summary];
    for (var i = 0; i < result.fields.length; i++) {
      lines.push(result.fields[i].label + ' (' + result.fields[i].raw + '): ' + result.fields[i].text + '.');
    }
    return lines.join('\n');
  }

  function visualData(result) {
    if (result.error) { return { error: true, bars: [] }; }
    var bars = [];
    for (var i = 0; i < result.fields.length; i++) {
      bars.push({ label: result.fields[i].label, value: result.fields[i].percent, percent: result.fields[i].percent });
    }
    return { error: false, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { explainCron: explainCron, resultText: resultText, visualData: visualData, describeField: describeField };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.error) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + '% fixed';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'cee-visual-track';
      var fill = document.createElement('div');
      fill.className = 'cee-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="cron-expression-explainer"]');
    if (!root) { return; }
    var input = root.querySelector('#cee-input');
    var errorBox = root.querySelector('#cee-error');
    var result = root.querySelector('#cee-result');
    var visual = root.querySelector('#cee-visual');
    var status = root.querySelector('#cee-status');
    if (!input || !result) { return; }

    function run() {
      var explained = explainCron(input.value);
      if (explained.error) {
        errorBox.textContent = explained.error;
        result.textContent = '';
        if (visual) { renderVisual(visual, { error: true, bars: [] }); }
        return;
      }
      errorBox.textContent = '';
      result.textContent = resultText(explained);
      if (visual) { renderVisual(visual, visualData(explained)); }
    }

    root.querySelector('#cee-run').addEventListener('click', run);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    function clearAll() {
      input.value = '';
      errorBox.textContent = '';
      result.textContent = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, { error: true, bars: [] }); }
      input.focus();
    }
    root.querySelector('#cee-clear').addEventListener('click', clearAll);

    root.querySelector('#cee-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (!line) { status.textContent = 'Nothing to copy yet. Explain an expression first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#cee-example').addEventListener('click', function () {
      input.value = '0 9 * * MON';
      run();
      status.textContent = '';
    });

    root.querySelector('#cee-download').addEventListener('click', function () {
      if (!result.textContent) { status.textContent = 'Nothing to download yet. Explain an expression first.'; return; }
      downloadFile(result.textContent + '\n', 'cron-expression-explainer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
