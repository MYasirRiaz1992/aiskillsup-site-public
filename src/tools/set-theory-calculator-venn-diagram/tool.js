(function () {
  'use strict';

  function parseSet(text, name) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter the numbers for set ' + name + ', separated by commas.');
    }
    var parts = text.split(',');
    var seen = {};
    var items = [];
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i].trim();
      if (piece === '') { continue; }
      var num = Number(piece);
      if (isNaN(num) || !isFinite(num)) {
        throw new Error('Set ' + name + ' must contain only numbers, separated by commas.');
      }
      var key = String(num);
      if (!seen[key]) {
        seen[key] = true;
        items.push(num);
      }
    }
    if (items.length === 0) {
      throw new Error('Enter at least one number for set ' + name + '.');
    }
    items.sort(function (a, b) { return a - b; });
    return items;
  }

  function hasItem(list, value) {
    for (var i = 0; i < list.length; i++) {
      if (list[i] === value) { return true; }
    }
    return false;
  }

  function setUnion(a, b) {
    var out = a.slice();
    for (var i = 0; i < b.length; i++) {
      if (!hasItem(out, b[i])) { out.push(b[i]); }
    }
    out.sort(function (x, y) { return x - y; });
    return out;
  }

  function setIntersection(a, b) {
    var out = [];
    for (var i = 0; i < a.length; i++) {
      if (hasItem(b, a[i])) { out.push(a[i]); }
    }
    return out;
  }

  function setDifference(a, b) {
    var out = [];
    for (var i = 0; i < a.length; i++) {
      if (!hasItem(b, a[i])) { out.push(a[i]); }
    }
    return out;
  }

  function setSymmetricDifference(a, b) {
    var out = setUnion(setDifference(a, b), setDifference(b, a));
    return out;
  }

  function formatSet(list) {
    if (list.length === 0) { return '{} (empty set)'; }
    return '{' + list.join(', ') + '}';
  }

  function setOperation(aText, bText, op) {
    var a = parseSet(aText, 'A');
    var b = parseSet(bText, 'B');
    var result;
    var label;
    if (op === 'union') {
      result = setUnion(a, b);
      label = 'Union (A or B)';
    } else if (op === 'intersection') {
      result = setIntersection(a, b);
      label = 'Intersection (A and B)';
    } else if (op === 'differenceAB') {
      result = setDifference(a, b);
      label = 'Difference (A minus B)';
    } else if (op === 'differenceBA') {
      result = setDifference(b, a);
      label = 'Difference (B minus A)';
    } else if (op === 'symmetric') {
      result = setSymmetricDifference(a, b);
      label = 'Symmetric difference';
    } else {
      throw new Error('Choose an operation first.');
    }
    return {
      a: a,
      b: b,
      result: result,
      label: label,
      onlyA: setDifference(a, b),
      onlyB: setDifference(b, a),
      both: setIntersection(a, b)
    };
  }

  function setResultText(aText, bText, op) {
    var data = setOperation(aText, bText, op);
    return data.label + ' = ' + formatSet(data.result) + '.';
  }

  function setVisual(aText, bText, op) {
    var data;
    try { data = setOperation(aText, bText, op); } catch (e) { return null; }
    return {
      text: 'A = ' + formatSet(data.a) + '. B = ' + formatSet(data.b) + '. Only A: ' + formatSet(data.onlyA) + '. Both: ' + formatSet(data.both) + '. Only B: ' + formatSet(data.onlyB) + '.',
      onlyA: data.onlyA.length,
      onlyB: data.onlyB.length,
      both: data.both.length
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseSet: parseSet, setUnion: setUnion, setIntersection: setIntersection, setDifference: setDifference, setSymmetricDifference: setSymmetricDifference, formatSet: formatSet, setOperation: setOperation, setResultText: setResultText, setVisual: setVisual };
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
    var root = document.querySelector('[data-tool-shell="set-theory-calculator-venn-diagram"]');
    if (!root) { return; }
    var aInput = root.querySelector('#st-a');
    var bInput = root.querySelector('#st-b');
    var opInput = root.querySelector('#st-op');
    var result = root.querySelector('#st-result');
    var error = root.querySelector('#st-error');
    var status = root.querySelector('#st-status');
    var visualEmpty = root.querySelector('#st-visual-empty');
    var visualContent = root.querySelector('#st-visual-content');
    var visualText = root.querySelector('#st-visual-text');
    var canvas = root.querySelector('#st-canvas');
    if (!aInput || !bInput || !opInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !canvas) { return; }

    function drawVenn(data) {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(125, 110, 75, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.arc(195, 110, 75, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(125, 110, 75, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#7c3aed';
      ctx.beginPath();
      ctx.arc(195, 110, 75, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#111111';
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A', 75, 45);
      ctx.fillText('B', 245, 45);
      ctx.fillText(String(data.onlyA), 95, 115);
      ctx.fillText(String(data.both), 160, 115);
      ctx.fillText(String(data.onlyB), 225, 115);
      ctx.font = '13px sans-serif';
      ctx.fillText('only A', 95, 135);
      ctx.fillText('both', 160, 135);
      ctx.fillText('only B', 225, 135);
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
      drawVenn(data);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = setResultText(aInput.value, bInput.value, opInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(setVisual(aInput.value, bInput.value, opInput.value));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      opInput.value = 'union';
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
    [aInput, bInput, opInput].forEach(bindKeys);

    root.querySelector('#st-calculate').addEventListener('click', calculateNow);
    root.querySelector('#st-clear').addEventListener('click', clearAll);
    root.querySelector('#st-example').addEventListener('click', function () {
      aInput.value = '1, 2, 3';
      bInput.value = '2, 3, 4';
      opInput.value = 'union';
      calculateNow();
    });
    root.querySelector('#st-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#st-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'set-theory-calculator-venn-diagram-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
