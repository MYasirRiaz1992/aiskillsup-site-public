(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function formatNum(num) {
    if (num === Math.E) { return 'e'; }
    if (num === Math.PI) { return 'pi'; }
    return String(round4(num));
  }

  // ---------- tokenizer ----------
  function tokenize(src) {
    var tokens = [];
    var i = 0;
    while (i < src.length) {
      var ch = src[i];
      if (ch === ' ' || ch === '\t') { i++; continue; }
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        var j = i;
        while (j < src.length && ((src[j] >= '0' && src[j] <= '9') || src[j] === '.')) { j++; }
        var num = Number(src.slice(i, j));
        if (isNaN(num)) { throw new Error('Could not read a number near "' + src.slice(i, j) + '".'); }
        tokens.push({ t: 'num', v: num });
        i = j;
        continue;
      }
      if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        var k = i;
        while (k < src.length && ((src[k] >= 'a' && src[k] <= 'z') || (src[k] >= 'A' && src[k] <= 'Z'))) { k++; }
        tokens.push({ t: 'name', v: src.slice(i, k) });
        i = k;
        continue;
      }
      if ('+-*/^()'.indexOf(ch) !== -1) {
        tokens.push({ t: ch });
        i++;
        continue;
      }
      throw new Error('Unexpected character "' + ch + '" in the function.');
    }
    tokens.push({ t: 'end' });
    return tokens;
  }

  // ---------- parser ----------
  var FUNCS = ['sin', 'cos', 'tan', 'exp', 'ln', 'sqrt'];

  function makeParser(tokens) {
    var pos = 0;
    function peek() { return tokens[pos]; }
    function next() { return tokens[pos++]; }

    function parseExpr() {
      var node = parseTerm();
      while (peek().t === '+' || peek().t === '-') {
        var op = next().t;
        var right = parseTerm();
        node = op === '+' ? { t: 'add', l: node, r: right } : { t: 'sub', l: node, r: right };
      }
      return node;
    }

    function startsFactor(tok) {
      return tok.t === 'num' || tok.t === 'name' || tok.t === '(';
    }

    function parseTerm() {
      var node = parseFactor();
      while (true) {
        var tok = peek();
        if (tok.t === '*') {
          next();
          node = { t: 'mul', l: node, r: parseFactor() };
        } else if (tok.t === '/') {
          next();
          node = { t: 'div', l: node, r: parseFactor() };
        } else if (startsFactor(tok)) {
          node = { t: 'mul', l: node, r: parseFactor() };
        } else {
          break;
        }
      }
      return node;
    }

    function parseFactor() {
      var node = parseUnary();
      if (peek().t === '^') {
        next();
        node = { t: 'pow', l: node, r: parseFactor() };
      }
      return node;
    }

    function parseUnary() {
      if (peek().t === '-') {
        next();
        return { t: 'mul', l: { t: 'num', v: -1 }, r: parseUnary() };
      }
      if (peek().t === '+') {
        next();
        return parseUnary();
      }
      return parsePrimary();
    }

    function parsePrimary() {
      var tok = next();
      if (tok.t === 'num') { return { t: 'num', v: tok.v }; }
      if (tok.t === '(') {
        var node = parseExpr();
        if (next().t !== ')') { throw new Error('Missing a closing bracket.'); }
        return node;
      }
      if (tok.t === 'name') {
        if (tok.v === 'x') { return { t: 'var' }; }
        if (tok.v === 'e') { return { t: 'num', v: Math.E }; }
        if (tok.v === 'pi') { return { t: 'num', v: Math.PI }; }
        if (FUNCS.indexOf(tok.v) !== -1) {
          if (next().t !== '(') { throw new Error('Write ' + tok.v + ' with brackets, like ' + tok.v + '(x).'); }
          var arg = parseExpr();
          if (next().t !== ')') { throw new Error('Missing a closing bracket after ' + tok.v + '.'); }
          return { t: 'fn', n: tok.v, a: arg };
        }
        throw new Error('Unknown name "' + tok.v + '". Use x, e, pi, sin, cos, tan, exp, ln or sqrt.');
      }
      throw new Error('Could not read the function here. Check the brackets and symbols.');
    }

    return {
      parse: function () {
        var node = parseExpr();
        if (peek().t !== 'end') { throw new Error('Could not read the end of the function. Check the brackets and symbols.'); }
        return node;
      }
    };
  }

  // ---------- simplify ----------
  function isNum(n, v) {
    return n.t === 'num' && (v === undefined || n.v === v);
  }

  function rankOf(n) {
    if (n.t === 'var') { return 0; }
    if (n.t === 'pow') { return 1; }
    if (n.t === 'fn') { return 2; }
    return 3;
  }

  function rebuildMul(factors) {
    var c = 1;
    var rest = [];
    factors.forEach(function (f) {
      if (f.t === 'num') { c = round4(c * f.v); } else { rest.push(f); }
    });
    if (c === 0) { return { t: 'num', v: 0 }; }
    if (rest.length === 0) { return { t: 'num', v: c }; }
    rest.sort(function (a, b) { return rankOf(a) - rankOf(b); });
    var node = rest[0];
    for (var i = 1; i < rest.length; i++) {
      node = { t: 'mul', l: node, r: rest[i] };
    }
    if (c === 1) { return node; }
    return { t: 'mul', l: { t: 'num', v: c }, r: node };
  }

  function collectMul(n, out) {
    if (n.t === 'mul') { collectMul(n.l, out); collectMul(n.r, out); }
    else { out.push(n); }
  }

  function simplify(n) {
    switch (n.t) {
      case 'num':
      case 'var':
        return n;
      case 'fn': {
        var a = simplify(n.a);
        if (a.t === 'num') {
          var val;
          if (n.n === 'sin') { val = Math.sin(a.v); }
          else if (n.n === 'cos') { val = Math.cos(a.v); }
          else if (n.n === 'tan') { val = Math.tan(a.v); }
          else if (n.n === 'exp') { val = Math.exp(a.v); }
          else if (n.n === 'ln') {
            if (a.v === Math.E) { return { t: 'num', v: 1 }; }
            val = Math.log(a.v);
          } else if (n.n === 'sqrt') { val = Math.sqrt(a.v); }
          if (val !== undefined && isFinite(val)) { return { t: 'num', v: round4(val) }; }
        }
        return { t: 'fn', n: n.n, a: a };
      }
      case 'add': {
        var la = simplify(n.l);
        var ra = simplify(n.r);
        if (isNum(la) && isNum(ra)) { return { t: 'num', v: round4(la.v + ra.v) }; }
        if (isNum(la, 0)) { return ra; }
        if (isNum(ra, 0)) { return la; }
        return { t: 'add', l: la, r: ra };
      }
      case 'sub': {
        var ls = simplify(n.l);
        var rs = simplify(n.r);
        if (isNum(ls) && isNum(rs)) { return { t: 'num', v: round4(ls.v - rs.v) }; }
        if (isNum(rs, 0)) { return ls; }
        if (isNum(ls, 0)) { return simplify({ t: 'mul', l: { t: 'num', v: -1 }, r: rs }); }
        return { t: 'sub', l: ls, r: rs };
      }
      case 'mul': {
        var factors = [];
        collectMul(n, factors);
        var simp = factors.map(simplify);
        return rebuildMul(simp);
      }
      case 'div': {
        var ld = simplify(n.l);
        var rd = simplify(n.r);
        if (isNum(ld) && isNum(rd)) {
          if (rd.v === 0) { throw new Error('Division by zero is not allowed.'); }
          return { t: 'num', v: round4(ld.v / rd.v) };
        }
        if (isNum(ld, 0)) { return { t: 'num', v: 0 }; }
        if (isNum(rd, 1)) { return ld; }
        return { t: 'div', l: ld, r: rd };
      }
      case 'pow': {
        var lb = simplify(n.l);
        var rb = simplify(n.r);
        if (isNum(lb) && isNum(rb)) {
          var pv = Math.pow(lb.v, rb.v);
          if (isFinite(pv)) { return { t: 'num', v: round4(pv) }; }
        }
        if (isNum(rb, 0)) { return { t: 'num', v: 1 }; }
        if (isNum(rb, 1)) { return lb; }
        if (isNum(lb, 0)) { return { t: 'num', v: 0 }; }
        if (isNum(lb, 1)) { return { t: 'num', v: 1 }; }
        return { t: 'pow', l: lb, r: rb };
      }
    }
    return n;
  }

  // ---------- formatting ----------
  function splitCoeff(n) {
    var factors = [];
    collectMul(n, factors);
    var c = 1;
    var rest = [];
    factors.forEach(function (f) {
      if (f.t === 'num') { c = round4(c * f.v); } else { rest.push(f); }
    });
    return { c: c, rest: rest };
  }

  function fmtMulFactor(f) {
    if (f.t === 'add' || f.t === 'sub' || f.t === 'div') { return '(' + fmt(f) + ')'; }
    return fmt(f);
  }

  function fmtMulAbs(n) {
    var s = splitCoeff(n);
    var c = Math.abs(s.c);
    if (s.rest.length === 0) { return formatNum(c); }
    var parts = s.rest.map(fmtMulFactor).join('*');
    if (c === 1) { return parts; }
    return formatNum(c) + parts;
  }

  function fmtMul(n) {
    var s = splitCoeff(n);
    if (s.c < 0) { return '-' + fmtMulAbs(n); }
    return fmtMulAbs(n);
  }

  function fmtPowBase(b) {
    if (b.t === 'add' || b.t === 'sub' || b.t === 'mul' || b.t === 'div') { return '(' + fmt(b) + ')'; }
    return fmt(b);
  }

  function fmtPowExp(e) {
    if (e.t === 'num' && e.v < 0) { return '(' + formatNum(e.v) + ')'; }
    if (e.t === 'add' || e.t === 'sub' || e.t === 'mul' || e.t === 'div') { return '(' + fmt(e) + ')'; }
    return fmt(e);
  }

  function fmtTerm(node) {
    if (node.t === 'add' || node.t === 'sub') { return '(' + fmt(node) + ')'; }
    if (node.t === 'mul') { return fmtMul(node); }
    if (node.t === 'div') {
      var l = (node.l.t === 'add' || node.l.t === 'sub') ? '(' + fmt(node.l) + ')' : fmt(node.l);
      var r = (node.r.t === 'add' || node.r.t === 'sub' || node.r.t === 'mul' || node.r.t === 'div') ? '(' + fmt(node.r) + ')' : fmt(node.r);
      return l + '/' + r;
    }
    if (node.t === 'pow') { return fmtPowBase(node.l) + '^' + fmtPowExp(node.r); }
    if (node.t === 'fn') { return node.n + '(' + fmt(node.a) + ')'; }
    if (node.t === 'var') { return 'x'; }
    return formatNum(node.v);
  }

  function fmtSum(n) {
    var terms = [];
    (function walk(m, sign) {
      if (m.t === 'add') { walk(m.l, sign); walk(m.r, sign); }
      else if (m.t === 'sub') { walk(m.l, sign); walk(m.r, -sign); }
      else { terms.push({ sign: sign, node: m }); }
    })(n, 1);
    var out = '';
    terms.forEach(function (tm, idx) {
      var txt = fmtTerm(tm.node);
      var neg = tm.sign < 0;
      if (tm.node.t === 'num' && tm.node.v < 0) {
        neg = !neg;
        txt = formatNum(-tm.node.v);
      } else if (tm.node.t === 'mul') {
        var s = splitCoeff(tm.node);
        if (s.c < 0) { neg = !neg; txt = fmtMulAbs(tm.node); }
      }
      if (idx === 0) { out += (neg ? '-' : '') + txt; }
      else { out += neg ? ' - ' + txt : ' + ' + txt; }
    });
    return out;
  }

  function fmt(n) {
    if (n.t === 'add' || n.t === 'sub') { return fmtSum(n); }
    return fmtTerm(n);
  }

  // ---------- numeric check ----------
  function calcAt(n, xVal) {
    switch (n.t) {
      case 'num': return n.v;
      case 'var': return xVal;
      case 'add': return calcAt(n.l, xVal) + calcAt(n.r, xVal);
      case 'sub': return calcAt(n.l, xVal) - calcAt(n.r, xVal);
      case 'mul': return calcAt(n.l, xVal) * calcAt(n.r, xVal);
      case 'div': return calcAt(n.l, xVal) / calcAt(n.r, xVal);
      case 'pow': return Math.pow(calcAt(n.l, xVal), calcAt(n.r, xVal));
      case 'fn': {
        var a = calcAt(n.a, xVal);
        if (n.n === 'sin') { return Math.sin(a); }
        if (n.n === 'cos') { return Math.cos(a); }
        if (n.n === 'tan') { return Math.tan(a); }
        if (n.n === 'exp') { return Math.exp(a); }
        if (n.n === 'ln') { return Math.log(a); }
        if (n.n === 'sqrt') { return Math.sqrt(a); }
        return NaN;
      }
    }
    return NaN;
  }

  // ---------- differentiation ----------
  function diff(n, steps) {
    switch (n.t) {
      case 'num':
        return { t: 'num', v: 0 };
      case 'var':
        return { t: 'num', v: 1 };
      case 'add':
        steps.push('Differentiate each term separately and add the results.');
        return simplify({ t: 'add', l: diff(n.l, steps), r: diff(n.r, steps) });
      case 'sub':
        steps.push('Differentiate each term separately and subtract the results.');
        return simplify({ t: 'sub', l: diff(n.l, steps), r: diff(n.r, steps) });
      case 'mul':
        steps.push('Product rule: the derivative of u times v is u prime times v plus u times v prime.');
        return simplify({ t: 'add', l: { t: 'mul', l: diff(n.l, steps), r: n.r }, r: { t: 'mul', l: n.l, r: diff(n.r, steps) } });
      case 'div':
        steps.push('Quotient rule: the derivative of u over v is (u prime times v minus u times v prime) over v squared.');
        return simplify({ t: 'div', l: { t: 'sub', l: { t: 'mul', l: diff(n.l, steps), r: n.r }, r: { t: 'mul', l: n.l, r: diff(n.r, steps) } }, r: { t: 'pow', l: n.r, r: { t: 'num', v: 2 } } });
      case 'pow': {
        if (n.r.t === 'num') {
          var inner = diff(n.l, steps);
          var d = simplify({ t: 'mul', l: { t: 'num', v: n.r.v }, r: { t: 'pow', l: n.l, r: { t: 'num', v: n.r.v - 1 } } });
          if (!isNum(inner, 1)) {
            steps.push('Chain rule: multiply by the derivative of the inner function, which is ' + fmt(inner) + '.');
            d = simplify({ t: 'mul', l: d, r: inner });
          }
          steps.push('Power rule: the derivative of ' + fmt(n) + ' is ' + fmt(d) + '.');
          return d;
        }
        if (n.l.t === 'num') {
          var dExp = diff(n.r, steps);
          var d2 = simplify({ t: 'mul', l: n, r: { t: 'mul', l: { t: 'fn', n: 'ln', a: n.l }, r: dExp } });
          steps.push('The derivative of a number to the power u is itself times ln of the base times the derivative of u.');
          return d2;
        }
        throw new Error('This power form is not supported. Use a number exponent, or a number base like e^x.');
      }
      case 'fn': {
        var argD = diff(n.a, steps);
        var outer;
        if (n.n === 'sin') {
          outer = { t: 'fn', n: 'cos', a: n.a };
          steps.push('The derivative of sin(u) is cos(u) times the derivative of u.');
        } else if (n.n === 'cos') {
          outer = simplify({ t: 'mul', l: { t: 'num', v: -1 }, r: { t: 'fn', n: 'sin', a: n.a } });
          steps.push('The derivative of cos(u) is minus sin(u) times the derivative of u.');
        } else if (n.n === 'tan') {
          outer = { t: 'div', l: { t: 'num', v: 1 }, r: { t: 'pow', l: { t: 'fn', n: 'cos', a: n.a }, r: { t: 'num', v: 2 } } };
          steps.push('The derivative of tan(u) is 1 over cos squared of u, times the derivative of u.');
        } else if (n.n === 'exp') {
          outer = { t: 'fn', n: 'exp', a: n.a };
          steps.push('The derivative of e to the power u is itself times the derivative of u.');
        } else if (n.n === 'ln') {
          outer = { t: 'div', l: { t: 'num', v: 1 }, r: n.a };
          steps.push('The derivative of ln(u) is 1 over u times the derivative of u.');
        } else if (n.n === 'sqrt') {
          outer = { t: 'div', l: { t: 'num', v: 1 }, r: { t: 'mul', l: { t: 'num', v: 2 }, r: { t: 'fn', n: 'sqrt', a: n.a } } };
          steps.push('The derivative of the square root of u is 1 over twice the square root of u, times the derivative of u.');
        }
        var dOut = isNum(argD, 1) ? outer : simplify({ t: 'mul', l: outer, r: argD });
        if (!isNum(argD, 1)) {
          steps.push('Chain rule: multiply by the derivative of the inner function, which is ' + fmt(argD) + '.');
        }
        return simplify(dOut);
      }
    }
    throw new Error('Could not differentiate this function.');
  }

  function derivativeOf(src) {
    if (src === null || src === undefined || String(src).trim() === '') {
      throw new Error('Enter a function of x, for example x^3.');
    }
    if (String(src).length > 200) {
      throw new Error('The function is too long. Keep it under 200 characters.');
    }
    var ast = makeParser(tokenize(String(src))).parse();
    var steps = [];
    if (ast.t === 'num') {
      steps.push('A constant does not change, so its derivative is 0.');
    }
    var d = simplify(diff(ast, steps));
    var valueAt1 = calcAt(d, 1);
    return { input: fmt(ast), derivative: fmt(d), steps: steps, slopeAt1: isFinite(valueAt1) ? round4(valueAt1) : null };
  }

  function derivativeResultText(src) {
    var r = derivativeOf(src);
    var text = 'The derivative of f(x) = ' + r.input + ' is f\'(x) = ' + r.derivative + '. ';
    text += 'Steps: ';
    r.steps.forEach(function (s, i) {
      text += (i + 1) + '. ' + s + ' ';
    });
    return text.trim();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { derivativeOf: derivativeOf, derivativeResultText: derivativeResultText };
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
    var root = document.querySelector('[data-tool-shell="step-by-step-derivative-calculator"]');
    if (!root) { return; }
    var funcInput = root.querySelector('#dd-func');
    var result = root.querySelector('#dd-result');
    var error = root.querySelector('#dd-error');
    var status = root.querySelector('#dd-status');
    var visualEmpty = root.querySelector('#dd-visual-empty');
    var visualContent = root.querySelector('#dd-visual-content');
    var visualText = root.querySelector('#dd-visual-text');
    if (!funcInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var r;
      try {
        r = derivativeOf(funcInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = derivativeResultText(funcInput.value);
      if (r.slopeAt1 === null) {
        renderVisual('The derivative is f\'(x) = ' + r.derivative + '.');
      } else {
        renderVisual('The derivative is f\'(x) = ' + r.derivative + '. At x = 1 the slope of the curve is ' + r.slopeAt1 + ', which is the value of the derivative at that point.');
      }
    }

    function clearAll() {
      funcInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      funcInput.focus();
    }

    funcInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dd-clear').addEventListener('click', clearAll);
    root.querySelector('#dd-example').addEventListener('click', function () {
      funcInput.value = 'x^3';
      calculateNow();
    });
    root.querySelector('#dd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'step-by-step-derivative-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
