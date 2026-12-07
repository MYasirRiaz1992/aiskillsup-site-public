(function () {
  'use strict';

  var foodTable = [
    { name: 'Cooked chicken', fridge: '3 to 4 days', freezer: '2 to 4 months', fridgeDays: 4, freezerMonths: 4 },
    { name: 'Raw chicken', fridge: '1 to 2 days', freezer: '9 to 12 months', fridgeDays: 2, freezerMonths: 12 },
    { name: 'Cooked beef', fridge: '3 to 4 days', freezer: '2 to 3 months', fridgeDays: 4, freezerMonths: 3 },
    { name: 'Raw ground beef', fridge: '1 to 2 days', freezer: '3 to 4 months', fridgeDays: 2, freezerMonths: 4 },
    { name: 'Fresh fish', fridge: '1 to 2 days', freezer: '6 to 8 months', fridgeDays: 2, freezerMonths: 8 },
    { name: 'Cooked fish', fridge: '3 to 4 days', freezer: '2 to 3 months', fridgeDays: 4, freezerMonths: 3 },
    { name: 'Milk', fridge: '5 to 7 days', freezer: '3 months', fridgeDays: 7, freezerMonths: 3 },
    { name: 'Eggs in shell', fridge: '3 to 5 weeks', freezer: 'Do not freeze', fridgeDays: 35, freezerMonths: 0 },
    { name: 'Butter', fridge: '1 to 3 months', freezer: '6 to 9 months', fridgeDays: 90, freezerMonths: 9 },
    { name: 'Hard cheese', fridge: '3 to 4 weeks', freezer: '6 months', fridgeDays: 28, freezerMonths: 6 },
    { name: 'Bread', fridge: '5 to 7 days', freezer: '3 months', fridgeDays: 7, freezerMonths: 3 },
    { name: 'Cooked rice', fridge: '4 to 5 days', freezer: '3 months', fridgeDays: 5, freezerMonths: 3 },
    { name: 'Cooked pasta', fridge: '3 to 5 days', freezer: '2 months', fridgeDays: 5, freezerMonths: 2 },
    { name: 'Leftovers', fridge: '3 to 4 days', freezer: '2 to 3 months', fridgeDays: 4, freezerMonths: 3 },
    { name: 'Deli meat', fridge: '3 to 5 days', freezer: '1 to 2 months', fridgeDays: 5, freezerMonths: 2 },
    { name: 'Raw bacon', fridge: '7 days', freezer: '1 month', fridgeDays: 7, freezerMonths: 1 },
    { name: 'Yogurt', fridge: '1 to 2 weeks', freezer: '1 to 2 months', fridgeDays: 14, freezerMonths: 2 },
    { name: 'Cooked pizza', fridge: '3 to 4 days', freezer: '1 to 2 months', fridgeDays: 4, freezerMonths: 2 },
    { name: 'Fresh vegetables', fridge: '3 to 7 days', freezer: '8 to 12 months', fridgeDays: 7, freezerMonths: 12 },
    { name: 'Fresh fruit', fridge: '3 to 7 days', freezer: '8 to 12 months', fridgeDays: 7, freezerMonths: 12 },
    { name: 'Soup', fridge: '3 to 4 days', freezer: '2 to 3 months', fridgeDays: 4, freezerMonths: 3 }
  ];

  function lookupFood(query) {
    if (query === undefined || query === null) {
      throw new Error('Food is empty. Pick a food from the list.');
    }
    var text = String(query).trim().toLowerCase();
    if (text === '') {
      throw new Error('Food is empty. Pick a food from the list.');
    }
    var i;
    var entry;
    for (i = 0; i < foodTable.length; i++) {
      if (foodTable[i].name.toLowerCase() === text) {
        return foodTable[i];
      }
    }
    for (i = 0; i < foodTable.length; i++) {
      entry = foodTable[i];
      if (entry.name.toLowerCase().indexOf(text) !== -1) {
        return entry;
      }
    }
    throw new Error('That food is not in the list. Pick a food from the list.');
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Food storage time for ' + outcome.name);
    lines.push('Fridge: ' + outcome.fridge);
    lines.push('Freezer: ' + outcome.freezer);
    lines.push('These times are general guidance. Food that smells or looks off should be thrown away, even if it is still inside the listed time.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Fridge days (longest)', num: outcome.fridgeDays },
      { label: 'Freezer months (longest)', num: outcome.freezerMonths }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lookupFood: lookupFood, resultText: resultText, chartRows: chartRows, foodTable: foodTable };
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
      row.setAttribute('class', 'fs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fs-chart-bar');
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

  function renderTable(tableEl) {
    var table = document.createElement('table');
    var headRow = document.createElement('tr');
    var foodHead = document.createElement('th');
    foodHead.textContent = 'Food';
    var fridgeHead = document.createElement('th');
    fridgeHead.textContent = 'Fridge';
    var freezerHead = document.createElement('th');
    freezerHead.textContent = 'Freezer';
    headRow.appendChild(foodHead);
    headRow.appendChild(fridgeHead);
    headRow.appendChild(freezerHead);
    table.appendChild(headRow);
    var i;
    var row;
    var foodCell;
    var fridgeCell;
    var freezerCell;
    for (i = 0; i < foodTable.length; i++) {
      row = document.createElement('tr');
      foodCell = document.createElement('td');
      foodCell.textContent = foodTable[i].name;
      fridgeCell = document.createElement('td');
      fridgeCell.textContent = foodTable[i].fridge;
      freezerCell = document.createElement('td');
      freezerCell.textContent = foodTable[i].freezer;
      row.appendChild(foodCell);
      row.appendChild(fridgeCell);
      row.appendChild(freezerCell);
      table.appendChild(row);
    }
    tableEl.textContent = '';
    tableEl.appendChild(table);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="food-storage-time-guide"]');
    if (!root) { return; }
    var foodInput = root.querySelector('#fs-food');
    var result = root.querySelector('#fs-result');
    var error = root.querySelector('#fs-error');
    var status = root.querySelector('#fs-status');
    var chart = root.querySelector('#fs-chart');
    var tableEl = root.querySelector('#fs-table');
    if (!result || !error || !status || !chart || !tableEl) { return; }
    var i;
    var option;
    for (i = 0; i < foodTable.length; i++) {
      option = document.createElement('option');
      option.textContent = foodTable[i].name;
      option.setAttribute('value', foodTable[i].name);
      foodInput.appendChild(option);
    }
    renderTable(tableEl);

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = lookupFood(foodInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Storage time found.';
    }

    function clearAll() {
      foodInput.selectedIndex = 0;
      foodInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#fs-calc').addEventListener('click', calcNow);
    root.querySelector('#fs-clear').addEventListener('click', clearAll);
    root.querySelector('#fs-example').addEventListener('click', function () {
      foodInput.value = 'Cooked chicken';
      calcNow();
    });
    root.querySelector('#fs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'food-storage-time-guide-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
