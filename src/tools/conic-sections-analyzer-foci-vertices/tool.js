(function () {
  'use strict';

  function round2(amount) {
    return Math.round(amount * 100) / 100;
  }

  function formatNumber(amount) {
    return String(round2(amount));
  }

  function formatPoint(x, y) {
    return '(' + formatNumber(x) + ', ' + formatNumber(y) + ')';
  }

  function validateInputs(a, b) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a) || a <= 0) {
      throw new Error('a must be more than zero.');
    }
    if (typeof b !== 'number' || isNaN(b) || !isFinite(b) || b <= 0) {
      throw new Error('b must be more than zero.');
    }
  }

  function conicSections(a, b, type) {
    validateInputs(a, b);
    if (type !== 'ellipse' && type !== 'hyperbola') {
      throw new Error('Pick ellipse or hyperbola from the list.');
    }
    if (type === 'ellipse') {
      if (a === b) {
        return {
          type: 'circle',
          a: a,
          b: b,
          c: 0,
          eccentricity: 0,
          vertices: [formatPoint(a, 0), formatPoint(-a, 0), formatPoint(0, a), formatPoint(0, -a)],
          foci: [formatPoint(0, 0)],
          majorAxis: 'equal'
        };
      }
      var c;
      var vertices;
      var foci;
      var eccentricity;
      var majorAxis;
      if (a > b) {
        c = Math.sqrt(a * a - b * b);
        vertices = [formatPoint(a, 0), formatPoint(-a, 0), formatPoint(0, b), formatPoint(0, -b)];
        foci = [formatPoint(c, 0), formatPoint(-c, 0)];
        eccentricity = c / a;
        majorAxis = 'x';
      } else {
        c = Math.sqrt(b * b - a * a);
        vertices = [formatPoint(a, 0), formatPoint(-a, 0), formatPoint(0, b), formatPoint(0, -b)];
        foci = [formatPoint(0, c), formatPoint(0, -c)];
        eccentricity = c / b;
        majorAxis = 'y';
      }
      return {
        type: 'ellipse',
        a: a,
        b: b,
        c: c,
        eccentricity: eccentricity,
        vertices: vertices,
        foci: foci,
        majorAxis: majorAxis
      };
    }
    var hc = Math.sqrt(a * a + b * b);
    return {
      type: 'hyperbola',
      a: a,
      b: b,
      c: hc,
      eccentricity: hc / a,
      vertices: [formatPoint(a, 0), formatPoint(-a, 0)],
      foci: [formatPoint(hc, 0), formatPoint(-hc, 0)],
      majorAxis: 'x'
    };
  }

  function resultText(a, b, type) {
    var r = conicSections(a, b, type);
    var typeWord = r.type === 'circle' ? 'a circle' : r.type === 'ellipse' ? 'an ellipse' : 'a hyperbola';
    var text = 'This is ' + typeWord + ' with a = ' + formatNumber(a) + ' and b = ' + formatNumber(b) + '. Vertices: ' + r.vertices.join(', ') + '. Foci: ' + r.foci.join(', ') + '. Eccentricity: ' + formatNumber(r.eccentricity) + '.';
    if (r.type === 'circle') {
      text = text + ' Because a equals b, the ellipse is a circle, so the foci meet at the centre (0, 0).';
    }
    return text;
  }

  function conicVisual(a, b, type) {
    var r;
    try { r = conicSections(a, b, type); } catch (e) { return null; }
    var top = Math.max(r.a, r.b, r.c, 1);
    var bars = [];
    bars.push({ label: 'a: ' + formatNumber(r.a), value: r.a, width: r.a / top * 100 });
    bars.push({ label: 'b: ' + formatNumber(r.b), value: r.b, width: r.b / top * 100 });
    bars.push({ label: 'Distance to focus (c): ' + formatNumber(r.c), value: r.c, width: r.c / top * 100 });
    bars.push({ label: 'Eccentricity: ' + formatNumber(r.eccentricity), value: r.eccentricity, width: Math.min(r.eccentricity, top) / top * 100 });
    return {
      bars: bars,
      text: 'a = ' + formatNumber(r.a) + ', b = ' + formatNumber(r.b) + ', c = ' + formatNumber(r.c) + ', eccentricity = ' + formatNumber(r.eccentricity) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { conicSections: conicSections, resultText: resultText, conicVisual: conicVisual };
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
    var root = document.querySelector('[data-tool-shell="conic-sections-analyzer-foci-vertices"]');
    if (!root) { return; }
    var typeInput = root.querySelector('#cs-type');
    var aInput = root.querySelector('#cs-a');
    var bInput = root.querySelector('#cs-b');
    var result = root.querySelector('#cs-result');
    var error = root.querySelector('#cs-error');
    var status = root.querySelector('#cs-status');
    var visualEmpty = root.querySelector('#cs-visual-empty');
    var visualContent = root.querySelector('#cs-visual-content');
    var visualText = root.querySelector('#cs-visual-text');
    var visualBars = root.querySelector('#cs-visual-bars');
    if (!typeInput || !aInput || !bInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '') {
        error.textContent = 'Enter a and b first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = Number(aInput.value);
      var b = Number(bInput.value);
      var text;
      try { text = resultText(a, b, typeInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(conicVisual(a, b, typeInput.value));
    }

    function clearAll() {
      typeInput.value = 'ellipse';
      aInput.value = '';
      bInput.value = '';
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
    bindKeys(aInput);
    bindKeys(bInput);
    typeInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cs-clear').addEventListener('click', clearAll);
    root.querySelector('#cs-example').addEventListener('click', function () {
      typeInput.value = 'ellipse';
      aInput.value = '5';
      bInput.value = '3';
      calculateNow();
    });
    root.querySelector('#cs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'conic-sections-analyzer-foci-vertices-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
