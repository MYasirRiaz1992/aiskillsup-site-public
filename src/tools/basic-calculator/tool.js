(function () {
  'use strict';

  function calculate(a, op, b) {
    if (op === '+') { return a + b; }
    if (op === '-') { return a - b; }
    if (op === 'x' || op === '*') { return a * b; }
    if (op === '/') {
      if (b === 0) { throw new Error('Cannot divide by zero.'); }
      return a / b;
    }
    throw new Error('Unknown operation.');
  }

  function formatNumber(value) {
    var rounded = Math.round(value * 10000000000) / 10000000000;
    return String(rounded);
  }

  function isOperator(key) {
    return key === '+' || key === '-' || key === 'x' || key === '/';
  }

  function createCalculatorState() {
    return { display: '0', stored: null, operator: null, waiting: false, done: false, error: '' };
  }

  function pressKey(state, key) {
    if (!state) { state = createCalculatorState(); }
    if (key === 'C') {
      var fresh = createCalculatorState();
      state.display = fresh.display;
      state.stored = fresh.stored;
      state.operator = fresh.operator;
      state.waiting = fresh.waiting;
      state.done = fresh.done;
      state.error = fresh.error;
      return state;
    }
    if (state.error) {
      if (key >= '0' && key <= '9') {
        state.display = key;
        state.error = '';
        state.done = false;
        return state;
      }
      return state;
    }
    if (key >= '0' && key <= '9') {
      if (state.waiting || state.done || state.display === '0') {
        state.display = key;
        state.waiting = false;
        state.done = false;
      } else {
        state.display = state.display + key;
      }
      return state;
    }
    if (key === '.') {
      if (state.waiting || state.done) {
        state.display = '0.';
        state.waiting = false;
        state.done = false;
      } else if (state.display.indexOf('.') === -1) {
        state.display = state.display + '.';
      }
      return state;
    }
    if (isOperator(key)) {
      if (state.stored !== null && state.operator && !state.waiting) {
        try {
          var chained = calculate(state.stored, state.operator, parseFloat(state.display));
          state.display = formatNumber(chained);
          state.stored = chained;
        } catch (err) {
          state.display = err.message;
          state.error = err.message;
          state.stored = null;
          state.operator = null;
          state.waiting = false;
          return state;
        }
      } else {
        state.stored = parseFloat(state.display);
      }
      state.operator = key;
      state.waiting = true;
      state.done = false;
      return state;
    }
    if (key === '=') {
      if (state.stored === null || !state.operator || state.waiting) { return state; }
      try {
        var value = calculate(state.stored, state.operator, parseFloat(state.display));
        state.display = formatNumber(value);
      } catch (err) {
        state.display = err.message;
        state.error = err.message;
      }
      state.stored = null;
      state.operator = null;
      state.waiting = false;
      state.done = true;
      return state;
    }
    return state;
  }

  function summaryLine(a, op, b, value) {
    return formatNumber(a) + ' ' + op + ' ' + formatNumber(b) + ' = ' + formatNumber(value);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculate: calculate, formatNumber: formatNumber, isOperator: isOperator, createCalculatorState: createCalculatorState, pressKey: pressKey, summaryLine: summaryLine };
  }

  if (typeof document === 'undefined') { return; }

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
    var root = document.querySelector('[data-tool-shell="basic-calculator"]');
    if (!root) { return; }
    var display = root.querySelector('#basic-calculator-display');
    var result = root.querySelector('#basic-calculator-result');
    var status = root.querySelector('#basic-calculator-status');
    var visual = root.querySelector('#basic-calculator-visual');
    if (!display || !result) { return; }

    var state = createCalculatorState();
    var history = [];
    var lastText = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (history.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Your calculations will show here.';
        visual.appendChild(emptyLine);
        return;
      }
      var list = document.createElement('ul');
      for (var i = 0; i < history.length; i++) {
        var item = document.createElement('li');
        item.textContent = history[i];
        list.appendChild(item);
      }
      visual.appendChild(list);
    }

    function press(key) {
      var before = { stored: state.stored, operator: state.operator, display: state.display };
      pressKey(state, key);
      display.value = state.display;
      if (key === '=' && !state.error && before.stored !== null && before.operator) {
        var line = summaryLine(before.stored, before.operator, parseFloat(before.display), parseFloat(state.display));
        lastText = line;
        result.textContent = line;
        history.push(line);
        renderVisual();
      } else if (state.error) {
        lastText = state.error;
        result.textContent = state.error;
      } else if (key === 'C') {
        lastText = '';
        result.textContent = 'Tap the keypad to start a calculation.';
      }
    }

    var keypadButtons = root.querySelectorAll('[data-key]');
    for (var i = 0; i < keypadButtons.length; i++) {
      (function (button) {
        button.addEventListener('click', function () {
          press(button.getAttribute('data-key'));
        });
      })(keypadButtons[i]);
    }

    function loadExample() {
      state = createCalculatorState();
      press('6');
      press('x');
      press('7');
      press('=');
      if (status) { status.textContent = 'Example loaded. 6 x 7 = 42.'; }
    }

    function clearAll() {
      state = createCalculatorState();
      display.value = state.display;
      lastText = '';
      result.textContent = 'Tap the keypad to start a calculation.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    root.querySelector('#basic-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#basic-calculator-copy').addEventListener('click', function () {
      var line = lastText || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#basic-calculator-download').addEventListener('click', function () {
      var line = history.length > 0 ? history.join('\n') : (lastText || result.textContent);
      downloadFile(line + '\n', 'basic-calculator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#basic-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    renderVisual();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
