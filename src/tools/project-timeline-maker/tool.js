(function () {
  'use strict';

  function parseDateText(text, label) {
    var raw = String(text || '').trim();
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
    if (!match) {
      throw new Error(label + ' must be a date in the form YYYY-MM-DD, for example 2026-12-01.');
    }
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    var made = new Date(Date.UTC(year, month - 1, day));
    if (made.getUTCFullYear() !== year || made.getUTCMonth() !== month - 1 || made.getUTCDate() !== day) {
      throw new Error(label + ' is not a real calendar date.');
    }
    return made;
  }

  function parseMilestones(text) {
    var lines = String(text || '').split('\n');
    var out = [];
    var i;
    var line;
    var pos;
    var name;
    var dateText;
    var made;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each milestone line needs the form name=YYYY-MM-DD, for example Kickoff=2026-12-01.');
      }
      name = line.slice(0, pos).trim();
      dateText = line.slice(pos + 1).trim();
      if (name === '') {
        throw new Error('Each milestone line needs a name before the equals sign.');
      }
      made = parseDateText(dateText, 'Milestone date');
      out.push({ name: name, date: dateText, time: made.getTime() });
    }
    return out;
  }

  function buildTimeline(milestoneText) {
    var milestones = parseMilestones(milestoneText);
    if (milestones.length === 0) {
      throw new Error('Type at least one milestone, one per line.');
    }
    milestones.sort(function (a, b) { return a.time - b.time; });
    var firstTime = milestones[0].time;
    var i;
    for (i = 0; i < milestones.length; i++) {
      milestones[i].daysFromFirst = Math.round((milestones[i].time - firstTime) / 86400000);
    }
    var totalSpan = milestones[milestones.length - 1].daysFromFirst;
    return { milestones: milestones, totalSpan: totalSpan };
  }

  function timelineText(outcome) {
    var lines = [];
    var i;
    var item;
    lines.push('Project Timeline');
    for (i = 0; i < outcome.milestones.length; i++) {
      item = outcome.milestones[i];
      lines.push(item.date + ': ' + item.name + ' (day ' + item.daysFromFirst + ')');
    }
    lines.push('Total span: ' + outcome.totalSpan + ' days');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.milestones.length; i++) {
      rows.push({ label: outcome.milestones[i].name, num: outcome.milestones[i].daysFromFirst });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildTimeline: buildTimeline, timelineText: timelineText, chartRows: chartRows, parseMilestones: parseMilestones, parseDateText: parseDateText };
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
      row.setAttribute('class', 'ptl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': day ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ptl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ptl-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = 'day ' + rows[i].num;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="project-timeline-maker"]');
    if (!root) { return; }
    var milestones = root.querySelector('#ptl-milestones');
    var result = root.querySelector('#ptl-result');
    var error = root.querySelector('#ptl-error');
    var status = root.querySelector('#ptl-status');
    var chart = root.querySelector('#ptl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildTimeline(milestones.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = timelineText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Project timeline built.';
    }

    function clearAll() {
      milestones.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      milestones.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ptl-calc').addEventListener('click', calcNow);
    root.querySelector('#ptl-clear').addEventListener('click', clearAll);
    root.querySelector('#ptl-example').addEventListener('click', function () {
      milestones.value = 'Kickoff=2026-12-01\nDesign done=2026-12-05\nLaunch=2026-12-15';
      calcNow();
    });
    root.querySelector('#ptl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ptl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'project-timeline-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
