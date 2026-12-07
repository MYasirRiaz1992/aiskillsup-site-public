(function () {
  'use strict';

  function formatMoney(amount) {
    var rounded = Math.round(amount * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function billSplit(bill, tipPercent, people) {
    if (typeof bill !== 'number' || isNaN(bill) || !isFinite(bill) || bill <= 0) {
      throw new Error('The bill total must be more than zero.');
    }
    if (typeof tipPercent !== 'number' || isNaN(tipPercent) || !isFinite(tipPercent) || tipPercent < 0) {
      throw new Error('The tip percent must be zero or more.');
    }
    if (typeof people !== 'number' || isNaN(people) || !isFinite(people) || people < 1 || Math.floor(people) !== people) {
      throw new Error('The number of people must be a whole number of 1 or more.');
    }
    var tipAmount = bill * tipPercent / 100;
    var total = bill + tipAmount;
    return {
      bill: bill,
      tipPercent: tipPercent,
      people: people,
      tipAmount: tipAmount,
      total: total,
      perPerson: total / people,
      billShare: bill / people,
      tipShare: tipAmount / people
    };
  }

  function billResultText(bill, tipPercent, people) {
    var out = billSplit(bill, tipPercent, people);
    return 'A bill of ' + formatMoney(out.bill) + ' with a ' + out.tipPercent + ' percent tip is ' + formatMoney(out.total) + ' in total. Split by ' + out.people + ' people, each person pays ' + formatMoney(out.perPerson) + ' (' + formatMoney(out.billShare) + ' for the bill and ' + formatMoney(out.tipShare) + ' for the tip).';
  }

  function billVisual(bill, tipPercent, people) {
    var out;
    try { out = billSplit(bill, tipPercent, people); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Bill share per person: ' + formatMoney(out.billShare), amount: out.billShare, width: out.perPerson === 0 ? 0 : out.billShare / out.perPerson * 100 });
    bars.push({ label: 'Tip share per person: ' + formatMoney(out.tipShare), amount: out.tipShare, width: out.perPerson === 0 ? 0 : out.tipShare / out.perPerson * 100 });
    bars.push({ label: 'Total per person: ' + formatMoney(out.perPerson), amount: out.perPerson, width: 100 });
    return { bars: bars, text: 'Each of the ' + out.people + ' people pays ' + formatMoney(out.perPerson) + ' in total.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, billSplit: billSplit, billResultText: billResultText, billVisual: billVisual };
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
    var root = document.querySelector('[data-tool-shell="bill-split-with-tip-calculator"]');
    if (!root) { return; }
    var billInput = root.querySelector('#bs-bill');
    var tipInput = root.querySelector('#bs-tip');
    var peopleInput = root.querySelector('#bs-people');
    var result = root.querySelector('#bs-result');
    var error = root.querySelector('#bs-error');
    var status = root.querySelector('#bs-status');
    var visualEmpty = root.querySelector('#bs-visual-empty');
    var visualContent = root.querySelector('#bs-visual-content');
    var visualText = root.querySelector('#bs-visual-text');
    var visualBars = root.querySelector('#bs-visual-bars');
    if (!billInput || !tipInput || !peopleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (billInput.value.trim() === '' || tipInput.value.trim() === '' || peopleInput.value.trim() === '') {
        error.textContent = 'Enter the bill total, the tip percent and the number of people first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var bill = Number(billInput.value);
      var tip = Number(tipInput.value);
      var people = Number(peopleInput.value);
      var text;
      try { text = billResultText(bill, tip, people); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(billVisual(bill, tip, people));
    }

    function clearAll() {
      billInput.value = '';
      tipInput.value = '';
      peopleInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      billInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(billInput);
    bindKeys(tipInput);
    bindKeys(peopleInput);

    root.querySelector('#bs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bs-clear').addEventListener('click', clearAll);
    root.querySelector('#bs-example').addEventListener('click', function () {
      billInput.value = '100';
      tipInput.value = '20';
      peopleInput.value = '4';
      calculateNow();
    });
    root.querySelector('#bs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bill-split-with-tip-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
