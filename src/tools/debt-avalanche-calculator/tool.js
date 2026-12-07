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

function validateDebt(balance, rate) {
  if (typeof balance !== 'number' || isNaN(balance) || !isFinite(balance) || balance <= 0) { throw new Error('Each debt balance must be more than zero.'); }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Each interest rate must be zero or more.'); }
}

function debtPlan(b1, r1, b2, r2, b3, r3, payment, smallestFirst) {
  validateDebt(b1, r1);
  validateDebt(b2, r2);
  validateDebt(b3, r3);
  if (typeof payment !== 'number' || isNaN(payment) || !isFinite(payment) || payment <= 0) { throw new Error('Monthly payment must be more than zero.'); }
  var debts = [
    { name: 'Debt 1', balance: b1, rate: r1, interest: 0 },
    { name: 'Debt 2', balance: b2, rate: r2, interest: 0 },
    { name: 'Debt 3', balance: b3, rate: r3, interest: 0 }
  ];
  var months = 0;
  var totalInterest = 0;
  var order = [];
  while (debts.some(function (d) { return d.balance > 0.005; }) && months < 1200) {
    months++;
    debts.forEach(function (d) {
      if (d.balance > 0) {
        var interest = d.balance * d.rate / 100 / 12;
        d.balance += interest;
        d.interest += interest;
        totalInterest += interest;
      }
    });
    var remaining = payment;
    debts.forEach(function (d) {
      if (d.balance > 0 && remaining > 0) {
        var pay = Math.min(25, d.balance, remaining);
        d.balance -= pay;
        remaining -= pay;
      }
    });
    var alive = debts.filter(function (d) { return d.balance > 0.005; });
    if (alive.length > 0 && remaining > 0) {
      var sorted = alive.slice().sort(function (a, b) {
        return smallestFirst ? a.balance - b.balance : b.rate - a.rate;
      });
      var target = sorted[0];
      var extra = Math.min(remaining, target.balance);
      target.balance -= extra;
      remaining -= extra;
    }
    debts.forEach(function (d) {
      if (d.balance <= 0.005 && order.indexOf(d.name) === -1) {
        d.balance = 0;
        order.push(d.name);
      }
    });
  }
  if (months >= 1200) { throw new Error('The payment is too small to pay off these debts. Raise the monthly payment.'); }
  var totalPaid = b1 + b2 + b3 + totalInterest;
  return { months: months, totalInterest: totalInterest, totalPaid: totalPaid, order: order, perDebt: debts };
}

function avalanchePlan(b1, r1, b2, r2, b3, r3, payment) {
  return debtPlan(b1, r1, b2, r2, b3, r3, payment, false);
}

function resultText(b1, r1, b2, r2, b3, r3, payment) {
  var plan = avalanchePlan(b1, r1, b2, r2, b3, r3, payment);
  return 'Debt free in ' + plan.months + ' months. Total interest ' + formatMoney(plan.totalInterest) + '. Payoff order: ' + plan.order.join(', ') + '.';
}

function toolVisual(b1, r1, b2, r2, b3, r3, payment) {
  var plan;
  try { plan = avalanchePlan(b1, r1, b2, r2, b3, r3, payment); } catch (e) { return null; }
  var maxInterest = 0;
  plan.perDebt.forEach(function (d) { if (d.interest > maxInterest) { maxInterest = d.interest; } });
  var bars = plan.perDebt.map(function (d) {
    return { label: d.name + ' interest: ' + formatMoney(d.interest), value: d.interest, width: maxInterest === 0 ? 0 : d.interest / maxInterest * 100 };
  });
  return { text: 'Debt free in ' + plan.months + ' months. Total interest ' + formatMoney(plan.totalInterest) + '.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { avalanchePlan, debtPlan, resultText, toolVisual, formatMoney };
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
    var root = document.querySelector('[data-tool-shell="debt-avalanche-calculator"]');
    if (!root) { return; }
    var el_b1 = root.querySelector('#dav-b1');
    var el_r1 = root.querySelector('#dav-r1');
    var el_b2 = root.querySelector('#dav-b2');
    var el_r2 = root.querySelector('#dav-r2');
    var el_b3 = root.querySelector('#dav-b3');
    var el_r3 = root.querySelector('#dav-r3');
    var el_payment = root.querySelector('#dav-payment');
    var result = root.querySelector('#dav-result');
    var error = root.querySelector('#dav-error');
    var status = root.querySelector('#dav-status');
    var visualEmpty = root.querySelector('#dav-visual-empty');
    var visualContent = root.querySelector('#dav-visual-content');
    var visualText = root.querySelector('#dav-visual-text');
    var visualBars = root.querySelector('#dav-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_b1 || !el_r1 || !el_b2 || !el_r2 || !el_b3 || !el_r3 || !el_payment) { return; }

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
        track.setAttribute('class', 'dav-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dav-visual-fill');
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
      if (el_b1.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_b1.value));
      if (el_r1.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_r1.value));
      if (el_b2.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_b2.value));
      if (el_r2.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_r2.value));
      if (el_b3.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_b3.value));
      if (el_r3.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_r3.value));
      if (el_payment.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_payment.value));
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
      el_b1.value = '';
      el_r1.value = '';
      el_b2.value = '';
      el_r2.value = '';
      el_b3.value = '';
      el_r3.value = '';
      el_payment.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_b1.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_b1);
    bindKeys(el_r1);
    bindKeys(el_b2);
    bindKeys(el_r2);
    bindKeys(el_b3);
    bindKeys(el_r3);
    bindKeys(el_payment);

    root.querySelector('#dav-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dav-clear').addEventListener('click', clearAll);

    root.querySelector('#dav-example').addEventListener('click', function () {
      el_b1.value = '500';
      el_r1.value = '18';
      el_b2.value = '1000';
      el_r2.value = '12';
      el_b3.value = '2000';
      el_r3.value = '8';
      el_payment.value = '300';
      calculateNow();
    });
    root.querySelector('#dav-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dav-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'debt-avalanche-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
