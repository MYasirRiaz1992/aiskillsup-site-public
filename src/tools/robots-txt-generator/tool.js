(function () {
  'use strict';

  function splitPaths(text) {
    return text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l !== ''; });
  }

  function generateRobots(fields) {
    var lines = [];
    lines.push('User-agent: ' + (fields.userAgent || '*'));
    var disallow = splitPaths(fields.disallow || '');
    var allow = splitPaths(fields.allow || '');
    for (var i = 0; i < disallow.length; i++) { lines.push('Disallow: ' + disallow[i]); }
    for (var j = 0; j < allow.length; j++) { lines.push('Allow: ' + allow[j]); }
    if (fields.sitemap) { lines.push(''); lines.push('Sitemap: ' + fields.sitemap); }
    return lines.join('\n');
  }

  function robotsVisual(fields) {
    var allow = splitPaths(fields.allow || '');
    var disallow = splitPaths(fields.disallow || '');
    var file = generateRobots(fields);
    var total = allow.length + disallow.length;
    var max = Math.max(allow.length, disallow.length, 1);
    return {
      allow: allow.length,
      disallow: disallow.length,
      allowPct: Math.round(allow.length / max * 100),
      disallowPct: Math.round(disallow.length / max * 100),
      total: total,
      size: file.length,
      empty: total === 0
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateRobots: generateRobots, splitPaths: splitPaths, robotsVisual: robotsVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="robots-txt-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#rtg-output');
    var status = root.querySelector('#rtg-status');
    if (!output) { return; }

    function renderVisual(data) {
      var empty = root.querySelector('#rtg-visual-empty');
      var bars = root.querySelector('#rtg-visual-bars');
      if (data.empty) { empty.hidden = false; bars.hidden = true; return; }
      empty.hidden = true; bars.hidden = false;
      root.querySelector('#rtg-visual-allow-label').textContent = 'Allow rules: ' + data.allow;
      root.querySelector('#rtg-visual-allow-bar').style.width = data.allowPct + '%';
      root.querySelector('#rtg-visual-disallow-label').textContent = 'Disallow rules: ' + data.disallow;
      root.querySelector('#rtg-visual-disallow-bar').style.width = data.disallowPct + '%';
      root.querySelector('#rtg-visual-total').textContent = data.total + ' rules, ' + data.size + ' characters in the file';
    }

    root.querySelector('#rtg-generate').addEventListener('click', function () {
      var fields = {
        userAgent: root.querySelector('#rtg-agent').value.trim(),
        disallow: root.querySelector('#rtg-disallow').value,
        allow: root.querySelector('#rtg-allow').value,
        sitemap: root.querySelector('#rtg-sitemap').value.trim()
      };
      output.value = generateRobots(fields);
      renderVisual(robotsVisual(fields));
      status.textContent = 'Robots.txt generated. Save it as robots.txt at the root of your site.';
    });

    root.querySelector('#rtg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the file first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Robots.txt copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();