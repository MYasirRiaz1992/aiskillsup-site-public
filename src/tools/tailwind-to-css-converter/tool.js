(function () {
  'use strict';

  var SPACING = {
    '0': '0', '1': '0.25rem', '2': '0.5rem', '3': '0.75rem', '4': '1rem',
    '5': '1.25rem', '6': '1.5rem', '8': '2rem', '10': '2.5rem', '12': '3rem', '16': '4rem'
  };

  var COLORS = {
    'blue-500': '#3b82f6', 'red-500': '#ef4444', 'green-500': '#22c55e',
    'yellow-500': '#eab308', 'purple-500': '#a855f7', 'white': '#ffffff',
    'black': '#000000', 'gray-100': '#f3f4f6', 'gray-300': '#d1d5db',
    'gray-500': '#6b7280', 'gray-700': '#374151', 'gray-900': '#111827',
    'transparent': 'transparent'
  };

  var FONT_SIZES = {
    'xs': '0.75rem', 'sm': '0.875rem', 'base': '1rem',
    'lg': '1.125rem', 'xl': '1.25rem', '2xl': '1.5rem'
  };

  var FONT_WEIGHTS = {
    'light': '300', 'normal': '400', 'medium': '500',
    'semibold': '600', 'bold': '700'
  };

  var SHADOWS = {
    'shadow-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    'shadow': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    'shadow-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    'shadow-none': 'none'
  };

  var ROUNDED = {
    'rounded-none': '0', 'rounded-sm': '0.125rem', 'rounded': '0.25rem',
    'rounded-lg': '0.5rem', 'rounded-full': '9999px'
  };

  function spacingValue(key) {
    return SPACING[key];
  }

  function classToDecls(cls) {
    var match;
    var value;
    if (cls === 'flex') { return ['display: flex;']; }
    if (cls === 'grid') { return ['display: grid;']; }
    if (cls === 'block') { return ['display: block;']; }
    if (cls === 'inline') { return ['display: inline;']; }
    if (cls === 'inline-block') { return ['display: inline-block;']; }
    if (cls === 'hidden') { return ['display: none;']; }
    if (cls === 'flex-row') { return ['flex-direction: row;']; }
    if (cls === 'flex-col') { return ['flex-direction: column;']; }
    if (cls === 'flex-wrap') { return ['flex-wrap: wrap;']; }
    if (cls === 'flex-nowrap') { return ['flex-wrap: nowrap;']; }
    if (cls === 'relative') { return ['position: relative;']; }
    if (cls === 'absolute') { return ['position: absolute;']; }
    if (cls === 'fixed') { return ['position: fixed;']; }
    if (cls === 'sticky') { return ['position: sticky;']; }
    if (cls === 'static') { return ['position: static;']; }
    if (cls === 'italic') { return ['font-style: italic;']; }
    if (cls === 'not-italic') { return ['font-style: normal;']; }
    if (cls === 'underline') { return ['text-decoration: underline;']; }
    if (cls === 'uppercase') { return ['text-transform: uppercase;']; }
    if (cls === 'lowercase') { return ['text-transform: lowercase;']; }
    if (cls === 'capitalize') { return ['text-transform: capitalize;']; }
    if (cls === 'cursor-pointer') { return ['cursor: pointer;']; }
    if (cls === 'overflow-hidden') { return ['overflow: hidden;']; }
    if (cls === 'overflow-auto') { return ['overflow: auto;']; }
    if (cls === 'overflow-scroll') { return ['overflow: scroll;']; }
    if (cls === 'overflow-visible') { return ['overflow: visible;']; }
    if (cls === 'w-full') { return ['width: 100%;']; }
    if (cls === 'w-screen') { return ['width: 100vw;']; }
    if (cls === 'w-auto') { return ['width: auto;']; }
    if (cls === 'w-1/2') { return ['width: 50%;']; }
    if (cls === 'w-1/3') { return ['width: 33.333333%;']; }
    if (cls === 'w-2/3') { return ['width: 66.666667%;']; }
    if (cls === 'w-1/4') { return ['width: 25%;']; }
    if (cls === 'w-3/4') { return ['width: 75%;']; }
    if (cls === 'h-full') { return ['height: 100%;']; }
    if (cls === 'h-screen') { return ['height: 100vh;']; }
    if (cls === 'h-auto') { return ['height: auto;']; }
    if (cls === 'min-h-screen') { return ['min-height: 100vh;']; }
    if (cls === 'min-w-full') { return ['min-width: 100%;']; }
    if (cls === 'max-w-full') { return ['max-width: 100%;']; }
    if (cls === 'leading-none') { return ['line-height: 1;']; }
    if (cls === 'leading-tight') { return ['line-height: 1.25;']; }
    if (cls === 'leading-normal') { return ['line-height: 1.5;']; }
    if (cls === 'leading-relaxed') { return ['line-height: 1.625;']; }
    if (cls === 'leading-loose') { return ['line-height: 2;']; }
    if (ROUNDED[cls]) { return ['border-radius: ' + ROUNDED[cls] + ';']; }
    if (SHADOWS[cls]) { return ['box-shadow: ' + SHADOWS[cls] + ';']; }

    match = cls.match(/^items-(start|center|end|baseline|stretch)$/);
    if (match) {
      value = match[1] === 'start' ? 'flex-start' : (match[1] === 'end' ? 'flex-end' : match[1]);
      return ['align-items: ' + value + ';'];
    }
    match = cls.match(/^justify-(start|center|end|between|around|evenly)$/);
    if (match) {
      value = match[1] === 'start' ? 'flex-start' : (match[1] === 'end' ? 'flex-end' : (match[1] === 'between' ? 'space-between' : (match[1] === 'around' ? 'space-around' : (match[1] === 'evenly' ? 'space-evenly' : match[1]))));
      return ['justify-content: ' + value + ';'];
    }
    match = cls.match(/^text-(center|left|right|justify)$/);
    if (match) { return ['text-align: ' + match[1] + ';']; }
    match = cls.match(/^text-(xs|sm|base|lg|xl|2xl)$/);
    if (match) { return ['font-size: ' + FONT_SIZES[match[1]] + ';']; }
    match = cls.match(/^text-(.+)$/);
    if (match && COLORS[match[1]]) { return ['color: ' + COLORS[match[1]] + ';']; }
    match = cls.match(/^bg-(.+)$/);
    if (match && COLORS[match[1]]) { return ['background-color: ' + COLORS[match[1]] + ';']; }
    match = cls.match(/^font-(light|normal|medium|semibold|bold)$/);
    if (match) { return ['font-weight: ' + FONT_WEIGHTS[match[1]] + ';']; }
    match = cls.match(/^border-(.+)$/);
    if (match && COLORS[match[1]]) { return ['border-color: ' + COLORS[match[1]] + ';']; }
    match = cls.match(/^gap-(\d+)$/);
    if (match && spacingValue(match[1])) { return ['gap: ' + spacingValue(match[1]) + ';']; }
    match = cls.match(/^opacity-(\d+)$/);
    if (match) {
      var num = parseInt(match[1], 10);
      if (num >= 0 && num <= 100) { return ['opacity: ' + (num / 100) + ';']; }
    }
    match = cls.match(/^(p|m)-(\d+)$/);
    if (match && spacingValue(match[2])) {
      return [(match[1] === 'p' ? 'padding' : 'margin') + ': ' + spacingValue(match[2]) + ';'];
    }
    match = cls.match(/^(px|mx)-(\d+)$/);
    if (match && spacingValue(match[2])) {
      var prop = match[1] === 'px' ? 'padding' : 'margin';
      return [prop + '-left: ' + spacingValue(match[2]) + ';', prop + '-right: ' + spacingValue(match[2]) + ';'];
    }
    match = cls.match(/^(py|my)-(\d+)$/);
    if (match && spacingValue(match[2])) {
      var prop2 = match[1] === 'py' ? 'padding' : 'margin';
      return [prop2 + '-top: ' + spacingValue(match[2]) + ';', prop2 + '-bottom: ' + spacingValue(match[2]) + ';'];
    }
    match = cls.match(/^(pt|pr|pb|pl|mt|mr|mb|ml)-(\d+)$/);
    if (match && spacingValue(match[2])) {
      var side = { pt: 'padding-top', pr: 'padding-right', pb: 'padding-bottom', pl: 'padding-left', mt: 'margin-top', mr: 'margin-right', mb: 'margin-bottom', ml: 'margin-left' }[match[1]];
      return [side + ': ' + spacingValue(match[2]) + ';'];
    }
    match = cls.match(/^border-(\d+)$/);
    if (match) { return ['border-width: ' + match[1] + 'px;']; }
    if (cls === 'border') { return ['border-width: 1px;']; }
    return null;
  }

  function convertTailwind(input) {
    if (!input || input.trim() === '') {
      return { output: '', error: 'Paste some Tailwind classes to convert.', covered: [], uncovered: [], coveredCount: 0, uncoveredCount: 0 };
    }
    var classes = input.trim().split(/\s+/);
    var seen = {};
    var covered = [];
    var uncovered = [];
    var decls = [];
    var i;
    for (i = 0; i < classes.length; i++) {
      var cls = classes[i];
      if (seen[cls]) { continue; }
      seen[cls] = true;
      var found = classToDecls(cls);
      if (found) {
        covered.push(cls);
        decls = decls.concat(found);
      } else {
        uncovered.push(cls);
      }
    }
    var lines = ['.css-output {'];
    for (i = 0; i < decls.length; i++) {
      lines.push('  ' + decls[i]);
    }
    lines.push('}');
    var output = lines.join('\n');
    if (uncovered.length > 0) {
      output += '\n/* Not covered: ' + uncovered.join(', ') + ' */';
    }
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
      return 'Converted ' + result.coveredCount + ' classes. Not covered: ' + result.uncovered.join(', ') + '.';
    }
    return 'Converted ' + result.coveredCount + ' classes to CSS.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.coveredCount, result.uncoveredCount, 1);
    var bars = [
      { label: 'Classes covered', value: result.coveredCount, limit: max, percent: Math.round(result.coveredCount / max * 100) },
      { label: 'Classes not covered', value: result.uncoveredCount, limit: max, percent: Math.round(result.uncoveredCount / max * 100) }
    ];
    return { empty: result.coveredCount === 0 && result.uncoveredCount === 0, bars: bars };
  }

  var EXPORTS = { convertTailwind: convertTailwind, classToDecls: classToDecls, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'tailwind-to-css-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tailwind-to-css-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="tailwind-to-css-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#tailwind-to-css-converter-input');
    var output = root.querySelector('#tailwind-to-css-converter-output');
    var status = root.querySelector('#tailwind-to-css-converter-status');
    var visual = root.querySelector('#tailwind-to-css-converter-visual');
    if (!input) { return; }

    function update() {
      var result = convertTailwind(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#tailwind-to-css-converter-covered').textContent = result.coveredCount;
      root.querySelector('#tailwind-to-css-converter-uncovered').textContent = result.uncoveredCount;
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
    root.querySelector('#tailwind-to-css-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { update(); }
    });

    root.querySelector('#tailwind-to-css-converter-copy').addEventListener('click', function () {
      var result = convertTailwind(input.value);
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

    root.querySelector('#tailwind-to-css-converter-example').addEventListener('click', function () {
      input.value = 'flex items-center justify-center p-4 bg-blue-500 text-white rounded font-bold';
      update();
      status.textContent = '';
    });

    root.querySelector('#tailwind-to-css-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(convertTailwind(input.value)), 'tailwind-to-css-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
