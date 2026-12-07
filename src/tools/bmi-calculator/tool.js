(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function bmiCategory(bmi) {
    if (bmi < 18.5) { return 'Underweight'; }
    if (bmi < 25) { return 'Normal'; }
    if (bmi < 30) { return 'Overweight'; }
    return 'Obese';
  }

  function calculateBmi(weightKg, heightMetres) {
    if (!isValidNumber(weightKg) || !isValidNumber(heightMetres)) { return null; }
    if (weightKg <= 0 || weightKg > 500) { return null; }
    if (heightMetres <= 0 || heightMetres > 3) { return null; }
    var bmi = weightKg / (heightMetres * heightMetres);
    if (!isFinite(bmi)) { return null; }
    return { bmi: bmi, category: bmiCategory(bmi) };
  }

  function heightInMetresFromCm(cm) {
    if (!isValidNumber(cm) || cm <= 0 || cm > 300) { return null; }
    return cm / 100;
  }

  function heightInMetresFromFeet(feet, inches) {
    if (!isValidNumber(feet) || !isValidNumber(inches)) { return null; }
    if (feet < 1 || feet > 9) { return null; }
    if (inches < 0 || inches >= 12) { return null; }
    var totalInches = feet * 12 + inches;
    if (totalInches <= 0) { return null; }
    return totalInches * 0.0254;
  }

  function bmiVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.bmi) || data.bmi <= 0) { return null; }
    var markerPercent = ((data.bmi - 15) / 25) * 100;
    if (markerPercent < 0) { markerPercent = 0; }
    if (markerPercent > 100) { markerPercent = 100; }
    return {
      markerPercent: markerPercent,
      text: 'BMI ' + data.bmi.toFixed(1) + ', category ' + data.category
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateBmi: calculateBmi, bmiCategory: bmiCategory, bmiVisual: bmiVisual, heightInMetresFromCm: heightInMetresFromCm, heightInMetresFromFeet: heightInMetresFromFeet };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="bmi-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#bmi-weight');
    var unitSelect = root.querySelector('#bmi-height-unit');
    var cmWrap = root.querySelector('#bmi-height-cm-wrap');
    var feetWrap = root.querySelector('#bmi-height-feet-wrap');
    var cmInput = root.querySelector('#bmi-height-cm');
    var feetInput = root.querySelector('#bmi-height-feet');
    var inchesInput = root.querySelector('#bmi-height-inches');
    var result = root.querySelector('#bmi-result');
    var error = root.querySelector('#bmi-error');
    var status = root.querySelector('#bmi-status');
    var visualEmpty = root.querySelector('#bmi-visual-empty');
    var visualContent = root.querySelector('#bmi-visual-content');
    var visualText = root.querySelector('#bmi-visual-text');
    var marker = root.querySelector('#bmi-visual-marker');
    if (!weightInput || !unitSelect || !cmWrap || !feetWrap || !cmInput || !feetInput || !inchesInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !marker) { return; }

    function updateHeightFields() {
      var useFeet = unitSelect.value === 'feet';
      cmWrap.hidden = useFeet;
      feetWrap.hidden = !useFeet;
    }
    unitSelect.addEventListener('change', updateHeightFields);

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      marker.style.left = data.markerPercent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var heightMetres = null;
      if (unitSelect.value === 'feet') {
        heightMetres = heightInMetresFromFeet(Number(feetInput.value), Number(inchesInput.value));
        if (heightMetres === null) {
          error.textContent = 'Enter a weight above 0 and a height from 1 to 9 feet and 0 to 11.9 inches.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      } else {
        heightMetres = heightInMetresFromCm(Number(cmInput.value));
        if (heightMetres === null) {
          error.textContent = 'Enter a weight above 0 and a height in cm from 30 to 300.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      }
      var data = calculateBmi(Number(weightInput.value), heightMetres);
      if (!data) {
        error.textContent = 'Enter a weight above 0 and a valid height.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Your BMI is ' + data.bmi.toFixed(1) + '. Category: ' + data.category + '.';
      renderVisual(bmiVisual(data));
    }
    root.querySelector('#bmi-calculate').addEventListener('click', calculate);

    function clearAll() {
      weightInput.value = '';
      unitSelect.value = 'cm';
      updateHeightFields();
      cmInput.value = '';
      feetInput.value = '';
      inchesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      weightInput.focus();
    }
    root.querySelector('#bmi-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    weightInput.addEventListener('keydown', onKey);
    cmInput.addEventListener('keydown', onKey);
    feetInput.addEventListener('keydown', onKey);
    inchesInput.addEventListener('keydown', onKey);
    unitSelect.addEventListener('keydown', onKey);

    root.querySelector('#bmi-example').addEventListener('click', function () {
      weightInput.value = '70';
      unitSelect.value = 'cm';
      updateHeightFields();
      cmInput.value = '175';
      feetInput.value = '';
      inchesInput.value = '';
      calculate();
    });
    root.querySelector('#bmi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#bmi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'bmi-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
