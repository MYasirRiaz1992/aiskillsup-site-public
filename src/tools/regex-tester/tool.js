(function () {
  'use strict';

  function testRegex(pattern, flags, text) {
    if (pattern === '') { return { matches: [], error: 'Type a pattern first.' }; }
    var re;
    try {
      re = new RegExp(pattern, flags);
    } catch (e) {
      return { matches: [], error: e.message };
    }
    var matches = [];
    var m;
    var guard = 0;
    re.lastIndex = 0;
    while ((m = re.exec(text)) !== null) {
      matches.push({ match: m[0], index: m.index });
      if (matches.length >= 100) { break; }
      if (m[0] === '') { re.lastIndex++; }
      guard++;
      if (guard > 1000) { break; }
    }
    return { matches: matches, error: null };
  }

  function regexVisual(matchCount, textLength) {
    if (typeof matchCount !== 'number' || typeof textLength !== 'number' || isNaN(matchCount) || isNaN(textLength) || !isFinite(matchCount) || !isFinite(textLength) || matchCount < 0 || textLength < 0) { return null; }
    var width = Math.min(matchCount, 20) / 20 * 100;
    return {
      width: width,
      label: 'Matches found: ' + matchCount,
      line: matchCount + (matchCount === 1 ? ' match' : ' matches') + ' in ' + textLength + ' characters'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { testRegex: testRegex, regexVisual: regexVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="regex-tester"]');
    if (!root) { return; }
    var pattern = root.querySelector('#rt-pattern');
    var text = root.querySelector('#rt-text');
    var output = root.querySelector('#rt-output');
    var summary = root.querySelector('#rt-summary');
    var visualEmpty = root.querySelector('#rt-visual-empty');
    var visualBars = root.querySelector('#rt-visual-bars');
    var visualLabel = root.querySelector('#rt-visual-label');
    var visualFill = root.querySelector('#rt-visual-fill');
    var visualLine = root.querySelector('#rt-visual-line');
    if (!pattern || !text || !output || !visualEmpty || !visualBars || !visualLabel || !visualFill || !visualLine) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualLabel.textContent = data.label;
      visualFill.style.width = data.width + '%';
      visualLine.textContent = data.line;
    }

    root.querySelector('#rt-test').addEventListener('click', function () {
      var flags = '';
      if (root.querySelector('#rt-flag-g').checked) { flags += 'g'; }
      if (root.querySelector('#rt-flag-i').checked) { flags += 'i'; }
      if (root.querySelector('#rt-flag-m').checked) { flags += 'm'; }
      var result = testRegex(pattern.value, flags, text.value);
      if (result.error) {
        summary.textContent = 'Invalid pattern: ' + result.error;
        output.textContent = '';
        renderVisual(null);
        return;
      }
      if (result.matches.length === 0) {
        summary.textContent = 'No matches found.';
        output.textContent = '';
        renderVisual(regexVisual(0, text.value.length));
        return;
      }
      var lines = [];
      for (var i = 0; i < result.matches.length; i++) {
        lines.push('Match ' + (i + 1) + ': "' + result.matches[i].match + '" at position ' + result.matches[i].index);
      }
      output.textContent = lines.join('\n');
      summary.textContent = result.matches.length + (result.matches.length === 1 ? ' match found.' : ' matches found.');
      renderVisual(regexVisual(result.matches.length, text.value.length));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();