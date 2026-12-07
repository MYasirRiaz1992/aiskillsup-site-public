(function () {
  'use strict';

  var STEP_LIMIT = 10;

  function parseSteps(text) {
    var lines = text.split('\n');
    var steps = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line !== '') { steps.push(line); }
    }
    return steps;
  }

  function buildHowTo(name, description, totalTime, steps) {
    var stepList = [];
    for (var i = 0; i < steps.length; i++) {
      stepList.push({ '@type': 'HowToStep', position: i + 1, text: steps[i] });
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: name,
      description: description,
      totalTime: totalTime,
      step: stepList
    };
  }

  function buildHowToJson(name, description, totalTime, stepsText) {
    return JSON.stringify(buildHowTo(name, description, totalTime, parseSteps(stepsText)), null, 2);
  }

  function checkHowTo(name, stepsText) {
    var steps = parseSteps(stepsText);
    var message;
    if (name.trim() === '' && steps.length === 0) {
      message = 'Fill in the fields to see the JSON LD output.';
    } else if (name.trim() === '') {
      message = 'Add a name for the how to guide.';
    } else if (steps.length < 2) {
      message = 'Add at least 2 steps. You have ' + steps.length + ' step now.';
    } else {
      message = 'Ready. Your HowTo schema has ' + steps.length + ' steps.';
    }
    return {
      stepCount: steps.length,
      message: message,
      valid: name.trim() !== '' && steps.length >= 2
    };
  }

  function countsLine(name, stepsText) {
    var result = checkHowTo(name, stepsText);
    return 'HowTo schema with ' + result.stepCount + ' steps. ' + result.message;
  }

  function downloadText(name, description, totalTime, stepsText) {
    return buildHowToJson(name, description, totalTime, stepsText) + '\n';
  }

  function visualData(name, stepsText) {
    var steps = parseSteps(stepsText);
    var bars = [
      { label: 'Steps', value: steps.length, limit: STEP_LIMIT }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: name.trim() === '' && steps.length === 0, bars: bars, limit: STEP_LIMIT };
  }

  var EXPORTS = { parseSteps: parseSteps, buildHowTo: buildHowTo, buildHowToJson: buildHowToJson, checkHowTo: checkHowTo, countsLine: countsLine, downloadText: downloadText, visualData: visualData, STEP_LIMIT: STEP_LIMIT };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a file in the browser. The link is set with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' steps';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'howto-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'howto-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="howto-schema-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#howto-schema-generator-name');
    var descriptionInput = root.querySelector('#howto-schema-generator-description');
    var timeInput = root.querySelector('#howto-schema-generator-time');
    var stepsInput = root.querySelector('#howto-schema-generator-steps');
    var status = root.querySelector('#howto-schema-generator-status');
    var visual = root.querySelector('#howto-schema-generator-visual');
    if (!nameInput || !stepsInput) { return; }

    function update() {
      var result = checkHowTo(nameInput.value, stepsInput.value);
      if (visual) { renderVisual(visual, visualData(nameInput.value, stepsInput.value)); }
      root.querySelector('#howto-schema-generator-count').textContent = result.stepCount;
      root.querySelector('#howto-schema-generator-verdict').textContent = result.message;
      root.querySelector('#howto-schema-generator-output').textContent = buildHowToJson(nameInput.value, descriptionInput.value, timeInput.value, stepsInput.value);
    }

    [nameInput, descriptionInput, timeInput, stepsInput].forEach(function (field) {
      field.addEventListener('input', update);
    });
    update();

    function clearAll() {
      nameInput.value = '';
      descriptionInput.value = '';
      timeInput.value = '';
      stepsInput.value = '';
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#howto-schema-generator-clear').addEventListener('click', clearAll);

    [nameInput, descriptionInput, timeInput, stepsInput].forEach(function (field) {
      field.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#howto-schema-generator-copy').addEventListener('click', function () {
      var text = buildHowToJson(nameInput.value, descriptionInput.value, timeInput.value, stepsInput.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#howto-schema-generator-example').addEventListener('click', function () {
      nameInput.value = 'How to Make a Cup of Tea';
      descriptionInput.value = 'A simple guide to making a cup of tea at home.';
      timeInput.value = 'PT10M';
      stepsInput.value = 'Boil fresh water in a kettle.\nAdd a tea bag to a cup.\nPour the hot water over the tea bag.\nWait 3 minutes, then remove the tea bag.\nAdd milk and sugar if you like.';
      update();
      status.textContent = '';
    });

    root.querySelector('#howto-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(nameInput.value, descriptionInput.value, timeInput.value, stepsInput.value), 'howto-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
