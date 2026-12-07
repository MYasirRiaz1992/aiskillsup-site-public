(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function checkAmount(value, label) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0) {
      throw new Error(label + ' must be zero or more.');
    }
  }

  // Net worth is total assets minus total liabilities.
  function netWorth(cash, investments, property, otherAssets, debts, loans, cards) {
    checkAmount(cash, 'Cash');
    checkAmount(investments, 'Investments');
    checkAmount(property, 'Property value');
    checkAmount(otherAssets, 'Other assets');
    checkAmount(debts, 'Debts');
    checkAmount(loans, 'Loans');
    checkAmount(cards, 'Credit card balances');
    var totalAssets = cash + investments + property + otherAssets;
    var totalLiabilities = debts + loans + cards;
    return { totalAssets: totalAssets, totalLiabilities: totalLiabilities, netWorth: totalAssets - totalLiabilities };
  }

  function resultText(cash, investments, property, otherAssets, debts, loans, cards) {
    var out = netWorth(cash, investments, property, otherAssets, debts, loans, cards);
    return 'Total assets ' + formatMoney(out.totalAssets) + ', total liabilities ' + formatMoney(out.totalLiabilities) + ', net worth ' + formatMoney(out.netWorth) + '.';
  }

  function toolVisual(cash, investments, property, otherAssets, debts, loans, cards) {
    var out;
    try { out = netWorth(cash, investments, property, otherAssets, debts, loans, cards); } catch (e) { return null; }
    var max = out.totalAssets;
    if (out.totalLiabilities > max) { max = out.totalLiabilities; }
    if (max <= 0) { return null; }
    var netWidth = out.netWorth > 0 ? out.netWorth / max * 100 : 0;
    var bars = [];
    bars.push({ label: 'Total assets: ' + formatMoney(out.totalAssets), value: out.totalAssets, width: out.totalAssets / max * 100 });
    bars.push({ label: 'Total liabilities: ' + formatMoney(out.totalLiabilities), value: out.totalLiabilities, width: out.totalLiabilities / max * 100 });
    bars.push({ label: 'Net worth: ' + formatMoney(out.netWorth), value: out.netWorth, width: netWidth });
    return {
      bars: bars,
      text: 'Total assets ' + formatMoney(out.totalAssets) + ', total liabilities ' + formatMoney(out.totalLiabilities) + ', net worth ' + formatMoney(out.netWorth) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, netWorth: netWorth, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="net-worth-calculator"]');
    if (!root) { return; }
    var cashInput = root.querySelector('#nw-cash');
    var investmentsInput = root.querySelector('#nw-investments');
    var propertyInput = root.querySelector('#nw-property');
    var otherInput = root.querySelector('#nw-other');
    var debtsInput = root.querySelector('#nw-debts');
    var loansInput = root.querySelector('#nw-loans');
    var cardsInput = root.querySelector('#nw-cards');
    var inputs = [cashInput, investmentsInput, propertyInput, otherInput, debtsInput, loansInput, cardsInput];
    var result = root.querySelector('#nw-result');
    var error = root.querySelector('#nw-error');
    var status = root.querySelector('#nw-status');
    var visualEmpty = root.querySelector('#nw-visual-empty');
    var visualContent = root.querySelector('#nw-visual-content');
    var visualText = root.querySelector('#nw-visual-text');
    var visualBars = root.querySelector('#nw-visual-bars');
    if (!cashInput || !investmentsInput || !propertyInput || !otherInput || !debtsInput || !loansInput || !cardsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'nw-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'nw-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readInputs() {
      var values = [];
      var labels = ['Cash', 'Investments', 'Property value', 'Other assets', 'Debts', 'Loans', 'Credit card balances'];
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === '') {
          error.textContent = 'Enter ' + labels[i] + ' first. Use 0 when it does not apply.';
          result.textContent = '';
          renderVisual(null);
          return null;
        }
        var value = Number(inputs[i].value);
        if (isNaN(value) || !isFinite(value) || value < 0) {
          error.textContent = labels[i] + ' must be zero or more.';
          result.textContent = '';
          renderVisual(null);
          return null;
        }
        values.push(value);
      }
      return values;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values = readInputs();
      if (!values) { return; }
      var text;
      try { text = resultText(values[0], values[1], values[2], values[3], values[4], values[5], values[6]); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(values[0], values[1], values[2], values[3], values[4], values[5], values[6]));
    }

    function clearAll() {
      for (var i = 0; i < inputs.length; i++) { inputs[i].value = ''; }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      cashInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    for (var j = 0; j < inputs.length; j++) { bindKeys(inputs[j]); }

    root.querySelector('#nw-calculate').addEventListener('click', calculateNow);
    root.querySelector('#nw-clear').addEventListener('click', clearAll);
    root.querySelector('#nw-example').addEventListener('click', function () {
      cashInput.value = '10000';
      investmentsInput.value = '20000';
      propertyInput.value = '20000';
      otherInput.value = '0';
      debtsInput.value = '10000';
      loansInput.value = '5000';
      cardsInput.value = '5000';
      calculateNow();
    });
    root.querySelector('#nw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#nw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'net-worth-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
