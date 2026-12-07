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

function npvValue(cost, flows, rate) {
  if (typeof cost !== 'number' || isNaN(cost) || !isFinite(cost) || cost < 0) { throw new Error('Initial cost must be zero or more.'); }
  if (!Array.isArray(flows) || flows.length === 0) { throw new Error('Enter at least one cash flow.'); }
  for (var i = 0; i < flows.length; i++) {
    if (typeof flows[i] !== 'number' || isNaN(flows[i]) || !isFinite(flows[i])) { throw new Error('Cash flows must be numbers separated by commas.'); }
  }
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < 0) { throw new Error('Discount rate must be zero or more.'); }
  var pv = 0;
  for (var j = 0; j < flows.length; j++) {
    pv += flows[j] / Math.pow(1 + rate / 100, j + 1);
  }
  return pv - cost;
}

function discountedFlows(flows, rate) {
  var out = [];
  for (var i = 0; i < flows.length; i++) {
    out.push(flows[i] / Math.pow(1 + rate / 100, i + 1));
  }
  return out;
}

function resultText(cost, flows, rate) {
  var value = npvValue(cost, flows, rate);
  var verdict = value >= 0 ? 'The project adds value.' : 'The project destroys value.';
  return 'Net present value ' + formatMoney(value) + '. ' + verdict;
}

function toolVisual(cost, flows, rate) {
  var value;
  try { value = npvValue(cost, flows, rate); } catch (e) { return null; }
  var discounted = discountedFlows(flows, rate);
  var maxValue = 0;
  discounted.forEach(function (v) { if (v > maxValue) { maxValue = v; } });
  var bars = discounted.map(function (v, i) {
    return { label: 'Year ' + (i + 1) + ' discounted: ' + formatMoney(v), value: v, width: maxValue === 0 ? 0 : v / maxValue * 100 };
  });
  return { text: 'Net present value ' + formatMoney(value) + '.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { npvValue, discountedFlows, resultText, toolVisual, formatMoney };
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
    var root = document.querySelector('[data-tool-shell="net-present-value-calculator"]');
    if (!root) { return; }
    var el_cost = root.querySelector('#npv-cost');
    var el_flows = root.querySelector('#npv-flows');
    var el_rate = root.querySelector('#npv-rate');
    var result = root.querySelector('#npv-result');
    var error = root.querySelector('#npv-error');
    var status = root.querySelector('#npv-status');
    var visualEmpty = root.querySelector('#npv-visual-empty');
    var visualContent = root.querySelector('#npv-visual-content');
    var visualText = root.querySelector('#npv-visual-text');
    var visualBars = root.querySelector('#npv-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_cost || !el_flows || !el_rate) { return; }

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
        track.setAttribute('class', 'npv-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'npv-visual-fill');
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
      if (el_cost.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_cost.value));
      var v_flows = el_flows.value;
      if (v_flows.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      try { values.push(parseList(v_flows)); } catch (e) { error.textContent = e.message; result.textContent = ''; renderVisual(null); return; }
      if (el_rate.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_rate.value));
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
      el_cost.value = '';
      el_flows.value = '';
      el_rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_cost.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_cost);
    bindKeys(el_flows);
    bindKeys(el_rate);

    root.querySelector('#npv-calculate').addEventListener('click', calculateNow);
    root.querySelector('#npv-clear').addEventListener('click', clearAll);

    root.querySelector('#npv-example').addEventListener('click', function () {
      el_cost.value = '3000';
      el_flows.value = '1000, 1500, 2000';
      el_rate.value = '10';
      calculateNow();
    });
    root.querySelector('#npv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#npv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'net-present-value-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
