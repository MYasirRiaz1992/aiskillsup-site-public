(function () {
  'use strict';

  var PROMPTS = [
    'Write a story about a teacher who keeps a secret map in the classroom drawer.',
    'Describe a market where traders swap memories instead of money.',
    'Write about a young sailor who follows a star that no one else can see.',
    'Invent a cafe where customers pay with stories and describe the busiest morning.',
    'Write a letter from a mountain to the climber who visits it every year.',
    'Describe a town where everyone wakes up with a different skill each Monday.',
    'Write a story about a postman who delivers letters from the future.',
    'Invent a bridge that only appears on foggy mornings and describe who crosses it.',
    'Write about a gardener who plants seeds that grow into small songs.',
    'Describe a school where the lessons are taught by the building itself.'
  ];

  function dayOfYear(dateText) {
    var parts = String(dateText || '').split('-');
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    var start = Date.UTC(year, 0, 1);
    var picked = Date.UTC(year, month - 1, day);
    return Math.round((picked - start) / 86400000) + 1;
  }

  function hashDate(dateText) {
    var h = 0;
    var i;
    for (i = 0; i < dateText.length; i++) {
      h = (Math.imul(h, 31) + dateText.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function promptForDate(dateText) {
    var clean = String(dateText || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
      throw new Error('Use a date in the form YYYY-MM-DD, for example 2026-12-06.');
    }
    var index = hashDate(clean) % PROMPTS.length;
    return {
      date: clean,
      dayOfYear: dayOfYear(clean),
      index: index,
      prompt: PROMPTS[index],
      total: PROMPTS.length
    };
  }

  function promptText(dateText) {
    var outcome = promptForDate(dateText);
    var lines = [];
    lines.push('Prompt for ' + outcome.date + ' (day ' + outcome.dayOfYear + ' of the year, prompt ' + (outcome.index + 1) + ' of ' + outcome.total + '): ' + outcome.prompt);
    lines.push('The same date always gives the same prompt.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dayOfYear: dayOfYear, hashDate: hashDate, promptForDate: promptForDate, promptText: promptText };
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

  function renderChart(chartEl, rows) {
    var max = 1;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > max) { max = rows[i].num; }
    }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'pd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pd-chart-bar');
      pct = Math.round(rows[i].num / max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="prompt-of-the-day-generator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#pd-date');
    var result = root.querySelector('#pd-result');
    var error = root.querySelector('#pd-error');
    var status = root.querySelector('#pd-status');
    var chart = root.querySelector('#pd-chart');
    if (!dateInput || !result || !error || !status || !chart) { return; }

    function pickNow(dateText) {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = promptForDate(dateText);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = promptText(dateText);
      renderChart(chart, [
        { label: 'Day of year', num: outcome.dayOfYear },
        { label: 'Prompt picked', num: outcome.index + 1 },
        { label: 'Total prompts', num: outcome.total }
      ]);
      status.textContent = 'Prompt picked for the date.';
    }

    function clearAll() {
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      dateInput.focus();
    }

    dateInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pd-pick').addEventListener('click', function () { pickNow(dateInput.value); });
    root.querySelector('#pd-clear').addEventListener('click', clearAll);
    root.querySelector('#pd-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      pickNow('2026-12-06');
    });
    root.querySelector('#pd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-of-the-day-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
