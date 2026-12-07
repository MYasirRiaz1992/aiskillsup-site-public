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

  function functionValue(key, x) {
    if (key === 'x') { return x; }
    if (key === 'x2') { return x * x; }
    if (key === 'x3') { return x * x * x; }
    if (key === 'sqrt') {
      if (x < 0) { throw new Error('Square root of x needs x to be zero or more.'); }
      return Math.sqrt(x);
    }
    if (key === 'twox') { return 2 * x; }
    if (key === 'one') { return 1; }
    throw new Error('Choose a curve.');
  }

  function functionLabel(key) {
    if (key === 'x') { return 'x'; }
    if (key === 'x2') { return 'x squared'; }
    if (key === 'x3') { return 'x cubed'; }
    if (key === 'sqrt') { return 'square root of x'; }
    if (key === 'twox') { return '2x'; }
    if (key === 'one') { return '1'; }
    return key;
  }

  function volumeOfRevolution(key, a, b) {
    if (b <= a) { throw new Error('The upper limit b must be greater than the lower limit a.'); }
    var n = 1000;
    var h = (b - a) / n;
    var sum = 0;
    for (var i = 0; i <= n; i++) {
      var x = a + i * h;
      var fv = functionValue(key, x);
      var term = fv * fv;
      var weight = 1;
      if (i === 0 || i === n) { weight = 1; }
      else if (i % 2 === 1) { weight = 4; }
      else { weight = 2; }
      sum = sum + weight * term;
    }
    var integral = sum * h / 3;
    return round4(Math.PI * integral);
  }

  function volumeResultText(key, aValue, bValue) {
    var a = readNumber(aValue, 'a');
    var b = readNumber(bValue, 'b');
    var volume = volumeOfRevolution(key, a, b);
    var inPi = round4(volume / Math.PI);
    var text = 'Revolving y equals ' + functionLabel(key) + ' from ' + a + ' to ' + b + ' around the x axis gives a volume of ' + volume + ' cubic units. ';
    text = text + 'That is about ' + inPi + ' times pi.';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { functionValue: functionValue, volumeOfRevolution: volumeOfRevolution, volumeResultText: volumeResultText };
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
    var root = document.querySelector('[data-tool-shell="volume-of-solids-of-revolution-solver"]');
    if (!root) { return; }
    var funcSel = root.querySelector('#vs-function');
    var aInput = root.querySelector('#vs-a');
    var bInput = root.querySelector('#vs-b');
    var result = root.querySelector('#vs-result');
    var error = root.querySelector('#vs-error');
    var status = root.querySelector('#vs-status');
    var visualEmpty = root.querySelector('#vs-visual-empty');
    var visualContent = root.querySelector('#vs-visual-content');
    var visualText = root.querySelector('#vs-visual-text');
    if (!funcSel || !aInput || !bInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) { visualEmpty.hidden = false; visualContent.hidden = true; return; }
      visualEmpty.hidden = true; visualContent.hidden = false; visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var volume;
      try {
        text = volumeResultText(funcSel.value, aInput.value, bInput.value);
        volume = volumeOfRevolution(funcSel.value, Number(aInput.value), Number(bInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('Picture thin disks stacked along the x axis from ' + aInput.value + ' to ' + bInput.value + '. Each disk has radius y, so its area is pi times y squared, and adding the disks gives a volume of ' + volume + ' cubic units.');
    }

    function clearAll() {
      aInput.value = ''; bInput.value = '';
      result.textContent = ''; error.textContent = ''; status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [funcSel, aInput, bInput].forEach(bindKeys);

    root.querySelector('#vs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#vs-clear').addEventListener('click', clearAll);
    root.querySelector('#vs-example').addEventListener('click', function () {
      funcSel.value = 'x'; aInput.value = '0'; bInput.value = '1';
      calculateNow();
    });
    root.querySelector('#vs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'volume-of-solids-of-revolution-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
