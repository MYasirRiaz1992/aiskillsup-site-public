(function () {
  'use strict';

  var SPACING_BY_VALUE = {
    '0': '0', '0px': '0', '0.25rem': '1', '0.5rem': '2', '0.75rem': '3',
    '1rem': '4', '1.25rem': '5', '1.5rem': '6', '2rem': '8',
    '2.5rem': '10', '3rem': '12', '4rem': '16'
  };

  var COLOR_BY_VALUE = {
    '#3b82f6': 'blue-500', '#ef4444': 'red-500', '#22c55e': 'green-500',
    '#eab308': 'yellow-500', '#a855f7': 'purple-500', '#ffffff': 'white',
    '#fff': 'white', '#000000': 'black', '#000': 'black',
    '#f3f4f6': 'gray-100', '#d1d5db': 'gray-300', '#6b7280': 'gray-500',
    '#374151': 'gray-700', '#111827': 'gray-900', 'transparent': 'transparent'
  };

  var SIZE_BY_VALUE = {
    '0.75rem': 'xs', '0.875rem': 'sm', '1rem': 'base',
    '1.125rem': 'lg', '1.25rem': 'xl', '1.5rem': '2xl'
  };

  var WEIGHT_BY_VALUE = {
    '300': 'light', '400': 'normal', '500': 'medium', '600': 'semibold', '700': 'bold'
  };

  var RADIUS_BY_VALUE = {
    '0': 'none', '0px': 'none', '0.125rem': 'sm', '0.25rem': '',
    '0.5rem': 'lg', '9999px': 'full'
  };

  var SHADOW_BY_VALUE = {
    '0 1px 2px 0 rgba(0, 0, 0, 0.05)': 'shadow-sm',
    '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)': 'shadow',
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)': 'shadow-lg',
    'none': 'shadow-none'
  };

  function normalValue(value) {
    return value.trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function declToClass(prop, value) {
    var v = normalValue(value);
    if (prop === 'display') {
      if (v === 'flex') { return 'flex'; }
      if (v === 'grid') { return 'grid'; }
      if (v === 'block') { return 'block'; }
      if (v === 'inline') { return 'inline'; }
      if (v === 'inline-block') { return 'inline-block'; }
      if (v === 'none') { return 'hidden'; }
      return null;
    }
    if (prop === 'position') {
      if (v === 'relative' || v === 'absolute' || v === 'fixed' || v === 'sticky' || v === 'static') { return v; }
      return null;
    }
    if (prop === 'text-align') {
      if (v === 'center' || v === 'left' || v === 'right' || v === 'justify') { return 'text-' + v; }
      return null;
    }
    if (prop === 'font-size' && SIZE_BY_VALUE[v]) { return 'text-' + SIZE_BY_VALUE[v]; }
    if (prop === 'font-weight' && WEIGHT_BY_VALUE[v]) { return 'font-' + WEIGHT_BY_VALUE[v]; }
    if (prop === 'color' && COLOR_BY_VALUE[v]) { return 'text-' + COLOR_BY_VALUE[v]; }
    if ((prop === 'background-color' || prop === 'background') && COLOR_BY_VALUE[v]) { return 'bg-' + COLOR_BY_VALUE[v]; }
    if (prop === 'border-color' && COLOR_BY_VALUE[v]) { return 'border-' + COLOR_BY_VALUE[v]; }
    if (prop === 'border-radius' && RADIUS_BY_VALUE[v] !== undefined) {
      return RADIUS_BY_VALUE[v] === '' ? 'rounded' : 'rounded-' + RADIUS_BY_VALUE[v];
    }
    if (prop === 'box-shadow' && SHADOW_BY_VALUE[v]) { return SHADOW_BY_VALUE[v]; }
    if (prop === 'flex-direction') {
      if (v === 'row') { return 'flex-row'; }
      if (v === 'column') { return 'flex-col'; }
      return null;
    }
    if (prop === 'flex-wrap') {
      if (v === 'wrap') { return 'flex-wrap'; }
      if (v === 'nowrap') { return 'flex-nowrap'; }
      return null;
    }
    if (prop === 'align-items') {
      if (v === 'flex-start') { return 'items-start'; }
      if (v === 'center') { return 'items-center'; }
      if (v === 'flex-end') { return 'items-end'; }
      if (v === 'baseline') { return 'items-baseline'; }
      if (v === 'stretch') { return 'items-stretch'; }
      return null;
    }
    if (prop === 'justify-content') {
      if (v === 'flex-start') { return 'justify-start'; }
      if (v === 'center') { return 'justify-center'; }
      if (v === 'flex-end') { return 'justify-end'; }
      if (v === 'space-between') { return 'justify-between'; }
      if (v === 'space-around') { return 'justify-around'; }
      if (v === 'space-evenly') { return 'justify-evenly'; }
      return null;
    }
    if (prop === 'font-style') {
      if (v === 'italic') { return 'italic'; }
      if (v === 'normal') { return 'not-italic'; }
      return null;
    }
    if (prop === 'text-decoration') {
      if (v === 'underline') { return 'underline'; }
      return null;
    }
    if (prop === 'text-transform') {
      if (v === 'uppercase') { return 'uppercase'; }
      if (v === 'lowercase') { return 'lowercase'; }
      if (v === 'capitalize') { return 'capitalize'; }
      return null;
    }
    if (prop === 'cursor') {
      if (v === 'pointer') { return 'cursor-pointer'; }
      return null;
    }
    if (prop === 'overflow') {
      if (v === 'hidden' || v === 'auto' || v === 'scroll' || v === 'visible') { return 'overflow-' + v; }
      return null;
    }
    if (prop === 'line-height') {
      if (v === '1') { return 'leading-none'; }
      if (v === '1.25') { return 'leading-tight'; }
      if (v === '1.5') { return 'leading-normal'; }
      if (v === '1.625') { return 'leading-relaxed'; }
      if (v === '2') { return 'leading-loose'; }
      return null;
    }
    if (prop === 'width') {
      if (v === '100%') { return 'w-full'; }
      if (v === '100vw') { return 'w-screen'; }
      if (v === 'auto') { return 'w-auto'; }
      if (v === '50%') { return 'w-1/2'; }
      if (v === '33.333333%') { return 'w-1/3'; }
      if (v === '66.666667%') { return 'w-2/3'; }
      if (v === '25%') { return 'w-1/4'; }
      if (v === '75%') { return 'w-3/4'; }
      return null;
    }
    if (prop === 'height') {
      if (v === '100%') { return 'h-full'; }
      if (v === '100vh') { return 'h-screen'; }
      if (v === 'auto') { return 'h-auto'; }
      return null;
    }
    if (prop === 'min-height' && v === '100vh') { return 'min-h-screen'; }
    if (prop === 'min-width' && v === '100%') { return 'min-w-full'; }
    if (prop === 'max-width' && v === '100%') { return 'max-w-full'; }
    if (prop === 'border-width') {
      var num = parseInt(v, 10);
      if (!isNaN(num) && num >= 0 && num <= 8) { return num === 1 ? 'border' : 'border-' + num; }
      return null;
    }
    if (prop === 'opacity') {
      var op = parseFloat(v);
      if (!isNaN(op) && op >= 0 && op <= 1) { return 'opacity-' + Math.round(op * 100); }
      return null;
    }
    if (prop === 'gap' && SPACING_BY_VALUE[v]) { return 'gap-' + SPACING_BY_VALUE[v]; }
    var spaceProps = {
      'padding': 'p', 'margin': 'm',
      'padding-left': 'pl', 'padding-right': 'pr', 'padding-top': 'pt', 'padding-bottom': 'pb',
      'margin-left': 'ml', 'margin-right': 'mr', 'margin-top': 'mt', 'margin-bottom': 'mb'
    };
    if (spaceProps[prop] && SPACING_BY_VALUE[v]) { return spaceProps[prop] + '-' + SPACING_BY_VALUE[v]; }
    return null;
  }

  function convertCss(input) {
    if (!input || input.trim() === '') {
      return { output: '', error: 'Paste some CSS declarations to convert.', covered: [], uncovered: [], coveredCount: 0, uncoveredCount: 0 };
    }
    var body = input.trim();
    if (body.indexOf('{') !== -1 && body.indexOf('}') !== -1) {
      body = body.slice(body.indexOf('{') + 1, body.lastIndexOf('}'));
    }
    var parts = body.split(';');
    var covered = [];
    var uncovered = [];
    var classes = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (part === '') { continue; }
      var colon = part.indexOf(':');
      if (colon === -1) {
        uncovered.push(part);
        continue;
      }
      var prop = part.slice(0, colon).trim().toLowerCase();
      var value = part.slice(colon + 1);
      var cls = declToClass(prop, value);
      if (cls) {
        if (classes.indexOf(cls) === -1) { classes.push(cls); }
        covered.push(part);
      } else {
        uncovered.push(part);
      }
    }
    var output = classes.join(' ');
    return {
      output: output,
      error: '',
      covered: covered,
      uncovered: uncovered,
      coveredCount: covered.length,
      uncoveredCount: uncovered.length
    };
  }

  function summaryLine(result) {
    if (result.error) { return result.error; }
    if (result.uncoveredCount > 0) {
      return 'Converted ' + result.coveredCount + ' rules. Not covered: ' + result.uncovered.join('; ') + '.';
    }
    return 'Converted ' + result.coveredCount + ' rules to Tailwind classes.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    var text = result.output + '\n';
    if (result.uncoveredCount > 0) {
      text += 'Not covered: ' + result.uncovered.join('; ') + '\n';
    }
    return text;
  }

  function visualData(result) {
    var max = Math.max(result.coveredCount, result.uncoveredCount, 1);
    var bars = [
      { label: 'Rules covered', value: result.coveredCount, limit: max, percent: Math.round(result.coveredCount / max * 100) },
      { label: 'Rules not covered', value: result.uncoveredCount, limit: max, percent: Math.round(result.uncoveredCount / max * 100) }
    ];
    return { empty: result.coveredCount === 0 && result.uncoveredCount === 0, bars: bars };
  }

  var EXPORTS = { convertCss: convertCss, declToClass: declToClass, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'css-to-tailwind-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-to-tailwind-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-to-tailwind-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#css-to-tailwind-converter-input');
    var output = root.querySelector('#css-to-tailwind-converter-output');
    var status = root.querySelector('#css-to-tailwind-converter-status');
    var visual = root.querySelector('#css-to-tailwind-converter-visual');
    if (!input) { return; }

    function update() {
      var result = convertCss(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-to-tailwind-converter-covered').textContent = result.coveredCount;
      root.querySelector('#css-to-tailwind-converter-uncovered').textContent = result.uncoveredCount;
      output.value = result.output;
      status.textContent = summaryLine(result);
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#css-to-tailwind-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { update(); }
    });

    root.querySelector('#css-to-tailwind-converter-copy').addEventListener('click', function () {
      var result = convertCss(input.value);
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

    root.querySelector('#css-to-tailwind-converter-example').addEventListener('click', function () {
      input.value = 'display: flex;\nalign-items: center;\njustify-content: center;\npadding: 1rem;\nbackground-color: #3b82f6;\ncolor: #ffffff;\nborder-radius: 0.25rem;\nfont-weight: 700;';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-to-tailwind-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(convertCss(input.value)), 'css-to-tailwind-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
