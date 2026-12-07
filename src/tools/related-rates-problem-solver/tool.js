(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function needNumber(value, message) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error(message);
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(message);
    }
    return num;
  }

  function ladderTopHeight(ladder, bottom) {
    return Math.sqrt(ladder * ladder - bottom * bottom);
  }

  function ladderTopSpeed(ladder, bottom, bottomSpeed) {
    if (ladder <= 0) { throw new Error('The ladder length must be above zero.'); }
    if (bottom < 0 || bottom >= ladder) { throw new Error('The bottom distance must be at least zero and less than the ladder length.'); }
    var height = ladderTopHeight(ladder, bottom);
    return -bottom * bottomSpeed / height;
  }

  function sphereVolumeRate(radius, radiusRate) {
    if (radius < 0) { throw new Error('The radius must be at least zero.'); }
    return 4 * Math.PI * radius * radius * radiusRate;
  }

  function relatedRatesText(problem, ladder, bottom, bottomSpeed, radius, radiusRate) {
    if (problem === 'ladder') {
      var len = needNumber(ladder, 'Enter the ladder length.');
      var bot = needNumber(bottom, 'Enter the bottom distance from the wall.');
      var spd = needNumber(bottomSpeed, 'Enter the bottom speed.');
      var top = ladderTopHeight(len, bot);
      var rate = ladderTopSpeed(len, bot, spd);
      return 'Ladder: height y = ' + round4(top) + ' m. Top speed dy/dt = -x dx/dt / y = ' + round4(rate) + ' m/s. The top moves down at ' + round4(Math.abs(rate)) + ' m/s.';
    }
    if (problem === 'sphere') {
      var rad = needNumber(radius, 'Enter the sphere radius.');
      var dr = needNumber(radiusRate, 'Enter the rate of change of the radius.');
      var dv = sphereVolumeRate(rad, dr);
      return 'Sphere: dV/dt = 4 pi r squared dr/dt = ' + round4(dv) + ' cubic metres per second. Volume V = 4/3 pi r cubed.';
    }
    throw new Error('Choose a problem first.');
  }

  function relatedRatesVisual(problem, ladder, bottom, bottomSpeed, radius, radiusRate) {
    var value = 0;
    var text = '';
    try {
      if (problem === 'ladder') {
        value = Math.abs(ladderTopSpeed(Number(ladder), Number(bottom), Number(bottomSpeed)));
        text = 'Top speed magnitude: ' + round4(value) + ' m/s.';
      } else {
        value = Math.abs(sphereVolumeRate(Number(radius), Number(radiusRate)));
        text = 'Volume rate magnitude: ' + round4(value) + ' cubic metres per second.';
      }
    } catch (e) { return null; }
    if (!isFinite(value)) { return null; }
    var width = Math.min(100, value * 10);
    if (value > 10) { width = 100; }
    return { bars: [{ label: text, value: value, width: width }], text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ladderTopHeight: ladderTopHeight, ladderTopSpeed: ladderTopSpeed, sphereVolumeRate: sphereVolumeRate, relatedRatesText: relatedRatesText, relatedRatesVisual: relatedRatesVisual };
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
    var root = document.querySelector('[data-tool-shell="related-rates-problem-solver"]');
    if (!root) { return; }
    var problemInput = root.querySelector('#rr-problem');
    var ladderInput = root.querySelector('#rr-ladder');
    var bottomInput = root.querySelector('#rr-bottom');
    var speedInput = root.querySelector('#rr-speed');
    var radiusInput = root.querySelector('#rr-radius');
    var rateInput = root.querySelector('#rr-rate');
    var result = root.querySelector('#rr-result');
    var error = root.querySelector('#rr-error');
    var status = root.querySelector('#rr-status');
    var visualEmpty = root.querySelector('#rr-visual-empty');
    var visualContent = root.querySelector('#rr-visual-content');
    var visualText = root.querySelector('#rr-visual-text');
    var visualBars = root.querySelector('#rr-visual-bars');
    if (!problemInput || !ladderInput || !bottomInput || !speedInput || !radiusInput || !rateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'rr-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'rr-visual-fill');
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
        text = relatedRatesText(problemInput.value, ladderInput.value, bottomInput.value, speedInput.value, radiusInput.value, rateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(relatedRatesVisual(problemInput.value, ladderInput.value, bottomInput.value, speedInput.value, radiusInput.value, rateInput.value));
    }

    function clearAll() {
      problemInput.value = 'ladder';
      ladderInput.value = '';
      bottomInput.value = '';
      speedInput.value = '';
      radiusInput.value = '';
      rateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      ladderInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [problemInput, ladderInput, bottomInput, speedInput, radiusInput, rateInput].forEach(bindKeys);

    root.querySelector('#rr-calculate').addEventListener('click', calculateNow);
    root.querySelector('#rr-clear').addEventListener('click', clearAll);
    root.querySelector('#rr-example').addEventListener('click', function () {
      problemInput.value = 'ladder';
      ladderInput.value = '10';
      bottomInput.value = '6';
      speedInput.value = '1';
      radiusInput.value = '';
      rateInput.value = '';
      calculateNow();
    });
    root.querySelector('#rr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'related-rates-problem-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
