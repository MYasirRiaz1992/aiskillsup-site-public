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

function npvAtRate(cost, flows, rate) {
  var pv = 0;
  for (var i = 0; i < flows.length; i++) {
    pv += flows[i] / Math.pow(1 + rate, i + 1);
  }
  return pv - cost;
}

function irr(cost, flows) {
  if (typeof cost !== 'number' || isNaN(cost) || !isFinite(cost) || cost <= 0) { throw new Error('Initial cost must be more than zero.'); }
  if (!Array.isArray(flows) || flows.length === 0) { throw new Error('Enter at least one cash flow.'); }
  for (var i = 0; i < flows.length; i++) {
    if (typeof flows[i] !== 'number' || isNaN(flows[i]) || !isFinite(flows[i])) { throw new Error('Cash flows must be numbers separated by commas.'); }
  }
  var lo = -0.9;
  var hi = 10;
  if (npvAtRate(cost, flows, lo) <= 0 || npvAtRate(cost, flows, hi) >= 0) { throw new Error('No rate of return found for these cash flows.'); }
  for (var j = 0; j < 200; j++) {
    var mid = (lo + hi) / 2;
    if (npvAtRate(cost, flows, mid) > 0) { lo = mid; } else { hi = mid; }
  }
  return (lo + hi) / 2 * 100;
}

function resultText(cost, flows) {
  var value = irr(cost, flows);
  return 'IRR ' + formatPlain(value, 2) + ' percent a year.';
}

function toolVisual(cost, flows) {
  var value;
  try { value = irr(cost, flows); } catch (e) { return null; }
  var maxFlow = 0;
  flows.forEach(function (v) { if (v > maxFlow) { maxFlow = v; } });
  var bars = flows.map(function (v, i) {
    return { label: 'Year ' + (i + 1) + ' cash flow: ' + formatMoney(v), value: v, width: maxFlow === 0 ? 0 : v / maxFlow * 100 };
  });
  return { text: 'IRR ' + formatPlain(value, 2) + ' percent a year.', bars: bars };
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { irr, npvAtRate, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="irr-calculator"]');
    if (!root) { return; }
    var el_cost = root.querySelector('#irr-cost');
    var el_flows = root.querySelector('#irr-flows');
    var result = root.querySelector('#irr-result');
    var error = root.querySelector('#irr-error');
    var status = root.querySelector('#irr-status');
    var visualEmpty = root.querySelector('#irr-visual-empty');
    var visualContent = root.querySelector('#irr-visual-content');
    var visualText = root.querySelector('#irr-visual-text');
    var visualBars = root.querySelector('#irr-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_cost || !el_flows) { return; }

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
        track.setAttribute('class', 'irr-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'irr-visual-fill');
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

    root.querySelector('#irr-calculate').addEventListener('click', calculateNow);
    root.querySelector('#irr-clear').addEventListener('click', clearAll);

    root.querySelector('#irr-example').addEventListener('click', function () {
      el_cost.value = '1000';
      el_flows.value = '400, 400, 400';
      calculateNow();
    });
    root.querySelector('#irr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#irr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'irr-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
