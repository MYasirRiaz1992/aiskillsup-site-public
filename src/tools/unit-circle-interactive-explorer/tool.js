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

  // Values on the unit circle at one angle. Tan is null where cos is zero.
  function circleNums(deg) {
    var norm = ((deg % 360) + 360) % 360;
    var rad = norm * Math.PI / 180;
    var c = Math.cos(rad);
    var s = Math.sin(rad);
    var t = null;
    if (Math.abs(c) > 1e-12) {
      t = Math.tan(rad);
    }
    return { degrees: round4(norm), radians: round4(rad), cos: round4(c), sin: round4(s), tan: t === null ? null : round4(t) };
  }

  function circleResultText(angleText) {
    var angle = readNumber(angleText, 'angle');
    var v = circleNums(angle);
    var text = 'At ' + v.degrees + ' degrees, which is ' + v.radians + ' radians, cos is ' + v.cos + ' and sin is ' + v.sin + '. ';
    if (v.tan === null) {
      text = text + 'Tan is not defined at this angle, because cos is zero there. ';
    } else {
      text = text + 'Tan is ' + v.tan + '. ';
    }
    text = text + 'The point on the unit circle is (' + v.cos + ', ' + v.sin + ').';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { circleNums: circleNums, circleResultText: circleResultText };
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
    var root = document.querySelector('[data-tool-shell="unit-circle-interactive-explorer"]');
    if (!root) { return; }
    var angleInput = root.querySelector('#uc-angle');
    var slider = root.querySelector('#uc-slider');
    var result = root.querySelector('#uc-result');
    var error = root.querySelector('#uc-error');
    var status = root.querySelector('#uc-status');
    var visualEmpty = root.querySelector('#uc-visual-empty');
    var visualContent = root.querySelector('#uc-visual-content');
    var visualText = root.querySelector('#uc-visual-text');
    var point = root.querySelector('#uc-point');
    var radiusLine = root.querySelector('#uc-radius');
    var cosLine = root.querySelector('#uc-cos-line');
    var sinLine = root.querySelector('#uc-sin-line');
    if (!angleInput || !slider || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !point || !radiusLine || !cosLine || !sinLine) { return; }

    function renderVisual(v) {
      if (!v) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      var px = 110 + v.cos * 80;
      var py = 110 - v.sin * 80;
      point.setAttribute('cx', String(px));
      point.setAttribute('cy', String(py));
      radiusLine.setAttribute('x2', String(px));
      radiusLine.setAttribute('y2', String(py));
      cosLine.setAttribute('x2', String(px));
      sinLine.setAttribute('x1', String(px));
      sinLine.setAttribute('x2', String(px));
      sinLine.setAttribute('y2', String(py));
      visualText.textContent = 'The purple point sits at (' + v.cos + ', ' + v.sin + ') on the circle. Its horizontal distance from the centre is cos, ' + v.cos + ', and its vertical distance is sin, ' + v.sin + '.';
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var v;
      try {
        text = circleResultText(angleInput.value);
        v = circleNums(Number(angleInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(v);
    }

    function clearAll() {
      angleInput.value = '';
      slider.value = '30';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      angleInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    [angleInput].forEach(bindKeys);

    slider.addEventListener('input', function () {
      angleInput.value = slider.value;
      calculateNow();
    });

    root.querySelector('#uc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#uc-clear').addEventListener('click', clearAll);
    root.querySelector('#uc-example').addEventListener('click', function () {
      angleInput.value = '30';
      slider.value = '30';
      calculateNow();
    });
    root.querySelector('#uc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#uc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'unit-circle-interactive-explorer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
