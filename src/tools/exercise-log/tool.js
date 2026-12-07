(function () {
  'use strict';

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

  function parseWhole(raw, label) {
    var num = parseNum(raw, label);
    if (num % 1 !== 0) {
      throw new Error(label + ' must be a whole number.');
    }
    return num;
  }

  function parseWeight(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Weight in kg is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error('Weight in kg is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error('Weight in kg is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error('Weight in kg must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function addLogEntry(entries, nameText, setsText, repsText, weightText) {
    if (nameText === undefined || nameText === null || String(nameText).trim() === '') {
      throw new Error('Exercise name is empty. Type an exercise name.');
    }
    var name = String(nameText).trim();
    var sets = parseWhole(setsText, 'Sets');
    var reps = parseWhole(repsText, 'Reps per set');
    var weight = parseWeight(weightText);
    var entry = { name: name, sets: sets, reps: reps, weight: weight, volume: sets * reps * weight };
    var next = entries.slice();
    next.push(entry);
    return { entries: next, entry: entry, totalVolume: totalVolume(next) };
  }

  function totalVolume(entries) {
    var total = 0;
    var i;
    for (i = 0; i < entries.length; i++) {
      total += entries[i].sets * entries[i].reps * entries[i].weight;
    }
    return total;
  }

  function resultText(outcome) {
    var lines = [];
    var i;
    var entry;
    lines.push('Exercise log');
    if (outcome.entries.length === 0) {
      lines.push('No entries yet. Add an exercise to start the log.');
      lines.push('Total volume: 0 kg');
      return lines.join('\n');
    }
    for (i = 0; i < outcome.entries.length; i++) {
      entry = outcome.entries[i];
      lines.push((i + 1) + '. ' + entry.name + ': ' + entry.sets + ' sets x ' + entry.reps + ' reps x ' + entry.weight + ' kg = ' + entry.volume + ' kg volume');
    }
    lines.push('Total volume: ' + outcome.totalVolume + ' kg');
    lines.push('Volume for one entry is sets times reps times weight. The total is the sum of all entries in the log.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.entries.length; i++) {
      rows.push({ label: outcome.entries[i].name + ' volume in kg', num: outcome.entries[i].volume });
    }
    rows.push({ label: 'Total volume in kg', num: outcome.totalVolume });
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addLogEntry: addLogEntry, totalVolume: totalVolume, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'el-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'el-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'el-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="exercise-log"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#el-name');
    var setsInput = root.querySelector('#el-sets');
    var repsInput = root.querySelector('#el-reps');
    var weightInput = root.querySelector('#el-weight');
    var result = root.querySelector('#el-result');
    var error = root.querySelector('#el-error');
    var status = root.querySelector('#el-status');
    var chart = root.querySelector('#el-chart');
    if (!result || !error || !status || !chart) { return; }
    var entries = [];

    function showLog() {
      var outcome = { entries: entries, totalVolume: totalVolume(entries) };
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
    }

    function addNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = addLogEntry(entries, nameInput.value, setsInput.value, repsInput.value, weightInput.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      entries = outcome.entries;
      showLog();
      status.textContent = 'Entry added. Total volume ' + outcome.totalVolume + ' kg.';
      nameInput.value = '';
      setsInput.value = '';
      repsInput.value = '';
      weightInput.value = '';
      nameInput.focus();
    }

    function clearAll() {
      entries = [];
      nameInput.value = '';
      setsInput.value = '';
      repsInput.value = '';
      weightInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      nameInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#el-calc').addEventListener('click', addNow);
    root.querySelector('#el-clear').addEventListener('click', clearAll);
    root.querySelector('#el-example').addEventListener('click', function () {
      nameInput.value = 'Bench press';
      setsInput.value = '3';
      repsInput.value = '10';
      weightInput.value = '60';
      addNow();
    });
    root.querySelector('#el-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#el-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'exercise-log-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
