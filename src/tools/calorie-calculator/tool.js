(function () {
  'use strict';

  var ACTIVITY_FACTORS = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9 };

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function formatAmount(value) {
    return Math.round(value).toLocaleString('en-US');
  }

  function calculateCalories(values) {
    if (!values || typeof values !== 'object') { return null; }
    var age = values.age;
    var gender = values.gender;
    var weightKg = values.weightKg;
    var heightCm = values.heightCm;
    var activity = values.activity;
    if (!isValidNumber(age) || !isValidNumber(weightKg) || !isValidNumber(heightCm)) { return null; }
    if (age < 1 || age > 120) { return null; }
    if (weightKg <= 0 || weightKg > 500) { return null; }
    if (heightCm <= 0 || heightCm > 300) { return null; }
    if (gender !== 'male' && gender !== 'female') { return null; }
    if (!ACTIVITY_FACTORS.hasOwnProperty(activity)) { return null; }
    var bmr;
    if (gender === 'male') {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
    } else {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
    }
    var daily = bmr * ACTIVITY_FACTORS[activity];
    if (!isFinite(bmr) || !isFinite(daily) || daily <= 0) { return null; }
    var lose = daily - 500;
    if (lose < 0) { lose = 0; }
    return { bmr: bmr, daily: daily, lose: lose, gain: daily + 500, activityFactor: ACTIVITY_FACTORS[activity] };
  }

  function calorieVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.daily) || data.daily <= 0) { return null; }
    var barPercent = (data.daily / 3000) * 100;
    if (barPercent < 0) { barPercent = 0; }
    if (barPercent > 100) { barPercent = 100; }
    return {
      dailyPercent: barPercent,
      dailyLabel: 'Daily calories: ' + formatAmount(data.daily),
      text: 'Daily calories: ' + formatAmount(data.daily) + ' (maintenance). To lose weight: ' + formatAmount(data.lose) + '. To gain weight: ' + formatAmount(data.gain) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateCalories: calculateCalories, calorieVisual: calorieVisual, ACTIVITY_FACTORS: ACTIVITY_FACTORS, formatAmount: formatAmount };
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
    var root = document.querySelector('[data-tool-shell="calorie-calculator"]');
    if (!root) { return; }
    var ageInput = root.querySelector('#cal-age');
    var genderSelect = root.querySelector('#cal-gender');
    var weightInput = root.querySelector('#cal-weight');
    var heightInput = root.querySelector('#cal-height');
    var activitySelect = root.querySelector('#cal-activity');
    var result = root.querySelector('#cal-result');
    var error = root.querySelector('#cal-error');
    var status = root.querySelector('#cal-status');
    var visualEmpty = root.querySelector('#cal-visual-empty');
    var visualContent = root.querySelector('#cal-visual-content');
    var visualText = root.querySelector('#cal-visual-text');
    var fill = root.querySelector('#cal-visual-fill');
    var label = root.querySelector('#cal-visual-label');
    if (!ageInput || !genderSelect || !weightInput || !heightInput || !activitySelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !fill || !label) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      fill.style.width = data.dailyPercent + '%';
      label.textContent = data.dailyLabel;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var data = calculateCalories({ age: Number(ageInput.value), gender: genderSelect.value, weightKg: Number(weightInput.value), heightCm: Number(heightInput.value), activity: activitySelect.value });
      if (!data) {
        error.textContent = 'Enter an age from 1 to 120, a weight above 0, and a height in cm from 30 to 300.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Your BMR is ' + formatAmount(data.bmr) + ' calories a day. Daily calories for maintenance: ' + formatAmount(data.daily) + '. To lose weight: ' + formatAmount(data.lose) + '. To gain weight: ' + formatAmount(data.gain) + '.';
      renderVisual(calorieVisual(data));
    }
    root.querySelector('#cal-calculate').addEventListener('click', calculate);

    function clearAll() {
      ageInput.value = '';
      genderSelect.value = 'male';
      weightInput.value = '';
      heightInput.value = '';
      activitySelect.value = 'moderate';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      ageInput.focus();
    }
    root.querySelector('#cal-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    ageInput.addEventListener('keydown', onKey);
    weightInput.addEventListener('keydown', onKey);
    heightInput.addEventListener('keydown', onKey);
    genderSelect.addEventListener('keydown', onKey);
    activitySelect.addEventListener('keydown', onKey);

    root.querySelector('#cal-example').addEventListener('click', function () {
      ageInput.value = '30';
      genderSelect.value = 'male';
      weightInput.value = '70';
      heightInput.value = '175';
      activitySelect.value = 'moderate';
      calculate();
    });
    root.querySelector('#cal-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#cal-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'calorie-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
