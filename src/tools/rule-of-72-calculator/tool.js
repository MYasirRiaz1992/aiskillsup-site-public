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

function ruleOf72(rate) {
  if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate <= 0) { throw new Error('Interest rate must be more than zero.'); }
  var rule = 72 / rate;
  var exact = Math.log(2) / Math.log(1 + rate / 100);
  return { rule: rule, exact: exact };
}

function resultText(rate) {
  var out = ruleOf72(rate);
  return 'Money doubles in about ' + formatPlain(out.rule, 2) + ' years by the rule of 72, and in ' + formatPlain(out.exact, 2) + ' years by the exact calculation.';
}

function toolVisual(rate) {
  var out;
  try { out = ruleOf72(rate); } catch (e) { return null; }
  var maxValue = Math.max(out.rule, out.exact);
  return { text: 'Money doubles in about ' + formatPlain(out.rule, 2) + ' years by the rule of 72.', bars: [
    { label: 'Rule of 72: ' + formatPlain(out.rule, 2) + ' years', value: out.rule, width: maxValue === 0 ? 0 : out.rule / maxValue * 100 },
    { label: 'Exact doubling time: ' + formatPlain(out.exact, 2) + ' years', value: out.exact, width: maxValue === 0 ? 0 : out.exact / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ruleOf72, resultText, toolVisual, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="rule-of-72-calculator"]');
    if (!root) { return; }
    var el_rate = root.querySelector('#r72-rate');
    var result = root.querySelector('#r72-result');
    var error = root.querySelector('#r72-error');
    var status = root.querySelector('#r72-status');
    var visualEmpty = root.querySelector('#r72-visual-empty');
    var visualContent = root.querySelector('#r72-visual-content');
    var visualText = root.querySelector('#r72-visual-text');
    var visualBars = root.querySelector('#r72-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_rate) { return; }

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
        track.setAttribute('class', 'r72-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'r72-visual-fill');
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
      el_rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_rate.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_rate);

    root.querySelector('#r72-calculate').addEventListener('click', calculateNow);
    root.querySelector('#r72-clear').addEventListener('click', clearAll);

    root.querySelector('#r72-example').addEventListener('click', function () {
      el_rate.value = '8';
      calculateNow();
    });
    root.querySelector('#r72-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#r72-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'rule-of-72-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
