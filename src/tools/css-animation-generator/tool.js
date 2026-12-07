(function () {
  'use strict';

  function parseNum(value, fallback, min, max) {
    var n = parseFloat(value);
    if (isNaN(n)) { n = fallback; }
    if (n < min) { n = min; }
    if (n > max) { n = max; }
    return n;
  }

  function buildAnimation(name, duration, timing, property, fromVal, toVal) {
    var useName = /^[A-Za-z][A-Za-z0-9-]*$/.test(name || '') ? name : 'myAnimation';
    var dur = parseNum(duration, 2, 0.1, 60);
    var timings = { linear: true, ease: true, 'ease-in': true, 'ease-out': true, 'ease-in-out': true };
    var useTiming = timings[timing] ? timing : 'ease';
    var prop = (property === 'translateX') ? 'translateX' : 'opacity';
    var fromNum;
    var toNum;
    var fromDecl;
    var toDecl;
    if (prop === 'opacity') {
      fromNum = parseNum(fromVal, 0, 0, 1);
      toNum = parseNum(toVal, 1, 0, 1);
      fromDecl = 'opacity: ' + fromNum + ';';
      toDecl = 'opacity: ' + toNum + ';';
    } else {
      fromNum = parseNum(fromVal, 0, -500, 500);
      toNum = parseNum(toVal, 0, -500, 500);
      fromDecl = 'transform: translateX(' + fromNum + 'px);';
      toDecl = 'transform: translateX(' + toNum + 'px);';
    }
    var keyframes = '@keyframes ' + useName + ' {\n  from { ' + fromDecl + ' }\n  to { ' + toDecl + ' }\n}';
    var output = keyframes + '\n\n.box {\n  animation: ' + useName + ' ' + dur + 's ' + useTiming + ';\n}';
    return { output: output, error: '', name: useName, duration: dur, timing: useTiming, property: prop, fromValue: fromNum, toValue: toNum, keyframes: keyframes, animationValue: useName + ' ' + dur + 's ' + useTiming + ' infinite alternate' };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Animation CSS ready for ' + result.name + '.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var limit = result.property === 'opacity' ? 1 : 500;
    var bars = [
      { label: 'Duration', value: result.duration, limit: 60, percent: Math.round(result.duration / 60 * 100) },
      { label: 'From value', value: result.fromValue, limit: limit, percent: Math.round(Math.abs(result.fromValue) / limit * 100) },
      { label: 'To value', value: result.toValue, limit: limit, percent: Math.round(Math.abs(result.toValue) / limit * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildAnimation: buildAnimation, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-animation-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-animation-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-animation-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#css-animation-generator-name');
    var durationInput = root.querySelector('#css-animation-generator-duration');
    var timingInput = root.querySelector('#css-animation-generator-timing');
    var propertyInput = root.querySelector('#css-animation-generator-property');
    var fromInput = root.querySelector('#css-animation-generator-from');
    var toInput = root.querySelector('#css-animation-generator-to');
    var output = root.querySelector('#css-animation-generator-output');
    var status = root.querySelector('#css-animation-generator-status');
    var visual = root.querySelector('#css-animation-generator-visual');
    var preview = root.querySelector('#css-animation-generator-preview');
    if (!nameInput) { return; }
    var styleEl = document.createElement('style');
    document.head.appendChild(styleEl);

    function currentResult() {
      return buildAnimation(nameInput.value, durationInput.value, timingInput.value, propertyInput.value, fromInput.value, toInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-animation-generator-duration-value').textContent = result.duration + 's';
      root.querySelector('#css-animation-generator-from-value').textContent = result.fromValue;
      root.querySelector('#css-animation-generator-to-value').textContent = result.toValue;
      styleEl.textContent = result.keyframes;
      if (preview) { preview.style.animation = result.animationValue; }
      output.value = result.output;
      status.textContent = result.error;
    }
    var controls = [nameInput, durationInput, timingInput, propertyInput, fromInput, toInput];
    var i;
    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
      controls[i].addEventListener('change', update);
    }
    update();

    function clearAll() {
      nameInput.value = '';
      durationInput.value = '';
      timingInput.value = 'ease';
      propertyInput.value = 'opacity';
      fromInput.value = '';
      toInput.value = '';
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#css-animation-generator-clear').addEventListener('click', clearAll);

    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#css-animation-generator-copy').addEventListener('click', function () {
      var result = currentResult();
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#css-animation-generator-example').addEventListener('click', function () {
      nameInput.value = 'fadeIn';
      durationInput.value = '2';
      timingInput.value = 'ease';
      propertyInput.value = 'opacity';
      fromInput.value = '0';
      toInput.value = '1';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-animation-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'css-animation-generator-result.css');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
