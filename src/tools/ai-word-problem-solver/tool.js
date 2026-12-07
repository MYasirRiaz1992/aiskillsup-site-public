(function () {
  'use strict';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function checkPositive(amount, name) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount <= 0) {
      throw new Error(name + ' must be more than zero.');
    }
  }

  function checkPresent(amount, name) {
    if (amount === null || amount === undefined || isNaN(amount) || !isFinite(amount)) {
      throw new Error('Enter ' + name + ' first.');
    }
  }

  function makeBars(items) {
    var top = 1;
    items.forEach(function (item) {
      if (item.amount > top) { top = item.amount; }
    });
    var bars = [];
    items.forEach(function (item) {
      bars.push({ label: item.label + ': ' + item.amount, value: item.amount, width: item.amount / top * 100 });
    });
    return bars;
  }

  // Solves one set word problem type from plain numbers.
  // For speed, fill in two of distance, speed and time and leave one empty.
  function solveWordProblem(type, first, second, third) {
    if (type === 'speed') {
      var given = 0;
      if (first !== null && first !== undefined) { given = given + 1; }
      if (second !== null && second !== undefined) { given = given + 1; }
      if (third !== null && third !== undefined) { given = given + 1; }
      if (given !== 2) {
        throw new Error('For distance, speed and time, fill in two numbers and leave the third empty.');
      }
      if (first === null || first === undefined) {
        checkPositive(second, 'The speed');
        checkPositive(third, 'The time');
        var distance = round2(second * third);
        return {
          text: 'Distance equals speed times time, so ' + second + ' times ' + third + ' is ' + distance + ' km.',
          bars: makeBars([{ label: 'Speed', amount: second }, { label: 'Time', amount: third }, { label: 'Distance', amount: distance }])
        };
      }
      if (second === null || second === undefined) {
        checkPositive(first, 'The distance');
        checkPositive(third, 'The time');
        var speed = round2(first / third);
        return {
          text: 'Speed equals distance divided by time, so ' + first + ' divided by ' + third + ' is ' + speed + ' km per hour.',
          bars: makeBars([{ label: 'Distance', amount: first }, { label: 'Time', amount: third }, { label: 'Speed', amount: speed }])
        };
      }
      checkPositive(first, 'The distance');
      checkPositive(second, 'The speed');
      var time = round2(first / second);
      return {
        text: 'Time equals distance divided by speed, so ' + first + ' divided by ' + second + ' is ' + time + ' hours.',
        bars: makeBars([{ label: 'Distance', amount: first }, { label: 'Speed', amount: second }, { label: 'Time', amount: time }])
      };
    }
    if (type === 'interest') {
      checkPresent(first, 'the principal');
      checkPresent(second, 'the rate');
      checkPresent(third, 'the years');
      checkPositive(first, 'The principal');
      if (second < 0) { throw new Error('The rate must be zero or more.'); }
      checkPositive(third, 'The years');
      var interest = round2(first * second / 100 * third);
      var total = round2(first + interest);
      return {
        text: 'Simple interest is principal times rate over 100 times years, so ' + first + ' times ' + second + ' over 100 times ' + third + ' is ' + interest + '. The total to pay back is ' + total + '.',
        bars: makeBars([{ label: 'Principal', amount: first }, { label: 'Interest', amount: interest }, { label: 'Total', amount: total }])
      };
    }
    if (type === 'percentage') {
      checkPresent(first, 'the percent');
      checkPresent(second, 'the whole number');
      if (first < 0) { throw new Error('The percent must be zero or more.'); }
      checkPositive(second, 'The whole number');
      var part = round2(first / 100 * second);
      return {
        text: first + ' percent of ' + second + ' is ' + part + ', because ' + first + ' over 100 times ' + second + ' is ' + part + '.',
        bars: makeBars([{ label: 'Whole', amount: second }, { label: 'Part', amount: part }])
      };
    }
    if (type === 'age') {
      checkPresent(first, 'the current age');
      checkPresent(second, 'the years');
      if (first < 0) { throw new Error('The current age must be zero or more.'); }
      if (second < 0) { throw new Error('The years must be zero or more.'); }
      var future = round2(first + second);
      return {
        text: 'In ' + second + ' years, a person who is ' + first + ' years old now will be ' + future + ' years old, because ' + first + ' plus ' + second + ' is ' + future + '.',
        bars: makeBars([{ label: 'Age now', amount: first }, { label: 'Age in ' + second + ' years', amount: future }])
      };
    }
    if (type === 'work') {
      checkPresent(first, 'the first time');
      checkPresent(second, 'the second time');
      checkPositive(first, 'The first time');
      checkPositive(second, 'The second time');
      var together = round2(1 / (1 / first + 1 / second));
      return {
        text: 'Working together, the job takes ' + together + ' hours. One person does 1 over ' + first + ' of the job per hour and the other does 1 over ' + second + ', so together they do 1 over ' + together + ' per hour.',
        bars: makeBars([{ label: 'First person alone', amount: first }, { label: 'Second person alone', amount: second }, { label: 'Together', amount: together }])
      };
    }
    throw new Error('Choose a problem type first.');
  }

  function readNumbers(lower) {
    var matches = lower.match(/\d+(\.\d+)?/g);
    if (!matches) { return []; }
    var nums = [];
    matches.forEach(function (m) { nums.push(Number(m)); });
    return nums;
  }

  // Matches a typed problem against a few plain patterns. This is not an
  // AI service: it only reads the numbers and the key words, and it says
  // plainly when it cannot read a problem.
  function parseWordProblem(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      return { found: false, text: 'Type a word problem first.', bars: null };
    }
    var lower = text.toLowerCase();
    var nums = readNumbers(lower);
    if (nums.length < 2) {
      return { found: false, text: 'This tool could not read that problem. It needs at least two numbers and plain key words, such as a train that travels 120 km in 2 hours. Try one of the set problem types above instead.', bars: null };
    }
    var hasHour = lower.indexOf('hour') !== -1 || lower.indexOf('hr') !== -1;
    var hasKm = lower.indexOf('km') !== -1 || lower.indexOf('kilomet') !== -1 || lower.indexOf('mile') !== -1;
    if ((lower.indexOf('speed') !== -1 || lower.indexOf('how fast') !== -1) && hasKm && hasHour) {
      var speed = round2(nums[0] / nums[1]);
      return {
        found: true,
        kind: 'speed',
        text: 'Speed equals distance divided by time, so ' + nums[0] + ' divided by ' + nums[1] + ' is ' + speed + ' km per hour.',
        bars: makeBars([{ label: 'Distance', amount: nums[0] }, { label: 'Time', amount: nums[1] }, { label: 'Speed', amount: speed }])
      };
    }
    if (lower.indexOf('how far') !== -1 && hasHour) {
      var distance = round2(nums[0] * nums[1]);
      return {
        found: true,
        kind: 'distance',
        text: 'Distance equals speed times time, so ' + nums[0] + ' times ' + nums[1] + ' is ' + distance + ' km.',
        bars: makeBars([{ label: 'Speed', amount: nums[0] }, { label: 'Time', amount: nums[1] }, { label: 'Distance', amount: distance }])
      };
    }
    if ((lower.indexOf('how long') !== -1 || lower.indexOf('how many hours') !== -1) && hasKm) {
      var time = round2(nums[0] / nums[1]);
      return {
        found: true,
        kind: 'time',
        text: 'Time equals distance divided by speed, so ' + nums[0] + ' divided by ' + nums[1] + ' is ' + time + ' hours.',
        bars: makeBars([{ label: 'Distance', amount: nums[0] }, { label: 'Speed', amount: nums[1] }, { label: 'Time', amount: time }])
      };
    }
    if (lower.indexOf('percent') !== -1 && lower.indexOf(' of ') !== -1) {
      var part = round2(nums[0] / 100 * nums[1]);
      return {
        found: true,
        kind: 'percentage',
        text: nums[0] + ' percent of ' + nums[1] + ' is ' + part + ', because ' + nums[0] + ' over 100 times ' + nums[1] + ' is ' + part + '.',
        bars: makeBars([{ label: 'Whole', amount: nums[1] }, { label: 'Part', amount: part }])
      };
    }
    if (lower.indexOf('interest') !== -1 && nums.length >= 3) {
      var interest = round2(nums[0] * nums[1] / 100 * nums[2]);
      return {
        found: true,
        kind: 'interest',
        text: 'Simple interest is principal times rate over 100 times years, so ' + nums[0] + ' times ' + nums[1] + ' over 100 times ' + nums[2] + ' is ' + interest + '.',
        bars: makeBars([{ label: 'Principal', amount: nums[0] }, { label: 'Interest', amount: interest }])
      };
    }
    if (lower.indexOf('age') !== -1 || lower.indexOf('old') !== -1) {
      var future = round2(nums[0] + nums[1]);
      return {
        found: true,
        kind: 'age',
        text: 'In ' + nums[1] + ' years, a person who is ' + nums[0] + ' years old now will be ' + future + ' years old, because ' + nums[0] + ' plus ' + nums[1] + ' is ' + future + '.',
        bars: makeBars([{ label: 'Age now', amount: nums[0] }, { label: 'Age later', amount: future }])
      };
    }
    return { found: false, text: 'This tool could not read that problem. It only matches a few plain patterns, such as speed from distance and time, a percent of a number, or simple interest. Try one of the set problem types above instead.', bars: null };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveWordProblem: solveWordProblem, parseWordProblem: parseWordProblem };
  }

  if (typeof document === 'undefined') { return; }

  var HINTS = {
    speed: 'Fill in two numbers and leave the third empty: distance in km, speed in km per hour, time in hours.',
    interest: 'First number is the principal, second is the yearly rate in percent, third is the years.',
    percentage: 'First number is the percent, second is the whole number, third is not used.',
    age: 'First number is the current age in years, second is the years into the future, third is not used.',
    work: 'First number is the hours one person takes alone, second is the hours the other takes alone, third is not used.'
  };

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
    var root = document.querySelector('[data-tool-shell="ai-word-problem-solver"]');
    if (!root) { return; }
    var typeInput = root.querySelector('#wp-type');
    var hint = root.querySelector('#wp-hint');
    var firstInput = root.querySelector('#wp-first');
    var secondInput = root.querySelector('#wp-second');
    var thirdInput = root.querySelector('#wp-third');
    var typedInput = root.querySelector('#wp-typed');
    var result = root.querySelector('#wp-result');
    var error = root.querySelector('#wp-error');
    var status = root.querySelector('#wp-status');
    var visualEmpty = root.querySelector('#wp-visual-empty');
    var visualContent = root.querySelector('#wp-visual-content');
    var visualText = root.querySelector('#wp-visual-text');
    var visualBars = root.querySelector('#wp-visual-bars');
    if (!typeInput || !hint || !firstInput || !secondInput || !thirdInput || !typedInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data || !data.bars) {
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

    function readOrNull(input) {
      if (input.value.trim() === '') { return null; }
      var n = Number(input.value);
      if (isNaN(n) || !isFinite(n)) { return NaN; }
      return n;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var first = readOrNull(firstInput);
      var second = readOrNull(secondInput);
      var third = readOrNull(thirdInput);
      if (isNaN(first) || isNaN(second) || isNaN(third)) {
        error.textContent = 'Type plain numbers in the boxes, or leave a box empty where the hint says so.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var solved;
      try { solved = solveWordProblem(typeInput.value, first, second, third); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = solved.text;
      renderVisual(solved);
    }

    function solveTyped() {
      error.textContent = '';
      status.textContent = '';
      var parsed = parseWordProblem(typedInput.value);
      if (!parsed.found) {
        error.textContent = parsed.text;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = parsed.text;
      renderVisual(parsed);
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      thirdInput.value = '';
      typedInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      firstInput.focus();
    }

    function bindKeys(el, action) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); action(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(firstInput, calculateNow);
    bindKeys(secondInput, calculateNow);
    bindKeys(thirdInput, calculateNow);

    typeInput.addEventListener('change', function () {
      hint.textContent = HINTS[typeInput.value] || '';
    });

    root.querySelector('#wp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#wp-solve-typed').addEventListener('click', solveTyped);
    root.querySelector('#wp-clear').addEventListener('click', clearAll);
    root.querySelector('#wp-example').addEventListener('click', function () {
      typeInput.value = 'speed';
      hint.textContent = HINTS.speed;
      firstInput.value = '120';
      secondInput.value = '';
      thirdInput.value = '2';
      typedInput.value = '';
      calculateNow();
    });
    root.querySelector('#wp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ai-word-problem-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
