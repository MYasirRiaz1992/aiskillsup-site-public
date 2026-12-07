(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  // Coefficient of the k-th sine term (k starts at 1) in the Fourier series
  // of a square wave with amplitude 1 and period 2 pi. Only odd harmonics
  // appear, so term k uses harmonic 2k - 1 and coefficient 4 / (pi * (2k - 1)).
  function fourierCoefficient(k) {
    if (!k || k < 1 || Math.floor(k) !== k) {
      throw new Error('The term number must be a whole number of 1 or more.');
    }
    var harmonic = 2 * k - 1;
    return 4 / (Math.PI * harmonic);
  }

  function fourierCoefficients(nTerms) {
    if (!nTerms || nTerms < 1 || nTerms > 10 || Math.floor(nTerms) !== nTerms) {
      throw new Error('Pick a number of terms from 1 to 10.');
    }
    var rows = [];
    for (var k = 1; k <= nTerms; k++) {
      rows.push({ term: k, harmonic: 2 * k - 1, coefficient: fourierCoefficient(k) });
    }
    return rows;
  }

  // Partial sum with nTerms terms at the point x.
  function fourierPartialSum(nTerms, x) {
    var rows = fourierCoefficients(nTerms);
    var total = 0;
    for (var i = 0; i < rows.length; i++) {
      total = total + rows[i].coefficient * Math.sin(rows[i].harmonic * x);
    }
    return total;
  }

  // Partial sum at five sample points across one half period.
  function fourierSampleValues(nTerms) {
    var points = [0, Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4, Math.PI];
    var labels = ['x = 0', 'x = pi / 4', 'x = pi / 2', 'x = 3 pi / 4', 'x = pi'];
    var rows = [];
    for (var i = 0; i < points.length; i++) {
      rows.push({ label: labels[i], x: points[i], value: fourierPartialSum(nTerms, points[i]) });
    }
    return rows;
  }

  function resultText(nTerms) {
    var rows = fourierCoefficients(nTerms);
    var first = rows[0].coefficient;
    var text = 'With ' + nTerms + ' term' + (nTerms === 1 ? '' : 's') + ', the first harmonic is (4 / pi) times sin(x), about ' + round4(first) + ' times sin(x). ';
    var parts = [];
    for (var i = 0; i < rows.length; i++) {
      parts.push('term ' + rows[i].term + ' (harmonic ' + rows[i].harmonic + '): ' + round4(rows[i].coefficient));
    }
    text = text + 'Coefficients: ' + parts.join(', ') + '. ';
    var samples = fourierSampleValues(nTerms);
    var sampleParts = [];
    for (var j = 0; j < samples.length; j++) {
      sampleParts.push(samples[j].label + ': ' + round4(samples[j].value));
    }
    text = text + 'Partial sum at sample points: ' + sampleParts.join(', ') + '.';
    return text;
  }

  function fourierVisual(nTerms) {
    var samples;
    try { samples = fourierSampleValues(nTerms); } catch (e) { return null; }
    var bars = [];
    var maxAbs = 0;
    for (var i = 0; i < samples.length; i++) {
      if (Math.abs(samples[i].value) > maxAbs) { maxAbs = Math.abs(samples[i].value); }
    }
    if (maxAbs === 0) { maxAbs = 1; }
    for (var j = 0; j < samples.length; j++) {
      bars.push({
        label: samples[j].label + ': ' + round4(samples[j].value),
        value: samples[j].value,
        width: Math.abs(samples[j].value) / maxAbs * 100
      });
    }
    var text = 'Partial sum with ' + nTerms + ' term' + (nTerms === 1 ? '' : 's') + ' at five sample points. A square wave of amplitude 1 has the value 1 between 0 and pi, so the bars should move toward 1 as more terms are added.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fourierCoefficient: fourierCoefficient, fourierCoefficients: fourierCoefficients, fourierPartialSum: fourierPartialSum, fourierSampleValues: fourierSampleValues, resultText: resultText, fourierVisual: fourierVisual };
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
    var root = document.querySelector('[data-tool-shell="fourier-series-visualizer"]');
    if (!root) { return; }
    var termsInput = root.querySelector('#fs-terms');
    var result = root.querySelector('#fs-result');
    var error = root.querySelector('#fs-error');
    var status = root.querySelector('#fs-status');
    var visualEmpty = root.querySelector('#fs-visual-empty');
    var visualContent = root.querySelector('#fs-visual-content');
    var visualText = root.querySelector('#fs-visual-text');
    var visualBars = root.querySelector('#fs-visual-bars');
    if (!termsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'fs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'fs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var nTerms = Number(termsInput.value);
      var text;
      try { text = resultText(nTerms); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(fourierVisual(nTerms));
    }

    function clearAll() {
      termsInput.value = '3';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      termsInput.focus();
    }

    termsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#fs-clear').addEventListener('click', clearAll);
    root.querySelector('#fs-example').addEventListener('click', function () {
      termsInput.value = '3';
      calculateNow();
    });
    root.querySelector('#fs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fourier-series-visualizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
