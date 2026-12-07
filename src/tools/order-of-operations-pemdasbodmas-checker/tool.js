(function () {
  'use strict';

  function round10(num) {
    var out = Math.round(num * 10000000000) / 10000000000;
    return out === 0 ? 0 : out;
  }

  function isDigit(ch) {
    return ch >= '0' && ch <= '9';
  }

  function formatNum(num) {
    return String(round10(num));
  }

  // Split an expression into tokens: numbers, operators and brackets.
  function tokenize(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter an expression first.');
    }
    var tokens = [];
    var i = 0;
    while (i < text.length) {
      var ch = text[i];
      if (ch === ' ' || ch === '\t') { i++; continue; }
      if (isDigit(ch) || ch === '.') {
        var start = i;
        var dots = 0;
        while (i < text.length && (isDigit(text[i]) || text[i] === '.')) {
          if (text[i] === '.') { dots++; }
          i++;
        }
        var numText = text.slice(start, i);
        if (dots > 1 || numText === '.') {
          throw new Error('Check the number near "' + numText + '".');
        }
        tokens.push({ kind: 'num', value: Number(numText) });
        continue;
      }
      if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^' || ch === '(' || ch === ')') {
        tokens.push({ kind: 'op', value: ch });
        i++;
        continue;
      }
      throw new Error('The character "' + ch + '" is not allowed. Use only numbers, plus, minus, times, divide, powers and brackets.');
    }
    return tokens;
  }

  // Hand written parser that records each step in the order it is done.
  // Brackets first, then powers, then times and divide, then plus and minus.
  function makeParser(tokens) {
    var pos = 0;
    var steps = [];

    function peek() {
      return tokens[pos];
    }

    function next() {
      var tok = tokens[pos];
      pos++;
      return tok;
    }

    function parsePrimary() {
      var tok = next();
      if (!tok) { throw new Error('The expression ends too soon. Check the brackets.'); }
      if (tok.kind === 'num') { return tok.value; }
      if (tok.kind === 'op' && tok.value === '(') {
        var inner = parseExpression();
        var end = next();
        if (!end || end.value !== ')') {
          throw new Error('Close the bracket you opened.');
        }
        return inner;
      }
      if (tok.kind === 'op' && tok.value === '-') {
        return -parsePrimary();
      }
      if (tok.kind === 'op' && tok.value === '+') {
        return parsePrimary();
      }
      throw new Error('The expression has a misplaced symbol near here.');
    }

    function parseFactor() {
      var base = parsePrimary();
      var tok = peek();
      if (tok && tok.kind === 'op' && tok.value === '^') {
        next();
        var exponent = parseFactor();
        var value = Math.pow(base, exponent);
        steps.push(formatNum(base) + ' ^ ' + formatNum(exponent) + ' = ' + formatNum(value));
        return value;
      }
      return base;
    }

    function parseTerm() {
      var left = parseFactor();
      while (true) {
        var tok = peek();
        if (!tok || tok.kind !== 'op' || (tok.value !== '*' && tok.value !== '/')) { break; }
        next();
        var right = parseFactor();
        var value;
        if (tok.value === '*') {
          value = left * right;
        } else {
          if (right === 0) { throw new Error('Division by zero is not allowed.'); }
          value = left / right;
        }
        steps.push(formatNum(left) + ' ' + tok.value + ' ' + formatNum(right) + ' = ' + formatNum(value));
        left = value;
      }
      return left;
    }

    function parseExpression() {
      var left = parseTerm();
      while (true) {
        var tok = peek();
        if (!tok || tok.kind !== 'op' || (tok.value !== '+' && tok.value !== '-')) { break; }
        next();
        var right = parseTerm();
        var value;
        if (tok.value === '+') {
          value = left + right;
        } else {
          value = left - right;
        }
        steps.push(formatNum(left) + ' ' + tok.value + ' ' + formatNum(right) + ' = ' + formatNum(value));
        left = value;
      }
      return left;
    }

    return {
      run: function () {
        var value = parseExpression();
        if (pos < tokens.length) {
          throw new Error('The expression has extra symbols at the end.');
        }
        if (!isFinite(value)) {
          throw new Error('The result is too large to show.');
        }
        return { value: round10(value), steps: steps };
      }
    };
  }

  function computeOrder(text) {
    var tokens = tokenize(text);
    var parser = makeParser(tokens);
    return parser.run();
  }

  function orderResultText(expr) {
    var out = computeOrder(expr);
    var text = expr.trim() + ' = ' + formatNum(out.value) + '.';
    if (out.steps.length > 0) {
      text = text + ' Steps: ' + out.steps.join('; ') + '.';
    }
    return text;
  }

  function orderVisual(expr) {
    var out;
    try { out = computeOrder(expr); } catch (e) { return null; }
    var width = Math.min(100, Math.abs(out.value) / (Math.abs(out.value) + 1) * 100);
    return {
      bars: [{ label: 'Answer: ' + formatNum(out.value), value: out.value, width: width }],
      text: 'Answer: ' + formatNum(out.value) + '. Steps: ' + out.steps.join('; ') + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeOrder: computeOrder, orderResultText: orderResultText, orderVisual: orderVisual, tokenize: tokenize };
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
    var root = document.querySelector('[data-tool-shell="order-of-operations-pemdasbodmas-checker"]');
    if (!root) { return; }
    var exprInput = root.querySelector('#oo-expr');
    var result = root.querySelector('#oo-result');
    var error = root.querySelector('#oo-error');
    var status = root.querySelector('#oo-status');
    var visualEmpty = root.querySelector('#oo-visual-empty');
    var visualContent = root.querySelector('#oo-visual-content');
    var visualText = root.querySelector('#oo-visual-text');
    var visualBars = root.querySelector('#oo-visual-bars');
    if (!exprInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'oo-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'oo-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = orderResultText(exprInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(orderVisual(exprInput.value));
    }

    function clearAll() {
      exprInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      exprInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [exprInput].forEach(bindKeys);

    root.querySelector('#oo-calculate').addEventListener('click', calculateNow);
    root.querySelector('#oo-clear').addEventListener('click', clearAll);
    root.querySelector('#oo-example').addEventListener('click', function () {
      exprInput.value = '2 + 3 * 4';
      calculateNow();
    });
    root.querySelector('#oo-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#oo-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'order-of-operations-pemdasbodmas-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
