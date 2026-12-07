(function () {
  'use strict';

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function checkPositive(num, label) {
    if (typeof num !== 'number' || isNaN(num) || !isFinite(num) || num <= 0) {
      throw new Error(label + ' must be more than zero.');
    }
  }

  function wallpaperCalc(lengthFt, widthFt, heightFt, coverageSqFt) {
    checkPositive(lengthFt, 'Room length');
    checkPositive(widthFt, 'Room width');
    checkPositive(heightFt, 'Ceiling height');
    checkPositive(coverageSqFt, 'Roll coverage');
    var perimeter = 2 * (lengthFt + widthFt);
    var wallArea = perimeter * heightFt;
    var rollsExact = wallArea / coverageSqFt;
    var rolls = Math.ceil(rollsExact);
    return {
      perimeter: roundTwo(perimeter),
      wallArea: roundTwo(wallArea),
      rollsExact: roundTwo(rollsExact),
      rolls: rolls
    };
  }

  function resultText(lengthFt, widthFt, heightFt, coverageSqFt) {
    var out = wallpaperCalc(lengthFt, widthFt, heightFt, coverageSqFt);
    return 'Room perimeter ' + out.perimeter + ' feet. Wall area ' + out.wallArea + ' square feet. You need ' + out.rollsExact.toFixed(2) + ' rolls, so buy ' + out.rolls + ' rolls. The roll coverage is a standard figure and the tool rounds up.';
  }

  function wallpaperVisual(lengthFt, widthFt, heightFt, coverageSqFt) {
    var out;
    try { out = wallpaperCalc(lengthFt, widthFt, heightFt, coverageSqFt); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Wall area: ' + out.wallArea + ' square feet', value: out.wallArea, width: Math.min(100, out.wallArea / 5) });
    bars.push({ label: 'Rolls to buy: ' + out.rolls, value: out.rolls, width: Math.min(100, out.rolls * 10) });
    return {
      bars: bars,
      text: 'Wall area ' + out.wallArea + ' square feet. Buy ' + out.rolls + ' rolls.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { wallpaperCalc: wallpaperCalc, resultText: resultText, wallpaperVisual: wallpaperVisual, roundTwo: roundTwo };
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
    var root = document.querySelector('[data-tool-shell="wallpaper-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#wp-length');
    var widthInput = root.querySelector('#wp-width');
    var heightInput = root.querySelector('#wp-height');
    var coverInput = root.querySelector('#wp-cover');
    var result = root.querySelector('#wp-result');
    var error = root.querySelector('#wp-error');
    var status = root.querySelector('#wp-status');
    var visualEmpty = root.querySelector('#wp-visual-empty');
    var visualContent = root.querySelector('#wp-visual-content');
    var visualText = root.querySelector('#wp-visual-text');
    var visualBars = root.querySelector('#wp-visual-bars');
    if (!lengthInput || !widthInput || !heightInput || !coverInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'wp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'wp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (lengthInput.value.trim() === '' || widthInput.value.trim() === '' || heightInput.value.trim() === '' || coverInput.value.trim() === '') {
        error.textContent = 'Enter the room length, room width, ceiling height and roll coverage first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var lengthNum = Number(lengthInput.value);
      var widthNum = Number(widthInput.value);
      var heightNum = Number(heightInput.value);
      var coverNum = Number(coverInput.value);
      var text;
      try { text = resultText(lengthNum, widthNum, heightNum, coverNum); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(wallpaperVisual(lengthNum, widthNum, heightNum, coverNum));
    }

    function clearAll() {
      lengthInput.value = '';
      widthInput.value = '';
      heightInput.value = '';
      coverInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      lengthInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(lengthInput);
    bindKeys(widthInput);
    bindKeys(heightInput);
    bindKeys(coverInput);

    root.querySelector('#wp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#wp-clear').addEventListener('click', clearAll);
    root.querySelector('#wp-example').addEventListener('click', function () {
      lengthInput.value = '12';
      widthInput.value = '10';
      heightInput.value = '8';
      coverInput.value = '56';
      calculateNow();
    });
    root.querySelector('#wp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'wallpaper-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
