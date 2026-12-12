(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function parsePositiveNum(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (String(text || '').trim() === '' || isNaN(num) || num <= 0) {
      throw new Error('Type a number above zero for ' + label + '.');
    }
    return num;
  }

  function parsePriceNum(text) {
    var num = parseFloat(String(text || '').trim());
    if (String(text || '').trim() === '' || isNaN(num) || num < 0) {
      throw new Error('Type your price per kilowatt hour, zero or more, from your bill.');
    }
    return num;
  }

  function calculateEnergy(wattsText, hoursText, daysText, priceText) {
    var watts = parsePositiveNum(wattsText, 'appliance power in watts');
    var hours = parsePositiveNum(hoursText, 'hours used per day');
    var days = parsePositiveNum(daysText, 'days used per month');
    var price = parsePriceNum(priceText);
    if (hours > 24) {
      throw new Error('Hours used per day cannot be more than 24.');
    }
    if (days > 31) {
      throw new Error('Days used per month cannot be more than 31.');
    }
    var kwhMonth = watts * hours * days / 1000;
    var costMonth = kwhMonth * price;
    return {
      watts: watts,
      hours: hours,
      days: days,
      price: price,
      kwhMonth: round2(kwhMonth),
      costMonth: round2(costMonth),
      kwhYear: round2(kwhMonth * 12),
      costYear: round2(costMonth * 12)
    };
  }

  function energyText(wattsText, hoursText, daysText, priceText) {
    var outcome = calculateEnergy(wattsText, hoursText, daysText, priceText);
    var lines = [];
    lines.push('Appliance: ' + outcome.watts + ' watts, ' + outcome.hours + ' hours a day, ' + outcome.days + ' days a month.');
    lines.push('Energy per month: ' + outcome.kwhMonth + ' kilowatt hours. Monthly cost: ' + outcome.costMonth + '.');
    lines.push('Energy per year: ' + outcome.kwhYear + ' kilowatt hours. Yearly cost: ' + outcome.costYear + '.');
    lines.push('Cost uses your price of ' + outcome.price + ' per kilowatt hour.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateEnergy: calculateEnergy, energyText: energyText };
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
      row.setAttribute('class', 'he-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'he-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'he-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="home-energy-calculator"]');
    if (!root) { return; }
    var wattsInput = root.querySelector('#he-watts');
    var hoursInput = root.querySelector('#he-hours');
    var daysInput = root.querySelector('#he-days');
    var priceInput = root.querySelector('#he-price');
    var result = root.querySelector('#he-result');
    var error = root.querySelector('#he-error');
    var status = root.querySelector('#he-status');
    var chart = root.querySelector('#he-chart');
    if (!wattsInput || !hoursInput || !daysInput || !priceInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculateEnergy(wattsInput.value, hoursInput.value, daysInput.value, priceInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = energyText(wattsInput.value, hoursInput.value, daysInput.value, priceInput.value);
      renderChart(chart, [
        { label: 'Monthly kWh', num: outcome.kwhMonth, max: 500 },
        { label: 'Monthly cost', num: outcome.costMonth, max: 500 },
        { label: 'Yearly kWh', num: outcome.kwhYear, max: 6000 },
        { label: 'Yearly cost', num: outcome.costYear, max: 6000 }
      ]);
      status.textContent = 'Energy cost ready.';
    }

    function clearAll() {
      wattsInput.value = '';
      hoursInput.value = '';
      daysInput.value = '';
      priceInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      wattsInput.focus();
    }

    wattsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#he-calc').addEventListener('click', calcNow);
    root.querySelector('#he-clear').addEventListener('click', clearAll);
    root.querySelector('#he-example').addEventListener('click', function () {
      wattsInput.value = '1500';
      hoursInput.value = '2';
      daysInput.value = '30';
      priceInput.value = '0.30';
      calcNow();
    });
    root.querySelector('#he-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#he-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'home-energy-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
