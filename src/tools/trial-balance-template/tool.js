(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseAccounts(text) {
    var accounts = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var amount;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each account line needs the form name=amount, for example cash=20000.');
      }
      name = line.slice(0, pos).trim();
      amount = Number(line.slice(pos + 1).trim());
      if (name === '') {
        throw new Error('Each account line needs a name before the equals sign.');
      }
      if (isNaN(amount) || amount < 0) {
        throw new Error('Each account amount must be a number of zero or more.');
      }
      accounts.push({ name: name, amount: amount });
    }
    return accounts;
  }

  function sumAccounts(accounts) {
    var total = 0;
    var i;
    for (i = 0; i < accounts.length; i++) {
      total = total + accounts[i].amount;
    }
    return total;
  }

  function checkTrialBalance(debitText, creditText) {
    var debits = parseAccounts(debitText);
    var credits = parseAccounts(creditText);
    if (debits.length === 0) {
      throw new Error('Type at least one debit account.');
    }
    if (credits.length === 0) {
      throw new Error('Type at least one credit account.');
    }
    var debitTotal = sumAccounts(debits);
    var creditTotal = sumAccounts(credits);
    var difference = debitTotal - creditTotal;
    var balanced = Math.abs(difference) < 0.01;
    return { debits: debits, credits: credits, debitTotal: debitTotal, creditTotal: creditTotal, difference: difference, balanced: balanced };
  }

  function trialBalanceText(outcome) {
    var lines = [];
    var i;
    lines.push('Trial Balance');
    lines.push('Debits:');
    for (i = 0; i < outcome.debits.length; i++) {
      lines.push('  ' + outcome.debits[i].name + ': ' + money(outcome.debits[i].amount));
    }
    lines.push('Total debits: ' + money(outcome.debitTotal));
    lines.push('Credits:');
    for (i = 0; i < outcome.credits.length; i++) {
      lines.push('  ' + outcome.credits[i].name + ': ' + money(outcome.credits[i].amount));
    }
    lines.push('Total credits: ' + money(outcome.creditTotal));
    if (outcome.balanced) {
      lines.push('The trial balance balances. Total debits equal total credits.');
    } else {
      lines.push('The trial balance does NOT balance. The difference is ' + money(Math.abs(outcome.difference)) + '.');
      if (outcome.difference > 0) {
        lines.push('Debits are higher than credits by ' + money(outcome.difference) + '. Check for a missing credit entry or a mistyped debit amount.');
      } else {
        lines.push('Credits are higher than debits by ' + money(Math.abs(outcome.difference)) + '. Check for a missing debit entry or a mistyped credit amount.');
      }
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAccounts: parseAccounts, sumAccounts: sumAccounts, checkTrialBalance: checkTrialBalance, trialBalanceText: trialBalanceText, money: money };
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
    var rows = [
      { label: 'Total debits', num: outcome.debitTotal },
      { label: 'Total credits', num: outcome.creditTotal }
    ];
    var maxAmount = outcome.debitTotal;
    if (outcome.creditTotal > maxAmount) { maxAmount = outcome.creditTotal; }
    if (maxAmount <= 0) { maxAmount = 1; }
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'tb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tb-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = money(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="trial-balance-template"]');
    if (!root) { return; }
    var debits = root.querySelector('#tb-debits');
    var credits = root.querySelector('#tb-credits');
    var result = root.querySelector('#tb-result');
    var error = root.querySelector('#tb-error');
    var status = root.querySelector('#tb-status');
    var chart = root.querySelector('#tb-chart');
    if (!debits || !credits || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = checkTrialBalance(debits.value, credits.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = trialBalanceText(outcome);
      renderChart(chart, outcome);
      status.textContent = outcome.balanced ? 'The trial balance balances.' : 'The trial balance does not balance. See the difference in the result.';
    }

    function clearAll() {
      debits.value = '';
      credits.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      debits.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tb-calc').addEventListener('click', calcNow);
    root.querySelector('#tb-clear').addEventListener('click', clearAll);
    root.querySelector('#tb-example').addEventListener('click', function () {
      debits.value = 'cash=20000\nequipment=10000';
      credits.value = 'capital=30000';
      calcNow();
    });
    root.querySelector('#tb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'trial-balance-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
