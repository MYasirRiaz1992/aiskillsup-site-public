(function () {
  'use strict';

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something first.');
    }
    return raw;
  }

  function countWords(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function buildPlan(nameText, ideaText, marketText, productText, teamText, financesText) {
    var name = readText(nameText, 'Business name');
    var idea = readText(ideaText, 'Business idea');
    var market = String(marketText || '').trim();
    var product = String(productText || '').trim();
    var team = String(teamText || '').trim();
    var finances = String(financesText || '').trim();
    var sections = [
      { heading: 'Executive summary', text: name + ': ' + idea, words: 0 },
      { heading: 'Business idea', text: idea, words: 0 },
      { heading: 'Market', text: market, words: 0 },
      { heading: 'Product', text: product, words: 0 },
      { heading: 'Team', text: team, words: 0 },
      { heading: 'Finances', text: finances, words: 0 }
    ];
    var totalWords = 0;
    var i;
    for (i = 0; i < sections.length; i++) {
      sections[i].words = countWords(sections[i].text);
      totalWords = totalWords + sections[i].words;
    }
    return { name: name, sections: sections, totalWords: totalWords };
  }

  function planText(outcome) {
    var lines = [];
    var i;
    lines.push('Business Plan Outline: ' + outcome.name);
    for (i = 0; i < outcome.sections.length; i++) {
      lines.push(outcome.sections[i].heading);
      if (outcome.sections[i].text === '') {
        lines.push('  Not filled in yet.');
      } else {
        lines.push('  ' + outcome.sections[i].text);
      }
    }
    lines.push('Total words: ' + outcome.totalWords);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.sections.length; i++) {
      rows.push({ label: outcome.sections[i].heading, num: outcome.sections[i].words });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countWords: countWords, buildPlan: buildPlan, planText: planText, chartRows: chartRows };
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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'bp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' words';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bp-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="business-plan-outline-generator"]');
    if (!root) { return; }
    var name = root.querySelector('#bp-name');
    var idea = root.querySelector('#bp-idea');
    var market = root.querySelector('#bp-market');
    var product = root.querySelector('#bp-product');
    var team = root.querySelector('#bp-team');
    var finances = root.querySelector('#bp-finances');
    var result = root.querySelector('#bp-result');
    var error = root.querySelector('#bp-error');
    var status = root.querySelector('#bp-status');
    var chart = root.querySelector('#bp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildPlan(name.value, idea.value, market.value, product.value, team.value, finances.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = planText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Business plan outline built.';
    }

    function clearAll() {
      name.value = '';
      idea.value = '';
      market.value = '';
      product.value = '';
      team.value = '';
      finances.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      name.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bp-calc').addEventListener('click', calcNow);
    root.querySelector('#bp-clear').addEventListener('click', clearAll);
    root.querySelector('#bp-example').addEventListener('click', function () {
      name.value = 'Fresh Loaf Bakery';
      idea.value = 'A small bakery that sells fresh bread and cakes to local families every morning';
      market.value = 'Local families and nearby offices in our town, about 5000 households';
      product.value = 'Fresh bread, cakes and pastries, baked each morning in our shop';
      team.value = 'Sara, head baker with 10 years of experience, and Ali, shop manager';
      finances.value = 'Start up cost 20000, monthly sales target 8000, break even in 12 months';
      calcNow();
    });
    root.querySelector('#bp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'business-plan-outline-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
