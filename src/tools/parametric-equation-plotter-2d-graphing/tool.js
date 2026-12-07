(function () {
  'use strict';

  function fmt(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  // Safe hand written expression parser for one variable t.
  // Supports numbers, t, pi, e, + - * / ^, brackets, sin, cos, tan, sqrt, log, abs, exp.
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
        if (name === 't') { return { kind: 'var' }; }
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

  function calcNode(node, t) {
    if (node.kind === 'num') { return node.value; }
    if (node.kind === 'var') { return t; }
    if (node.kind === 'neg') { return -calcNode(node.arg, t); }
    if (node.kind === 'add') { return calcNode(node.left, t) + calcNode(node.right, t); }
    if (node.kind === 'sub') { return calcNode(node.left, t) - calcNode(node.right, t); }
    if (node.kind === 'mul') { return calcNode(node.left, t) * calcNode(node.right, t); }
    if (node.kind === 'div') { return calcNode(node.left, t) / calcNode(node.right, t); }
    if (node.kind === 'pow') { return Math.pow(calcNode(node.left, t), calcNode(node.right, t)); }
    if (node.kind === 'fn') {
      var v = calcNode(node.arg, t);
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

  function computeExprValue(expr, t) {
    if (typeof expr !== 'string' || expr.trim() === '') {
      throw new Error('Type an expression in t, for example cos(t).');
    }
    var node = makeParser(expr).run();
    var out = calcNode(node, t);
    if (isNaN(out) || !isFinite(out)) {
      throw new Error('The expression does not give a real number for this value of t.');
    }
    return out;
  }

  function presetCurve(name) {
    if (name === 'circle') { return { xExpr: 'cos(t)', yExpr: 'sin(t)', tMin: 0, tMax: 6.2832, label: 'Unit circle' }; }
    if (name === 'ellipse') { return { xExpr: '2*cos(t)', yExpr: 'sin(t)', tMin: 0, tMax: 6.2832, label: 'Ellipse' }; }
    if (name === 'line') { return { xExpr: 't', yExpr: '2*t + 1', tMin: -2, tMax: 2, label: 'Line' }; }
    if (name === 'parabola') { return { xExpr: 't', yExpr: 't^2', tMin: -2, tMax: 2, label: 'Parabola' }; }
    throw new Error('Choose a preset curve first.');
  }

  function samplePoints(xExpr, yExpr, tMin, tMax, count) {
    if (!(tMax > tMin)) { throw new Error('The end value of t must be larger than the start value.'); }
    var n = count || 25;
    var points = [];
    for (var i = 0; i < n; i++) {
      var t = tMin + (tMax - tMin) * i / (n - 1);
      points.push({ t: fmt(t), x: fmt(computeExprValue(xExpr, t)), y: fmt(computeExprValue(yExpr, t)) });
    }
    return points;
  }

  function parametricResultText(preset, xExpr, yExpr, tMinText, tMaxText) {
    var tMin;
    var tMax;
    var useX = xExpr;
    var useY = yExpr;
    var label = 'Custom curve';
    if (preset && preset !== 'custom') {
      var p = presetCurve(preset);
      useX = p.xExpr;
      useY = p.yExpr;
      tMin = p.tMin;
      tMax = p.tMax;
      label = p.label;
    } else {
      tMin = Number(tMinText);
      tMax = Number(tMaxText);
      if (isNaN(tMin) || isNaN(tMax) || !isFinite(tMin) || !isFinite(tMax)) {
        throw new Error('Enter numbers for the start and end values of t.');
      }
    }
    var points = samplePoints(useX, useY, tMin, tMax, 25);
    var first = points[0];
    var mid = points[12];
    var last = points[points.length - 1];
    return label + ': x(t) = ' + useX + ', y(t) = ' + useY + ', t from ' + fmt(tMin) + ' to ' + fmt(tMax) + '. Points include (' + first.x + ', ' + first.y + ') at t = ' + first.t + ', (' + mid.x + ', ' + mid.y + ') at t = ' + mid.t + ' and (' + last.x + ', ' + last.y + ') at t = ' + last.t + '.';
  }

  function parametricVisual(preset, xExpr, yExpr, tMinText, tMaxText) {
    try {
      var tMin;
      var tMax;
      var useX = xExpr;
      var useY = yExpr;
      if (preset && preset !== 'custom') {
        var p = presetCurve(preset);
        useX = p.xExpr;
        useY = p.yExpr;
        tMin = p.tMin;
        tMax = p.tMax;
      } else {
        tMin = Number(tMinText);
        tMax = Number(tMaxText);
        if (isNaN(tMin) || isNaN(tMax)) { return null; }
      }
      var points = samplePoints(useX, useY, tMin, tMax, 25);
      return { points: points, text: 'Points table: ' + points.slice(0, 5).map(function (pt) { return 't = ' + pt.t + ' gives (' + pt.x + ', ' + pt.y + ')'; }).join('; ') + '.' };
    } catch (e) { return null; }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeExprValue: computeExprValue, presetCurve: presetCurve, samplePoints: samplePoints, parametricResultText: parametricResultText, parametricVisual: parametricVisual };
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
    var root = document.querySelector('[data-tool-shell="parametric-equation-plotter-2d-graphing"]');
    if (!root) { return; }
    var presetInput = root.querySelector('#pe-preset');
    var xInput = root.querySelector('#pe-x');
    var yInput = root.querySelector('#pe-y');
    var tMinInput = root.querySelector('#pe-tmin');
    var tMaxInput = root.querySelector('#pe-tmax');
    var result = root.querySelector('#pe-result');
    var error = root.querySelector('#pe-error');
    var status = root.querySelector('#pe-status');
    var visualEmpty = root.querySelector('#pe-visual-empty');
    var visualContent = root.querySelector('#pe-visual-content');
    var visualText = root.querySelector('#pe-visual-text');
    var visualTable = root.querySelector('#pe-visual-table');
    var canvas = root.querySelector('#pe-canvas');
    if (!presetInput || !xInput || !yInput || !tMinInput || !tMaxInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualTable || !canvas) { return; }

    function drawCurve(points) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      var maxAbs = 1;
      points.forEach(function (pt) {
        if (Math.abs(pt.x) > maxAbs) { maxAbs = Math.abs(pt.x); }
        if (Math.abs(pt.y) > maxAbs) { maxAbs = Math.abs(pt.y); }
      });
      var scale = (Math.min(w, h) / 2 - 16) / maxAbs;
      var cx = w / 2;
      var cy = h / 2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();
      ctx.beginPath();
      points.forEach(function (pt, i) {
        var px = cx + pt.x * scale;
        var py = cy - pt.y * scale;
        if (i === 0) { ctx.moveTo(px, py); } else { ctx.lineTo(px, py); }
      });
      ctx.stroke();
      points.forEach(function (pt) {
        ctx.beginPath();
        ctx.arc(cx + pt.x * scale, cy - pt.y * scale, 2, 0, 6.2832);
        ctx.fill();
      });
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
      while (visualTable.firstChild) { visualTable.removeChild(visualTable.firstChild); }
      data.points.slice(0, 9).forEach(function (pt) {
        var row = document.createElement('p');
        row.textContent = 't = ' + pt.t + ': (' + pt.x + ', ' + pt.y + ')';
        visualTable.appendChild(row);
      });
      drawCurve(data.points);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = parametricResultText(presetInput.value, xInput.value, yInput.value, tMinInput.value, tMaxInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(parametricVisual(presetInput.value, xInput.value, yInput.value, tMinInput.value, tMaxInput.value));
    }

    function clearAll() {
      presetInput.value = 'circle';
      xInput.value = '';
      yInput.value = '';
      tMinInput.value = '';
      tMaxInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      presetInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [presetInput, xInput, yInput, tMinInput, tMaxInput].forEach(bindKeys);

    root.querySelector('#pe-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pe-clear').addEventListener('click', clearAll);
    root.querySelector('#pe-example').addEventListener('click', function () {
      presetInput.value = 'circle';
      xInput.value = 'cos(t)';
      yInput.value = 'sin(t)';
      tMinInput.value = '0';
      tMaxInput.value = '6.2832';
      calculateNow();
    });
    root.querySelector('#pe-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pe-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'parametric-equation-plotter-2d-graphing-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
