(function () {
  'use strict';

  var entries = [];

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseDate(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Date is empty. Type a date like 2026-12-01.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error('Date is empty. Type a date like 2026-12-01.');
    }
    var parts = text.split('-');
    if (parts.length !== 3 || parts[0].length !== 4 || parts[1].length !== 2 || parts[2].length !== 2) {
      throw new Error('Date must look like 2026-12-01, with year, month and day.');
    }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (isNaN(year) || isNaN(month) || isNaN(day) || month < 1 || month > 12 || day < 1 || day > 31) {
      throw new Error('Date must look like 2026-12-01, with a real month and day.');
    }
    return text;
  }

  function addEntry(dateText, chestText, waistText, hipsText, armsText, thighsText) {
    var date = parseDate(dateText);
    var chest = parseNum(chestText, 'Chest in cm');
    var waist = parseNum(waistText, 'Waist in cm');
    var hips = parseNum(hipsText, 'Hips in cm');
    var arms = parseNum(armsText, 'Arms in cm');
    var thighs = parseNum(thighsText, 'Thighs in cm');
    return { date: date, chest: chest, waist: waist, hips: hips, arms: arms, thighs: thighs };
  }

  function formatEntry(entry) {
    return 'Date: ' + entry.date + ', Chest: ' + entry.chest + ' cm, Waist: ' + entry.waist + ' cm, Hips: ' + entry.hips + ' cm, Arms: ' + entry.arms + ' cm, Thighs: ' + entry.thighs + ' cm';
  }

  function resultText(list) {
    var lines = [];
    var i;
    lines.push('Body measurements tracker');
    if (!list || list.length === 0) {
      lines.push('No entries yet. Add your first entry above.');
      return lines.join('\n');
    }
    lines.push('Entries: ' + list.length);
    for (i = 0; i < list.length; i++) {
      lines.push(formatEntry(list[i]));
    }
    return lines.join('\n');
  }

  function chartRows(list) {
    if (!list || list.length === 0) { return []; }
    var last = list[list.length - 1];
    return [
      { label: 'Chest in cm', num: last.chest },
      { label: 'Waist in cm', num: last.waist },
      { label: 'Hips in cm', num: last.hips },
      { label: 'Arms in cm', num: last.arms },
      { label: 'Thighs in cm', num: last.thighs }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addEntry: addEntry, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseDate: parseDate, getEntries: function () { return entries; } };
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

  function renderChart(chartEl, list) {
    var rows = chartRows(list);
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
      row.setAttribute('class', 'bt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="body-measurements-tracker"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#bt-date');
    var chestInput = root.querySelector('#bt-chest');
    var waistInput = root.querySelector('#bt-waist');
    var hipsInput = root.querySelector('#bt-hips');
    var armsInput = root.querySelector('#bt-arms');
    var thighsInput = root.querySelector('#bt-thighs');
    var result = root.querySelector('#bt-result');
    var error = root.querySelector('#bt-error');
    var status = root.querySelector('#bt-status');
    var chart = root.querySelector('#bt-chart');
    if (!result || !error || !status || !chart) { return; }

    function addNow() {
      error.textContent = '';
      status.textContent = '';
      var entry;
      try {
        entry = addEntry(dateInput.value, chestInput.value, waistInput.value, hipsInput.value, armsInput.value, thighsInput.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      entries.push(entry);
      result.textContent = resultText(entries);
      renderChart(chart, entries);
      status.textContent = 'Entry added. You now have ' + entries.length + ' entries.';
    }

    function clearAll() {
      dateInput.value = '';
      chestInput.value = '';
      waistInput.value = '';
      hipsInput.value = '';
      armsInput.value = '';
      thighsInput.value = '';
      entries.length = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      dateInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bt-calc').addEventListener('click', addNow);
    root.querySelector('#bt-clear').addEventListener('click', clearAll);
    root.querySelector('#bt-example').addEventListener('click', function () {
      dateInput.value = '2026-12-01';
      chestInput.value = '95';
      waistInput.value = '80';
      hipsInput.value = '98';
      armsInput.value = '32';
      thighsInput.value = '55';
      addNow();
    });
    root.querySelector('#bt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'body-measurements-tracker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
