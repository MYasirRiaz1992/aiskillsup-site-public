(function () {
  'use strict';

  function fmt(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  // Safe hand written expression parser for two variables x and y.
  // Supports numbers, x, y, pi, e, + - * / ^, brackets, sin, cos, tan, sqrt, log, abs, exp.
  function makeParser(text) {
    var pos = 0;
    var inputText = String(text);

    function skipSpace() {
      while (pos < inputText.length && (inputText[pos] === ' ' || inputText[pos] === '\t')) { pos++; }
    }

    function peek() {
      skipSpace();
      return pos < inputText.length ? inputText[pos] : '';
    }

    function eat(ch) {
      if (peek() === ch) { pos++; return true; }
      return false;
    }

    function parseNumber() {
      skipSpace();
      var start = pos;
      while (pos < inputText.length && ((inputText[pos] >= '0' && inputText[pos] <= '9') || inputText[pos] === '.')) { pos++; }
      if (start === pos) { throw new Error('Could not read the expression. Check the numbers and brackets.'); }
      return { kind: 'num', value: Number(inputText.slice(start, pos)) };
    }

    function parseName() {
      skipSpace();
      var start = pos;
      while (pos < inputText.length && ((inputText[pos] >= 'a' && inputText[pos] <= 'z') || (inputText[pos] >= 'A' && inputText[pos] <= 'Z'))) { pos++; }
      if (start === pos) { throw new Error('Could not read the expression. Check the names and brackets.'); }
      return inputText.slice(start, pos);
    }

    function parsePrimary() {
      skipSpace();
      var ch = peek();
      if (ch === '(') {
        pos++;
        var inner = parseAdd();
        if (!eat(')')) { throw new Error('Missing a closing bracket in the expression.'); }
        return inner;
      }
      if ((ch >= '0' && ch <= '9') || ch === '.') { return parseNumber(); }
      if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        var name = parseName().toLowerCase();
        if (name === 'x') { return { kind: 'x' }; }
        if (name === 'y') { return { kind: 'y' }; }
        if (name === 'pi') { return { kind: 'num', value: Math.PI }; }
        if (name === 'e') { return { kind: 'num', value: Math.E }; }
        if (name === 'sin' || name === 'cos' || name === 'tan' || name === 'sqrt' || name === 'log' || name === 'abs' || name === 'exp') {
          if (!eat('(')) { throw new Error('Put the value of ' + name + ' in brackets.'); }
          var arg = parseAdd();
          if (!eat(')')) { throw new Error('Missing a closing bracket in the expression.'); }
          return { kind: 'fn', name: name, arg: arg };
        }
        throw new Error('Unknown name in the expression: ' + name + '.');
      }
      throw new Error('Could not read the expression at this point. Check the symbols used.');
    }

    function parsePower() {
      var left = parsePrimary();
      skipSpace();
      if (peek() === '^') {
        pos++;
        var right = parsePower();
        return { kind: 'pow', left: left, right: right };
      }
      return left;
    }

    function parseUnary() {
      skipSpace();
      if (peek() === '-') {
        pos++;
        return { kind: 'neg', arg: parseUnary() };
      }
      if (peek() === '+') {
        pos++;
        return parseUnary();
      }
      return parsePower();
    }

    function parseMul() {
      var left = parseUnary();
      for (;;) {
        skipSpace();
        var ch = peek();
        if (ch === '*' || ch === '/') {
          pos++;
          var right = parseUnary();
          left = { kind: ch === '*' ? 'mul' : 'div', left: left, right: right };
        } else { break; }
      }
      return left;
    }

    function parseAdd() {
      var left = parseMul();
      for (;;) {
        skipSpace();
        var ch = peek();
        if (ch === '+' || ch === '-') {
          pos++;
          var right = parseMul();
          left = { kind: ch === '+' ? 'add' : 'sub', left: left, right: right };
        } else { break; }
      }
      return left;
    }

    function run() {
      var node = parseAdd();
      skipSpace();
      if (pos < inputText.length) { throw new Error('Could not read the expression. Check the symbols used.'); }
      return node;
    }

    return { run: run };
  }

  function calcNode(node, x, y) {
    if (node.kind === 'num') { return node.value; }
    if (node.kind === 'x') { return x; }
    if (node.kind === 'y') { return y; }
    if (node.kind === 'neg') { return -calcNode(node.arg, x, y); }
    if (node.kind === 'add') { return calcNode(node.left, x, y) + calcNode(node.right, x, y); }
    if (node.kind === 'sub') { return calcNode(node.left, x, y) - calcNode(node.right, x, y); }
    if (node.kind === 'mul') { return calcNode(node.left, x, y) * calcNode(node.right, x, y); }
    if (node.kind === 'div') { return calcNode(node.left, x, y) / calcNode(node.right, x, y); }
    if (node.kind === 'pow') { return Math.pow(calcNode(node.left, x, y), calcNode(node.right, x, y)); }
    if (node.kind === 'fn') {
      var v = calcNode(node.arg, x, y);
      if (node.name === 'sin') { return Math.sin(v); }
      if (node.name === 'cos') { return Math.cos(v); }
      if (node.name === 'tan') { return Math.tan(v); }
      if (node.name === 'sqrt') { return Math.sqrt(v); }
      if (node.name === 'log') { return Math.log(v); }
      if (node.name === 'abs') { return Math.abs(v); }
      if (node.name === 'exp') { return Math.exp(v); }
    }
    throw new Error('Could not work out the expression.');
  }

  function computeExprValue(expr, x, y) {
    if (typeof expr !== 'string' || expr.trim() === '') {
      throw new Error('Type an expression in x and y, for example x^2*y + y^2.');
    }
    var node = makeParser(expr).run();
    var out = calcNode(node, x, y);
    if (isNaN(out) || !isFinite(out)) {
      throw new Error('The expression does not give a real number at this point.');
    }
    return out;
  }

  function presetPartial(name) {
    if (name === 'poly1') { return { f: 'x^2*y + y^2', fx: '2xy', fy: 'x^2 + 2y', fxExpr: '2*x*y', fyExpr: 'x^2 + 2*y' }; }
    if (name === 'poly2') { return { f: 'x^2 + y^2', fx: '2x', fy: '2y', fxExpr: '2*x', fyExpr: '2*y' }; }
    if (name === 'poly3') { return { f: 'x*y', fx: 'y', fy: 'x', fxExpr: 'y', fyExpr: 'x' }; }
    if (name === 'poly4') { return { f: 'sin(x)*y', fx: 'y*cos(x)', fy: 'sin(x)', fxExpr: 'y*cos(x)', fyExpr: 'sin(x)' }; }
    if (name === 'poly5') { return { f: 'cos(x) + y^2', fx: '-sin(x)', fy: '2y', fxExpr: '-sin(x)', fyExpr: '2*y' }; }
    if (name === 'poly6') { return { f: 'exp(x*y)', fx: 'y*exp(x*y)', fy: 'x*exp(x*y)', fxExpr: 'y*exp(x*y)', fyExpr: 'x*exp(x*y)' }; }
    throw new Error('Choose a preset function first.');
  }

  function numericPartial(expr, x, y) {
    var h = 0.0001;
    var fx = (computeExprValue(expr, x + h, y) - computeExprValue(expr, x - h, y)) / (2 * h);
    var fy = (computeExprValue(expr, x, y + h) - computeExprValue(expr, x, y - h)) / (2 * h);
    return { fx: fmt(fx), fy: fmt(fy) };
  }

  function readNumber(value, message) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error(message);
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(message);
    }
    return num;
  }

  function partialResultText(mode, preset, expr, xText, yText) {
    var x = readNumber(xText, 'Enter a number for x.');
    var y = readNumber(yText, 'Enter a number for y.');
    if (mode === 'preset') {
      var p = presetPartial(preset);
      var fxAt = computeExprValue(p.fxExpr, x, y);
      var fyAt = computeExprValue(p.fyExpr, x, y);
      return 'For f(x, y) = ' + p.f + ', the exact partial derivatives are df/dx = ' + p.fx + ' and df/dy = ' + p.fy + '. At x = ' + fmt(x) + ', y = ' + fmt(y) + ', df/dx = ' + fmt(fxAt) + ' and df/dy = ' + fmt(fyAt) + '.';
    }
    if (typeof expr !== 'string' || expr.trim() === '') {
      throw new Error('Type a general expression in x and y first.');
    }
    var num = numericPartial(expr, x, y);
    return 'For f(x, y) = ' + expr.trim() + ', the numeric partial derivatives at x = ' + fmt(x) + ', y = ' + fmt(y) + ' are df/dx = ' + num.fx + ' and df/dy = ' + num.fy + ' (central difference approximation).';
  }

  function partialVisual(mode, preset, expr, xText, yText) {
    try {
      var x = readNumber(xText, 'Enter numbers first.');
      var y = readNumber(yText, 'Enter numbers first.');
      var fxVal;
      var fyVal;
      var label;
      if (mode === 'preset') {
        var p = presetPartial(preset);
        fxVal = computeExprValue(p.fxExpr, x, y);
        fyVal = computeExprValue(p.fyExpr, x, y);
        label = 'Exact preset: f(x, y) = ' + p.f + '.';
      } else {
        var num = numericPartial(expr, x, y);
        fxVal = num.fx;
        fyVal = num.fy;
        label = 'General expression, numeric approximation at the point.';
      }
      var maxAbs = Math.max(Math.abs(fxVal), Math.abs(fyVal), 0.0001);
      return {
        bars: [
          { label: 'df/dx at the point: ' + fmt(fxVal), value: fxVal, width: Math.abs(fxVal) / maxAbs * 100 },
          { label: 'df/dy at the point: ' + fmt(fyVal), value: fyVal, width: Math.abs(fyVal) / maxAbs * 100 }
        ],
        text: label + ' At x = ' + fmt(x) + ', y = ' + fmt(y) + ', df/dx = ' + fmt(fxVal) + ' and df/dy = ' + fmt(fyVal) + '.'
      };
    } catch (e) { return null; }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeExprValue: computeExprValue, presetPartial: presetPartial, numericPartial: numericPartial, partialResultText: partialResultText, partialVisual: partialVisual };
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
    var root = document.querySelector('[data-tool-shell="partial-derivative-engine"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#pd-mode');
    var presetInput = root.querySelector('#pd-preset');
    var exprInput = root.querySelector('#pd-expr');
    var xInput = root.querySelector('#pd-x');
    var yInput = root.querySelector('#pd-y');
    var result = root.querySelector('#pd-result');
    var error = root.querySelector('#pd-error');
    var status = root.querySelector('#pd-status');
    var visualEmpty = root.querySelector('#pd-visual-empty');
    var visualContent = root.querySelector('#pd-visual-content');
    var visualText = root.querySelector('#pd-visual-text');
    var visualBars = root.querySelector('#pd-visual-bars');
    if (!modeInput || !presetInput || !exprInput || !xInput || !yInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'pd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'pd-visual-fill');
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
        text = partialResultText(modeInput.value, presetInput.value, exprInput.value, xInput.value, yInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(partialVisual(modeInput.value, presetInput.value, exprInput.value, xInput.value, yInput.value));
    }

    function clearAll() {
      modeInput.value = 'preset';
      presetInput.value = 'poly1';
      exprInput.value = '';
      xInput.value = '';
      yInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      modeInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, presetInput, exprInput, xInput, yInput].forEach(bindKeys);

    root.querySelector('#pd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pd-clear').addEventListener('click', clearAll);
    root.querySelector('#pd-example').addEventListener('click', function () {
      modeInput.value = 'preset';
      presetInput.value = 'poly1';
      exprInput.value = 'x^2*y + y^2';
      xInput.value = '1';
      yInput.value = '2';
      calculateNow();
    });
    root.querySelector('#pd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'partial-derivative-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
