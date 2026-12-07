(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseEntries(text) {
    var entries = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var rest;
    var amount;
    var side;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each entry line needs the form name=amount side, for example cash=20000 debit.');
      }
      name = line.slice(0, pos).trim();
      rest = line.slice(pos + 1).trim().split(/\s+/);
      if (rest.length < 2) {
        throw new Error('Each entry line needs a side, debit or credit, after the amount.');
      }
      amount = Number(rest[0]);
      side = rest[1].toLowerCase();
      if (name === '') {
        throw new Error('Each entry line needs a name before the equals sign.');
      }
      if (isNaN(amount) || amount < 0) {
        throw new Error('Each entry amount must be a number of zero or more.');
      }
      if (side !== 'debit' && side !== 'credit') {
        throw new Error('Each entry side must be debit or credit.');
      }
      entries.push({ name: name, amount: amount, side: side });
    }
    return entries;
  }

  function buildLedger(entriesText) {
    var entries = parseEntries(entriesText);
    if (entries.length === 0) {
      throw new Error('Type at least one journal entry.');
    }
    var accounts = {};
    var order = [];
    var i;
    var entry;
    var account;
    var debitTotal = 0;
    var creditTotal = 0;
    for (i = 0; i < entries.length; i++) {
      entry = entries[i];
      if (!accounts[entry.name]) {
        accounts[entry.name] = { name: entry.name, debitTotal: 0, creditTotal: 0 };
        order.push(entry.name);
      }
      account = accounts[entry.name];
      if (entry.side === 'debit') {
        account.debitTotal = account.debitTotal + entry.amount;
        debitTotal = debitTotal + entry.amount;
      } else {
        account.creditTotal = account.creditTotal + entry.amount;
        creditTotal = creditTotal + entry.amount;
      }
    }
    var list = [];
    for (i = 0; i < order.length; i++) {
      account = accounts[order[i]];
      account.balance = account.debitTotal - account.creditTotal;
      list.push(account);
    }
    var difference = debitTotal - creditTotal;
    var balanced = Math.abs(difference) < 0.01;
    return { accounts: list, debitTotal: debitTotal, creditTotal: creditTotal, difference: difference, balanced: balanced };
  }

  function ledgerText(outcome) {
    var lines = [];
    var i;
    var account;
    lines.push('General Ledger');
    for (i = 0; i < outcome.accounts.length; i++) {
      account = outcome.accounts[i];
      lines.push(account.name + ': debits ' + money(account.debitTotal) + ', credits ' + money(account.creditTotal) + ', balance ' + money(account.balance));
    }
    lines.push('Total debits: ' + money(outcome.debitTotal));
    lines.push('Total credits: ' + money(outcome.creditTotal));
    if (outcome.balanced) {
      lines.push('The ledger balances. Total debits equal total credits.');
    } else {
      lines.push('The ledger does NOT balance. The difference is ' + money(Math.abs(outcome.difference)) + '.');
      if (outcome.difference > 0) {
        lines.push('Debits are higher than credits by ' + money(outcome.difference) + '. Check for a missing credit entry or a mistyped debit amount.');
      } else {
        lines.push('Credits are higher than debits by ' + money(Math.abs(outcome.difference)) + '. Check for a missing debit entry or a mistyped credit amount.');
      }
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseEntries: parseEntries, buildLedger: buildLedger, ledgerText: ledgerText, money: money };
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
      row.setAttribute('class', 'gl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="general-ledger-template"]');
    if (!root) { return; }
    var entries = root.querySelector('#gl-entries');
    var result = root.querySelector('#gl-result');
    var error = root.querySelector('#gl-error');
    var status = root.querySelector('#gl-status');
    var chart = root.querySelector('#gl-chart');
    if (!entries || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildLedger(entries.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = ledgerText(outcome);
      renderChart(chart, [
        { label: 'Total debits', num: outcome.debitTotal, text: money(outcome.debitTotal) },
        { label: 'Total credits', num: outcome.creditTotal, text: money(outcome.creditTotal) }
      ]);
      status.textContent = outcome.balanced ? 'The ledger balances.' : 'The ledger does not balance. See the difference in the result.';
    }

    function clearAll() {
      entries.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      entries.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gl-calc').addEventListener('click', calcNow);
    root.querySelector('#gl-clear').addEventListener('click', clearAll);
    root.querySelector('#gl-example').addEventListener('click', function () {
      entries.value = 'cash=20000 debit\ncapital=20000 credit';
      calcNow();
    });
    root.querySelector('#gl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'general-ledger-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
