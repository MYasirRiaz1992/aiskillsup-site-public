(function () {
  'use strict';

  function checkPercent(value, name) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0 || value > 100) {
      throw new Error(name + ' must be between 0 and 100.');
    }
  }

  function goalMath(goal, current, weight, remaining) {
    checkPercent(goal, 'Goal grade');
    checkPercent(current, 'Current average');
    if (typeof weight !== 'number' || isNaN(weight) || !isFinite(weight) || weight <= 0 || weight > 100) {
      throw new Error('Weight of the next assignment must be more than 0 and no more than 100.');
    }
    if (typeof remaining !== 'number' || isNaN(remaining) || !isFinite(remaining) || remaining < 1 || Math.floor(remaining) !== remaining) {
      throw new Error('Assignments left must be a whole number of 1 or more.');
    }
    var remainingWeight = weight * remaining;
    if (remainingWeight > 100) {
      throw new Error('The weight times the assignments left is more than 100 percent of your grade. Check the weight and the count.');
    }
    var pointsToGo = goal - current;
    var doneWeight = 100 - weight;
    var neededNext = (goal - current * doneWeight / 100) / (weight / 100);
    var neededNextPossible = neededNext <= 100;
    var neededAvg = null;
    var neededAvgPossible = null;
    if (remainingWeight === 100) {
      neededAvg = goal;
      neededAvgPossible = true;
    } else {
      var doneWeightAll = 100 - remainingWeight;
      neededAvg = (goal - current * doneWeightAll / 100) / (remainingWeight / 100);
      neededAvgPossible = neededAvg <= 100;
    }
    return {
      pointsToGo: Math.round(pointsToGo * 100) / 100,
      neededNext: Math.round(neededNext * 100) / 100,
      neededNextPossible: neededNextPossible,
      neededAvg: Math.round(neededAvg * 100) / 100,
      neededAvgPossible: neededAvgPossible,
      remaining: remaining
    };
  }

  function formatScore(score) {
    return (Math.round(score * 100) / 100).toFixed(2);
  }

  function resultText(goal, current, weight, remaining) {
    var math = goalMath(goal, current, weight, remaining);
    var text;
    if (math.pointsToGo <= 0) {
      text = 'You already meet your goal of ' + goal + ' percent with a current average of ' + current + ' percent. ';
    } else {
      text = 'You have ' + formatScore(math.pointsToGo) + ' points to go to reach your goal of ' + goal + ' percent from a current average of ' + current + ' percent. ';
    }
    if (math.neededNextPossible) {
      text += 'On the next assignment, which is worth ' + weight + ' percent of your grade, you need ' + formatScore(math.neededNext) + ' percent. ';
    } else {
      text += 'On the next assignment, which is worth ' + weight + ' percent of your grade, you would need ' + formatScore(math.neededNext) + ' percent, which is more than 100, so the goal cannot be reached on that assignment alone. ';
    }
    if (remaining > 1) {
      if (math.neededAvgPossible) {
        text += 'Across the ' + remaining + ' assignments left, you need an average of ' + formatScore(math.neededAvg) + ' percent.';
      } else {
        text += 'Across the ' + remaining + ' assignments left, you would need an average of ' + formatScore(math.neededAvg) + ' percent, which is more than 100, so the goal cannot be reached.';
      }
    }
    return text;
  }

  function goalVisual(goal, current, weight, remaining) {
    var math;
    try { math = goalMath(goal, current, weight, remaining); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Current average: ' + current + ' percent', value: current, width: current });
    bars.push({ label: 'Goal grade: ' + goal + ' percent', value: goal, width: goal });
    bars.push({ label: 'Score needed next: ' + formatScore(math.neededNext) + ' percent', value: math.neededNext, width: Math.min(100, Math.max(0, math.neededNext)) });
    return {
      bars: bars,
      text: 'Points to go: ' + formatScore(math.pointsToGo) + '. Score needed on the next assignment: ' + formatScore(math.neededNext) + ' percent.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { goalMath: goalMath, resultText: resultText, goalVisual: goalVisual };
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
    var root = document.querySelector('[data-tool-shell="academic-goal-tracker"]');
    if (!root) { return; }
    var goalInput = root.querySelector('#ag-goal');
    var currentInput = root.querySelector('#ag-current');
    var weightInput = root.querySelector('#ag-weight');
    var remainingInput = root.querySelector('#ag-remaining');
    var result = root.querySelector('#ag-result');
    var error = root.querySelector('#ag-error');
    var status = root.querySelector('#ag-status');
    var visualEmpty = root.querySelector('#ag-visual-empty');
    var visualContent = root.querySelector('#ag-visual-content');
    var visualText = root.querySelector('#ag-visual-text');
    var visualBars = root.querySelector('#ag-visual-bars');
    if (!goalInput || !currentInput || !weightInput || !remainingInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ag-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ag-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (goalInput.value.trim() === '' || currentInput.value.trim() === '' || weightInput.value.trim() === '' || remainingInput.value.trim() === '') {
        error.textContent = 'Enter the goal grade, the current average, the weight and the assignments left first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var goal = Number(goalInput.value);
      var current = Number(currentInput.value);
      var weight = Number(weightInput.value);
      var remaining = Number(remainingInput.value);
      var text;
      try { text = resultText(goal, current, weight, remaining); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(goalVisual(goal, current, weight, remaining));
    }

    function clearAll() {
      goalInput.value = '';
      currentInput.value = '';
      weightInput.value = '';
      remainingInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      goalInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(goalInput);
    bindKeys(currentInput);
    bindKeys(weightInput);
    bindKeys(remainingInput);

    root.querySelector('#ag-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ag-clear').addEventListener('click', clearAll);
    root.querySelector('#ag-example').addEventListener('click', function () {
      goalInput.value = '90';
      currentInput.value = '85';
      weightInput.value = '50';
      remainingInput.value = '1';
      calculateNow();
    });
    root.querySelector('#ag-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ag-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'academic-goal-tracker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
