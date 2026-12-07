(function () {
  'use strict';

  var CHECKLIST_ITEMS = ['About page', 'Work samples', 'Contact details', 'Resume', 'Testimonials', 'Skills list'];

  function listItems() {
    return CHECKLIST_ITEMS.slice();
  }

  function buildChecklist(nameText, roleText) {
    var name = String(nameText || '').trim();
    if (name === '') {
      throw new Error('Name is empty. Type your name.');
    }
    var role = String(roleText || '').trim();
    return { name: name, role: role, items: CHECKLIST_ITEMS.slice(), doneTotal: 0 };
  }

  function checklistText(outcome) {
    var lines = [];
    var i;
    lines.push('Portfolio checklist');
    lines.push('Name: ' + outcome.name);
    if (outcome.role !== '') {
      lines.push('Role: ' + outcome.role);
    }
    for (i = 0; i < outcome.items.length; i++) {
      lines.push((i + 1) + '. ' + outcome.items[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var done = outcome.doneTotal || 0;
    return [
      { label: 'Checklist items', num: outcome.items.length },
      { label: 'Done', num: done }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildChecklist: buildChecklist, checklistText: checklistText, chartRows: chartRows, listItems: listItems };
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
      row.setAttribute('class', 'pc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="portfolio-checklist"]');
    if (!root) { return; }
    var name = root.querySelector('#pc-name');
    var role = root.querySelector('#pc-role');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var chart = root.querySelector('#pc-chart');
    var list = root.querySelector('#pc-list');
    if (!result || !error || !status || !chart || !list) { return; }
    var currentOutcome = null;

    function updateDone() {
      if (!currentOutcome) { return; }
      var boxes = list.querySelectorAll('input[type="checkbox"]');
      var done = 0;
      var i;
      for (i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) { done += 1; }
      }
      currentOutcome.doneTotal = done;
      renderChart(chart, currentOutcome);
      status.textContent = done + ' of ' + currentOutcome.items.length + ' items done.';
    }

    function renderList(outcome) {
      var i;
      var wrap;
      var box;
      list.textContent = '';
      for (i = 0; i < outcome.items.length; i++) {
        wrap = document.createElement('label');
        wrap.setAttribute('class', 'pc-item');
        box = document.createElement('input');
        box.setAttribute('type', 'checkbox');
        box.addEventListener('change', updateDone);
        wrap.appendChild(box);
        wrap.appendChild(document.createTextNode(' ' + outcome.items[i]));
        list.appendChild(wrap);
      }
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildChecklist(name.value, role.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        list.textContent = '';
        currentOutcome = null;
        return;
      }
      currentOutcome = outcome;
      result.textContent = checklistText(outcome);
      renderList(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Portfolio checklist built.';
    }

    function clearAll() {
      name.value = '';
      role.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      list.textContent = '';
      currentOutcome = null;
      name.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-calc').addEventListener('click', calcNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      name.value = 'Aisha Khan';
      role.value = 'Graphic designer';
      calcNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'portfolio-checklist-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
