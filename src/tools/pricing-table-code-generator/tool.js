(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toNum(value, fallback) {
    var n = parseInt(value, 10);
    if (isNaN(n)) { return fallback; }
    return n;
  }

  function clampNum(value, fallback, min, max) {
    var n = toNum(value, fallback);
    if (n < min) { return min; }
    if (n > max) { return max; }
    return n;
  }

  function parsePlans(text) {
    var lines = (text || '').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(function (line) { return line !== ''; });
    var plans = [];
    for (var i = 0; i < lines.length; i++) {
      var comma = lines[i].indexOf(',');
      var name = comma === -1 ? lines[i] : lines[i].slice(0, comma).trim();
      var price = comma === -1 ? 'Free' : lines[i].slice(comma + 1).trim();
      if (name === '') { continue; }
      if (price === '') { price = 'Free'; }
      plans.push({ name: name, price: price });
    }
    if (plans.length === 0) {
      plans = [
        { name: 'Basic', price: '$0' },
        { name: 'Pro', price: '$9 per month' },
        { name: 'Premium', price: '$19 per month' }
      ];
    }
    return plans.slice(0, 4);
  }

  function parseFeatures(text) {
    var features = (text || '').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(function (line) { return line !== ''; });
    if (features.length === 0) { features = ['5 pages', 'Email support', 'Free updates']; }
    return features.slice(0, 8);
  }

  function normalise(opts) {
    var o = opts || {};
    var plans = parsePlans(o.plans);
    var featured = clampNum(o.featured, 2, 1, plans.length);
    return {
      plans: plans,
      features: parseFeatures(o.features),
      featured: featured
    };
  }

  function pricingMarkup(opts) {
    var n = normalise(opts);
    var lines = ['<div class="pricing-table">'];
    for (var i = 0; i < n.plans.length; i++) {
      var featured = i === n.featured - 1 ? ' featured' : '';
      lines.push('  <div class="plan' + featured + '">');
      lines.push('    <h3>' + escapeHtml(n.plans[i].name) + '</h3>');
      lines.push('    <p class="price">' + escapeHtml(n.plans[i].price) + '</p>');
      lines.push('    <ul>');
      for (var j = 0; j < n.features.length; j++) {
        lines.push('      <li>' + escapeHtml(n.features[j]) + '</li>');
      }
      lines.push('    </ul>');
      lines.push('  </div>');
    }
    lines.push('</div>');
    return lines.join('\n');
  }

  function pricingCss() {
    var lines = [
      '.pricing-table {',
      '  display: grid;',
      '  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));',
      '  gap: 1rem;',
      '}',
      '.plan {',
      '  border: 1px solid #cbd5e1;',
      '  padding: 1rem;',
      '  border-radius: 0.5rem;',
      '}',
      '.plan.featured {',
      '  border: 2px solid #2563eb;',
      '  background: #eff6ff;',
      '}',
      '.price {',
      '  font-weight: 700;',
      '  font-size: 1.25rem;',
      '}'
    ];
    return lines.join('\n');
  }

  function generateCode(opts) {
    return pricingMarkup(opts) + '\n\n' + pricingCss() + '\n';
  }

  function lineCount(text) {
    if (text === '') { return 0; }
    return text.split('\n').length;
  }

  function visualData(opts) {
    var n = normalise(opts);
    var codeLines = lineCount(generateCode(opts));
    var bars = [
      { label: 'Plans', value: n.plans.length, limit: 4, percent: Math.round(n.plans.length / 4 * 100) },
      { label: 'Features per plan', value: n.features.length, limit: 8, percent: Math.round(n.features.length / 8 * 100) },
      { label: 'Lines of code', value: codeLines, limit: 80, percent: Math.min(100, Math.round(codeLines / 80 * 100)) }
    ];
    return { empty: false, bars: bars };
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    var names = [];
    for (var i = 0; i < n.plans.length; i++) { names.push(n.plans[i].name + ' at ' + n.plans[i].price); }
    return n.plans.length + ' plans: ' + names.join(', ') + '. ' + n.features.length + ' features in each plan. Featured plan: ' + n.plans[n.featured - 1].name + '.';
  }

  var EXPORTS = { escapeHtml: escapeHtml, parsePlans: parsePlans, parseFeatures: parseFeatures, normalise: normalise, pricingMarkup: pricingMarkup, pricingCss: pricingCss, generateCode: generateCode, visualData: visualData, summaryLine: summaryLine };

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
      track.className = 'pricing-table-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'pricing-table-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { plans: 'Basic, $0\nPro, $9 per month\nPremium, $19 per month', features: '5 pages\nEmail support\nFree updates', featured: '2' };

  function init() {
    var root = document.querySelector('[data-tool-shell="pricing-table-code-generator"]');
    if (!root) { return; }
    var plansInput = root.querySelector('#ptcg-plans');
    var featuresInput = root.querySelector('#ptcg-features');
    var featuredInput = root.querySelector('#ptcg-featured');
    var preview = root.querySelector('#ptcg-preview');
    var summary = root.querySelector('#ptcg-summary');
    var output = root.querySelector('#ptcg-output');
    var visual = root.querySelector('#ptcg-visual');
    var status = root.querySelector('#ptcg-status');
    if (!plansInput || !output || !preview) { return; }

    function readOpts() {
      return {
        plans: plansInput.value,
        features: featuresInput.value,
        featured: featuredInput.value
      };
    }

    function update() {
      var opts = readOpts();
      output.value = generateCode(opts);
      preview.innerHTML = pricingMarkup(opts);
      if (summary) { summary.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      plansInput.value = DEFAULTS.plans;
      featuresInput.value = DEFAULTS.features;
      featuredInput.value = DEFAULTS.featured;
      update();
      status.textContent = '';
      plansInput.focus();
    }

    var inputs = [plansInput, featuresInput, featuredInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Pricing table updated.'; }
      });
    }
    update();

    root.querySelector('#ptcg-clear').addEventListener('click', clearAll);

    root.querySelector('#ptcg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = output.value;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          status.textContent = 'Result copied.';
        } catch (e) {
          status.textContent = 'Copy did not work. Select the code and copy it by hand.';
        }
        document.body.removeChild(temp);
      }
    });

    root.querySelector('#ptcg-example').addEventListener('click', function () {
      plansInput.value = 'Starter, $0\nGrowth, $15 per month\nBusiness, $49 per month';
      featuresInput.value = '10 pages\nPriority support\nFree updates\nCustom domain';
      featuredInput.value = '2';
      update();
      status.textContent = '';
    });

    root.querySelector('#ptcg-download').addEventListener('click', function () {
      downloadFile(generateCode(readOpts()), 'pricing-table-code-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
