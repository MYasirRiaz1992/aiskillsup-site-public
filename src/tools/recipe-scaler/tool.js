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

  function calcRecipeScaler(originalText, desiredText, amountText) {
    var original = parseNum(originalText, 'Original servings');
    var desired = parseNum(desiredText, 'Desired servings');
    var amount = parseNum(amountText, 'Amount');
    var factor = desired / original;
    var scaled = amount * factor;
    return { original: original, desired: desired, amount: amount, factor: factor, scaled: scaled };
  }

  function calcScaledList(originalText, desiredText, amounts) {
    var original = parseNum(originalText, 'Original servings');
    var desired = parseNum(desiredText, 'Desired servings');
    var factor = desired / original;
    var out = [];
    var i;
    for (i = 0; i < amounts.length; i++) {
      out.push(amounts[i] * factor);
    }
    return { original: original, desired: desired, factor: factor, scaledList: out };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Recipe scaler');
    lines.push('Original servings: ' + outcome.original);
    lines.push('Desired servings: ' + outcome.desired);
    lines.push('Scale factor: ' + outcome.factor.toFixed(2));
    lines.push('Original amount: ' + outcome.amount + ' g');
    lines.push('Scaled amount: ' + outcome.scaled.toFixed(2) + ' g');
    lines.push('Every amount in the recipe is multiplied by the same scale factor.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Original amount in grams', num: outcome.amount },
      { label: 'Scaled amount in grams', num: outcome.scaled }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRecipeScaler: calcRecipeScaler, calcScaledList: calcScaledList, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'rs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rs-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="recipe-scaler"]');
    if (!root) { return; }
    var originalInput = root.querySelector('#rs-original');
    var desiredInput = root.querySelector('#rs-desired');
    var flourInput = root.querySelector('#rs-flour');
    var sugarInput = root.querySelector('#rs-sugar');
    var butterInput = root.querySelector('#rs-butter');
    var result = root.querySelector('#rs-result');
    var error = root.querySelector('#rs-error');
    var status = root.querySelector('#rs-status');
    var chart = root.querySelector('#rs-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      var listOutcome;
      try {
        outcome = calcRecipeScaler(originalInput.value, desiredInput.value, flourInput.value);
        listOutcome = calcScaledList(originalInput.value, desiredInput.value, [parseNum(flourInput.value, 'Flour in grams'), parseNum(sugarInput.value, 'Sugar in grams'), parseNum(butterInput.value, 'Butter in grams')]);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      var text = resultText(outcome);
      text += '\nSugar scaled: ' + listOutcome.scaledList[1].toFixed(2) + ' g';
      text += '\nButter scaled: ' + listOutcome.scaledList[2].toFixed(2) + ' g';
      result.textContent = text;
      renderChart(chart, outcome);
      status.textContent = 'Recipe scaled.';
    }

    function clearAll() {
      originalInput.value = '';
      desiredInput.value = '';
      flourInput.value = '';
      sugarInput.value = '';
      butterInput.value = '';
      originalInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#rs-calc').addEventListener('click', calcNow);
    root.querySelector('#rs-clear').addEventListener('click', clearAll);
    root.querySelector('#rs-example').addEventListener('click', function () {
      originalInput.value = '4';
      desiredInput.value = '8';
      flourInput.value = '200';
      sugarInput.value = '100';
      butterInput.value = '50';
      calcNow();
    });
    root.querySelector('#rs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'recipe-scaler-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
