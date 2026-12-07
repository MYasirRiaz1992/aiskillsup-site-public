(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function checkCount(count) {
    if (count === null || count === undefined || String(count).trim() === '') {
      throw new Error('Enter how many terms you want, n.');
    }
    var n = Number(count);
    if (isNaN(n) || !isFinite(n) || Math.floor(n) !== n) {
      throw new Error('The number of terms n must be a whole number.');
    }
    if (n < 1 || n > 50) {
      throw new Error('The number of terms n must be between 1 and 50.');
    }
    return n;
  }

  function checkNumber(value, name) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + name + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(name + ' must be a number.');
    }
    return num;
  }

  function arithmeticTerms(first, diff, count) {
    var n = checkCount(count);
    var a = checkNumber(first, 'the first term');
    var d = checkNumber(diff, 'the common difference');
    var terms = [];
    for (var i = 0; i < n; i++) {
      terms.push(round4(a + i * d));
    }
    return terms;
  }

  function geometricTerms(first, ratio, count) {
    var n = checkCount(count);
    var a = checkNumber(first, 'the first term');
    var r = checkNumber(ratio, 'the common ratio');
    var terms = [];
    for (var i = 0; i < n; i++) {
      terms.push(round4(a * Math.pow(r, i)));
    }
    return terms;
  }

  function arithmeticSum(first, diff, count) {
    var terms = arithmeticTerms(first, diff, count);
    var sum = 0;
    for (var i = 0; i < terms.length; i++) { sum = sum + terms[i]; }
    return round4(sum);
  }

  function geometricSum(first, ratio, count) {
    var terms = geometricTerms(first, ratio, count);
    var sum = 0;
    for (var i = 0; i < terms.length; i++) { sum = sum + terms[i]; }
    return round4(sum);
  }

  function nthTerm(type, first, step, count) {
    var terms = type === 'geometric' ? geometricTerms(first, step, count) : arithmeticTerms(first, step, count);
    return terms[terms.length - 1];
  }

  function sequenceResult(type, first, step, count) {
    var n = checkCount(count);
    var terms;
    var sum;
    var stepLabel;
    if (type === 'geometric') {
      terms = geometricTerms(first, step, n);
      sum = geometricSum(first, step, n);
      stepLabel = 'common ratio';
    } else if (type === 'arithmetic') {
      terms = arithmeticTerms(first, step, n);
      sum = arithmeticSum(first, step, n);
      stepLabel = 'common difference';
    } else {
      throw new Error('Choose a sequence type first.');
    }
    return { type: type, terms: terms, nthTerm: terms[terms.length - 1], sum: sum, stepLabel: stepLabel, count: n };
  }

  function sequenceResultText(type, first, step, count) {
    var data = sequenceResult(type, first, step, count);
    var kind = type === 'geometric' ? 'Geometric' : 'Arithmetic';
    return kind + ' sequence, first ' + data.count + ' terms: ' + data.terms.join(', ') + '. The ' + data.count + 'th term is ' + data.nthTerm + ' and the sum of the first ' + data.count + ' terms is ' + data.sum + '.';
  }

  function sequenceVisual(type, first, step, count) {
    var data;
    try { data = sequenceResult(type, first, step, count); } catch (e) { return null; }
    var maxAbs = 0;
    for (var i = 0; i < data.terms.length; i++) {
      if (Math.abs(data.terms[i]) > maxAbs) { maxAbs = Math.abs(data.terms[i]); }
    }
    var bars = [];
    for (var j = 0; j < data.terms.length; j++) {
      bars.push({
        label: 'Term ' + (j + 1) + ': ' + data.terms[j],
        value: data.terms[j],
        width: maxAbs === 0 ? 0 : Math.abs(data.terms[j]) / maxAbs * 100
      });
    }
    return { bars: bars, text: 'Terms: ' + data.terms.join(', ') + '. Sum: ' + data.sum + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { arithmeticTerms: arithmeticTerms, geometricTerms: geometricTerms, arithmeticSum: arithmeticSum, geometricSum: geometricSum, nthTerm: nthTerm, sequenceResult: sequenceResult, sequenceResultText: sequenceResultText, sequenceVisual: sequenceVisual };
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
    var root = document.querySelector('[data-tool-shell="sequence-series-generator"]');
    if (!root) { return; }
    var typeInput = root.querySelector('#ss-type');
    var firstInput = root.querySelector('#ss-first');
    var stepInput = root.querySelector('#ss-step');
    var countInput = root.querySelector('#ss-count');
    var result = root.querySelector('#ss-result');
    var error = root.querySelector('#ss-error');
    var status = root.querySelector('#ss-status');
    var visualEmpty = root.querySelector('#ss-visual-empty');
    var visualContent = root.querySelector('#ss-visual-content');
    var visualText = root.querySelector('#ss-visual-text');
    var visualBars = root.querySelector('#ss-visual-bars');
    if (!typeInput || !firstInput || !stepInput || !countInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ss-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ss-visual-fill');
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
        text = sequenceResultText(typeInput.value, firstInput.value, stepInput.value, countInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(sequenceVisual(typeInput.value, firstInput.value, stepInput.value, countInput.value));
    }

    function clearAll() {
      typeInput.value = 'arithmetic';
      firstInput.value = '';
      stepInput.value = '';
      countInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      firstInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [typeInput, firstInput, stepInput, countInput].forEach(bindKeys);

    root.querySelector('#ss-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ss-clear').addEventListener('click', clearAll);
    root.querySelector('#ss-example').addEventListener('click', function () {
      typeInput.value = 'arithmetic';
      firstInput.value = '2';
      stepInput.value = '3';
      countInput.value = '10';
      calculateNow();
    });
    root.querySelector('#ss-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ss-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sequence-series-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
