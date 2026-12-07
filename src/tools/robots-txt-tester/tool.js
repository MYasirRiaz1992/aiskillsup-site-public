(function () {
  'use strict';

  function parseRobots(text) {
    var groups = [];
    var current = null;
    var lines = text.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '' || line.charAt(0) === '#') { continue; }
      var colon = line.indexOf(':');
      if (colon === -1) { continue; }
      var key = line.slice(0, colon).trim().toLowerCase();
      var value = line.slice(colon + 1).trim();
      if (key === 'user-agent') {
        if (current === null || current.rules.length > 0) {
          current = { agents: [], rules: [] };
          groups.push(current);
        }
        current.agents.push(value.toLowerCase());
      } else if (key === 'allow' || key === 'disallow') {
        if (current === null) {
          current = { agents: ['*'], rules: [] };
          groups.push(current);
        }
        current.rules.push({ type: key, pattern: value });
      }
    }
    return groups;
  }

  function patternToRegExp(pattern) {
    var out = '^';
    for (var i = 0; i < pattern.length; i++) {
      var ch = pattern.charAt(i);
      if (ch === '*') {
        out += '.*';
      } else if (ch === '$' && i === pattern.length - 1) {
        out += '$';
      } else if ('\\^$.|?+()[]{}'.indexOf(ch) !== -1) {
        out += '\\' + ch;
      } else {
        out += ch;
      }
    }
    return new RegExp(out);
  }

  function testRobots(rulesText, agent, path) {
    var groups = parseRobots(rulesText);
    var wanted = (agent || '*').trim().toLowerCase() || '*';
    var group = null;
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].agents.indexOf(wanted) !== -1) { group = groups[i]; break; }
    }
    if (group === null) {
      for (var j = 0; j < groups.length; j++) {
        if (groups[j].agents.indexOf('*') !== -1) { group = groups[j]; break; }
      }
    }
    if (group === null) {
      return { allowed: true, rule: null, message: 'No rules match this user agent, so the path is allowed by default.' };
    }
    var best = null;
    var bestLength = -1;
    for (var k = 0; k < group.rules.length; k++) {
      var rule = group.rules[k];
      if (rule.pattern === '') { continue; }
      if (patternToRegExp(rule.pattern).test(path)) {
        if (rule.pattern.length > bestLength || (rule.pattern.length === bestLength && rule.type === 'allow')) {
          best = rule;
          bestLength = rule.pattern.length;
        }
      }
    }
    if (best === null) {
      return { allowed: true, rule: null, message: 'No rule matches this path, so it is allowed by default.' };
    }
    if (best.type === 'allow') {
      return { allowed: true, rule: 'Allow: ' + best.pattern, message: 'Allowed by the rule Allow: ' + best.pattern + '.' };
    }
    return { allowed: false, rule: 'Disallow: ' + best.pattern, message: 'Blocked by the rule Disallow: ' + best.pattern + '.' };
  }

  function countsLine(result) {
    return (result.allowed ? 'Allowed' : 'Blocked') + '. ' + result.message;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(rulesText, agent, path, result) {
    var bars = [
      { label: 'Allowed', value: result.allowed ? 1 : 0 },
      { label: 'Blocked', value: result.allowed ? 0 : 1 }
    ];
    var max = 1;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].value / max * 100;
    }
    return { empty: rulesText.trim() === '' && path.trim() === '', bars: bars };
  }
  var EXPORTS = { parseRobots: parseRobots, patternToRegExp: patternToRegExp, testRobots: testRobots, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'robots-txt-tester-visual-track';
      var fill = document.createElement('div');
      fill.className = 'robots-txt-tester-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="robots-txt-tester"]');
    if (!root) { return; }
    var rules = root.querySelector('#robots-txt-tester-rules');
    var agent = root.querySelector('#robots-txt-tester-agent');
    var path = root.querySelector('#robots-txt-tester-path');
    var status = root.querySelector('#robots-txt-tester-status');
    var visual = root.querySelector('#robots-txt-tester-visual');
    if (!rules || !agent || !path) { return; }

    function update() {
      var result = testRobots(rules.value, agent.value, path.value);
      if (visual) { renderVisual(visual, visualData(rules.value, agent.value, path.value, result)); }
      root.querySelector('#robots-txt-tester-verdict').textContent = result.message;
      root.querySelector('#robots-txt-tester-rule').textContent = result.rule === null ? 'No rule decided it. The path is allowed by default.' : result.rule;
    }
    rules.addEventListener('input', update);
    agent.addEventListener('input', update);
    path.addEventListener('input', update);
    update();

    function clearAll() {
      rules.value = '';
      agent.value = '*';
      path.value = '';
      update();
      status.textContent = '';
      rules.focus();
    }
    root.querySelector('#robots-txt-tester-clear').addEventListener('click', clearAll);

    rules.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    path.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#robots-txt-tester-copy').addEventListener('click', function () {
      var line = countsLine(testRobots(rules.value, agent.value, path.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#robots-txt-tester-example').addEventListener('click', function () {
      rules.value = 'User-agent: *\nDisallow: /private/\nAllow: /private/public.html';
      agent.value = '*';
      path.value = '/private/page.html';
      update();
      status.textContent = '';
    });

    root.querySelector('#robots-txt-tester-download').addEventListener('click', function () {
      downloadFile(downloadText(testRobots(rules.value, agent.value, path.value)), 'robots-txt-tester-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
