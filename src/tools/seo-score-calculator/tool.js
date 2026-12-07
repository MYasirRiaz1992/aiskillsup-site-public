(function () {
  'use strict';

  function numOrThrow(raw, label) {
    if (raw === '' || raw === null || raw === undefined) {
      throw new Error('Enter a whole number of 0 or more for ' + label + '.');
    }
    var n = Number(raw);
    if (!isFinite(n) || n < 0) {
      throw new Error('Enter a whole number of 0 or more for ' + label + '.');
    }
    return Math.floor(n);
  }

  function scorePage(input) {
    var titleLen = input.title.trim().length;
    var metaLen = input.meta.trim().length;
    var checks = [];
    checks.push({
      label: 'Title length 30 to 60 characters',
      max: 20,
      earned: (titleLen >= 30 && titleLen <= 60) ? 20 : 0,
      note: titleLen === 0 ? 'No title typed.' : 'Title is ' + titleLen + ' characters.'
    });
    checks.push({
      label: 'Meta description 120 to 155 characters',
      max: 20,
      earned: (metaLen >= 120 && metaLen <= 155) ? 20 : 0,
      note: metaLen === 0 ? 'No meta description typed.' : 'Meta description is ' + metaLen + ' characters.'
    });
    checks.push({
      label: 'Main heading present',
      max: 15,
      earned: input.h1.trim() !== '' ? 15 : 0,
      note: input.h1.trim() !== '' ? 'Main heading present.' : 'No main heading typed.'
    });
    checks.push({
      label: 'At least 300 words',
      max: 15,
      earned: input.words >= 300 ? 15 : 0,
      note: 'Word count is ' + input.words + '.'
    });
    var altOk = input.images === 0 || input.alt >= input.images;
    checks.push({
      label: 'Every image has alt text',
      max: 15,
      earned: altOk ? 15 : 0,
      note: input.images === 0 ? 'No images, so no alt text is missing.' : input.alt + ' of ' + input.images + ' images have alt text.'
    });
    checks.push({
      label: 'At least 1 link to another page on your site',
      max: 15,
      earned: input.links >= 1 ? 15 : 0,
      note: 'Links to other pages on your site: ' + input.links + '.'
    });
    var total = 0;
    checks.forEach(function (c) { total += c.earned; });
    return { checks: checks, total: total };
  }

  function gradeFor(total) {
    if (total >= 90) { return 'Excellent'; }
    if (total >= 70) { return 'Good'; }
    if (total >= 50) { return 'Fair'; }
    return 'Needs work';
  }

  function resultText(input, scored) {
    var lines = [];
    lines.push('SEO score: ' + scored.total + ' out of 100. Grade: ' + gradeFor(scored.total) + '.');
    scored.checks.forEach(function (c) {
      lines.push((c.earned === c.max ? 'Pass' : 'Miss') + ': ' + c.label + ' (' + c.earned + ' of ' + c.max + '). ' + c.note);
    });
    lines.push('This score is a simple on page checklist, not a Google ranking. Search engines use many more signals.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scorePage: scorePage, gradeFor: gradeFor, resultText: resultText, numOrThrow: numOrThrow };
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

  function renderChart(chartEl, scored) {
    while (chartEl.firstChild) { chartEl.removeChild(chartEl.firstChild); }
    var totalRow = document.createElement('div');
    totalRow.setAttribute('class', 'chart-row');
    var totalLabel = document.createElement('span');
    totalLabel.setAttribute('class', 'chart-label');
    totalLabel.textContent = 'Total score: ' + scored.total + ' out of 100';
    var totalBar = document.createElement('div');
    totalBar.setAttribute('class', 'chart-bar');
    var totalFill = document.createElement('div');
    totalFill.setAttribute('class', 'chart-fill');
    totalFill.style.width = scored.total + '%';
    totalBar.appendChild(totalFill);
    totalRow.appendChild(totalLabel);
    totalRow.appendChild(totalBar);
    chartEl.appendChild(totalRow);
    scored.checks.forEach(function (c) {
      var row = document.createElement('div');
      row.setAttribute('class', 'chart-row');
      var label = document.createElement('span');
      label.setAttribute('class', 'chart-label');
      label.textContent = c.label + ': ' + c.earned + ' of ' + c.max;
      var bar = document.createElement('div');
      bar.setAttribute('class', 'chart-bar');
      var fill = document.createElement('div');
      fill.setAttribute('class', 'chart-fill');
      fill.style.width = Math.round((c.earned / c.max) * 100) + '%';
      bar.appendChild(fill);
      row.appendChild(label);
      row.appendChild(bar);
      chartEl.appendChild(row);
    });
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="seo-score-calculator"]');
    if (!root) { return; }
    var title = root.querySelector('#ssc-title');
    var meta = root.querySelector('#ssc-meta');
    var h1 = root.querySelector('#ssc-h1');
    var words = root.querySelector('#ssc-words');
    var images = root.querySelector('#ssc-images');
    var alt = root.querySelector('#ssc-alt');
    var links = root.querySelector('#ssc-links');
    var chart = root.querySelector('#ssc-chart');
    var result = root.querySelector('#ssc-result');
    var error = root.querySelector('#ssc-error');
    var status = root.querySelector('#ssc-status');
    if (!title || !meta || !h1 || !words || !images || !alt || !links || !chart || !result || !error || !status) { return; }

    function scoreNow() {
      error.textContent = '';
      status.textContent = '';
      var scored;
      var input;
      try {
        input = {
          title: title.value,
          meta: meta.value,
          h1: h1.value,
          words: numOrThrow(words.value, 'word count'),
          images: numOrThrow(images.value, 'image count'),
          alt: numOrThrow(alt.value, 'alt text count'),
          links: numOrThrow(links.value, 'link count')
        };
        scored = scorePage(input);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = resultText(input, scored);
      renderChart(chart, scored);
      status.textContent = 'Score checked.';
    }

    function clearAll() {
      title.value = '';
      meta.value = '';
      h1.value = '';
      words.value = '';
      images.value = '';
      alt.value = '';
      links.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (chart.firstChild) { chart.removeChild(chart.firstChild); }
      title.focus();
    }

    title.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ssc-score').addEventListener('click', scoreNow);
    root.querySelector('#ssc-clear').addEventListener('click', clearAll);
    root.querySelector('#ssc-example').addEventListener('click', function () {
      title.value = 'Best Running Shoes for Beginners in 2026';
      meta.value = 'Find the best running shoes for beginners in 2026. Compare comfort, support, and price, and pick a pair that fits your runs and your budget.';
      h1.value = 'Best Running Shoes for Beginners';
      words.value = '1200';
      images.value = '4';
      alt.value = '4';
      links.value = '5';
      scoreNow();
    });
    root.querySelector('#ssc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ssc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'seo-score-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
