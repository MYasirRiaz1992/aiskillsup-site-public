(function () {
  'use strict';

  var ML_PER_KG = { low: 35, moderate: 40, high: 45 };
  var GLASS_ML = 250;

  function formatNumber(value, decimals) {
    var rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    return String(rounded);
  }

  function calculateWaterIntake(weightKg, activity) {
    if (typeof weightKg !== 'number' || isNaN(weightKg) || weightKg <= 0 || weightKg > 500) {
      throw new Error('Weight must be a number from 1 to 500 kilograms.');
    }
    var perKg = ML_PER_KG[activity];
    if (typeof perKg !== 'number') {
      throw new Error('Choose an activity level.');
    }
    var ml = weightKg * perKg;
    var litres = ml / 1000;
    var glasses = ml / GLASS_ML;
    return { ml: ml, litres: litres, glasses: glasses, perKg: perKg };
  }

  function waterResultText(data) {
    return 'Drink ' + formatNumber(data.litres, 1) + ' litres a day (' + formatNumber(data.glasses, 1) + ' glasses)';
  }

  function waterVisual(litres, glasses) {
    if (typeof litres !== 'number' || isNaN(litres) || litres <= 0) { return null; }
    var percent = litres / 4 * 100;
    if (percent > 100) { percent = 100; }
    var text = 'Drink ' + formatNumber(litres, 1) + ' litres a day (' + formatNumber(glasses, 1) + ' glasses)';
    return { percent: percent, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateWaterIntake: calculateWaterIntake, waterVisual: waterVisual, waterResultText: waterResultText, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="water-intake-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#wi-weight');
    var activityInput = root.querySelector('#wi-activity');
    var result = root.querySelector('#wi-result');
    var error = root.querySelector('#wi-error');
    var status = root.querySelector('#wi-status');
    var visualEmpty = root.querySelector('#wi-visual-empty');
    var visualContent = root.querySelector('#wi-visual-content');
    var visualText = root.querySelector('#wi-visual-text');
    var visualFill = root.querySelector('#wi-visual-fill');
    if (!weightInput || !activityInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      visualFill.style.width = data.percent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      if (weightInput.value.trim() === '') {
        error.textContent = 'Enter your weight in kilograms.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var weight = Number(weightInput.value);
      var data;
      try {
        data = calculateWaterIntake(weight, activityInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = waterResultText(data);
      renderVisual(waterVisual(data.litres, data.glasses));
    }
    root.querySelector('#wi-calculate').addEventListener('click', calculate);

    function clearAll() {
      weightInput.value = '';
      activityInput.value = 'moderate';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      weightInput.focus();
    }
    root.querySelector('#wi-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    weightInput.addEventListener('keydown', onKey);
    activityInput.addEventListener('keydown', onKey);

    root.querySelector('#wi-example').addEventListener('click', function () {
      weightInput.value = '70';
      activityInput.value = 'moderate';
      calculate();
    });
    root.querySelector('#wi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'water-intake-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
