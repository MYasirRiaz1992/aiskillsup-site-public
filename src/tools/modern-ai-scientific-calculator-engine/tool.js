(function () {
  'use strict';

  function round10(num) {
    var out = Math.round(num * 10000000000) / 10000000000;
    return out === 0 ? 0 : out;
  }

  function isDigit(ch) {
    return ch >= '0' && ch <= '9';
  }

  function isLetter(ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z');
  }

  // Split an expression into tokens: numbers, names, operators and brackets.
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
      if (isLetter(ch)) {
        var nameStart = i;
        while (i < text.length && isLetter(text[i])) { i++; }
        var name = text.slice(nameStart, i).toLowerCase();
        if (name === 'log' && text.slice(i, i + 2) === '10') {
          name = 'log10';
          i = i + 2;
        }
        if (name === 'pi' || name === 'e' || name === 'sqrt' || name === 'sin' || name === 'cos' || name === 'tan' || name === 'log' || name === 'log10' || name === 'ln') {
          tokens.push({ kind: 'name', value: name });
        } else {
          throw new Error('Unknown word "' + name + '" in the expression.');
        }
        continue;
      }
      if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^' || ch === '(' || ch === ')') {
        tokens.push({ kind: 'op', value: ch });
        i++;
        continue;
      }
      throw new Error('The character "' + ch + '" is not allowed in an expression.');
    }
    return tokens;
  }

  // Hand written parser: brackets first, then powers, then times and divide, then plus and minus.
  function makeParser(tokens, degreesMode) {
    var pos = 0;

    function peek() {
      return tokens[pos];
    }

    function next() {
      var tok = tokens[pos];
      pos++;
      return tok;
    }

    function applyFunc(name, arg) {
      if (name === 'sqrt') {
        if (arg < 0) { throw new Error('Square root of a negative number is not allowed.'); }
        return Math.sqrt(arg);
      }
      if (name === 'sin') {
        return Math.sin(degreesMode ? arg * Math.PI / 180 : arg);
      }
      if (name === 'cos') {
        return Math.cos(degreesMode ? arg * Math.PI / 180 : arg);
      }
      if (name === 'tan') {
        return Math.tan(degreesMode ? arg * Math.PI / 180 : arg);
      }
      if (name === 'log' || name === 'log10') {
        if (arg <= 0) { throw new Error('Log of zero or a negative number is not allowed.'); }
        return Math.log10(arg);
      }
      if (name === 'ln') {
        if (arg <= 0) { throw new Error('Log of zero or a negative number is not allowed.'); }
        return Math.log(arg);
      }
      throw new Error('Unknown function "' + name + '".');
    }

    function parsePrimary() {
      var tok = next();
      if (!tok) { throw new Error('The expression ends too soon. Check the brackets.'); }
      if (tok.kind === 'num') { return tok.value; }
      if (tok.kind === 'name') {
        if (tok.value === 'pi') { return Math.PI; }
        if (tok.value === 'e') { return Math.E; }
        var open = next();
        if (!open || open.value !== '(') {
          throw new Error('Put brackets after "' + tok.value + '", for example ' + tok.value + '(30).');
        }
        var arg = parseExpression();
        var close = next();
        if (!close || close.value !== ')') {
          throw new Error('Close the bracket after "' + tok.value + '".');
        }
        return applyFunc(tok.value, arg);
      }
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
        return Math.pow(base, exponent);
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
        if (tok.value === '*') {
          left = left * right;
        } else {
          if (right === 0) { throw new Error('Division by zero is not allowed.'); }
          left = left / right;
        }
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
        if (tok.value === '+') {
          left = left + right;
        } else {
          left = left - right;
        }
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
        return round10(value);
      }
    };
  }

  function computeExpression(text, degreesMode) {
    var tokens = tokenize(text);
    var parser = makeParser(tokens, degreesMode);
    return parser.run();
  }

  function scientificResultText(expr, degreesMode) {
    var value = computeExpression(expr, degreesMode);
    return expr.trim() + ' = ' + value + '.';
  }

  function scientificVisual(expr, degreesMode) {
    var value;
    try { value = computeExpression(expr, degreesMode); } catch (e) { return null; }
    var width = Math.min(100, Math.abs(value) / (Math.abs(value) + 1) * 100);
    return {
      bars: [{ label: 'Result: ' + value, value: value, width: width }],
      text: 'Result: ' + value + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeExpression: computeExpression, scientificResultText: scientificResultText, scientificVisual: scientificVisual, tokenize: tokenize };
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
    var root = document.querySelector('[data-tool-shell="modern-ai-scientific-calculator-engine"]');
    if (!root) { return; }
    var exprInput = root.querySelector('#sci-expr');
    var modeInput = root.querySelector('#sci-mode');
    var result = root.querySelector('#sci-result');
    var error = root.querySelector('#sci-error');
    var status = root.querySelector('#sci-status');
    var visualEmpty = root.querySelector('#sci-visual-empty');
    var visualContent = root.querySelector('#sci-visual-content');
    var visualText = root.querySelector('#sci-visual-text');
    var visualBars = root.querySelector('#sci-visual-bars');
    if (!exprInput || !modeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function degreesMode() {
      return modeInput.value === 'degrees';
    }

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
        track.setAttribute('class', 'sci-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sci-visual-fill');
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
        text = scientificResultText(exprInput.value, degreesMode());
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(scientificVisual(exprInput.value, degreesMode()));
    }

    function clearAll() {
      exprInput.value = '';
      modeInput.value = 'degrees';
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
    [exprInput, modeInput].forEach(bindKeys);

    var funcNames = ['sqrt', 'sin', 'cos', 'tan', 'log', 'ln'];
    var keys = root.querySelectorAll('.sci-key');
    keys.forEach(function (key) {
      key.addEventListener('click', function () {
        var token = key.textContent.trim();
        if (funcNames.indexOf(token) !== -1) {
          exprInput.value = exprInput.value + token + '(';
        } else {
          exprInput.value = exprInput.value + token;
        }
        exprInput.focus();
      });
    });

    root.querySelector('#sci-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sci-clear').addEventListener('click', clearAll);
    root.querySelector('#sci-example').addEventListener('click', function () {
      exprInput.value = '2^10';
      modeInput.value = 'degrees';
      calculateNow();
    });
    root.querySelector('#sci-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sci-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'modern-ai-scientific-calculator-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
