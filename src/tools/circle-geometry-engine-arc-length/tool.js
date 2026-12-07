(function () {
  'use strict';

  function round2(amount) {
    return Math.round(amount * 100) / 100;
  }

  function formatNumber(amount) {
    return String(round2(amount));
  }

  function validateInputs(radius, angle) {
    if (typeof radius !== 'number' || isNaN(radius) || !isFinite(radius) || radius <= 0) {
      throw new Error('Radius must be more than zero.');
    }
    if (typeof angle !== 'number' || isNaN(angle) || !isFinite(angle) || angle < 0 || angle > 360) {
      throw new Error('Sector angle must be between 0 and 360 degrees.');
    }
  }

  function circleGeometry(radius, angle) {
    validateInputs(radius, angle);
    var diameter = 2 * radius;
    var circumference = 2 * Math.PI * radius;
    var area = Math.PI * radius * radius;
    var arcLength = circumference * angle / 360;
    var sectorArea = area * angle / 360;
    return {
      radius: radius,
      angle: angle,
      diameter: diameter,
      circumference: circumference,
      area: area,
      arcLength: arcLength,
      sectorArea: sectorArea
    };
  }

  function resultText(radius, angle) {
    var g = circleGeometry(radius, angle);
    return 'For a radius of ' + formatNumber(radius) + ', the diameter is ' + formatNumber(g.diameter) + ', the circumference is ' + formatNumber(g.circumference) + ', and the area is ' + formatNumber(g.area) + '. A sector with an angle of ' + formatNumber(angle) + ' degrees has an arc length of ' + formatNumber(g.arcLength) + ' and a sector area of ' + formatNumber(g.sectorArea) + '.';
  }

  function circleVisual(radius, angle) {
    var g;
    try { g = circleGeometry(radius, angle); } catch (e) { return null; }
    var top = Math.max(g.circumference, g.area, g.arcLength, g.sectorArea, g.diameter);
    var bars = [];
    bars.push({ label: 'Diameter: ' + formatNumber(g.diameter), value: g.diameter, width: top === 0 ? 0 : g.diameter / top * 100 });
    bars.push({ label: 'Circumference: ' + formatNumber(g.circumference), value: g.circumference, width: top === 0 ? 0 : g.circumference / top * 100 });
    bars.push({ label: 'Area: ' + formatNumber(g.area), value: g.area, width: top === 0 ? 0 : g.area / top * 100 });
    bars.push({ label: 'Arc length: ' + formatNumber(g.arcLength), value: g.arcLength, width: top === 0 ? 0 : g.arcLength / top * 100 });
    bars.push({ label: 'Sector area: ' + formatNumber(g.sectorArea), value: g.sectorArea, width: top === 0 ? 0 : g.sectorArea / top * 100 });
    return {
      bars: bars,
      text: 'A radius of ' + formatNumber(radius) + ' gives a circumference of ' + formatNumber(g.circumference) + ' and an area of ' + formatNumber(g.area) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { circleGeometry: circleGeometry, resultText: resultText, circleVisual: circleVisual };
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
    var root = document.querySelector('[data-tool-shell="circle-geometry-engine-arc-length"]');
    if (!root) { return; }
    var radiusInput = root.querySelector('#cg-radius');
    var angleInput = root.querySelector('#cg-angle');
    var result = root.querySelector('#cg-result');
    var error = root.querySelector('#cg-error');
    var status = root.querySelector('#cg-status');
    var visualEmpty = root.querySelector('#cg-visual-empty');
    var visualContent = root.querySelector('#cg-visual-content');
    var visualText = root.querySelector('#cg-visual-text');
    var visualBars = root.querySelector('#cg-visual-bars');
    if (!radiusInput || !angleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cg-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cg-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (radiusInput.value.trim() === '' || angleInput.value.trim() === '') {
        error.textContent = 'Enter the radius and the sector angle first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var radius = Number(radiusInput.value);
      var angle = Number(angleInput.value);
      if (isNaN(radius) || !isFinite(radius) || radius <= 0) {
        error.textContent = 'Radius must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(angle) || !isFinite(angle) || angle < 0 || angle > 360) {
        error.textContent = 'Sector angle must be between 0 and 360 degrees.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(radius, angle); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(circleVisual(radius, angle));
    }

    function clearAll() {
      radiusInput.value = '';
      angleInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      radiusInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(radiusInput);
    bindKeys(angleInput);

    root.querySelector('#cg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cg-clear').addEventListener('click', clearAll);
    root.querySelector('#cg-example').addEventListener('click', function () {
      radiusInput.value = '5';
      angleInput.value = '90';
      calculateNow();
    });
    root.querySelector('#cg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'circle-geometry-engine-arc-length-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
