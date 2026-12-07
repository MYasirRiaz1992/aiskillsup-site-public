(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function parsePoly(expr, label) {
    if (expr === null || expr === undefined || String(expr).trim() === '') {
      throw new Error('Enter a value for ' + label + '.');
    }
    var clean = String(expr).replace(/\s+/g, '').replace(/-/g, '+-');
    if (clean === '') { throw new Error(label + ' must be a polynomial in x, y and z.'); }
    var parts = clean.split('+');
    var terms = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (part === '') { continue; }
      var coef = 1;
      var px = 0, py = 0, pz = 0;
      var factors = part.split('*');
      for (var j = 0; j < factors.length; j++) {
        var f = factors[j];
        if (f === '') { continue; }
        if (/^-?\d*\.?\d+$/.test(f)) { coef = coef * Number(f); continue; }
        var m = /^(-?\d*\.?\d*)([xyz])(?:\^(\d+))?$/.exec(f);
        if (!m) { throw new Error(label + ' uses a term the tool cannot read: ' + f + '. Use numbers, x, y, z and powers such as x squared.'); }
        if (m[1] !== '' && m[1] !== '-') { coef = coef * Number(m[1]); }
        if (m[1] === '-') { coef = coef * -1; }
        var power = m[3] ? Number(m[3]) : 1;
        if (m[2] === 'x') { px = px + power; }
        if (m[2] === 'y') { py = py + power; }
        if (m[2] === 'z') { pz = pz + power; }
      }
      terms.push({ coef: coef, px: px, py: py, pz: pz });
    }
    if (terms.length === 0) { throw new Error(label + ' must be a polynomial in x, y and z.'); }
    return terms;
  }

  function polyValue(terms, x, y, z) {
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      total = total + t.coef * Math.pow(x, t.px) * Math.pow(y, t.py) * Math.pow(z, t.pz);
    }
    return round4(total);
  }

  function polyPartial(terms, variable) {
    var out = [];
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      var power = variable === 'x' ? t.px : variable === 'y' ? t.py : t.pz;
      if (power === 0) { continue; }
      var nt = { coef: t.coef * power, px: t.px, py: t.py, pz: t.pz };
      if (variable === 'x') { nt.px = t.px - 1; }
      if (variable === 'y') { nt.py = t.py - 1; }
      if (variable === 'z') { nt.pz = t.pz - 1; }
      out.push(nt);
    }
    return out;
  }

  function formatVec3(vec) {
    return '(' + round4(vec[0]) + ', ' + round4(vec[1]) + ', ' + round4(vec[2]) + ')';
  }

  function fieldDivergence(fx, fy, fz, x, y, z) {
    var fxTerms = parsePoly(fx, 'Fx');
    var fyTerms = parsePoly(fy, 'Fy');
    var fzTerms = parsePoly(fz, 'Fz');
    var d1 = polyValue(polyPartial(fxTerms, 'x'), x, y, z);
    var d2 = polyValue(polyPartial(fyTerms, 'y'), x, y, z);
    var d3 = polyValue(polyPartial(fzTerms, 'z'), x, y, z);
    return { divergence: round4(d1 + d2 + d3), parts: [d1, d2, d3] };
  }

  function fieldCurl(fx, fy, fz, x, y, z) {
    var fxTerms = parsePoly(fx, 'Fx');
    var fyTerms = parsePoly(fy, 'Fy');
    var fzTerms = parsePoly(fz, 'Fz');
    var cx = round4(polyValue(polyPartial(fzTerms, 'y'), x, y, z) - polyValue(polyPartial(fyTerms, 'z'), x, y, z));
    var cy = round4(polyValue(polyPartial(fxTerms, 'z'), x, y, z) - polyValue(polyPartial(fzTerms, 'x'), x, y, z));
    var cz = round4(polyValue(polyPartial(fyTerms, 'x'), x, y, z) - polyValue(polyPartial(fxTerms, 'y'), x, y, z));
    return { curl: [cx, cy, cz], curlText: formatVec3([cx, cy, cz]) };
  }

  function vectorCalculusResultText(fx, fy, fz, px, py, pz, operation) {
    var x = readNumber(px, 'point x');
    var y = readNumber(py, 'point y');
    var z = readNumber(pz, 'point z');
    var text = '';
    if (operation === 'divergence' || operation === 'both') {
      var d = fieldDivergence(fx, fy, fz, x, y, z);
      text = text + 'Divergence at (' + x + ', ' + y + ', ' + z + ') is ' + d.divergence + '. ';
      text = text + 'The parts are ' + d.parts[0] + ' from Fx, ' + d.parts[1] + ' from Fy and ' + d.parts[2] + ' from Fz. ';
    }
    if (operation === 'curl' || operation === 'both') {
      var c = fieldCurl(fx, fy, fz, x, y, z);
      text = text + 'Curl at (' + x + ', ' + y + ', ' + z + ') is ' + c.curlText + '.';
    }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePoly: parsePoly, polyValue: polyValue, polyPartial: polyPartial, fieldDivergence: fieldDivergence, fieldCurl: fieldCurl, vectorCalculusResultText: vectorCalculusResultText };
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
    var root = document.querySelector('[data-tool-shell="vector-calculus-field-generator"]');
    if (!root) { return; }
    var fx = root.querySelector('#vc-fx');
    var fy = root.querySelector('#vc-fy');
    var fz = root.querySelector('#vc-fz');
    var px = root.querySelector('#vc-px');
    var py = root.querySelector('#vc-py');
    var pz = root.querySelector('#vc-pz');
    var op = root.querySelector('#vc-operation');
    var result = root.querySelector('#vc-result');
    var error = root.querySelector('#vc-error');
    var status = root.querySelector('#vc-status');
    var visualEmpty = root.querySelector('#vc-visual-empty');
    var visualContent = root.querySelector('#vc-visual-content');
    var visualText = root.querySelector('#vc-visual-text');
    if (!fx || !fy || !fz || !px || !py || !pz || !op || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) { visualEmpty.hidden = false; visualContent.hidden = true; return; }
      visualEmpty.hidden = true; visualContent.hidden = false; visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = vectorCalculusResultText(fx.value, fy.value, fz.value, px.value, py.value, pz.value, op.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      if (op.value === 'divergence') {
        renderVisual('Divergence measures how much the field spreads out from the point. A positive value means the field flows outward, a negative value means it flows inward, and zero means the flow in and out balances.');
      } else if (op.value === 'curl') {
        renderVisual('Curl measures how much the field turns around the point. A curl of zero means there is no local turning at that point, and a nonzero curl points along the axis of the turning.');
      } else {
        renderVisual('Divergence tells you about spreading out, and curl tells you about turning. Together they describe the local behaviour of the field at the point.');
      }
    }

    function clearAll() {
      fx.value = ''; fy.value = ''; fz.value = ''; px.value = ''; py.value = ''; pz.value = '';
      result.textContent = ''; error.textContent = ''; status.textContent = '';
      renderVisual(null);
      fx.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [fx, fy, fz, px, py, pz, op].forEach(bindKeys);

    root.querySelector('#vc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#vc-clear').addEventListener('click', clearAll);
    root.querySelector('#vc-example').addEventListener('click', function () {
      fx.value = 'x'; fy.value = 'y'; fz.value = '0'; px.value = '1'; py.value = '2'; pz.value = '0'; op.value = 'both';
      calculateNow();
    });
    root.querySelector('#vc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'vector-calculus-field-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
