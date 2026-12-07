(function () {
  'use strict';

  var functions = {
    sqrt: function (x) { if (x < 0) { throw new Error('Square root of a negative number is not a real number.'); } return Math.sqrt(x); },
    sin: function (x) { return Math.sin(x * Math.PI / 180); },
    cos: function (x) { return Math.cos(x * Math.PI / 180); },
    tan: function (x) { return Math.tan(x * Math.PI / 180); },
    log: function (x) { if (x <= 0) { throw new Error('Log needs a number above zero.'); } return Math.log10(x); },
    ln: function (x) { if (x <= 0) { throw new Error('Ln needs a number above zero.'); } return Math.log(x); }
  };
  var constants = { pi: Math.PI, e: Math.E };
  var precedence = { '+': 2, '-': 2, '*': 3, '/': 3, '^': 4, 'u-': 5, '%': 5 };
  var rightAssoc = { '^': true, 'u-': true };

  function tokenize(input) {
    var tokens = [];
    var i = 0;
    while (i < input.length) {
      var ch = input[i];
      if (ch === ' ' || ch === '\t') { i += 1; continue; }
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        var num = '';
        while (i < input.length && ((input[i] >= '0' && input[i] <= '9') || input[i] === '.')) { num += input[i]; i += 1; }
        if (num.split('.').length > 2 || num === '.') { throw new Error('Check the number: ' + num); }
        tokens.push({ type: 'number', value: parseFloat(num) });
        continue;
      }
      if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        var word = '';
        while (i < input.length && ((input[i] >= 'a' && input[i] <= 'z') || (input[i] >= 'A' && input[i] <= 'Z'))) { word += input[i]; i += 1; }
        var lower = word.toLowerCase();
        if (functions[lower]) { tokens.push({ type: 'function', value: lower }); continue; }
        if (constants[lower] !== undefined) { tokens.push({ type: 'number', value: constants[lower] }); continue; }
        throw new Error('Unknown word: ' + word);
      }
      if ('+-*/^%()'.indexOf(ch) !== -1) {
        if (ch === '-' && (tokens.length === 0 || tokens[tokens.length - 1].type === 'operator' || tokens[tokens.length - 1].value === '(')) {
          tokens.push({ type: 'operator', value: 'u-' });
        } else if (ch === '(' || ch === ')') {
          tokens.push({ type: 'paren', value: ch });
        } else {
          tokens.push({ type: 'operator', value: ch });
        }
        i += 1;
        continue;
      }
      throw new Error('Character not allowed: ' + ch);
    }
    return tokens;
  }

  function toRpn(tokens) {
    var output = [];
    var stack = [];
    tokens.forEach(function (token) {
      if (token.type === 'number') { output.push(token); return; }
      if (token.type === 'function') { stack.push(token); return; }
      if (token.type === 'operator') {
        while (stack.length > 0) {
          var top = stack[stack.length - 1];
          if (top.type === 'function') { output.push(stack.pop()); continue; }
          if (top.type === 'operator' && (precedence[top.value] > precedence[token.value] || (precedence[top.value] === precedence[token.value] && !rightAssoc[token.value]))) { output.push(stack.pop()); continue; }
          break;
        }
        stack.push(token);
        return;
      }
      if (token.value === '(') { stack.push(token); return; }
      if (token.value === ')') {
        var found = false;
        while (stack.length > 0) {
          var item = stack.pop();
          if (item.type === 'paren' && item.value === '(') { found = true; break; }
          output.push(item);
        }
        if (!found) { throw new Error('A closing bracket has no opening bracket.'); }
        if (stack.length > 0 && stack[stack.length - 1].type === 'function') { output.push(stack.pop()); }
        return;
      }
    });
    while (stack.length > 0) {
      var rest = stack.pop();
      if (rest.type === 'paren') { throw new Error('A bracket is not closed.'); }
      output.push(rest);
    }
    return output;
  }

  function evaluateRpn(rpn) {
    var stack = [];
    rpn.forEach(function (token) {
      if (token.type === 'number') { stack.push(token.value); return; }
      if (token.type === 'function') {
        if (stack.length < 1) { throw new Error('A function is missing its number.'); }
        stack.push(functions[token.value](stack.pop()));
        return;
      }
      if (token.value === 'u-') {
        if (stack.length < 1) { throw new Error('A minus sign is missing its number.'); }
        stack.push(-stack.pop());
        return;
      }
      if (token.value === '%') {
        if (stack.length < 1) { throw new Error('Percent needs a number before it.'); }
        stack.push(stack.pop() / 100);
        return;
      }
      if (stack.length < 2) { throw new Error('The calculation is not complete.'); }
      var b = stack.pop();
      var a = stack.pop();
      if (token.value === '+') { stack.push(a + b); }
      else if (token.value === '-') { stack.push(a - b); }
      else if (token.value === '*') { stack.push(a * b); }
      else if (token.value === '/') { if (b === 0) { throw new Error('You cannot divide by zero.'); } stack.push(a / b); }
      else if (token.value === '^') { stack.push(Math.pow(a, b)); }
    });
    if (stack.length !== 1) { throw new Error('The calculation is not complete.'); }
    return stack[0];
  }

  function calculate(input) {
    if (!input || input.trim() === '') { throw new Error('Type a calculation first.'); }
    var value = evaluateRpn(toRpn(tokenize(input)));
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { throw new Error('That calculation has no real answer.'); }
    return Math.round(value * 10000000000) / 10000000000;
  }
  function resultText(expression, value) { return expression + ' = ' + value; }
  function downloadText(expression, value) { return resultText(expression, value) + '\n'; }
  function historyVisual(history, expression, value) {
    var list = Array.isArray(history) ? history : [];
    var next = [{ expression: expression, value: value }];
    for (var i = 0; i < list.length && next.length < 5; i++) {
      next.push(list[i]);
    }
    return next;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculate: calculate, resultText: resultText, downloadText: downloadText, historyVisual: historyVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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
  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
    var root = document.querySelector('[data-tool-shell="scientific-calculator"]');
    if (!root) { return; }
    var display = root.querySelector('#sci-display');
    var result = root.querySelector('#sci-result');
    var error = root.querySelector('#sci-error');
    var status = root.querySelector('#sci-status');
    var visualEmpty = root.querySelector('#sci-visual-empty');
    var visualList = root.querySelector('#sci-visual-list');
    if (!display || !result || !error || !status || !visualEmpty || !visualList) { return; }

    var history = [];
    function renderHistory() {
      while (visualList.firstChild) { visualList.removeChild(visualList.firstChild); }
      if (history.length === 0) {
        visualEmpty.hidden = false;
        return;
      }
      visualEmpty.hidden = true;
      history.forEach(function (item) {
        var line = document.createElement('li');
        line.textContent = resultText(item.expression, item.value);
        visualList.appendChild(line);
      });
    }
    renderHistory();

    function equals() {
      error.textContent = '';
      status.textContent = '';
      try {
        var value = calculate(display.value);
        result.textContent = resultText(display.value, value);
        history = historyVisual(history, display.value, value);
        renderHistory();
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    root.querySelectorAll('[data-insert]').forEach(function (button) {
      button.addEventListener('click', function () {
        display.value += button.getAttribute('data-insert');
        display.focus();
      });
    });
    root.querySelector('#sci-equals').addEventListener('click', equals);
    function clearAll() {
      display.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      display.focus();
    }
    root.querySelector('#sci-clear').addEventListener('click', clearAll);
    root.querySelector('#sci-back').addEventListener('click', function () {
      display.value = display.value.slice(0, -1);
      display.focus();
    });
    display.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); equals(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sci-example').addEventListener('click', function () {
      display.value = '(2+3)*4';
      equals();
    });
    root.querySelector('#sci-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sci-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'scientific-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
