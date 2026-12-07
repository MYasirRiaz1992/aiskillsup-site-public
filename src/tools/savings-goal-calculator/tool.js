(function () {
  'use strict';

function formatMoney(value) {
  var rounded = Math.round(value * 100) / 100;
  var parts = rounded.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function formatPlain(value, decimals) {
  var factor = Math.pow(10, decimals);
  var rounded = Math.round(value * factor) / factor;
  var parts = rounded.toFixed(decimals).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function checkNumber(value, message) {
  if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { throw new Error(message); }
}

function monthlyDeposit(goal, rate, years) {
  if (typeof goal !== 'number' || isNaN(goal) || !isFinite(goal) || goal <= 0) { throw new Error('Savings goal must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Interest rate must be zero or more.'); }
  if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) { throw new Error('Years must be more than zero.'); }
  var months = years * 12;
  if (rate === 0) { return goal / months; }
  var r = rate / 100 / 12;
  return goal * r / (Math.pow(1 + r, months) - 1);
}

function resultText(goal, rate, years) {
  var deposit = monthlyDeposit(goal, rate, years);
  var totalDeposits = deposit * years * 12;
  return 'Save ' + formatMoney(deposit) + ' a month for ' + years + ' years to reach ' + formatMoney(goal) + '. Total deposits ' + formatMoney(totalDeposits) + ', interest earned ' + formatMoney(goal - totalDeposits) + '.';
}

function toolVisual(goal, rate, years) {
  var deposit;
  try { deposit = monthlyDeposit(goal, rate, years); } catch (e) { return null; }
  var totalDeposits = deposit * years * 12;
  var interest = goal - totalDeposits;
  var maxValue = Math.max(totalDeposits, interest);
  return { text: 'Save ' + formatMoney(deposit) + ' a month for ' + years + ' years to reach ' + formatMoney(goal) + '.', bars: [
    { label: 'Total deposits: ' + formatMoney(totalDeposits), value: totalDeposits, width: maxValue === 0 ? 0 : totalDeposits / maxValue * 100 },
    { label: 'Interest earned: ' + formatMoney(interest), value: interest, width: maxValue === 0 ? 0 : interest / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { monthlyDeposit, resultText, toolVisual, formatMoney };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function parseList(text) {
    var parts = text.split(',');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item === '') { continue; }
      var num = Number(item);
      if (isNaN(num) || !isFinite(num)) { throw new Error('Cash flows must be numbers separated by commas.'); }
      out.push(num);
    }
    if (out.length === 0) { throw new Error('Enter at least one cash flow.'); }
    return out;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="savings-goal-calculator"]');
    if (!root) { return; }
    var el_goal = root.querySelector('#sg-goal');
    var el_rate = root.querySelector('#sg-rate');
    var el_years = root.querySelector('#sg-years');
    var result = root.querySelector('#sg-result');
    var error = root.querySelector('#sg-error');
    var status = root.querySelector('#sg-status');
    var visualEmpty = root.querySelector('#sg-visual-empty');
    var visualContent = root.querySelector('#sg-visual-content');
    var visualText = root.querySelector('#sg-visual-text');
    var visualBars = root.querySelector('#sg-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_goal || !el_rate || !el_years) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'sg-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sg-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values = [];
      if (el_goal.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_goal.value));
      if (el_rate.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_rate.value));
      if (el_years.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_years.value));
      var text;
      var visualData;
      try {
        text = resultText.apply(null, values);
        visualData = toolVisual.apply(null, values);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(visualData);
    }

    function clearAll() {
      el_goal.value = '';
      el_rate.value = '';
      el_years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_goal.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_goal);
    bindKeys(el_rate);
    bindKeys(el_years);

    root.querySelector('#sg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sg-clear').addEventListener('click', clearAll);

    root.querySelector('#sg-example').addEventListener('click', function () {
      el_goal.value = '10000';
      el_rate.value = '4';
      el_years.value = '5';
      calculateNow();
    });
    root.querySelector('#sg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'savings-goal-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
