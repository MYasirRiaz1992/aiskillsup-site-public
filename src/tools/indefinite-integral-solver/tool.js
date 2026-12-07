(function () {
  'use strict';

  function formatNumber(num) {
    if (num === Math.round(num)) { return String(Math.round(num)); }
    return String(Math.round(num * 10000) / 10000);
  }

  function powerAntiderivative(n) {
    if (n === -1) { return 'ln|x| + C'; }
    if (n === 0) { return 'x + C'; }
    if (n === -2) { return '-1 / x + C'; }
    var next = n + 1;
    if (next === 1) { return 'x + C'; }
    return 'x^' + formatNumber(next) + ' / ' + formatNumber(next) + ' + C';
  }

  // Exact antiderivative for each preset integrand, with the rule used.
  // The constant C stands for any constant, since a derivative of a
  // constant is zero.
  function indefiniteIntegral(kind, n) {
    if (kind === 'two-x') {
      return { integrand: '2x', antiderivative: 'x^2 + C', rule: 'Power rule' };
    }
    if (kind === 'power') {
      if (typeof n !== 'number' || isNaN(n) || !isFinite(n)) {
        throw new Error('Enter a value for n.');
      }
      return { integrand: 'x^' + formatNumber(n), antiderivative: powerAntiderivative(n), rule: n === -1 ? 'Log rule' : 'Power rule' };
    }
    if (kind === 'sin') {
      return { integrand: 'sin(x)', antiderivative: '-cos(x) + C', rule: 'Sine rule' };
    }
    if (kind === 'cos') {
      return { integrand: 'cos(x)', antiderivative: 'sin(x) + C', rule: 'Cosine rule' };
    }
    if (kind === 'exp') {
      return { integrand: 'e^x', antiderivative: 'e^x + C', rule: 'Exponential rule' };
    }
    if (kind === 'inv-x') {
      return { integrand: '1 / x', antiderivative: 'ln|x| + C', rule: 'Log rule' };
    }
    if (kind === 'inv-quad') {
      return { integrand: '1 / (1 + x^2)', antiderivative: 'arctan(x) + C', rule: 'Arctangent rule' };
    }
    if (kind === 'sec2') {
      return { integrand: 'sec^2(x)', antiderivative: 'tan(x) + C', rule: 'Secant squared rule' };
    }
    throw new Error('Pick an integrand first.');
  }

  function resultText(kind, n) {
    var out = indefiniteIntegral(kind, n);
    var text = 'Integral of ' + out.integrand + ' dx = ' + out.antiderivative + '. ';
    text = text + 'Rule used: ' + out.rule + '. ';
    text = text + 'The + C stands for any constant, because the derivative of a constant is zero.';
    return text;
  }

  function indefiniteVisual(kind, n) {
    var out;
    try { out = indefiniteIntegral(kind, n); } catch (e) { return null; }
    var bars = [
      { label: 'Integrand: ' + out.integrand, value: 1, width: 60 },
      { label: 'Antiderivative: ' + out.antiderivative, value: 1, width: 100 }
    ];
    return { bars: bars, text: 'Integral of ' + out.integrand + ' dx = ' + out.antiderivative + '. Rule used: ' + out.rule + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNumber: formatNumber, powerAntiderivative: powerAntiderivative, indefiniteIntegral: indefiniteIntegral, resultText: resultText, indefiniteVisual: indefiniteVisual };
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
    var root = document.querySelector('[data-tool-shell="indefinite-integral-solver"]');
    if (!root) { return; }
    var functionInput = root.querySelector('#in-function');
    var nInput = root.querySelector('#in-n');
    var result = root.querySelector('#in-result');
    var error = root.querySelector('#in-error');
    var status = root.querySelector('#in-status');
    var visualEmpty = root.querySelector('#in-visual-empty');
    var visualContent = root.querySelector('#in-visual-content');
    var visualText = root.querySelector('#in-visual-text');
    var visualBars = root.querySelector('#in-visual-bars');
    if (!functionInput || !nInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'in-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'in-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var n = nInput.value.trim() === '' ? NaN : Number(nInput.value);
      var text;
      try { text = resultText(functionInput.value, n); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(indefiniteVisual(functionInput.value, n));
    }

    function clearAll() {
      nInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      nInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(nInput);

    root.querySelector('#in-calculate').addEventListener('click', calculateNow);
    root.querySelector('#in-clear').addEventListener('click', clearAll);
    root.querySelector('#in-example').addEventListener('click', function () {
      functionInput.value = 'two-x';
      nInput.value = '';
      calculateNow();
    });
    root.querySelector('#in-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#in-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'indefinite-integral-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
