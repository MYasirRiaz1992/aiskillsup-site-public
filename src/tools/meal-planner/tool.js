(function () {
  'use strict';

  var GOALS = ['lose weight', 'maintain weight', 'gain muscle', 'eat healthy'];
  var SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Supper'];
  var POOL = {
    'lose weight': {
      Breakfast: ['Oats with berries', 'Greek yoghurt with fruit', 'Egg white omelette with spinach', 'Wholemeal toast with tomato'],
      Lunch: ['Grilled chicken salad', 'Lentil soup with bread', 'Tuna salad wrap', 'Vegetable stir fry with rice'],
      Dinner: ['Baked fish with vegetables', 'Chicken breast with salad', 'Bean chilli with rice', 'Turkey mince with green beans'],
      Snack: ['An apple with nuts', 'Carrot sticks with hummus', 'A small yoghurt'],
      Supper: ['A bowl of vegetable soup', 'A small salad with cheese', 'A glass of milk with fruit']
    },
    'maintain weight': {
      Breakfast: ['Oats with milk and banana', 'Eggs on wholemeal toast', 'Yoghurt with granola and fruit', 'Porridge with honey'],
      Lunch: ['Chicken sandwich with salad', 'Pasta with tomato sauce', 'Rice with beans and vegetables', 'Soup with a bread roll'],
      Dinner: ['Salmon with potatoes and peas', 'Beef stir fry with noodles', 'Chicken curry with rice', 'Vegetable pasta bake'],
      Snack: ['A banana', 'A handful of nuts', 'A cheese sandwich'],
      Supper: ['Toast with peanut butter', 'A bowl of cereal with milk', 'Fruit with yoghurt']
    },
    'gain muscle': {
      Breakfast: ['Oats with milk, banana and peanut butter', 'Three egg omelette with cheese', 'Yoghurt with granola, nuts and fruit', 'Porridge with milk and nuts'],
      Lunch: ['Chicken breast with rice and vegetables', 'Beef mince with pasta', 'Tuna pasta with peas', 'Lentil stew with bread'],
      Dinner: ['Steak with potatoes and vegetables', 'Salmon with rice and broccoli', 'Chicken thighs with sweet potato', 'Pork chops with mash and peas'],
      Snack: ['A protein shake with a banana', 'Cottage cheese with fruit', 'A large cheese sandwich'],
      Supper: ['Greek yoghurt with nuts', 'Eggs on toast', 'A glass of milk with oats']
    },
    'eat healthy': {
      Breakfast: ['Oats with fruit and seeds', 'Wholemeal toast with avocado and egg', 'Yoghurt with berries and nuts', 'Porridge with apple and cinnamon'],
      Lunch: ['Quinoa salad with chickpeas', 'Grilled fish with salad', 'Vegetable soup with wholemeal bread', 'Brown rice with beans and vegetables'],
      Dinner: ['Baked salmon with vegetables', 'Chicken with salad and sweet potato', 'Lentil curry with brown rice', 'Stir fry with tofu and vegetables'],
      Snack: ['Mixed nuts and fruit', 'Apple slices with peanut butter', 'Carrot sticks with hummus'],
      Supper: ['A small bowl of soup', 'Fruit salad with yoghurt', 'Wholemeal toast with cheese']
    }
  };

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parseWhole(raw, label, minAmount, maxAmount) {
    var num = parseNum(raw, label);
    if (num % 1 !== 0) {
      throw new Error(label + ' must be a whole number.');
    }
    if (num < minAmount || num > maxAmount) {
      throw new Error(label + ' must be from ' + minAmount + ' to ' + maxAmount + '.');
    }
    return num;
  }

  function calcMealPlan(goalText, daysText, mealsText) {
    if (goalText === undefined || goalText === null || String(goalText).trim() === '') {
      throw new Error('Goal is empty. Pick a goal.');
    }
    var goal = String(goalText).trim().toLowerCase();
    if (GOALS.indexOf(goal) === -1) {
      throw new Error('Unknown goal. Pick lose weight, maintain weight, gain muscle or eat healthy.');
    }
    var days = parseWhole(daysText, 'Days', 1, 7);
    var mealsPerDay = parseWhole(mealsText, 'Meals per day', 1, 5);
    var plan = [];
    var d;
    var s;
    var slot;
    var options;
    var dayMeals;
    for (d = 1; d <= days; d++) {
      dayMeals = [];
      for (s = 0; s < mealsPerDay; s++) {
        slot = SLOTS[s];
        options = POOL[goal][slot];
        dayMeals.push({ slot: slot, meal: options[(d - 1) % options.length] });
      }
      plan.push({ day: d, meals: dayMeals });
    }
    return { goal: goal, days: days, mealsPerDay: mealsPerDay, plan: plan };
  }

  function resultText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('Meal plan for ' + outcome.goal);
    lines.push('Days: ' + outcome.days);
    lines.push('Meals per day: ' + outcome.mealsPerDay);
    for (i = 0; i < outcome.plan.length; i++) {
      lines.push('Day ' + outcome.plan[i].day);
      for (j = 0; j < outcome.plan[i].meals.length; j++) {
        lines.push(outcome.plan[i].meals[j].slot + ': ' + outcome.plan[i].meals[j].meal);
      }
    }
    lines.push('Change the meals to suit your taste and what you have at home. The plan is a starting point for general information only.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.plan.length; i++) {
      rows.push({ label: 'Day ' + outcome.plan[i].day + ' meals', num: outcome.plan[i].meals.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMealPlan: calcMealPlan, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'mp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mp-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="meal-planner"]');
    if (!root) { return; }
    var goalInput = root.querySelector('#mp-goal');
    var daysInput = root.querySelector('#mp-days');
    var mealsInput = root.querySelector('#mp-meals');
    var result = root.querySelector('#mp-result');
    var error = root.querySelector('#mp-error');
    var status = root.querySelector('#mp-status');
    var chart = root.querySelector('#mp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMealPlan(goalInput.value, daysInput.value, mealsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Meal plan built.';
    }

    function clearAll() {
      goalInput.value = 'eat healthy';
      daysInput.value = '';
      mealsInput.value = '';
      daysInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
      if (event.metaKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#mp-calc').addEventListener('click', calcNow);
    root.querySelector('#mp-clear').addEventListener('click', clearAll);
    root.querySelector('#mp-example').addEventListener('click', function () {
      goalInput.value = 'eat healthy';
      daysInput.value = '3';
      mealsInput.value = '3';
      calcNow();
    });
    root.querySelector('#mp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'meal-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
