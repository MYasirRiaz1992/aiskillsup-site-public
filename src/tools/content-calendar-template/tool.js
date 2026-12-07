(function () {
  'use strict';

  function buildCalendar(monthText, linesText) {
    var month = String(monthText === undefined || monthText === null ? '' : monthText).trim();
    if (month === '') {
      throw new Error('Month is empty. Type a month, such as December 2026.');
    }
    var raw = String(linesText === undefined || linesText === null ? '' : linesText).trim();
    if (raw === '') {
      throw new Error('Topics are empty. Type at least one line as date=topic.');
    }
    var lines = raw.split('\n');
    var topics = [];
    var i;
    var line;
    var mark;
    var dateText;
    var topicText;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      mark = line.indexOf('=');
      if (mark < 1) {
        throw new Error('Line ' + (i + 1) + ' is not valid. Use the form date=topic, such as 2026-12-01=Welcome post.');
      }
      dateText = line.slice(0, mark).trim();
      topicText = line.slice(mark + 1).trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) {
        throw new Error('Line ' + (i + 1) + ' has a bad date. Use year month day, such as 2026-12-01.');
      }
      if (topicText === '') {
        throw new Error('Line ' + (i + 1) + ' has no topic. Type a topic after the equals sign.');
      }
      topics.push({ date: dateText, topic: topicText });
    }
    if (topics.length === 0) {
      throw new Error('Topics are empty. Type at least one line as date=topic.');
    }
    topics.sort(function (a, b) {
      if (a.date < b.date) { return -1; }
      if (a.date > b.date) { return 1; }
      return 0;
    });
    return { month: month, topics: topics };
  }

  function calendarText(outcome) {
    var lines = [];
    var i;
    lines.push('Content calendar');
    lines.push('Month: ' + outcome.month);
    for (i = 0; i < outcome.topics.length; i++) {
      lines.push(outcome.topics[i].date + ': ' + outcome.topics[i].topic);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.topics.length; i++) {
      rows.push({ label: outcome.topics[i].date, num: outcome.topics[i].topic.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildCalendar: buildCalendar, calendarText: calendarText, chartRows: chartRows };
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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'cc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cc-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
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
    var root = document.querySelector('[data-tool-shell="content-calendar-template"]');
    if (!root) { return; }
    var month = root.querySelector('#cc-month');
    var lines = root.querySelector('#cc-lines');
    var result = root.querySelector('#cc-result');
    var error = root.querySelector('#cc-error');
    var status = root.querySelector('#cc-status');
    var chart = root.querySelector('#cc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildCalendar(month.value, lines.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = calendarText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Calendar built.';
    }

    function clearAll() {
      month.value = '';
      lines.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      month.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cc-calc').addEventListener('click', calcNow);
    root.querySelector('#cc-clear').addEventListener('click', clearAll);
    root.querySelector('#cc-example').addEventListener('click', function () {
      month.value = 'December 2026';
      lines.value = '2026-12-05=Python basics\n2026-12-01=Welcome post';
      calcNow();
    });
    root.querySelector('#cc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'content-calendar-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
