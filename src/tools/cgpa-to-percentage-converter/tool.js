(function () {
  'use strict';

  function formatNumber(value, decimals) {
    var rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    return String(rounded);
  }

  function convertCgpaToPercentage(cgpa, scale) {
    if (typeof cgpa !== 'number' || isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
      throw new Error('CGPA must be a number from 0 to 10.');
    }
    if (typeof scale !== 'number' || isNaN(scale) || (scale !== 4 && scale !== 10)) {
      throw new Error('Choose a CGPA scale of 4.0 or 10.0.');
    }
    if (cgpa > scale) {
      throw new Error('CGPA cannot be higher than the scale of ' + formatNumber(scale, 1) + '.');
    }
    var percentage = cgpa / scale * 100;
    return { cgpa: cgpa, scale: scale, percentage: percentage };
  }

  function cgpaToPercentageResultText(data) {
    return 'CGPA ' + formatNumber(data.cgpa, 2) + ' equals ' + formatNumber(data.percentage, 1) + ' percent';
  }

  function cgpaToPercentageVisual(cgpa, percentage) {
    if (typeof cgpa !== 'number' || isNaN(cgpa) || cgpa < 0) { return null; }
    if (typeof percentage !== 'number' || isNaN(percentage) || percentage < 0) { return null; }
    var larger = Math.max(cgpa, percentage);
    if (larger === 0) { return null; }
    var bars = [
      { label: 'CGPA: ' + formatNumber(cgpa, 2), value: cgpa, percent: cgpa / larger * 100 },
      { label: 'Percentage: ' + formatNumber(percentage, 1) + ' percent', value: percentage, percent: percentage / larger * 100 }
    ];
    var text = 'CGPA ' + formatNumber(cgpa, 2) + ' equals ' + formatNumber(percentage, 1) + ' percent';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertCgpaToPercentage: convertCgpaToPercentage, cgpaToPercentageVisual: cgpaToPercentageVisual, cgpaToPercentageResultText: cgpaToPercentageResultText, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="cgpa-to-percentage-converter"]');
    if (!root) { return; }
    var cgpaInput = root.querySelector('#ctp-cgpa');
    var scaleInput = root.querySelector('#ctp-scale');
    var result = root.querySelector('#ctp-result');
    var error = root.querySelector('#ctp-error');
    var status = root.querySelector('#ctp-status');
    var visualEmpty = root.querySelector('#ctp-visual-empty');
    var visualContent = root.querySelector('#ctp-visual-content');
    var visualText = root.querySelector('#ctp-visual-text');
    var visualBars = root.querySelector('#ctp-visual-bars');
    if (!cgpaInput || !scaleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
      var j;
      for (j = 0; j < data.bars.length; j++) {
        var bar = data.bars[j];
        var row = document.createElement('div');
        row.setAttribute('class', 'ctp-visual-row');
        var label = document.createElement('p');
        label.textContent = bar.label;
        var track = document.createElement('div');
        track.setAttribute('class', 'ctp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ctp-visual-fill');
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(label);
        row.appendChild(track);
        visualBars.appendChild(row);
      }
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (cgpaInput.value.trim() === '') {
        error.textContent = 'Enter your CGPA.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var data;
      try {
        data = convertCgpaToPercentage(Number(cgpaInput.value), Number(scaleInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = cgpaToPercentageResultText(data);
      renderVisual(cgpaToPercentageVisual(data.cgpa, data.percentage));
    }
    root.querySelector('#ctp-convert').addEventListener('click', convert);

    function clearAll() {
      cgpaInput.value = '';
      scaleInput.value = '4';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      cgpaInput.focus();
    }
    root.querySelector('#ctp-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); convert(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    cgpaInput.addEventListener('keydown', onKey);
    scaleInput.addEventListener('keydown', onKey);

    root.querySelector('#ctp-example').addEventListener('click', function () {
      cgpaInput.value = '3.5';
      scaleInput.value = '4';
      convert();
    });
    root.querySelector('#ctp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ctp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cgpa-to-percentage-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
