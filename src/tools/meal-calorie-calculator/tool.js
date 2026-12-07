(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function calculateMealCalories(items) {
    if (!items || !Array.isArray(items)) { return null; }
    var used = [];
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item) { continue; }
      if (item.calories === null || item.calories === undefined || item.calories === '') { continue; }
      var calories = Number(item.calories);
      if (!isValidNumber(calories)) { return null; }
      if (calories < 0 || calories > 100000) { return null; }
      var name = item.name ? String(item.name).trim() : '';
      if (name === '') { name = 'Item ' + (i + 1); }
      used.push({ name: name, calories: calories });
      total += calories;
    }
    if (used.length === 0) { return null; }
    if (total <= 0) { return null; }
    var largest = 0;
    for (var j = 0; j < used.length; j++) {
      if (used[j].calories > largest) { largest = used[j].calories; }
    }
    return { items: used, total: total, count: used.length, largest: largest };
  }

  function mealCalorieVisual(data) {
    if (!data) { return null; }
    if (!data.items || data.items.length === 0) { return null; }
    if (!isFinite(data.total) || data.total <= 0) { return null; }
    if (!isFinite(data.largest) || data.largest <= 0) { return null; }
    var bars = [];
    for (var i = 0; i < data.items.length; i++) {
      bars.push({
        name: data.items[i].name,
        calories: data.items[i].calories,
        percent: (data.items[i].calories / data.largest) * 100
      });
    }
    return {
      bars: bars,
      text: 'Total: ' + data.total + ' calories'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateMealCalories: calculateMealCalories, mealCalorieVisual: mealCalorieVisual };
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
    var root = document.querySelector('[data-tool-shell="meal-calorie-calculator"]');
    if (!root) { return; }
    var result = root.querySelector('#meal-result');
    var error = root.querySelector('#meal-error');
    var status = root.querySelector('#meal-status');
    var visualEmpty = root.querySelector('#meal-visual-empty');
    var visualContent = root.querySelector('#meal-visual-content');
    var visualText = root.querySelector('#meal-visual-text');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var nameInputs = [];
    var calorieInputs = [];
    var barEls = [];
    var labelEls = [];
    for (var n = 1; n <= 5; n++) {
      nameInputs.push(root.querySelector('#meal-name-' + n));
      calorieInputs.push(root.querySelector('#meal-calories-' + n));
      barEls.push(root.querySelector('#meal-visual-bar-' + n));
      labelEls.push(root.querySelector('#meal-visual-label-' + n));
    }
    for (var k = 0; k < 5; k++) {
      if (!nameInputs[k] || !calorieInputs[k] || !barEls[k] || !labelEls[k]) { return; }
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      for (var i = 0; i < 5; i++) {
        if (i < data.bars.length) {
          labelEls[i].textContent = data.bars[i].name + ': ' + data.bars[i].calories + ' calories';
          barEls[i].style.width = data.bars[i].percent + '%';
        } else {
          labelEls[i].textContent = '';
          barEls[i].style.width = '0%';
        }
      }
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var items = [];
      for (var i = 0; i < 5; i++) {
        items.push({ name: nameInputs[i].value, calories: calorieInputs[i].value });
      }
      var data = calculateMealCalories(items);
      if (!data) {
        error.textContent = 'Enter at least one food item with calories above 0 and below 100000.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Total: ' + data.total + ' calories from ' + data.count + ' food items.';
      renderVisual(mealCalorieVisual(data));
    }
    root.querySelector('#meal-calculate').addEventListener('click', calculate);

    function clearAll() {
      for (var i = 0; i < 5; i++) {
        nameInputs[i].value = '';
        calorieInputs[i].value = '';
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      nameInputs[0].focus();
    }
    root.querySelector('#meal-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.target && event.target.tagName === 'TEXTAREA') { return; }
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    for (var j = 0; j < 5; j++) {
      nameInputs[j].addEventListener('keydown', onKey);
      calorieInputs[j].addEventListener('keydown', onKey);
    }

    root.querySelector('#meal-example').addEventListener('click', function () {
      nameInputs[0].value = 'Rice';
      calorieInputs[0].value = '300';
      nameInputs[1].value = 'Chicken';
      calorieInputs[1].value = '450';
      nameInputs[2].value = 'Salad';
      calorieInputs[2].value = '150';
      nameInputs[3].value = '';
      calorieInputs[3].value = '';
      nameInputs[4].value = '';
      calorieInputs[4].value = '';
      calculate();
    });
    root.querySelector('#meal-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#meal-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'meal-calorie-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
