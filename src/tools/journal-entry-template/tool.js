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

  function checkJournalEntry(debitText, creditText) {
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

  function journalText(outcome) {
    var lines = [];
    var i;
    lines.push('Journal Entry');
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
      lines.push('The journal entry balances. Total debits equal total credits.');
    } else {
      lines.push('The journal entry does NOT balance. The difference is ' + money(Math.abs(outcome.difference)) + '.');
      if (outcome.difference > 0) {
        lines.push('Debits are higher than credits by ' + money(outcome.difference) + '. Check for a missing credit entry or a mistyped debit amount.');
      } else {
        lines.push('Credits are higher than debits by ' + money(Math.abs(outcome.difference)) + '. Check for a missing debit entry or a mistyped credit amount.');
      }
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAccounts: parseAccounts, sumAccounts: sumAccounts, checkJournalEntry: checkJournalEntry, journalText: journalText, money: money };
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
    var maxAmount = 0;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'je-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'je-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'je-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].text;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="journal-entry-template"]');
    if (!root) { return; }
    var debits = root.querySelector('#je-debits');
    var credits = root.querySelector('#je-credits');
    var result = root.querySelector('#je-result');
    var error = root.querySelector('#je-error');
    var status = root.querySelector('#je-status');
    var chart = root.querySelector('#je-chart');
    if (!debits || !credits || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = checkJournalEntry(debits.value, credits.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = journalText(outcome);
      renderChart(chart, [
        { label: 'Total debits', num: outcome.debitTotal, text: money(outcome.debitTotal) },
        { label: 'Total credits', num: outcome.creditTotal, text: money(outcome.creditTotal) }
      ]);
      status.textContent = outcome.balanced ? 'The journal entry balances.' : 'The journal entry does not balance. See the difference in the result.';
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

    root.querySelector('#je-calc').addEventListener('click', calcNow);
    root.querySelector('#je-clear').addEventListener('click', clearAll);
    root.querySelector('#je-example').addEventListener('click', function () {
      debits.value = 'cash=50000';
      credits.value = 'capital=50000';
      calcNow();
    });
    root.querySelector('#je-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#je-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'journal-entry-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
