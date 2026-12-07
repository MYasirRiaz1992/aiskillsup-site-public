(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function fmt(num) {
    var r = round4(num);
    if (r === 1) { return ''; }
    if (r === -1) { return '-'; }
    return String(r);
  }

  function expTerm(coef, root) {
    var c = fmt(coef);
    var r = round4(root);
    var expPart = '';
    if (r === 1) { expPart = 'e^x'; }
    else if (r === -1) { expPart = 'e^(-x)'; }
    else { expPart = 'e^(' + r + 'x)'; }
    if (c === '') { return expPart; }
    if (c === '-') { return '-' + expPart; }
    return c + expPart;
  }

  function solveODE(a, b, c, y0, yp0) {
    if (!isFinite(a) || !isFinite(b) || !isFinite(c)) { throw new Error('Enter numbers for a, b and c.'); }
    if (a === 0) { throw new Error('Coefficient a must not be zero for a second order equation.'); }
    if (!isFinite(y0) || !isFinite(yp0)) { throw new Error('Enter the initial values y of 0 and y prime of 0.'); }
    var disc = b * b - 4 * a * c;
    var out = { a: a, b: b, c: c, discriminant: round4(disc), y0: y0, yp0: yp0 };
    if (disc > 0) {
      var sq = Math.sqrt(disc);
      var r1 = (-b - sq) / (2 * a);
      var r2 = (-b + sq) / (2 * a);
      var c1 = (yp0 - r2 * y0) / (r1 - r2);
      var c2 = y0 - c1;
      out.type = 'distinct';
      out.r1 = round4(r1);
      out.r2 = round4(r2);
      out.C1 = round4(c1);
      out.C2 = round4(c2);
      out.general = 'y = C1*e^(' + round4(r1) + 'x) + C2*e^(' + round4(r2) + 'x)';
      out.particular = 'y = ' + expTerm(c1, r1) + (c2 >= 0 ? ' + ' : ' - ') + expTerm(Math.abs(c2), r2);
      if (c2 === 0) { out.particular = 'y = ' + expTerm(c1, r1); }
      if (c1 === 0) { out.particular = 'y = ' + expTerm(c2, r2); }
    } else if (disc === 0) {
      var r = -b / (2 * a);
      var d1 = y0;
      var d2 = yp0 - r * y0;
      out.type = 'repeated';
      out.r1 = round4(r);
      out.r2 = round4(r);
      out.C1 = round4(d1);
      out.C2 = round4(d2);
      out.general = 'y = (C1 + C2*x)*e^(' + round4(r) + 'x)';
      out.particular = 'y = (' + round4(d1) + ' + ' + round4(d2) + 'x)*e^(' + round4(r) + 'x)';
    } else {
      var alpha = -b / (2 * a);
      var beta = Math.sqrt(-disc) / (2 * a);
      var e1 = y0;
      var e2 = (yp0 - alpha * y0) / beta;
      out.type = 'complex';
      out.alpha = round4(alpha);
      out.beta = round4(beta);
      out.C1 = round4(e1);
      out.C2 = round4(e2);
      out.general = 'y = e^(' + round4(alpha) + 'x)*(C1*cos(' + round4(beta) + 'x) + C2*sin(' + round4(beta) + 'x))';
      out.particular = 'y = e^(' + round4(alpha) + 'x)*(' + round4(e1) + '*cos(' + round4(beta) + 'x) + ' + round4(e2) + '*sin(' + round4(beta) + 'x))';
    }
    return out;
  }

  function odeText(a, b, c, y0, yp0) {
    var sol = solveODE(Number(a), Number(b), Number(c), Number(y0), Number(yp0));
    var typeName = sol.type;
    if (typeName === 'distinct') { typeName = 'distinct real roots'; }
    if (typeName === 'repeated') { typeName = 'repeated root'; }
    if (typeName === 'complex') { typeName = 'complex roots'; }
    return 'Case: ' + typeName + '. General solution: ' + sol.general + '. With y(0) = ' + sol.y0 + ' and y prime(0) = ' + sol.yp0 + ', C1 = ' + sol.C1 + ' and C2 = ' + sol.C2 + '. Particular solution: ' + sol.particular + '.';
  }

  function odeVisual(a, b, c, y0, yp0) {
    var sol;
    try { sol = solveODE(Number(a), Number(b), Number(c), Number(y0), Number(yp0)); } catch (e) { return null; }
    var text = 'C1 = ' + sol.C1 + ', C2 = ' + sol.C2 + '. ' + sol.general + '.';
    var width = Math.min(100, (Math.abs(sol.C1) + Math.abs(sol.C2)) * 20 + 10);
    return { bars: [{ label: text, value: sol.C1, width: width }], text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveODE: solveODE, odeText: odeText, odeVisual: odeVisual };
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
    var root = document.querySelector('[data-tool-shell="second-order-linear-ode-solver"]');
    if (!root) { return; }
    var aInput = root.querySelector('#so-a');
    var bInput = root.querySelector('#so-b');
    var cInput = root.querySelector('#so-c');
    var y0Input = root.querySelector('#so-y0');
    var yp0Input = root.querySelector('#so-yp0');
    var result = root.querySelector('#so-result');
    var error = root.querySelector('#so-error');
    var status = root.querySelector('#so-status');
    var visualEmpty = root.querySelector('#so-visual-empty');
    var visualContent = root.querySelector('#so-visual-content');
    var visualText = root.querySelector('#so-visual-text');
    var visualBars = root.querySelector('#so-visual-bars');
    if (!aInput || !bInput || !cInput || !y0Input || !yp0Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'so-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'so-visual-fill');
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
        if (aInput.value.trim() === '' || bInput.value.trim() === '' || cInput.value.trim() === '' || y0Input.value.trim() === '' || yp0Input.value.trim() === '') {
          throw new Error('Enter a, b, c, y of 0 and y prime of 0.');
        }
        text = odeText(aInput.value, bInput.value, cInput.value, y0Input.value, yp0Input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(odeVisual(aInput.value, bInput.value, cInput.value, y0Input.value, yp0Input.value));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      y0Input.value = '';
      yp0Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [aInput, bInput, cInput, y0Input, yp0Input].forEach(bindKeys);

    root.querySelector('#so-calculate').addEventListener('click', calculateNow);
    root.querySelector('#so-clear').addEventListener('click', clearAll);
    root.querySelector('#so-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '-3';
      cInput.value = '2';
      y0Input.value = '1';
      yp0Input.value = '0';
      calculateNow();
    });
    root.querySelector('#so-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#so-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'second-order-linear-ode-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
