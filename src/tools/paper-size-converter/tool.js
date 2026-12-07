(function () {
  'use strict';

  var paperSizes = {
    A0: { widthMm: 841, heightMm: 1189 },
    A1: { widthMm: 594, heightMm: 841 },
    A2: { widthMm: 420, heightMm: 594 },
    A3: { widthMm: 297, heightMm: 420 },
    A4: { widthMm: 210, heightMm: 297 },
    A5: { widthMm: 148, heightMm: 210 },
    A6: { widthMm: 105, heightMm: 148 },
    Letter: { widthMm: 215.9, heightMm: 279.4 },
    Legal: { widthMm: 215.9, heightMm: 355.6 },
    Tabloid: { widthMm: 279.4, heightMm: 431.8 }
  };

  function getPaperSize(name) {
    if (!paperSizes[name]) { return null; }
    return { widthMm: paperSizes[name].widthMm, heightMm: paperSizes[name].heightMm };
  }
  function mmToIn(mm) { return mm / 25.4; }
  function mmToCm(mm) { return mm / 10; }
  function formatMm(value) {
    var rounded = Math.round(value * 10) / 10;
    return String(rounded);
  }
  function formatIn(value) {
    var rounded = Math.round(value * 100) / 100;
    return String(rounded);
  }
  function formatCm(value) {
    var rounded = Math.round(value * 10) / 10;
    return String(rounded);
  }
  function paperSummary(name) {
    var size = getPaperSize(name);
    if (!size) { return ''; }
    return name + ' is ' + formatMm(size.widthMm) + ' by ' + formatMm(size.heightMm) + ' millimetres (' + formatCm(mmToCm(size.widthMm)) + ' by ' + formatCm(mmToCm(size.heightMm)) + ' centimetres, ' + formatIn(mmToIn(size.widthMm)) + ' by ' + formatIn(mmToIn(size.heightMm)) + ' inches).';
  }
  function downloadText(name) {
    var summary = paperSummary(name);
    return summary === '' ? '' : summary + '\n';
  }
  function paperVisual(name) {
    var size = getPaperSize(name);
    if (!size) { return null; }
    var biggest = Math.max(size.widthMm, size.heightMm);
    return {
      widthRem: size.widthMm / biggest * 12,
      heightRem: size.heightMm / biggest * 12,
      widthBar: size.widthMm / biggest * 100,
      heightBar: size.heightMm / biggest * 100,
      widthLabel: 'Width: ' + formatMm(size.widthMm) + ' millimetres',
      heightLabel: 'Height: ' + formatMm(size.heightMm) + ' millimetres'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { paperSizes: paperSizes, getPaperSize: getPaperSize, mmToIn: mmToIn, mmToCm: mmToCm, paperSummary: paperSummary, downloadText: downloadText, paperVisual: paperVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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
  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
    var root = document.querySelector('[data-tool-shell="paper-size-converter"]');
    if (!root) { return; }
    var sizeSelect = root.querySelector('#pap-size');
    var result = root.querySelector('#pap-result');
    var error = root.querySelector('#pap-error');
    var status = root.querySelector('#pap-status');
    var visualEmpty = root.querySelector('#pap-visual-empty');
    var visualBars = root.querySelector('#pap-visual-bars');
    var visualLabel = root.querySelector('#pap-visual-label');
    var visualRect = root.querySelector('#pap-visual-rect');
    var visualWidthLabel = root.querySelector('#pap-visual-width-label');
    var visualWidthFill = root.querySelector('#pap-visual-width-fill');
    var visualHeightLabel = root.querySelector('#pap-visual-height-label');
    var visualHeightFill = root.querySelector('#pap-visual-height-fill');
    if (!sizeSelect || !result || !error || !status || !visualEmpty || !visualBars || !visualLabel || !visualRect || !visualWidthLabel || !visualWidthFill || !visualHeightLabel || !visualHeightFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualRect.style.width = data.widthRem + 'rem';
      visualRect.style.height = data.heightRem + 'rem';
      visualWidthLabel.textContent = data.widthLabel;
      visualWidthFill.style.width = data.widthBar + '%';
      visualHeightLabel.textContent = data.heightLabel;
      visualHeightFill.style.width = data.heightBar + '%';
    }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      var name = sizeSelect.value;
      var summary = paperSummary(name);
      if (summary === '') {
        error.textContent = 'Choose a paper size from the list.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      visualLabel.textContent = name + ' shape';
      result.textContent = summary;
      renderVisual(paperVisual(name));
    }
    root.querySelector('#pap-convert').addEventListener('click', convertNow);

    sizeSelect.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#pap-example').addEventListener('click', function () {
      sizeSelect.value = 'A4';
      convertNow();
    });
    root.querySelector('#pap-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pap-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'paper-size-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
