(function () {
  'use strict';

  function round2(num) {
    var out = Math.round(num * 100) / 100;
    return out === 0 ? 0 : out;
  }

  function checkPositive(value, name) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + name + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(name + ' must be a number.');
    }
    if (num < 0) {
      throw new Error(name + ' must be zero or more.');
    }
    return num;
  }

  function simpleInterest(principal, rate, years) {
    var p = checkPositive(principal, 'the principal');
    var r = checkPositive(rate, 'the rate');
    var t = checkPositive(years, 'the years');
    return round2(p * r * t / 100);
  }

  function compoundAmount(principal, rate, years, freq) {
    var p = checkPositive(principal, 'the principal');
    var r = checkPositive(rate, 'the rate');
    var t = checkPositive(years, 'the years');
    var f = Number(freq);
    if (isNaN(f) || (f !== 1 && f !== 2 && f !== 4 && f !== 12)) {
      throw new Error('Choose a compounding frequency first.');
    }
    return round2(p * Math.pow(1 + r / 100 / f, f * t));
  }

  function compoundInterest(principal, rate, years, freq) {
    var p = checkPositive(principal, 'the principal');
    var amount = compoundAmount(p, rate, years, freq);
    return round2(amount - p);
  }

  function growthRows(principal, rate, years, type, freq) {
    var p = checkPositive(principal, 'the principal');
    var r = checkPositive(rate, 'the rate');
    var t = checkPositive(years, 'the years');
    var wholeYears = Math.floor(t);
    if (wholeYears < 1) {
      throw new Error('Enter at least 1 year to see the yearly growth table.');
    }
    if (wholeYears > 30) {
      throw new Error('Enter 30 years or fewer for the yearly growth table.');
    }
    var rows = [];
    for (var y = 1; y <= wholeYears; y++) {
      var amount;
      if (type === 'compound') {
        amount = compoundAmount(p, r, y, freq);
      } else {
        amount = round2(p + p * r * y / 100);
      }
      rows.push({ year: y, amount: amount, interest: round2(amount - p) });
    }
    return rows;
  }

  function interestResult(principal, rate, years, type, freq) {
    var p = checkPositive(principal, 'the principal');
    var interest;
    var amount;
    if (type === 'compound') {
      interest = compoundInterest(p, rate, years, freq);
      amount = compoundAmount(p, rate, years, freq);
    } else if (type === 'simple') {
      interest = simpleInterest(p, rate, years);
      amount = round2(p + interest);
    } else {
      throw new Error('Choose an interest type first.');
    }
    var rows = growthRows(p, rate, years, type, freq);
    return { principal: p, interest: interest, amount: amount, type: type, rows: rows };
  }

  function interestResultText(principal, rate, years, type, freq) {
    var data = interestResult(principal, rate, years, type, freq);
    var kind = type === 'compound' ? 'Compound interest' : 'Simple interest';
    return kind + ': principal ' + data.principal + ', interest ' + data.interest + ', final amount ' + data.amount + '.';
  }

  function interestVisual(principal, rate, years, type, freq) {
    var data;
    try { data = interestResult(principal, rate, years, type, freq); } catch (e) { return null; }
    return {
      text: 'Principal: ' + data.principal + '. Interest: ' + data.interest + '. Final amount: ' + data.amount + '.',
      rows: data.rows
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { simpleInterest: simpleInterest, compoundAmount: compoundAmount, compoundInterest: compoundInterest, growthRows: growthRows, interestResult: interestResult, interestResultText: interestResultText, interestVisual: interestVisual };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="simple-compound-interest-engine-future"]');
    if (!root) { return; }
    var principalInput = root.querySelector('#ci-principal');
    var rateInput = root.querySelector('#ci-rate');
    var yearsInput = root.querySelector('#ci-years');
    var typeInput = root.querySelector('#ci-type');
    var freqInput = root.querySelector('#ci-freq');
    var result = root.querySelector('#ci-result');
    var error = root.querySelector('#ci-error');
    var status = root.querySelector('#ci-status');
    var visualEmpty = root.querySelector('#ci-visual-empty');
    var visualContent = root.querySelector('#ci-visual-content');
    var visualText = root.querySelector('#ci-visual-text');
    var visualBody = root.querySelector('#ci-visual-body');
    if (!principalInput || !rateInput || !yearsInput || !typeInput || !freqInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBody) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBody.firstChild) { visualBody.removeChild(visualBody.firstChild); }
      data.rows.forEach(function (row) {
        var tr = document.createElement('tr');
        var yearCell = document.createElement('td');
        yearCell.textContent = String(row.year);
        tr.appendChild(yearCell);
        var amountCell = document.createElement('td');
        amountCell.textContent = String(row.amount);
        tr.appendChild(amountCell);
        var interestCell = document.createElement('td');
        interestCell.textContent = String(row.interest);
        tr.appendChild(interestCell);
        visualBody.appendChild(tr);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = interestResultText(principalInput.value, rateInput.value, yearsInput.value, typeInput.value, freqInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(interestVisual(principalInput.value, rateInput.value, yearsInput.value, typeInput.value, freqInput.value));
    }

    function clearAll() {
      principalInput.value = '';
      rateInput.value = '';
      yearsInput.value = '';
      typeInput.value = 'simple';
      freqInput.value = '1';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      principalInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [principalInput, rateInput, yearsInput, typeInput, freqInput].forEach(bindKeys);

    root.querySelector('#ci-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ci-clear').addEventListener('click', clearAll);
    root.querySelector('#ci-example').addEventListener('click', function () {
      principalInput.value = '1000';
      rateInput.value = '5';
      yearsInput.value = '3';
      typeInput.value = 'simple';
      freqInput.value = '1';
      calculateNow();
    });
    root.querySelector('#ci-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ci-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'simple-compound-interest-engine-future-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
