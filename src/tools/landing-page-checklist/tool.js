(function () {
  'use strict';

  function parseText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type some text.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type some text.');
    }
    return text;
  }

  function optionalText(raw) {
    if (raw === undefined || raw === null) { return 'Not set'; }
    var text = String(raw).trim();
    if (text === '') { return 'Not set'; }
    return text;
  }

  function buildChecklist(pageText, offerText) {
    var pageName = parseText(pageText, 'Landing page name');
    var offer = optionalText(offerText);
    var items = [
      { label: 'Headline', detail: 'The headline is clear and says what the page offers.', checked: false },
      { label: 'Offer', detail: 'The offer is clear and matches the headline.', checked: false },
      { label: 'Call to action', detail: 'The call to action is clear and easy to find.', checked: false },
      { label: 'Trust signals', detail: 'Trust signals are shown, such as reviews or guarantees.', checked: false },
      { label: 'Form', detail: 'The form asks only for the details that are needed.', checked: false },
      { label: 'Mobile check', detail: 'The page is checked on a phone and works well there.', checked: false }
    ];
    return { pageName: pageName, offer: offer, items: items };
  }

  function checklistText(outcome) {
    var lines = [];
    var i;
    lines.push('Landing page checklist');
    lines.push('Landing page: ' + outcome.pageName);
    lines.push('Offer: ' + outcome.offer);
    for (i = 0; i < outcome.items.length; i++) {
      lines.push('[ ] ' + outcome.items[i].label + ': ' + outcome.items[i].detail);
    }
    lines.push('Checked: 0 of ' + outcome.items.length);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Items to check', num: outcome.items.length },
      { label: 'Items checked', num: 0 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildChecklist: buildChecklist, checklistText: checklistText, chartRows: chartRows };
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
      row.setAttribute('class', 'lp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="landing-page-checklist"]');
    if (!root) { return; }
    var pageInput = root.querySelector('#lp-page');
    var offerInput = root.querySelector('#lp-offer');
    var result = root.querySelector('#lp-result');
    var error = root.querySelector('#lp-error');
    var status = root.querySelector('#lp-status');
    var chart = root.querySelector('#lp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildChecklist(pageInput.value, offerInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = checklistText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Checklist built.';
    }

    function clearAll() {
      pageInput.value = '';
      offerInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      pageInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lp-calc').addEventListener('click', calcNow);
    root.querySelector('#lp-clear').addEventListener('click', clearAll);
    root.querySelector('#lp-example').addEventListener('click', function () {
      pageInput.value = 'AISkillsUp home page';
      offerInput.value = 'Free AI tools';
      calcNow();
    });
    root.querySelector('#lp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'landing-page-checklist-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
